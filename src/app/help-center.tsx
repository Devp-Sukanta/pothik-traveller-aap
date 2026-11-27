
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  Linking,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

const COLORS = {
  primary: "#073B4C",
  secondary: "#0B777C",
  gold: "#D9B86C",
  background: "#F5F8F7",
  white: "#FFFFFF",
  text: "#17343B",
  muted: "#829397",
  border: "#E8EEEE",
};

const HELP_CATEGORIES = [
  {
    title: "Booking & Reservations",
    subtitle: "Bookings, confirmations and payments",
    icon: "calendar-outline" as const,
  },
  {
    title: "Cancellations & Refunds",
    subtitle: "Cancellation policies and refund status",
    icon: "refresh-circle-outline" as const,
  },
  {
    title: "Travel Information",
    subtitle: "Itineraries, schedules and destinations",
    icon: "airplane-outline" as const,
  },
  {
    title: "Credits & Rewards",
    subtitle: "Points, wallet balance and promo codes",
    icon: "gift-outline" as const,
  },
];

const FAQS = [
  {
    question: "How can I view my travel tickets?",
    answer:
      "Open My Tickets from your profile to see your upcoming, completed and cancelled journeys. Your booking details will appear there once your booking is confirmed.",
  },
  {
    question: "How do I cancel a booking?",
    answer:
      "Open the relevant booking in My Tickets and check its cancellation options. Cancellation eligibility and charges depend on the booking terms.",
  },
  {
    question: "When will I receive my refund?",
    answer:
      "Refund timelines depend on the booking provider and original payment method. Check your booking status or contact support with your booking reference.",
  },
  {
    question: "How do Pothik reward points work?",
    answer:
      "Eligible journeys and promotional activities may earn reward points. Your available points and activity can be viewed under Track Credits & Promos.",
  },
  {
    question: "Where can I find my booking confirmation?",
    answer:
      "After a successful booking, check your booking details in My Tickets and the confirmation message or email associated with your account.",
  },
  {
    question: "How can I update my account details?",
    answer:
      "Visit Account Settings from your profile to edit your personal information and manage your account preferences.",
  },
];

export default function HelpCenterScreen() {
  const [search, setSearch] = useState("");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const filteredFaqs = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return FAQS;

    return FAQS.filter(
      (faq) =>
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query)
    );
  }, [search]);

  const contactSupport = () => {
    // Replace with your official support email address.
    const supportEmail = "support@pothik.com";
    Linking.openURL(`mailto:${supportEmail}`).catch(() => {
      // Handle unavailable email app.
    });
  };

  const contactByPhone = () => {
    // Replace with your official support phone number.
    const supportPhone = "+910000000000";
    Linking.openURL(`tel:${supportPhone}`).catch(() => {
      // Handle unavailable phone app.
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={21} color={COLORS.primary} />
          </Pressable>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Help Center</Text>
            <Text style={styles.headerSubtitle}>
              How can we make your journey easier?
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons
              name="headset-outline"
              size={23}
              color={COLORS.secondary}
            />
          </View>
        </View>

        {/* Support banner */}
        <View style={styles.heroCard}>
          <View style={styles.heroDecor} />

          <View style={styles.heroIcon}>
            <Ionicons
              name="chatbubbles-outline"
              size={28}
              color={COLORS.gold}
            />
          </View>

          <Text style={styles.heroTitle}>We're here for you.</Text>
          <Text style={styles.heroDescription}>
            Find answers, get travel assistance, and let us help you enjoy
            every moment of your journey.
          </Text>

          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={19} color={COLORS.secondary} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search for help..."
              placeholderTextColor="#AAB7B8"
              style={styles.searchInput}
              returnKeyType="search"
            />
            {search.length > 0 && (
              <Pressable onPress={() => setSearch("")}>
                <Ionicons name="close-circle" size={18} color={COLORS.muted} />
              </Pressable>
            )}
          </View>
        </View>

        {/* Categories */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Browse Help Topics</Text>
          <Text style={styles.sectionSubtitle}>
            Find help for your travel needs
          </Text>
        </View>

        <View style={styles.categoryList}>
          {HELP_CATEGORIES.map((category) => (
            <Pressable
              key={category.title}
              onPress={() => setSearch(category.title.split(" ")[0])}
              style={({ pressed }) => [
                styles.categoryCard,
                pressed && { opacity: 0.7 },
              ]}
            >
              <View style={styles.categoryIcon}>
                <Ionicons
                  name={category.icon}
                  size={21}
                  color={COLORS.secondary}
                />
              </View>

              <View style={styles.categoryText}>
                <Text style={styles.categoryTitle}>{category.title}</Text>
                <Text style={styles.categorySubtitle}>
                  {category.subtitle}
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={18}
                color="#A8B6B8"
              />
            </Pressable>
          ))}
        </View>

        {/* FAQs */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          <Text style={styles.sectionSubtitle}>
            Quick answers to common questions
          </Text>
        </View>

        <View style={styles.faqCard}>
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const originalIndex = FAQS.indexOf(faq);
              const isExpanded = expandedFaq === originalIndex;

              return (
                <View key={faq.question}>
                  <Pressable
                    onPress={() =>
                      setExpandedFaq(isExpanded ? null : originalIndex)
                    }
                    style={styles.faqQuestion}
                  >
                    <Text style={styles.faqQuestionText}>
                      {faq.question}
                    </Text>

                    <Ionicons
                      name={isExpanded ? "remove-circle" : "add-circle"}
                      size={20}
                      color={COLORS.secondary}
                    />
                  </Pressable>

                  {isExpanded && (
                    <View style={styles.faqAnswerWrap}>
                      <Text style={styles.faqAnswer}>{faq.answer}</Text>
                    </View>
                  )}

                  {originalIndex !== FAQS.length - 1 && (
                    <View style={styles.divider} />
                  )}
                </View>
              );
            })
          ) : (
            <View style={styles.noResults}>
              <Ionicons
                name="search-outline"
                size={29}
                color={COLORS.secondary}
              />
              <Text style={styles.noResultsTitle}>No answers found</Text>
              <Text style={styles.noResultsText}>
                Try another search or contact our support team.
              </Text>
            </View>
          )}
        </View>

        {/* Contact support */}
        <View style={styles.contactCard}>
          <View style={styles.contactIcon}>
            <Ionicons
              name="headset-outline"
              size={27}
              color={COLORS.gold}
            />
          </View>

          <Text style={styles.contactTitle}>Still need a hand?</Text>
          <Text style={styles.contactDescription}>
            Our support team is here to help you with your travel questions.
          </Text>

          <Pressable
            onPress={contactSupport}
            style={styles.contactButton}
          >
            <Ionicons name="mail-outline" size={17} color={COLORS.white} />
            <Text style={styles.contactButtonText}>Email Support</Text>
          </Pressable>

          <Pressable
            onPress={contactByPhone}
            style={styles.phoneButton}
          >
            <Ionicons
              name="call-outline"
              size={17}
              color={COLORS.primary}
            />
            <Text style={styles.phoneButtonText}>Call Support</Text>
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Ionicons
            name="heart"
            size={12}
            color={COLORS.gold}
          />
          <Text style={styles.footerText}>
            Travel happy. We're with you along the way.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 13,
    paddingBottom: 150,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 23,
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
  headerText: {
    flex: 1,
    marginLeft: 13,
  },
  headerTitle: {
    fontFamily: "Federant",
    color: COLORS.primary,
    fontSize: 22,
  },
  headerSubtitle: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 4,
  },
  headerIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#E5F0ED",
    alignItems: "center",
    justifyContent: "center",
  },

  heroCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 22,
    padding: 20,
    paddingBottom: 18,
    marginBottom: 27,
    overflow: "hidden",
  },
  heroDecor: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.09)",
    right: -40,
    top: -75,
  },
  heroIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  heroTitle: {
    fontFamily: "Federant",
    color: COLORS.white,
    fontSize: 21,
  },
  heroDescription: {
    fontFamily: "Federant",
    color: "#D0E4DF",
    fontSize: 10,
    lineHeight: 18,
    marginTop: 7,
    marginBottom: 17,
  },
  searchBox: {
    height: 47,
    backgroundColor: COLORS.white,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    gap: 9,
  },
  searchInput: {
    flex: 1,
    fontFamily: "Federant",
    fontSize: 11,
    color: COLORS.text,
    paddingVertical: 0,
  },

  sectionHeader: {
    marginBottom: 13,
  },
  sectionTitle: {
    fontFamily: "Federant",
    color: COLORS.primary,
    fontSize: 17,
  },
  sectionSubtitle: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 4,
  },

  categoryList: {
    gap: 10,
    marginBottom: 27,
  },
  categoryCard: {
    minHeight: 70,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 13,
    paddingVertical: 11,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#EAF3F1",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  categoryText: {
    flex: 1,
  },
  categoryTitle: {
    fontFamily: "Federant",
    color: COLORS.text,
    fontSize: 12,
  },
  categorySubtitle: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 9,
    marginTop: 4,
  },

  faqCard: {
    backgroundColor: COLORS.white,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 15,
    marginBottom: 26,
  },
  faqQuestion: {
    minHeight: 57,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingVertical: 13,
  },
  faqQuestionText: {
    flex: 1,
    fontFamily: "Federant",
    color: COLORS.text,
    fontSize: 11,
    lineHeight: 18,
  },
  faqAnswerWrap: {
    paddingBottom: 15,
    paddingRight: 15,
  },
  faqAnswer: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 10,
    lineHeight: 19,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  noResults: {
    alignItems: "center",
    padding: 25,
  },
  noResultsTitle: {
    fontFamily: "Federant",
    color: COLORS.primary,
    fontSize: 15,
    marginTop: 10,
  },
  noResultsText: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 10,
    textAlign: "center",
    marginTop: 6,
  },

  contactCard: {
    backgroundColor: COLORS.white,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 21,
    alignItems: "center",
  },
  contactIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },
  contactTitle: {
    fontFamily: "Federant",
    color: COLORS.primary,
    fontSize: 18,
  },
  contactDescription: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 10,
    lineHeight: 18,
    textAlign: "center",
    marginTop: 7,
    marginBottom: 17,
  },
  contactButton: {
    width: "100%",
    minHeight: 46,
    backgroundColor: COLORS.primary,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },
  contactButtonText: {
    fontFamily: "Federant",
    color: COLORS.white,
    fontSize: 11,
  },
  phoneButton: {
    width: "100%",
    minHeight: 45,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginTop: 9,
  },
  phoneButtonText: {
    fontFamily: "Federant",
    color: COLORS.primary,
    fontSize: 11,
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginTop: 23,
  },
  footerText: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 9,
  },
});
