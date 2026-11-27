
import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

const COLORS = {
  primary: "#073B4C",
  secondary: "#0B777C",
  gold: "#D9B86C",
  background: "#F5F8F7",
  white: "#FFFFFF",
  text: "#173D46",
  muted: "#7C9295",
  border: "#E5ECEA",
};

const FONT = "Federant";

const features = [
  {
    icon: "compass-outline" as const,
    title: "Discover New Places",
    description: "Explore beautiful destinations and find your next adventure.",
  },
  {
    icon: "ticket-outline" as const,
    title: "Easy Travel Booking",
    description: "Plan your journeys and keep your travel bookings together.",
  },
  {
    icon: "gift-outline" as const,
    title: "Travel Rewards",
    description: "Earn reward points and enjoy exciting travel offers.",
  },
  {
    icon: "headset-outline" as const,
    title: "Travel Support",
    description: "Get help whenever you need assistance with your journey.",
  },
];

export default function AboutScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="dark-content"/>

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.75}
        >
          <Ionicons name="arrow-back" size={22} color={COLORS.primary} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>About This App</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Brand hero */}
        <LinearGradient
          colors={[COLORS.primary, COLORS.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >
          <View style={styles.logoCircle}>
            <Ionicons name="navigate" size={35} color={COLORS.gold} />
          </View>

          <Text style={styles.brandName}>Pothik</Text>
          <Text style={styles.tagline}>Every journey has a story.</Text>

          <View style={styles.heroDivider} />

          <Text style={styles.heroDescription}>
            Your companion for discovering places, planning journeys and
            creating memories along the way.
          </Text>

          <View style={styles.versionBadge}>
            <Text style={styles.versionBadgeText}>VERSION 1.0.0</Text>
          </View>

          <View style={styles.decorCircleOne} />
          <View style={styles.decorCircleTwo} />
        </LinearGradient>

        {/* Our story */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Story</Text>

          <View style={styles.storyCard}>
            <View style={styles.storyIcon}>
              <Ionicons
                name="earth-outline"
                size={25}
                color={COLORS.secondary}
              />
            </View>

            <Text style={styles.storyTitle}>Travel beyond the ordinary</Text>

            <Text style={styles.bodyText}>
              Pothik is designed to make travel planning simpler and more
              enjoyable. From discovering new destinations to managing your
              bookings and rewards, we bring your travel experience together
              in one place.
            </Text>

            <Text style={styles.bodyText}>
              Whether it is a weekend escape or a journey you've been dreaming
              about, we're here to make every step a little easier.
            </Text>
          </View>
        </View>

        {/* Features */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What You Can Do</Text>
          <Text style={styles.sectionSubtitle}>
            Everything you need for a better travel experience.
          </Text>

          <View style={styles.featuresCard}>
            {features.map((feature, index) => (
              <View
                key={feature.title}
                style={[
                  styles.featureRow,
                  index !== features.length - 1 && styles.featureBorder,
                ]}
              >
                <View style={styles.featureIcon}>
                  <Ionicons
                    name={feature.icon}
                    size={23}
                    color={COLORS.secondary}
                  />
                </View>

                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>{feature.title}</Text>
                  <Text style={styles.featureDescription}>
                    {feature.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* App information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Information</Text>

          <View style={styles.infoCard}>
            <InfoRow label="App Name" value="Pothik" />
            <InfoRow label="Version" value="1.0.0" />
            <InfoRow label="Platform" value="Android & iOS" />
            <InfoRow label="Made With" value="For travellers, everywhere" />
          </View>
        </View>

        {/* Closing */}
        <View style={styles.footerCard}>
          <Ionicons name="heart" size={22} color={COLORS.gold} />
          <Text style={styles.footerTitle}>Thank you for choosing Pothik</Text>
          <Text style={styles.footerText}>
            Here's to new destinations, unforgettable experiences and many
            more journeys ahead.
          </Text>
        </View>

        <Text style={styles.copyright}>
          © {new Date().getFullYear()} Pothik. All rights reserved.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    height: 58,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  headerTitle: {
    fontFamily: FONT,
    fontSize: 21,
    color: COLORS.primary,
  },
  headerSpacer: {
    width: 42,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 150,
  },
  heroCard: {
    borderRadius: 25,
    padding: 25,
    alignItems: "center",
    overflow: "hidden",
    position: "relative",
  },
  logoCircle: {
    width: 72,
    height: 72,
    borderRadius: 25,
    backgroundColor: "rgba(255,255,255,0.13)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  brandName: {
    fontFamily: FONT,
    fontSize: 39,
    color: COLORS.white,
    letterSpacing: 1,
  },
  tagline: {
    fontFamily: FONT,
    fontSize: 15,
    color: COLORS.gold,
    marginTop: 2,
  },
  heroDivider: {
    width: 48,
    height: 2,
    backgroundColor: COLORS.gold,
    marginVertical: 19,
    borderRadius: 2,
  },
  heroDescription: {
    fontFamily: FONT,
    fontSize: 15,
    color: "rgba(255,255,255,0.88)",
    textAlign: "center",
    lineHeight: 24,
    maxWidth: 280,
  },
  versionBadge: {
    marginTop: 20,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.14)",
  },
  versionBadgeText: {
    fontFamily: FONT,
    fontSize: 11,
    letterSpacing: 1.2,
    color: COLORS.gold,
  },
  decorCircleOne: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    top: -85,
    right: -50,
  },
  decorCircleTwo: {
    position: "absolute",
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    bottom: -65,
    left: -35,
  },
  section: {
    marginTop: 28,
  },
  sectionTitle: {
    fontFamily: FONT,
    fontSize: 21,
    color: COLORS.primary,
    marginBottom: 13,
  },
  sectionSubtitle: {
    fontFamily: FONT,
    fontSize: 14,
    color: COLORS.muted,
    marginTop: -7,
    marginBottom: 14,
  },
  storyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 21,
    padding: 19,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  storyIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: "#EAF4F2",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  storyTitle: {
    fontFamily: FONT,
    fontSize: 18,
    color: COLORS.primary,
    marginBottom: 10,
  },
  bodyText: {
    fontFamily: FONT,
    fontSize: 14,
    color: "#647B7D",
    lineHeight: 23,
    marginBottom: 10,
  },
  featuresCard: {
    backgroundColor: COLORS.white,
    borderRadius: 21,
    paddingHorizontal: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 17,
  },
  featureBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  featureIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    backgroundColor: "#EAF4F2",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontFamily: FONT,
    fontSize: 16,
    color: COLORS.primary,
    marginBottom: 4,
  },
  featureDescription: {
    fontFamily: FONT,
    fontSize: 13,
    color: COLORS.muted,
    lineHeight: 20,
  },
  infoCard: {
    backgroundColor: COLORS.white,
    borderRadius: 21,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  infoLabel: {
    fontFamily: FONT,
    fontSize: 14,
    color: COLORS.muted,
  },
  infoValue: {
    fontFamily: FONT,
    fontSize: 14,
    color: COLORS.primary,
    textAlign: "right",
    flexShrink: 1,
    marginLeft: 12,
  },
  footerCard: {
    marginTop: 26,
    backgroundColor: COLORS.primary,
    borderRadius: 21,
    padding: 22,
    alignItems: "center",
  },
  footerTitle: {
    fontFamily: FONT,
    fontSize: 18,
    color: COLORS.white,
    textAlign: "center",
    marginTop: 11,
  },
  footerText: {
    fontFamily: FONT,
    fontSize: 13,
    color: "rgba(255,255,255,0.75)",
    textAlign: "center",
    lineHeight: 21,
    marginTop: 8,
  },
  copyright: {
    fontFamily: FONT,
    fontSize: 12,
    color: COLORS.muted,
    textAlign: "center",
    marginTop: 20,
  },
});
