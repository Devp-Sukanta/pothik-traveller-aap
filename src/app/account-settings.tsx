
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

type FieldProps = {
  label: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  keyboardType?: "default" | "email-address" | "phone-pad";
};

export default function AccountSettingsScreen() {
  // Replace these sample values with authenticated user data.
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);

    try {
      // Connect your profile update API / database here.
      // Example:
      // await updateUserProfile({ fullName, email, phone, city });

      Alert.alert(
        "Profile details",
        "Connect your profile update service to save these changes."
      );
    } catch {
      Alert.alert("Error", "Unable to save your profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handlePreference = (name: string) => {
    Alert.alert(name, "This setting will be available soon.");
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
            <Text style={styles.headerTitle}>Account Settings</Text>
            <Text style={styles.headerSubtitle}>
              Make your account feel like yours
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons
              name="settings-outline"
              size={22}
              color={COLORS.secondary}
            />
          </View>
        </View>

        {/* Profile overview */}
        <View style={styles.profileCard}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={32} color={COLORS.secondary} />
            </View>
            <View style={styles.onlineDot} />
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>
              {fullName.trim() || "Your Name"}
            </Text>
            <Text style={styles.profileEmail}>
              {email.trim() || "Add your email address"}
            </Text>
            <View style={styles.memberBadge}>
              <Ionicons name="ribbon-outline" size={12} color={COLORS.gold} />
              <Text style={styles.memberText}>POTHIK TRAVELLER</Text>
            </View>
          </View>

          <Ionicons
            name="person-circle-outline"
            size={24}
            color="#A6C4BE"
          />
        </View>

        {/* Personal information */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          <Text style={styles.sectionSubtitle}>
            Keep your details up to date
          </Text>
        </View>

        <View style={styles.formCard}>
          <ProfileField
            label="Full Name"
            icon="person-outline"
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter your full name"
          />

          <View style={styles.fieldDivider} />

          <ProfileField
            label="Email Address"
            icon="mail-outline"
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            keyboardType="email-address"
          />

          <View style={styles.fieldDivider} />

          <ProfileField
            label="Phone Number"
            icon="call-outline"
            value={phone}
            onChangeText={setPhone}
            placeholder="Enter your phone number"
            keyboardType="phone-pad"
          />

          <View style={styles.fieldDivider} />

          <ProfileField
            label="City"
            icon="location-outline"
            value={city}
            onChangeText={setCity}
            placeholder="Enter your city"
          />
        </View>

        {/* Preferences */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <Text style={styles.sectionSubtitle}>
            Personalise your travel experience
          </Text>
        </View>

        <View style={styles.preferencesCard}>
          <PreferenceItem
            icon="notifications-outline"
            title="Notifications"
            subtitle="Manage travel updates and alerts"
            onPress={() => handlePreference("Notifications")}
          />

          <View style={styles.fieldDivider} />

          <PreferenceItem
            icon="language-outline"
            title="Language"
            subtitle="Choose your preferred language"
            value="English"
            onPress={() => handlePreference("Language")}
          />

          <View style={styles.fieldDivider} />

          <PreferenceItem
            icon="shield-checkmark-outline"
            title="Privacy & Security"
            subtitle="Manage your account security"
            onPress={() => handlePreference("Privacy & Security")}
          />
        </View>

        {/* Save */}
        <Pressable
          onPress={handleSave}
          disabled={saving}
          style={({ pressed }) => [
            styles.saveButton,
            pressed && { opacity: 0.8 },
            saving && { opacity: 0.6 },
          ]}
        >
          <Text style={styles.saveButtonText}>
            {saving ? "Saving..." : "Save Changes"}
          </Text>
          <Ionicons name="checkmark-circle-outline" size={19} color={COLORS.white} />
        </Pressable>

        <Text style={styles.footerText}>
          Your details help us make every journey better.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function ProfileField({
  label,
  icon,
  value,
  onChangeText,
  placeholder,
  keyboardType = "default",
}: FieldProps) {
  return (
    <View style={styles.fieldContainer}>
      <View style={styles.fieldLabelRow}>
        <Ionicons name={icon} size={16} color={COLORS.secondary} />
        <Text style={styles.fieldLabel}>{label}</Text>
      </View>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#AAB7B8"
        keyboardType={keyboardType}
        autoCapitalize={keyboardType === "email-address" ? "none" : "words"}
        style={styles.textInput}
      />
    </View>
  );
}

function PreferenceItem({
  icon,
  title,
  subtitle,
  value,
  onPress,
}: {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  title: string;
  subtitle: string;
  value?: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.preferenceItem,
        pressed && { opacity: 0.65 },
      ]}
    >
      <View style={styles.preferenceIcon}>
        <Ionicons name={icon} size={20} color={COLORS.secondary} />
      </View>

      <View style={styles.preferenceText}>
        <Text style={styles.preferenceTitle}>{title}</Text>
        <Text style={styles.preferenceSubtitle}>{subtitle}</Text>
      </View>

      {value ? <Text style={styles.preferenceValue}>{value}</Text> : null}

      <Ionicons name="chevron-forward" size={18} color="#A8B6B8" />
    </Pressable>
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

  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 17,
    marginBottom: 26,
  },
  avatarWrap: {
    position: "relative",
    marginRight: 14,
  },
  avatar: {
    width: 59,
    height: 59,
    borderRadius: 20,
    backgroundColor: "#E5F0ED",
    alignItems: "center",
    justifyContent: "center",
  },
  onlineDot: {
    position: "absolute",
    width: 12,
    height: 12,
    borderRadius: 6,
    right: 0,
    bottom: 1,
    backgroundColor: COLORS.secondary,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontFamily: "Federant",
    fontSize: 18,
    color: COLORS.primary,
  },
  profileEmail: {
    fontFamily: "Federant",
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 4,
  },
  memberBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 5,
    marginTop: 8,
    backgroundColor: "#FFF8E9",
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 10,
  },
  memberText: {
    fontFamily: "Federant",
    color: COLORS.primary,
    fontSize: 8,
    letterSpacing: 0.8,
  },

  sectionHeader: {
    marginBottom: 13,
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

  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 26,
  },
  fieldContainer: {
    paddingVertical: 15,
  },
  fieldLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  fieldLabel: {
    fontFamily: "Federant",
    color: COLORS.primary,
    fontSize: 11,
  },
  textInput: {
    fontFamily: "Federant",
    color: COLORS.text,
    fontSize: 12,
    paddingVertical: 0,
    paddingHorizontal: 24,
    marginTop: 9,
  },
  fieldDivider: {
    height: 1,
    backgroundColor: COLORS.border,
  },

  preferencesCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 22,
  },
  preferenceItem: {
    minHeight: 70,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 11,
  },
  preferenceIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#EAF3F1",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  preferenceText: {
    flex: 1,
  },
  preferenceTitle: {
    fontFamily: "Federant",
    color: COLORS.text,
    fontSize: 12,
  },
  preferenceSubtitle: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 9,
    marginTop: 4,
  },
  preferenceValue: {
    fontFamily: "Federant",
    color: COLORS.secondary,
    fontSize: 10,
    marginRight: 8,
  },

  saveButton: {
    minHeight: 52,
    borderRadius: 15,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },
  saveButtonText: {
    fontFamily: "Federant",
    color: COLORS.white,
    fontSize: 13,
  },
  footerText: {
    fontFamily: "Federant",
    color: COLORS.muted,
    textAlign: "center",
    fontSize: 9,
    marginTop: 19,
  },
});
