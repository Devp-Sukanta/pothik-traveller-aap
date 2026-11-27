
import React from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Pressable,
    Alert,
    StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

// Pothik theme
const COLORS = {
    primary: "#073B4C",
    secondary: "#0B777C",
    gold: "#D9B86C",
    background: "#F5F8F7",
    white: "#FFFFFF",
    text: "#17343B",
    muted: "#829397",
    border: "#E8EEEE",
    danger: "#D95C5C",
};

const MENU_ITEMS = [
    {
        title: "My Tickets",
        subtitle: "Your bookings and travel details",
        icon: "ticket-outline",
        route: "/tickets",
    },
    {
        title: "Account Settings",
        subtitle: "Manage your personal information",
        icon: "person-circle-outline",
        route: "/account-settings",
    },
    {
        title: "Saved Travellers",
        subtitle: "Manage your travel companions",
        icon: "people-outline",
        route: "/saved-travellers",
    },
    {
        title: "Track Credits & Promos",
        subtitle: "Your credits, rewards and offers",
        icon: "gift-outline",
        route: "/credits-promos",
    },
    {
        title: "Help Center",
        subtitle: "We're here to help you",
        icon: "help-circle-outline",
        route: "/help-center",
    },
    {
        title: "About This App",
        subtitle: "Discover more about Pothik",
        icon: "information-circle-outline",
        route: "/about",
    },
] as const;

export default function ProfileScreen() {
    const rewardPoints = 2450;

    const handleMenuPress = (route: string) => {
        // Change these paths if your app uses different route names.
        router.push(route as never);
    };

    const handleLogout = () => {
        Alert.alert(
            "Logout",
            "Are you sure you want to log out of Pothik?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Logout",
                    style: "destructive",
                    onPress: () => {
                        // Connect your authentication logout function here.
                        // Example: await signOut();
                    },
                },
            ]
        );
    };

    return (
        <SafeAreaView style={styles.safeArea} edges={["top"]}>
            <StatusBar barStyle="dark-content" />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.eyebrow}>YOUR JOURNEY, YOUR SPACE</Text>
                        <Text style={styles.headerTitle}>My Profile</Text>
                        <Text style={styles.headerSubtitle}>
                            Manage your Pothik account
                        </Text>
                    </View>

                    <View style={styles.avatar}>
                        <Ionicons name="person" size={27} color={COLORS.secondary} />
                    </View>
                </View>

                {/* Reward Points Card */}
                <LinearGradient
                    colors={[COLORS.primary, COLORS.secondary]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.rewardCard}
                >
                    <View style={styles.rewardDecorOne} />
                    <View style={styles.rewardDecorTwo} />

                    <View style={styles.rewardTop}>
                        <View style={styles.rewardLabelWrap}>
                            <View style={styles.rewardIcon}>
                                <Ionicons name="sparkles" size={19} color={COLORS.gold} />
                            </View>
                            <Text style={styles.rewardLabel}>YOUR REWARDS</Text>
                        </View>

                        <View style={styles.pointsBadge}>
                            <Ionicons name="star" size={12} color={COLORS.gold} />
                            <Text style={styles.pointsBadgeText}>POTHIK POINTS</Text>
                        </View>
                    </View>

                    <Text style={styles.rewardNumber}>
                        ₹{rewardPoints.toLocaleString("en-IN")}
                    </Text>
                    <Text style={styles.rewardDescription}>
                        Reward points collected
                    </Text>

                    <View style={styles.rewardDivider} />

                    <View style={styles.rewardBottom}>
                        <Text style={styles.rewardHint}>
                            Every journey brings you closer to a reward.
                        </Text>
                        <View style={styles.rewardArrow}>
                            <Ionicons name="arrow-forward" size={17} color={COLORS.primary} />
                        </View>
                    </View>
                </LinearGradient>

                {/* Menu */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Account</Text>
                    <Text style={styles.sectionCaption}>Everything in one place</Text>
                </View>

                <View style={styles.menuCard}>
                    {MENU_ITEMS.map((item, index) => (
                        <React.Fragment key={item.title}>
                            <Pressable
                                onPress={() => handleMenuPress(item.route)}
                                style={({ pressed }) => [
                                    styles.menuItem,
                                    pressed && styles.menuItemPressed,
                                ]}
                            >
                                <View style={styles.menuIconWrap}>
                                    <Ionicons
                                        name={item.icon as React.ComponentProps<
                                            typeof Ionicons
                                        >["name"]}
                                        size={21}
                                        color={COLORS.secondary}
                                    />
                                </View>

                                <View style={styles.menuTextWrap}>
                                    <Text style={styles.menuTitle}>{item.title}</Text>
                                    <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                                </View>

                                <Ionicons
                                    name="chevron-forward"
                                    size={19}
                                    color="#A8B6B8"
                                />
                            </Pressable>

                            {index !== MENU_ITEMS.length - 1 && (
                                <View style={styles.menuDivider} />
                            )}
                        </React.Fragment>
                    ))}
                </View>

                {/* Logout */}
                <Pressable
                    onPress={handleLogout}
                    style={({ pressed }) => [
                        styles.logoutButton,
                        pressed && { opacity: 0.7 },
                    ]}
                >
                    <View style={styles.logoutIcon}>
                        <Ionicons name="log-out-outline" size={21} color={COLORS.danger} />
                    </View>
                    <Text style={styles.logoutText}>Logout</Text>
                    <View style={styles.logoutSpacer} />
                    <Ionicons name="chevron-forward" size={19} color="#D7A0A0" />
                </Pressable>

                <Text style={styles.versionText}>POTHIK · VERSION 1.0.0</Text>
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
        paddingTop: 15,
        paddingBottom: 150,
    },

    // Header
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 25,
    },
    eyebrow: {
        color: COLORS.secondary,
        fontSize: 9,
        fontWeight: "800",
        marginBottom: 7,
    },
    headerTitle: {
        fontFamily: "Federant",
        color: COLORS.primary,
        fontSize: 29,
        fontWeight: "800",
    },
    headerSubtitle: {
        color: COLORS.muted,
        fontSize: 12,
        marginTop: 5,
    },
    avatar: {
        width: 51,
        height: 51,
        borderRadius: 18,
        backgroundColor: "#E1EFEC",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: "#D3E5E1",
    },

    // Rewards
    rewardCard: {
        borderRadius: 23,
        padding: 21,
        overflow: "hidden",
        marginBottom: 30,
        minHeight: 188,
    },
    rewardDecorOne: {
        position: "absolute",
        width: 155,
        height: 155,
        borderRadius: 78,
        backgroundColor: "rgba(255,255,255,0.055)",
        right: -47,
        top: -65,
    },
    rewardDecorTwo: {
        position: "absolute",
        width: 115,
        height: 115,
        borderRadius: 58,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.09)",
        right: 16,
        bottom: -70,
    },
    rewardTop: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    rewardLabelWrap: {
        flexDirection: "row",
        alignItems: "center",
        gap: 9,
    },
    rewardIcon: {
        width: 32,
        height: 32,
        borderRadius: 11,
        backgroundColor: "rgba(255,255,255,0.12)",
        alignItems: "center",
        justifyContent: "center",
    },
    rewardLabel: {
        color: "#E4F0EC",
        fontSize: 10,
        fontWeight: "800",
        letterSpacing: 1.5,
    },
    pointsBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        backgroundColor: "rgba(255,255,255,0.13)",
        paddingHorizontal: 10,
        paddingVertical: 7,
        borderRadius: 20,
    },
    pointsBadgeText: {
        color: COLORS.white,
        fontSize: 8,
        fontWeight: "800",
        letterSpacing: 0.7,
    },
    rewardNumber: {
        fontFamily: "Federant",
        color: COLORS.white,
        fontSize: 36,
    },
    rewardDescription: {
        color: "#D0E4DF",
        fontSize: 11,
        marginTop: 1,
    },
    rewardDivider: {
        height: 1,
        backgroundColor: "rgba(255,255,255,0.19)",
        marginTop: 17,
        marginBottom: 12,
    },
    rewardBottom: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    rewardHint: {
        color: "#E1EFEB",
        fontSize: 12,
        flex: 1,
        marginRight: 12,
    },
    rewardArrow: {
        width: 29,
        height: 29,
        borderRadius: 15,
        backgroundColor: COLORS.gold,
        alignItems: "center",
        justifyContent: "center",
    },

    // Section
    sectionHeader: {
        marginBottom: 13,
    },
    sectionTitle: {
        fontFamily: "Federant",
        color: COLORS.primary,
        fontSize: 18,
        fontWeight: "800",
    },
    sectionCaption: {
        color: COLORS.muted,
        fontSize: 11,
        marginTop: 4,
    },

    // Menu
    menuCard: {
        backgroundColor: COLORS.white,
        borderRadius: 20,
        paddingHorizontal: 15,
        borderWidth: 1,
        borderColor: "#EDF1EF",
        shadowColor: "#173B40",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.035,
        shadowRadius: 12,
        elevation: 2,
    },
    menuItem: {
        minHeight: 72,
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
    },
    menuItemPressed: {
        opacity: 0.65,
    },
    menuIconWrap: {
        width: 42,
        height: 42,
        borderRadius: 14,
        backgroundColor: "#EAF3F1",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 13,
    },
    menuTextWrap: {
        flex: 1,
    },
    menuTitle: {
        fontFamily: "Federant",
        color: COLORS.text,
        fontSize: 13,
        fontWeight: "700",
    },
    menuSubtitle: {
        color: COLORS.muted,
        fontSize: 10,
        marginTop: 4,
    },
    menuDivider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginLeft: 55,
    },

    // Logout
    logoutButton: {
        backgroundColor: COLORS.white,
        borderRadius: 17,
        minHeight: 61,
        marginTop: 17,
        paddingHorizontal: 15,
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#F1E8E8",
    },
    logoutIcon: {
        width: 38,
        height: 38,
        borderRadius: 13,
        backgroundColor: "#FFF0F0",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 13,
    },
    logoutText: {
        color: COLORS.danger,
        fontSize: 13,
        fontWeight: "700",
        fontFamily: "Federant",
    },
    logoutSpacer: {
        flex: 1,
    },
    versionText: {
        textAlign: "center",
        color: "#AAB6B7",
        fontSize: 8,
        fontWeight: "700",
        letterSpacing: 1.5,
        marginTop: 8,
        fontFamily: "Federant",
    },
});
