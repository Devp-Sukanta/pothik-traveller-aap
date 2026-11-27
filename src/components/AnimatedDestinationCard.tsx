
import React, { useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import Animated, {
  FadeInDown,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

const AnimatedTouchable =
  Animated.createAnimatedComponent(TouchableOpacity);

const COLORS = {
  primary: "#073B4C",
  accent: "#D9B86C",
  white: "#FFFFFF",
};

type Props = {
  item: {
    id: string;
    name: string;
    location: string;
    rating: string | number;
    heroImage: string;
  };
  index: number;
  onPress: () => void;
};

export default function AnimatedDestinationCard({
  item,
  index,
  onPress,
}: Props) {
  const scale = useSharedValue(1);
  const imageScale = useSharedValue(1);

  useEffect(() => {
    imageScale.value = withTiming(1.06, {
      duration: 5000,
    });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const imageStyle = useAnimatedStyle(() => ({
    transform: [{ scale: imageScale.value }],
  }));

  return (
    <AnimatedTouchable
      entering={FadeInDown.delay(index * 110)
        .springify()
        .damping(16)}
      activeOpacity={1}
      style={[styles.card, animatedStyle]}
      onPressIn={() => {
        scale.value = withSpring(0.96);
      }}
      onPressOut={() => {
        scale.value = withSpring(1);
      }}
      onPress={onPress}
    >
      <View style={styles.imageContainer}>
        <Animated.Image
          source={{ uri: item.heroImage }}
          style={[styles.image, imageStyle]}
          resizeMode="cover"
        />

        <LinearGradient
          colors={[
            "transparent",
            "rgba(7,59,76,0.88)",
          ]}
          style={StyleSheet.absoluteFill}
        />

        <View style={styles.rating}>
          <Ionicons
            name="star"
            size={12}
            color={COLORS.accent}
          />
          <Text style={styles.ratingText}>
            {item.rating}
          </Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.name}>
            {item.name}
          </Text>

          <Text style={styles.location}>
            {item.location}
          </Text>
        </View>
      </View>
    </AnimatedTouchable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 155,
    height: 195,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: COLORS.primary,
  },

  imageContainer: {
    flex: 1,
    overflow: "hidden",
  },

  image: {
    ...StyleSheet.absoluteFill,
    width: "100%",
    height: "100%",
  },

  rating: {
    position: "absolute",
    top: 11,
    right: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(7,59,76,0.75)",
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },

  ratingText: {
    fontFamily: "Federant",
    fontSize: 10,
    color: COLORS.white,
  },

  info: {
    position: "absolute",
    bottom: 14,
    left: 12,
    right: 8,
  },

  name: {
    fontFamily: "Federant",
    fontSize: 15,
    color: COLORS.white,
  },

  location: {
    fontFamily: "Federant",
    fontSize: 10,
    color: "rgba(255,255,255,0.85)",
    marginTop: 5,
  },
});
