
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {  useRouter } from "expo-router";

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const router= useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.background}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
          }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
        />

        {/* Gradient overlay */}
        <LinearGradient
          colors={[
            "rgba(7,59,76,0.05)",
            "rgba(7,59,76,0.20)",
            "rgba(7,59,76,0.75)",
            "#073B4C",
            "#0B777C",
          ]}
          locations={[0, 0.25, 0.48, 0.75, 1]}
          style={StyleSheet.absoluteFill}
        />

        {/* Keep your existing topHeader and content here */}
      </View>
      {/* Gradient overlay */}
      <LinearGradient
        colors={[
          "rgba(7,59,76,0.05)",
          "rgba(7,59,76,0.20)",
          "rgba(7,59,76,0.75)",
          "#073B4C",
          "#0B777C",
        ]}
        locations={[0, 0.25, 0.48, 0.75, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Centered brand name */}
      <View
        style={[
          styles.topHeader,
          {
            paddingTop: (StatusBar.currentHeight || 0) + 35,
          },
        ]}
      >
        <Text style={styles.brand}>Pothik</Text>

        <View style={styles.subtitleContainer}>
          <Text style={styles.brandSubtitle}>
            JOURNEY BEYOND HORIZONS
          </Text>
        </View>
      </View>

      {/* Bottom content */}
      <View
        style={[
          styles.content,
          {
            paddingBottom: Math.max(insets.bottom, 20) + 24,
          },
        ]}
      >
        <Text style={styles.heading}>
          Unveil The{"\n"}Travel Wonders
        </Text>

        <Text style={styles.destination}>INDIA</Text>

        <View style={styles.decorativeLine} />

        <Text style={styles.description}>
          Take the first step into{"\n"}
          an unforgettable journey
        </Text>

        {/* Explore button */}
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.exploreButton}
          onPress={() => router.push("/(tabs)")}
        >
          <View style={styles.arrowCircle}>
            <Ionicons
              name="navigate-outline"
              size={23}
              color="#073B4C"
            />
          </View>

          <Text style={styles.buttonText}>
            Explore Now
          </Text>

          <Ionicons
            name="chevron-forward"
            size={22}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#073B4C",
  },

  background: {
    flex: 1,
    width: "100%",
    height: "100%",
    justifyContent: "space-between",
    overflow: "hidden",
  },

  topHeader: {
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
  },

  brand: {
    fontFamily: "Federant",
    fontSize: 48,
    color: "#FFFFFF",
    letterSpacing: 2,
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.25)",
    textShadowOffset: {
      width: 0,
      height: 3,
    },
    textShadowRadius: 8,
  },


  brandSubtitle: {
    marginTop: 10,
    fontFamily: "Federant",
    fontSize: 13,
    letterSpacing: 2,
    lineHeight: 20,
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "normal",

    // Improve readability over the image
    textShadowColor: "rgba(0,0,0,0.9)",
    textShadowOffset: {
      width: 0,
      height: 2,
    },
    textShadowRadius: 5,
  },


  subtitleContainer: {
    marginTop: 10,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "rgba(7,59,76,0.65)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },



  content: {
    paddingHorizontal: 28,
    alignItems: "center",
  },

  heading: {
    fontFamily: "Federant",
    fontSize: 30,
    lineHeight: 42,
    color: "#FFFFFF",
    textAlign: "center",
  },

  destination: {
    marginTop: 14,
    fontSize: 12,
    letterSpacing: 7,
    color: "#D9B86C",
    fontWeight: "600",
  },

  decorativeLine: {
    width: 42,
    height: 2,
    backgroundColor: "#D9B86C",
    marginTop: 18,
    marginBottom: 16,
    borderRadius: 2,
  },

  description: {
    fontSize: 14,
    lineHeight: 21,
    color: "rgba(255,255,255,0.85)",
    textAlign: "center",
  },

  exploreButton: {
    width: "100%",
    height: 58,
    borderRadius: 30,
    backgroundColor: "rgba(3,48,61,0.82)",
    marginTop: 26,
    paddingHorizontal: 7,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },

  arrowCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#D9B86C",
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
