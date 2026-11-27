
import React, { useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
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

const categories = [
  { name: "All Package", icon: "grid-outline" as const },
  { name: "Flight Package", icon: "airplane-outline" as const },
  { name: "Hotel Package", icon: "bed-outline" as const },
  { name: "Adventure", icon: "compass-outline" as const },
];

const bottomTabs = [
  { name: "Explore", icon: "compass-outline" as const, activeIcon: "compass" as const, route: "/(tabs)" },
  { name: "Trip Plan", icon: "calendar-outline" as const, activeIcon: "calendar" as const, route: "/(tabs)/trip-plan" },
  { name: "My trip", icon: "add" as const, activeIcon: "add" as const, route: "/(tabs)/my-trip" },
  { name: "Favorite", icon: "heart-outline" as const, activeIcon: "heart" as const, route: "/(tabs)/favorites" },
  { name: "Message", icon: "chatbubble-outline" as const, activeIcon: "chatbubble" as const, route: "/(tabs)/messages" },
];

type Tour = (typeof tours)[number];

function AnimatedDestinationCard({
  item,
  index,
  onPress,
}: {
  item: Tour;
  index: number;
  onPress: (rect: { x: number; y: number; width: number; height: number }) => void;
}) {
  const scale = useSharedValue(1);
  const imageRef = useRef<React.ElementRef<typeof View>>(null);

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 100).springify().damping(17)}
      style={[styles.destinationCard, cardStyle]}
    >
      <TouchableOpacity
        activeOpacity={0.95}
        style={StyleSheet.absoluteFill}
        onPress={() => {
          imageRef.current?.measureInWindow((x, y, measuredWidth, measuredHeight) => {
            onPress({ x, y, width: measuredWidth, height: measuredHeight });
          });
        }}
        onPressIn={() => {
          scale.value = withSpring(0.96);
        }}
        onPressOut={() => {
          scale.value = withSpring(1);
        }}
      >
        <View ref={imageRef} collapsable={false} style={StyleSheet.absoluteFill}>
          <Animated.Image
            source={{ uri: item.heroImage }}
            style={styles.destinationImage}
            resizeMode="cover"
          />
        </View>

        <LinearGradient
          colors={["transparent", "rgba(7,59,76,0.9)"]}
          locations={[0.25, 1]}
          style={styles.imageGradient}
        />

        <View style={styles.ratingBadge}>
          <Ionicons name="star" size={12} color={COLORS.accent} />
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>

        <View style={styles.destinationInfo}>
          <Text numberOfLines={1} style={styles.destinationName}>
            {item.name}
          </Text>
          <Text numberOfLines={1} style={styles.destinationLocation}>
            {item.location}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

function PopularTourCard({
  item,
  index,
  isFavorite,
  onFavorite,
  onPress,
}: {
  item: Tour;
  index: number;
  isFavorite: boolean;
  onFavorite: () => void;
  onPress: (rect: { x: number; y: number; width: number; height: number }) => void;
}) {
  const imageRef = useRef<React.ElementRef<typeof View>>(null);
  const heartScale = useSharedValue(1);

  const heartStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  const animateFavorite = () => {
    heartScale.value = withSequence(
      withSpring(1.35),
      withSpring(1)
    );
    onFavorite();
  };

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 130).springify().damping(17)}
      style={styles.popularCard}
    >
      <TouchableOpacity
        activeOpacity={0.95}
        style={StyleSheet.absoluteFill}
        onPress={() => {
          imageRef.current?.measureInWindow((x, y, measuredWidth, measuredHeight) => {
            onPress({ x, y, width: measuredWidth, height: measuredHeight });
          });
        }}
      >
        <View ref={imageRef} collapsable={false} style={StyleSheet.absoluteFill}>
          <Image
            source={{ uri: item.heroImage }}
            style={styles.popularImage}
            resizeMode="cover"
          />
        </View>
        <LinearGradient
          colors={["transparent", "rgba(7,59,76,0.9)"]}
          style={styles.popularGradient}
        />

        <View style={styles.popularRating}>
          <Ionicons name="star" size={13} color={COLORS.accent} />
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.favoriteButton}
          onPress={animateFavorite}
        >
          <Animated.View style={heartStyle}>
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={21}
              color={isFavorite ? "#FF7373" : COLORS.white}
            />
          </Animated.View>
        </TouchableOpacity>

        <View style={styles.popularInfo}>
          <Text numberOfLines={1} style={styles.popularName}>
            {item.name}
          </Text>
          <Text numberOfLines={2} style={styles.popularDescription}>
            {item.description || "Discover the beauty of this destination."}
          </Text>
        </View>

        <View style={styles.popularArrow}>
          <Ionicons name="arrow-up-outline" size={19} color={COLORS.primary} />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [selectedCategory, setSelectedCategory] = useState("All Package");
  const [activeTab, setActiveTab] = useState("Explore");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);

  const filteredTours = useMemo(() => {
    const query = search.trim().toLowerCase();

    return tours.filter((tour) => {
      const matchesSearch =
        !query ||
        tour.name.toLowerCase().includes(query) ||
        tour.location.toLowerCase().includes(query) ||
        (tour.description ?? "").toLowerCase().includes(query);

      // These category fields are optional. Add the matching field
      // to your tour objects if you want category filtering.
      const data = tour as Tour & {
        category?: string;
        packageType?: string;
        type?: string;
      };

      const tourCategory = (
        data.category ||
        data.packageType ||
        data.type ||
        ""
      ).toLowerCase();

      const matchesCategory =
        selectedCategory === "All Package" ||
        (selectedCategory === "Adventure" &&
          tourCategory.includes("adventure")) ||
        (selectedCategory === "Flight Package" &&
          tourCategory.includes("flight")) ||
        (selectedCategory === "Hotel Package" &&
          tourCategory.includes("hotel"));

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  const popularDestinations = filteredTours.slice(0, 2);

  const openTourDetails = (
    id: string,
    rect?: { x: number; y: number; width: number; height: number }
  ) => {
    router.push({
      pathname: "/tourprogram/[tourid]",
      params: {
        tourid: id,
        ...(rect
          ? {
              fromX: String(rect.x),
              fromY: String(rect.y),
              fromWidth: String(rect.width),
              fromHeight: String(rect.height),
            }
          : {}),
      },
    });
  };

  const toggleFavorite = (id: string) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((value) => value !== id)
        : [...previous, id]
    );
  };

  const navigateTab = (tab: (typeof bottomTabs)[number]) => {
    setActiveTab(tab.name);
    if (tab.name !== "Explore") {
      router.push(tab.route as any);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingBottom: 110 + insets.bottom,
        }}
      >
        <Animated.View
          entering={FadeInDown.duration(650)}
          style={styles.header}
        >
          <View>
            <Text style={styles.heading}>
              Find your{"\n"}favorite place
            </Text>
            <View style={styles.brandRow}>
              <View style={styles.brandLine} />
              <Text style={styles.brandText}>POTHIK TRAVEL</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.notificationButton}
            onPress={() => router.push("/(tabs)/messages" as any)}
          >
            <Ionicons
              name="notifications-outline"
              size={22}
              color={COLORS.primary}
            />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(100).duration(650)}
          style={styles.searchContainer}
        >
          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={20} color={COLORS.muted} />
            <TextInput
              placeholder="Search destination, place..."
              placeholderTextColor={COLORS.muted}
              value={search}
              onChangeText={setSearch}
              style={styles.searchInput}
              returnKeyType="search"
              autoCapitalize="none"
            />
            {!!search && (
              <TouchableOpacity onPress={() => setSearch("")}>
                <Ionicons name="close-circle" size={18} color={COLORS.muted} />
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => {
              setSelectedCategory("All Package");
              setSearch("");
            }}
          >
            <Ionicons name="options-outline" size={22} color={COLORS.white} />
          </TouchableOpacity>
        </Animated.View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContainer}
        >
          {categories.map((category, index) => {
            const selected = selectedCategory === category.name;

            return (
              <Animated.View
                key={category.name}
                entering={FadeInDown.delay(150 + index * 70)}
              >
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setSelectedCategory(category.name)}
                  style={[
                    styles.categoryButton,
                    selected && styles.selectedCategory,
                  ]}
                >
                  <Ionicons
                    name={category.icon}
                    size={16}
                    color={selected ? COLORS.primary : COLORS.muted}
                  />
                  <Text
                    style={[
                      styles.categoryText,
                      selected && styles.selectedCategoryText,
                    ]}
                  >
                    {category.name}
                  </Text>
                </TouchableOpacity>
              </Animated.View>
            );
          })}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Spend little time in nature</Text>
            <Text style={styles.sectionSubtitle}>
              Find your next peaceful escape
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              setSearch("");
              setSelectedCategory("All Package");
            }}
          >
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.destinationList}
        >
          {filteredTours.map((item, index) => (
            <AnimatedDestinationCard
              key={item.id}
              item={item}
              index={index}
              onPress={(rect) => openTourDetails(item.id, rect)}
            />
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Popular Destinations</Text>
            <Text style={styles.sectionSubtitle}>
              Explore places loved by travelers
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              setSearch("");
              setSelectedCategory("All Package");
            }}
          >
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.popularContainer}>
          {popularDestinations.map((item, index) => (
            <PopularTourCard
              key={item.id}
              item={item}
              index={index}
              isFavorite={favorites.includes(item.id)}
              onFavorite={() => toggleFavorite(item.id)}
              onPress={(rect) => openTourDetails(item.id, rect)}
            />
          ))}
        </View>

        {filteredTours.length === 0 && (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="location-outline"
              size={42}
              color={COLORS.secondary}
            />
            <Text style={styles.emptyTitle}>No destinations found</Text>
            <Text style={styles.emptyDescription}>
              Try another destination or choose a different category.
            </Text>
            <TouchableOpacity
              style={styles.clearSearchButton}
              onPress={() => {
                setSearch("");
                setSelectedCategory("All Package");
              }}
            >
              <Text style={styles.clearSearchText}>Clear Filters</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>Journey Beyond Horizons</Text>
          <View style={styles.footerLine} />
          <Text style={styles.footerText}>
            Every destination has a story waiting for you.
          </Text>
        </View>
      </ScrollView>

      <View
        style={[
          styles.bottomNavWrapper,
          { bottom: Math.max(insets.bottom, 8) },
        ]}
      >
        <View style={styles.bottomNav}>
          {bottomTabs.map((tab) => {
            const selected = activeTab === tab.name;
            const isCenter = tab.name === "My trip";

            return (
              <TouchableOpacity
                key={tab.name}
                activeOpacity={0.8}
                style={styles.navItem}
                onPress={() => navigateTab(tab)}
              >
                <View
                  style={[
                    styles.navIcon,
                    selected && !isCenter && styles.activeNavIcon,
                    isCenter && styles.addNavIcon,
                  ]}
                >
                  <Ionicons
                    name={selected ? tab.activeIcon : tab.icon}
                    size={isCenter ? 25 : 19}
                    color={
                      isCenter
                        ? COLORS.white
                        : selected
                        ? COLORS.primary
                        : "rgba(255,255,255,0.75)"
                    }
                  />
                </View>
                <Text
                  style={[
                    styles.navText,
                    selected && styles.activeNavText,
                  ]}
                >
                  {tab.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    paddingHorizontal: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heading: {
    fontFamily: "Federant",
    fontSize: 29,
    lineHeight: 39,
    color: COLORS.primary,
    letterSpacing: 0.2,
  },
  brandRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  brandLine: {
    height: 2,
    width: 24,
    backgroundColor: COLORS.accent,
    marginRight: 8,
  },
  brandText: {
    fontFamily: "Federant",
    fontSize: 10,
    letterSpacing: 2.2,
    color: COLORS.secondary,
  },
  notificationButton: {
    width: 49,
    height: 49,
    borderRadius: 25,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.08,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 3 },
  },
  notificationDot: {
    position: "absolute",
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.accent,
    top: 12,
    right: 13,
  },
  searchContainer: {
    flexDirection: "row",
    paddingHorizontal: 22,
    marginTop: 26,
    gap: 12,
  },
  searchBox: {
    flex: 1,
    height: 48,
    borderRadius: 28,
    backgroundColor: COLORS.white,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontFamily: "Federant",
    fontSize: 12,
    color: COLORS.primary,
    paddingVertical: 0,
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  categoryContainer: {
    paddingHorizontal: 22,
    paddingTop: 23,
    paddingBottom: 8,
    gap: 9,
  },
  categoryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 15,
    height: 41,
    borderRadius: 25,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: "#E9EFED",
  },
  selectedCategory: {
    backgroundColor: "#E5F4EC",
    borderColor: COLORS.secondary,
  },
  categoryText: {
    fontFamily: "Federant",
    fontSize: 11,
    color: COLORS.muted,
  },
  selectedCategoryText: { color: COLORS.primary },
  sectionHeader: {
    marginTop: 27,
    paddingHorizontal: 22,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontFamily: "Federant",
    fontSize: 18,
    color: COLORS.primary,
  },
  sectionSubtitle: {
    fontFamily: "Federant",
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 5,
  },
  viewAll: {
    fontFamily: "Federant",
    fontSize: 11,
    color: COLORS.secondary,
  },
  destinationList: { paddingHorizontal: 22, gap: 12 },
  destinationCard: {
    width: width * 0.43,
    height: 190,
    borderRadius: 19,
    overflow: "hidden",
    backgroundColor: COLORS.primary,
  },
  destinationImage: {
    ...StyleSheet.absoluteFill,
    width: "100%",
    height: "100%",
  },
  imageGradient: { ...StyleSheet.absoluteFill },
  ratingBadge: {
    position: "absolute",
    top: 10,
    right: 9,
    backgroundColor: "rgba(7,59,76,0.8)",
    borderRadius: 15,
    paddingHorizontal: 8,
    paddingVertical: 5,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontFamily: "Federant",
    color: COLORS.white,
    fontSize: 10,
  },
  destinationInfo: {
    position: "absolute",
    bottom: 13,
    left: 11,
    right: 5,
  },
  destinationName: {
    fontFamily: "Federant",
    fontSize: 14,
    color: COLORS.white,
  },
  destinationLocation: {
    fontFamily: "Federant",
    fontSize: 10,
    color: "#E3ECEC",
    marginTop: 4,
  },
  popularContainer: { paddingHorizontal: 22, gap: 14 },
  popularCard: {
    height: 195,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: COLORS.primary,
  },
  popularImage: {
    ...StyleSheet.absoluteFill,
    width: "100%",
    height: "100%",
  },
  popularGradient: { ...StyleSheet.absoluteFill },
  popularRating: {
    position: "absolute",
    top: 13,
    left: 13,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(255,255,255,0.25)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  favoriteButton: {
    position: "absolute",
    right: 13,
    top: 13,
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: "rgba(7,59,76,0.65)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  popularInfo: {
    position: "absolute",
    bottom: 18,
    left: 16,
    right: 60,
  },
  popularName: {
    fontFamily: "Federant",
    fontSize: 19,
    color: COLORS.white,
  },
  popularDescription: {
    fontFamily: "Federant",
    color: "#E7EEEE",
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },
  popularArrow: {
    position: "absolute",
    right: 15,
    bottom: 17,
    width: 35,
    height: 35,
    borderRadius: 20,
    backgroundColor: COLORS.accent,
    justifyContent: "center",
    alignItems: "center",
    transform: [{ rotate: "45deg" }],
  },
  emptyContainer: {
    alignItems: "center",
    paddingHorizontal: 30,
    paddingVertical: 45,
  },
  emptyTitle: {
    fontFamily: "Federant",
    fontSize: 19,
    color: COLORS.primary,
    marginTop: 12,
  },
  emptyDescription: {
    fontFamily: "Federant",
    fontSize: 12,
    color: COLORS.muted,
    textAlign: "center",
    marginTop: 7,
    lineHeight: 20,
  },
  clearSearchButton: {
    marginTop: 18,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 25,
  },
  clearSearchText: {
    fontFamily: "Federant",
    color: COLORS.white,
    fontSize: 12,
  },
  footer: {
    alignItems: "center",
    marginTop: 30,
    paddingHorizontal: 20,
  },
  footerTitle: {
    fontFamily: "Federant",
    fontSize: 15,
    color: COLORS.primary,
    letterSpacing: 1,
  },
  footerLine: {
    width: 35,
    height: 2,
    backgroundColor: COLORS.accent,
    marginTop: 10,
  },
  footerText: {
    fontFamily: "Federant",
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 9,
  },
  bottomNavWrapper: { position: "absolute", left: 12, right: 12 },
  bottomNav: {
    minHeight: 67,
    backgroundColor: COLORS.primary,
    borderRadius: 23,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 5,
    paddingTop: 7,
    paddingBottom: 5,
    elevation: 12,
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  navIcon: {
    width: 30,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
  },
  activeNavIcon: { backgroundColor: COLORS.accent },
  addNavIcon: {
    width: 34,
    height: 34,
    borderRadius: 18,
    backgroundColor: COLORS.secondary,
  },
  navText: {
    fontFamily: "Federant",
    fontSize: 9,
    color: "rgba(255,255,255,0.7)",
  },
  activeNavText: { color: COLORS.accent },
});
