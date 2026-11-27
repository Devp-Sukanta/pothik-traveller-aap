
import React, { useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  FadeIn,
  FadeInDown,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  interpolate,
  Extrapolation,
  Easing,
  runOnJS,
  withTiming,
} from "react-native-reanimated";
import { tours } from "@/constants/tours";

const { width } = Dimensions.get("window");

const COLORS = {
  primary: "#073B4C",
  secondary: "#0B777C",
  accent: "#D9B86C",
  background: "#F5F8F7",
  white: "#FFFFFF",
  muted: "#84969A",
};

export default function TourDescriptionScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { tourid, fromX, fromY, fromWidth, fromHeight } = useLocalSearchParams<{
    tourid: string;
    fromX?: string;
    fromY?: string;
    fromWidth?: string;
    fromHeight?: string;
  }>();

  const origin = {
    x: Number(fromX),
    y: Number(fromY),
    width: Number(fromWidth),
    height: Number(fromHeight),
  };
  const hasOrigin = Object.values(origin).every(Number.isFinite) &&
    origin.width > 0 && origin.height > 0;
  const heroRef = useRef<React.ElementRef<typeof View>>(null);
  const flightStarted = useRef(false);
  const [flightVisible, setFlightVisible] = useState(hasOrigin);
  const [hideHeroImage, setHideHeroImage] = useState(hasOrigin);

  const flightLeft = useSharedValue(hasOrigin ? origin.x : 0);
  const flightTop = useSharedValue(hasOrigin ? origin.y : 0);
  const flightWidth = useSharedValue(hasOrigin ? origin.width : width);
  const flightHeight = useSharedValue(hasOrigin ? origin.height : 450);
  const flightProgress = useSharedValue(0);

  const scrollY = useSharedValue(0);

  const tour = useMemo(
    () => tours.find((item) => item.id === tourid),
    [tourid]
  );

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const heroStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      scrollY.value,
      [-200, 0],
      [1.3, 1],
      Extrapolation.CLAMP
    );

    const translateY = interpolate(
      scrollY.value,
      [-200, 0, 350],
      [-60, 0, 100],
      Extrapolation.CLAMP
    );

    return {
      transform: [{ translateY }, { scale }],
    };
  });

  const heroContentStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      scrollY.value,
      [0, 160, 260],
      [1, 0.5, 0],
      Extrapolation.CLAMP
    ),
    transform: [
      {
        translateY: interpolate(
          scrollY.value,
          [0, 250],
          [0, 50],
          Extrapolation.CLAMP
        ),
      },
    ],
  }));

  const finishForwardFlight = () => {
    setFlightVisible(false);
    setHideHeroImage(false);
  };

  const startForwardFlight = () => {
    if (!hasOrigin || flightStarted.current) return;

    const heroNode = heroRef.current;
    if (!heroNode) return;

    // Set the guard only after the native view ref is available.
    flightStarted.current = true;

    heroNode.measureInWindow((x, y, measuredWidth, measuredHeight) => {
      if (measuredWidth <= 0 || measuredHeight <= 0) {
        flightStarted.current = false;
        return;
      }
      flightLeft.value = origin.x;
      flightTop.value = origin.y;
      flightWidth.value = origin.width;
      flightHeight.value = origin.height;
      flightProgress.value = 0;

      flightLeft.value = withTiming(x, { duration: 420, easing: Easing.out(Easing.cubic) });
      flightTop.value = withTiming(y, { duration: 420, easing: Easing.out(Easing.cubic) });
      flightWidth.value = withTiming(measuredWidth, { duration: 420, easing: Easing.out(Easing.cubic) });
      flightHeight.value = withTiming(measuredHeight, { duration: 420, easing: Easing.out(Easing.cubic) });
      flightProgress.value = withTiming(1, { duration: 420, easing: Easing.out(Easing.cubic) }, (finished) => {
        if (finished) runOnJS(finishForwardFlight)();
      });
    });
  };

  const finishBackNavigation = () => router.back();

  const animateBackToCard = () => {
    if (!hasOrigin || !heroRef.current) {
      router.back();
      return;
    }

    heroRef.current.measureInWindow((x, y, measuredWidth, measuredHeight) => {
      setHideHeroImage(true);
      setFlightVisible(true);
      flightLeft.value = x;
      flightTop.value = y;
      flightWidth.value = measuredWidth;
      flightHeight.value = measuredHeight;
      flightProgress.value = 1;

      flightLeft.value = withTiming(origin.x, { duration: 360, easing: Easing.inOut(Easing.cubic) });
      flightTop.value = withTiming(origin.y, { duration: 360, easing: Easing.inOut(Easing.cubic) });
      flightWidth.value = withTiming(origin.width, { duration: 360, easing: Easing.inOut(Easing.cubic) });
      flightHeight.value = withTiming(origin.height, { duration: 360, easing: Easing.inOut(Easing.cubic) });
      flightProgress.value = withTiming(0, { duration: 360, easing: Easing.inOut(Easing.cubic) }, (finished) => {
        if (finished) runOnJS(finishBackNavigation)();
      });
    });
  };

  const flightStyle = useAnimatedStyle(() => ({
    position: "absolute",
    left: flightLeft.value,
    top: flightTop.value,
    width: flightWidth.value,
    height: flightHeight.value,
    borderRadius: 18 * (1 - flightProgress.value),
    overflow: "hidden",
    zIndex: 1000,
  }));

  if (!tour) {
    return (
      <View style={styles.notFound}>
        <Ionicons name="map-outline" size={48} color={COLORS.secondary} />
        <Text style={styles.notFoundTitle}>Destination not found</Text>
        <Text style={styles.notFoundText}>
          We couldn't find this destination. Please go back and select another
          tour.
        </Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingBottom: 125 + insets.bottom }}
      >
        {/* Hero */}
        <View
          ref={heroRef}
          collapsable={false}
          onLayout={startForwardFlight}
          style={styles.hero}
        >
          <Animated.Image
            source={{ uri: tour.heroImage }}
            style={[styles.heroImage, heroStyle, { opacity: hideHeroImage ? 0 : 1 }]}
            resizeMode="cover"
          />

          <LinearGradient
            colors={[
              "rgba(0,0,0,0.3)",
              "transparent",
              "rgba(7,59,76,0.92)",
            ]}
            locations={[0, 0.4, 1]}
            style={StyleSheet.absoluteFill}
          />

          <View style={[styles.heroActions, { top: insets.top + 12 }]}>
            <TouchableOpacity
              style={styles.roundButton}
              onPress={animateBackToCard}
            >
              <Ionicons name="arrow-back" size={21} color={COLORS.white} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.roundButton}>
              <Ionicons
                name="heart-outline"
                size={21}
                color={COLORS.white}
              />
            </TouchableOpacity>
          </View>

          <Animated.View style={[styles.heroContent, heroContentStyle]}>
            <Animated.View entering={FadeInDown.delay(200).duration(700)}>
              <View style={styles.locationPill}>
                <Ionicons name="location" size={13} color={COLORS.accent} />
                <Text style={styles.locationText}>{tour.location}</Text>
              </View>

              <Text style={styles.heroTitle}>{tour.name}</Text>

              <View style={styles.heroRating}>
                <Ionicons name="star" size={15} color={COLORS.accent} />
                <Text style={styles.ratingText}>{tour.rating}</Text>
                <Text style={styles.reviewText}>
                  ({tour.reviews} reviews)
                </Text>
              </View>
            </Animated.View>
          </Animated.View>
        </View>

        <View style={styles.content}>
          {/* Trip information */}
          <Animated.View
            entering={FadeInDown.delay(100).springify()}
            style={styles.statsCard}
          >
            <View style={styles.statItem}>
              <View style={styles.statIcon}>
                <Ionicons name="time-outline" size={19} color={COLORS.secondary} />
              </View>
              <Text style={styles.statLabel}>Duration</Text>
              <Text style={styles.statValue}>{tour.duration}</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <View style={styles.statIcon}>
                <Ionicons
                  name="navigate-outline"
                  size={19}
                  color={COLORS.secondary}
                />
              </View>
              <Text style={styles.statLabel}>Distance</Text>
              <Text style={styles.statValue}>{tour.distance}</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <View style={styles.statIcon}>
                <Ionicons name="star-outline" size={19} color={COLORS.secondary} />
              </View>
              <Text style={styles.statLabel}>Rating</Text>
              <Text style={styles.statValue}>{tour.rating}/5</Text>
            </View>
          </Animated.View>

          {/* About */}
          <Animated.View
            entering={FadeInDown.delay(180).springify()}
            style={styles.section}
          >
            <View style={styles.eyebrowRow}>
              <View style={styles.goldLine} />
              <Text style={styles.eyebrow}>DISCOVER WITH POTHIK</Text>
            </View>

            <Text style={styles.sectionTitle}>About this journey</Text>
            <Text style={styles.description}>{tour.description}</Text>
          </Animated.View>

          {/* Highlights */}
          <Animated.View
            entering={FadeInDown.delay(260).springify()}
            style={styles.section}
          >
            <Text style={styles.sectionTitle}>Journey Highlights</Text>
            <Text style={styles.sectionSubtitle}>
              The experiences waiting for you
            </Text>

            {tour.highlights.map((highlight, index) => (
              <Animated.View
                key={`${highlight}-${index}`}
                entering={FadeInDown.delay(300 + index * 75)}
                style={styles.highlightRow}
              >
                <View style={styles.highlightIcon}>
                  <Ionicons
                    name="checkmark"
                    size={16}
                    color={COLORS.secondary}
                  />
                </View>
                <Text style={styles.highlightText}>{highlight}</Text>
              </Animated.View>
            ))}
          </Animated.View>

          {/* Gallery */}
          <Animated.View
            entering={FadeInDown.delay(350).springify()}
            style={styles.section}
          >
            <View style={styles.galleryHeading}>
              <View>
                <Text style={styles.sectionTitle}>Travel Gallery</Text>
                <Text style={styles.sectionSubtitle}>
                  A glimpse of your next adventure
                </Text>
              </View>
              <Text style={styles.galleryCount}>
                {tour.gallery.length} Photos
              </Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.galleryList}
            >
              {tour.gallery.map((image, index) => (
                <Animated.View
                  key={`${image}-${index}`}
                  entering={FadeIn.delay(index * 100)}
                >
                  <Image
                    source={{ uri: image }}
                    style={styles.galleryImage}
                    resizeMode="cover"
                  />
                </Animated.View>
              ))}
            </ScrollView>
          </Animated.View>

          {/* Route timeline */}
          <Animated.View
            entering={FadeInDown.delay(420).springify()}
            style={styles.section}
          >
            <Text style={styles.sectionTitle}>Your Travel Route</Text>
            <Text style={styles.sectionSubtitle}>
              Follow your journey, moment by moment
            </Text>

            <View style={styles.timeline}>
              {tour.route.map((step, index) => {
                const isLast = index === tour.route.length - 1;

                return (
                  <Animated.View
                    key={`${step.time}-${index}`}
                    entering={FadeInDown.delay(450 + index * 90)}
                    style={styles.timelineRow}
                  >
                    <View style={styles.timelineTrack}>
                      <View style={styles.timelineDot}>
                        <View style={styles.timelineDotInner} />
                      </View>
                      {!isLast && <View style={styles.timelineLine} />}
                    </View>

                    <View style={styles.timelineContent}>
                      <Text style={styles.timelineTime}>{step.time}</Text>
                      <Text style={styles.timelineTitle}>{step.title}</Text>
                      <Text style={styles.timelineDescription}>
                        {step.description}
                      </Text>
                    </View>
                  </Animated.View>
                );
              })}
            </View>
          </Animated.View>

          {/* Closing */}
          <Animated.View
            entering={FadeInDown.delay(500).springify()}
            style={styles.closingCard}
          >
            <Ionicons name="compass-outline" size={29} color={COLORS.accent} />
            <Text style={styles.closingTitle}>
              Journey Beyond Horizons
            </Text>
            <Text style={styles.closingText}>
              Every destination has a story. Let your next adventure become
              one of your favorite memories.
            </Text>
          </Animated.View>
        </View>
      </Animated.ScrollView>

      {flightVisible && (
        <Animated.View pointerEvents="none" style={[styles.imageFlight, flightStyle]}>
          <Image
            source={{ uri: tour.heroImage }}
            style={StyleSheet.absoluteFill}
            resizeMode="cover"
            fadeDuration={0}
          />
        </Animated.View>
      )}

      {/* Fixed booking bar */}
      <View
        style={[
          styles.bottomBar,
          { paddingBottom: Math.max(insets.bottom, 12) },
        ]}
      >
        <View style={styles.priceBlock}>
          <Text style={styles.priceLabel}>SPECIAL PRICE</Text>
          <View style={styles.priceRow}>
            <Text style={styles.priceValue}>{tour.price}</Text>
            {!!tour.originalPrice && (
              <Text style={styles.originalPrice}>{tour.originalPrice}</Text>
            )}
          </View>
        </View>

        <TouchableOpacity
          activeOpacity={0.88}
          style={styles.bookButton}
          onPress={() =>
            router.push({
              pathname: "/checkout",
              params: {
                tourName: tour.name,
                pricePerPerson: String(
                  Number(tour.price.replace(/[^\d.]/g, ""))
                ),
              },
            })
          }
        >
          <Text style={styles.bookButtonText}>Continue to Checkout</Text>
          <Ionicons name="arrow-forward" size={17} color={COLORS.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },

  hero: {
    height: 450,
    overflow: "hidden",
    backgroundColor: COLORS.primary,
  },
  heroImage: {
    ...StyleSheet.absoluteFill,
    width: "100%",
    height: "100%",
  },
  imageFlight: {
    backgroundColor: COLORS.primary,
  },
  heroActions: {
    position: "absolute",
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    zIndex: 5,
  },
  roundButton: {
    width: 44,
    height: 44,
    borderRadius: 23,
    backgroundColor: "rgba(7,59,76,0.58)",
    alignItems: "center",
    justifyContent: "center",
  },
  heroContent: {
    position: "absolute",
    left: 23,
    right: 23,
    bottom: 31,
  },
  locationPill: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 7,
    marginBottom: 12,
  },
  locationText: {
    fontFamily: "Federant",
    color: COLORS.white,
    fontSize: 11,
  },
  heroTitle: {
    fontFamily: "Federant",
    color: COLORS.white,
    fontSize: 36,
    lineHeight: 46,
  },
  heroRating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 13,
  },
  ratingText: {
    fontFamily: "Federant",
    color: COLORS.white,
    fontSize: 13,
  },
  reviewText: {
    fontFamily: "Federant",
    color: "#E0E9E8",
    fontSize: 11,
  },

  content: { paddingHorizontal: 22, paddingTop: 22 },
  statsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 17,
    marginBottom: 30,
    elevation: 3,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
  },
  statItem: { alignItems: "center", flex: 1 },
  statIcon: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: "#EAF4F0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 7,
  },
  statLabel: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 9,
  },
  statValue: {
    fontFamily: "Federant",
    color: COLORS.primary,
    fontSize: 12,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 48,
    backgroundColor: "#E9EFED",
  },

  section: { marginBottom: 30 },
  eyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  goldLine: {
    width: 25,
    height: 2,
    backgroundColor: COLORS.accent,
    marginRight: 9,
  },
  eyebrow: {
    fontFamily: "Federant",
    fontSize: 10,
    letterSpacing: 1.6,
    color: COLORS.secondary,
  },
  sectionTitle: {
    fontFamily: "Federant",
    fontSize: 23,
    color: COLORS.primary,
  },
  sectionSubtitle: {
    fontFamily: "Federant",
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 5,
    marginBottom: 15,
  },
  description: {
    fontFamily: "Federant",
    color: "#64777B",
    fontSize: 13,
    lineHeight: 23,
    marginTop: 11,
  },

  highlightRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    gap: 11,
  },
  highlightIcon: {
    width: 27,
    height: 27,
    borderRadius: 14,
    backgroundColor: "#E5F4EC",
    alignItems: "center",
    justifyContent: "center",
  },
  highlightText: {
    flex: 1,
    fontFamily: "Federant",
    color: COLORS.primary,
    fontSize: 12,
    lineHeight: 19,
  },

  galleryHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  galleryCount: {
    fontFamily: "Federant",
    color: COLORS.secondary,
    fontSize: 10,
  },
  galleryList: { gap: 12, paddingTop: 5 },
  galleryImage: {
    width: width * 0.65,
    height: 165,
    borderRadius: 17,
    backgroundColor: "#DCE7E4",
  },

  timeline: { marginTop: 8 },
  timelineRow: {
    flexDirection: "row",
    minHeight: 100,
  },
  timelineTrack: {
    width: 31,
    alignItems: "center",
  },
  timelineDot: {
    width: 22,
    height: 22,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.secondary,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.background,
    zIndex: 2,
  },
  timelineDotInner: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: COLORS.accent,
  },
  timelineLine: {
    width: 1.5,
    flex: 1,
    backgroundColor: "#B8D5CC",
    marginVertical: 2,
  },
  timelineContent: {
    flex: 1,
    paddingLeft: 12,
    paddingBottom: 22,
  },
  timelineTime: {
    fontFamily: "Federant",
    color: COLORS.secondary,
    fontSize: 10,
    letterSpacing: 0.6,
  },
  timelineTitle: {
    fontFamily: "Federant",
    color: COLORS.primary,
    fontSize: 15,
    marginTop: 5,
  },
  timelineDescription: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 5,
  },

  closingCard: {
    padding: 21,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    marginBottom: 10,
    alignItems: "flex-start",
  },
  closingTitle: {
    fontFamily: "Federant",
    fontSize: 20,
    color: COLORS.white,
    marginTop: 12,
  },
  closingText: {
    fontFamily: "Federant",
    color: "#D8E6E3",
    fontSize: 11,
    lineHeight: 19,
    marginTop: 8,
  },

  bottomBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingTop: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#E8EFEC",
  },
  priceBlock: { flex: 1 },
  priceLabel: {
    fontFamily: "Federant",
    fontSize: 9,
    letterSpacing: 1,
    color: COLORS.muted,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 4,
  },
  priceValue: {
    fontFamily: "Federant",
    fontSize: 18,
    color: COLORS.primary,
  },
  originalPrice: {
    fontFamily: "Federant",
    fontSize: 11,
    color: COLORS.muted,
    textDecorationLine: "line-through",
  },
  bookButton: {
    minHeight: 49,
    paddingHorizontal: 18,
    borderRadius: 25,
    backgroundColor: COLORS.accent,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },
  bookButtonText: {
    fontFamily: "Federant",
    fontSize: 12,
    color: COLORS.primary,
  },

  notFound: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
  },
  notFoundTitle: {
    fontFamily: "Federant",
    fontSize: 22,
    color: COLORS.primary,
    marginTop: 15,
  },
  notFoundText: {
    fontFamily: "Federant",
    fontSize: 12,
    color: COLORS.muted,
    textAlign: "center",
    lineHeight: 20,
    marginTop: 8,
  },
  backButton: {
    marginTop: 20,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 25,
  },
  backButtonText: {
    fontFamily: "Federant",
    color: COLORS.white,
    fontSize: 12,
  },
});
