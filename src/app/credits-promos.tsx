
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  Alert,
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

type Transaction = {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  amount: string;
  type: "earned" | "used";
};

const transactions: Transaction[] = [
  // Connect your real credits transaction API here.
];

const offers = [
  {
    id: "1",
    code: "WELCOME10",
    title: "A little something for your first trip",
    description: "Enjoy 10% off on your next eligible booking.",
    icon: "gift-outline" as const,
    accent: "#EAF3EF",
  },
  {
    id: "2",
    code: "TRAVELMORE",
    title: "More journeys, more savings",
    description: "Special savings on selected travel experiences.",
    icon: "airplane-outline" as const,
    accent: "#FFF6E6",
  },
];

export default function CreditsPromosScreen() {
  const [activeTab, setActiveTab] = useState<"Credits" | "Promos">("Credits");
  const [promoCode, setPromoCode] = useState("");

  // Replace with values from the logged-in user's account.
  const travelCredits = 0;
  const rewardPoints = 2450;

  const applyPromo = () => {
    if (!promoCode.trim()) {
      Alert.alert("Enter a promo code", "Please enter a promo code first.");
      return;
    }

    Alert.alert(
      "Promo code",
      "Connect your promo validation API to check this code."
    );
  };

  const copyPromo = (code: string) => {
    // Connect Clipboard API if you want one-tap copying.
    Alert.alert("Promo Code", `${code} — connect clipboard functionality to copy.`);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={21} color={COLORS.primary} />
          </Pressable>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Credits & Promos</Text>
            <Text style={styles.headerSubtitle}>
              Every journey comes with little rewards
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons name="gift-outline" size={23} color={COLORS.secondary} />
          </View>
        </View>

        {/* Balance card */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceTop}>
            <View>
              <Text style={styles.balanceEyebrow}>YOUR TRAVEL WALLET</Text>
              <Text style={styles.balanceTitle}>A little more to explore.</Text>
            </View>
            <View style={styles.walletIcon}>
              <Ionicons name="wallet-outline" size={25} color={COLORS.gold} />
            </View>
          </View>

          <View style={styles.balanceRow}>
            <View style={styles.balanceItem}>
              <Text style={styles.balanceLabel}>AVAILABLE CREDITS</Text>
              <Text style={styles.balanceValue}>
                ₹{travelCredits.toLocaleString("en-IN")}
              </Text>
              <Text style={styles.balanceHint}>Travel wallet balance</Text>
            </View>

            <View style={styles.balanceDivider} />

            <View style={styles.balanceItem}>
              <Text style={styles.balanceLabel}>REWARD POINTS</Text>
              <Text style={styles.balanceValue}>
                {rewardPoints.toLocaleString("en-IN")}
              </Text>
              <Text style={styles.balanceHint}>Pothik points</Text>
            </View>
          </View>

          <View style={styles.balanceBottom}>
            <Ionicons
              name="shield-checkmark-outline"
              size={14}
              color="#D2E7E1"
            />
            <Text style={styles.balanceFooter}>
              Your rewards, all in one place.
            </Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          <Pressable
            onPress={() => setActiveTab("Credits")}
            style={[
              styles.tab,
              activeTab === "Credits" && styles.activeTab,
            ]}
          >
            <Ionicons
              name="wallet-outline"
              size={16}
              color={activeTab === "Credits" ? COLORS.white : COLORS.muted}
            />
            <Text
              style={[
                styles.tabText,
                activeTab === "Credits" && styles.activeTabText,
              ]}
            >
              Credits
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab("Promos")}
            style={[
              styles.tab,
              activeTab === "Promos" && styles.activeTab,
            ]}
          >
            <Ionicons
              name="pricetag-outline"
              size={16}
              color={activeTab === "Promos" ? COLORS.white : COLORS.muted}
            />
            <Text
              style={[
                styles.tabText,
                activeTab === "Promos" && styles.activeTabText,
              ]}
            >
              Promos & Offers
            </Text>
          </Pressable>
        </View>

        {activeTab === "Credits" ? (
          <>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>Credit Activity</Text>
                <Text style={styles.sectionSubtitle}>
                  Follow your wallet transactions
                </Text>
              </View>
              <Ionicons
                name="receipt-outline"
                size={22}
                color={COLORS.secondary}
              />
            </View>

            {transactions.length > 0 ? (
              <View style={styles.transactionCard}>
                {transactions.map((item, index) => (
                  <React.Fragment key={item.id}>
                    <View style={styles.transactionItem}>
                      <View style={styles.transactionIcon}>
                        <Ionicons
                          name={
                            item.type === "earned"
                              ? "arrow-down-outline"
                              : "arrow-up-outline"
                          }
                          size={19}
                          color={
                            item.type === "earned"
                              ? COLORS.secondary
                              : "#C77A62"
                          }
                        />
                      </View>

                      <View style={styles.transactionText}>
                        <Text style={styles.transactionTitle}>
                          {item.title}
                        </Text>
                        <Text style={styles.transactionSubtitle}>
                          {item.subtitle}
                        </Text>
                        <Text style={styles.transactionDate}>
                          {item.date}
                        </Text>
                      </View>

                      <Text
                        style={[
                          styles.transactionAmount,
                          item.type === "used" && styles.usedAmount,
                        ]}
                      >
                        {item.type === "earned" ? "+" : "-"}₹{item.amount}
                      </Text>
                    </View>

                    {index !== transactions.length - 1 && (
                      <View style={styles.divider} />
                    )}
                  </React.Fragment>
                ))}
              </View>
            ) : (
              <View style={styles.emptyCard}>
                <View style={styles.emptyIcon}>
                  <Ionicons
                    name="receipt-outline"
                    size={36}
                    color={COLORS.secondary}
                  />
                </View>
                <Text style={styles.emptyTitle}>No credit activity yet</Text>
                <Text style={styles.emptyDescription}>
                  Your earned and redeemed travel credits will appear here
                  whenever you make a transaction.
                </Text>
              </View>
            )}
          </>
        ) : (
          <>
            {/* Apply promo */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Have a Promo Code?</Text>
              <Text style={styles.sectionSubtitle}>
                Enter your code to discover your savings
              </Text>
            </View>

            <View style={styles.promoInputCard}>
              <View style={styles.promoInputWrap}>
                <Ionicons
                  name="pricetag-outline"
                  size={19}
                  color={COLORS.secondary}
                />
                <TextInput
                  value={promoCode}
                  onChangeText={setPromoCode}
                  placeholder="Enter promo code"
                  placeholderTextColor="#AAB7B8"
                  autoCapitalize="characters"
                  style={styles.promoInput}
                />
              </View>

              <Pressable onPress={applyPromo} style={styles.applyButton}>
                <Text style={styles.applyButtonText}>Apply</Text>
              </Pressable>
            </View>

            {/* Offers */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Offers for You</Text>
              <Text style={styles.sectionSubtitle}>
                Make your next journey even more special
              </Text>
            </View>

            <View style={styles.offerList}>
              {offers.map((offer) => (
                <View key={offer.id} style={styles.offerCard}>
                  <View
                    style={[
                      styles.offerIcon,
                      { backgroundColor: offer.accent },
                    ]}
                  >
                    <Ionicons
                      name={offer.icon}
                      size={25}
                      color={COLORS.secondary}
                    />
                  </View>

                  <View style={styles.offerContent}>
                    <Text style={styles.offerTitle}>{offer.title}</Text>
                    <Text style={styles.offerDescription}>
                      {offer.description}
                    </Text>

                    <Pressable
                      onPress={() => copyPromo(offer.code)}
                      style={styles.codeButton}
                    >
                      <Text style={styles.codeText}>{offer.code}</Text>
                      <Ionicons
                        name="copy-outline"
                        size={13}
                        color={COLORS.secondary}
                      />
                    </Pressable>
                  </View>
                </View>
              ))}
            </View>
          </>
        )}

        <View style={styles.footer}>
          <Ionicons
            name="sparkles-outline"
            size={15}
            color={COLORS.gold}
          />
          <Text style={styles.footerText}>
            More journeys. More memories. More rewards.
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
    fontSize: 21,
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

  balanceCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 22,
    padding: 20,
    marginBottom: 24,
    overflow: "hidden",
  },
  balanceTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  balanceEyebrow: {
    fontFamily: "Federant",
    color: COLORS.gold,
    fontSize: 9,
    letterSpacing: 1.5,
  },
  balanceTitle: {
    fontFamily: "Federant",
    color: COLORS.white,
    fontSize: 16,
    marginTop: 6,
  },
  walletIcon: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  balanceRow: {
    flexDirection: "row",
  },
  balanceItem: {
    flex: 1,
  },
  balanceLabel: {
    fontFamily: "Federant",
    color: "#BFD8D1",
    fontSize: 8,
    letterSpacing: 0.8,
  },
  balanceValue: {
    fontFamily: "Federant",
    color: COLORS.white,
    fontSize: 25,
    marginTop: 7,
  },
  balanceHint: {
    fontFamily: "Federant",
    color: "#BFD8D1",
    fontSize: 9,
    marginTop: 4,
  },
  balanceDivider: {
    width: 1,
    backgroundColor: "rgba(255,255,255,0.2)",
    marginHorizontal: 16,
  },
  balanceBottom: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.16)",
    paddingTop: 13,
    marginTop: 20,
  },
  balanceFooter: {
    fontFamily: "Federant",
    color: "#D0E4DF",
    fontSize: 9,
  },

  tabs: {
    flexDirection: "row",
    backgroundColor: "#E9F0EE",
    borderRadius: 14,
    padding: 4,
    marginBottom: 25,
  },
  tab: {
    flex: 1,
    minHeight: 43,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    borderRadius: 11,
  },
  activeTab: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 11,
  },
  activeTabText: {
    color: COLORS.white,
  },

  sectionHeader: {
    marginBottom: 14,
  },
  sectionTitle: {
    fontFamily: "Federant",
    color: COLORS.primary,
    fontSize: 18,
  },
  sectionSubtitle: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 4,
  },

  transactionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  transactionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
  },
  transactionIcon: {
    width: 41,
    height: 41,
    borderRadius: 14,
    backgroundColor: "#EAF3F1",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  transactionText: {
    flex: 1,
  },
  transactionTitle: {
    fontFamily: "Federant",
    color: COLORS.text,
    fontSize: 12,
  },
  transactionSubtitle: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 9,
    marginTop: 4,
  },
  transactionDate: {
    fontFamily: "Federant",
    color: "#AAB6B7",
    fontSize: 8,
    marginTop: 5,
  },
  transactionAmount: {
    fontFamily: "Federant",
    color: COLORS.secondary,
    fontSize: 13,
  },
  usedAmount: {
    color: "#C77A62",
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginLeft: 53,
  },

  emptyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    padding: 25,
  },
  emptyIcon: {
    width: 75,
    height: 75,
    borderRadius: 26,
    backgroundColor: "#EAF3F1",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  emptyTitle: {
    fontFamily: "Federant",
    color: COLORS.primary,
    fontSize: 17,
  },
  emptyDescription: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 10,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 9,
  },

  promoInputCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 8,
    marginBottom: 27,
  },
  promoInputWrap: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 9,
  },
  promoInput: {
    flex: 1,
    fontFamily: "Federant",
    color: COLORS.text,
    fontSize: 11,
    paddingVertical: 9,
  },
  applyButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 11,
    paddingHorizontal: 19,
    paddingVertical: 12,
  },
  applyButtonText: {
    fontFamily: "Federant",
    color: COLORS.white,
    fontSize: 11,
  },

  offerList: {
    gap: 13,
  },
  offerCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: COLORS.white,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
  },
  offerIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },
  offerContent: {
    flex: 1,
  },
  offerTitle: {
    fontFamily: "Federant",
    color: COLORS.primary,
    fontSize: 13,
  },
  offerDescription: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 9,
    lineHeight: 16,
    marginTop: 5,
  },
  codeButton: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#EAF3F1",
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 7,
    marginTop: 11,
  },
  codeText: {
    fontFamily: "Federant",
    color: COLORS.secondary,
    fontSize: 10,
    letterSpacing: 0.8,
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginTop: 25,
  },
  footerText: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 9,
  },
});
