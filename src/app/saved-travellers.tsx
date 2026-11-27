
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  StatusBar,
  Modal,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  addTraveller,
  removeTraveller,
  updateTraveller,
  useSavedTravellers,
  TravellerGender,
  TravellerProfile,
} from "../utils/travellers";

const C = {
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

export default function SavedTravellersScreen() {
  const travellers = useSavedTravellers();

  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<TravellerGender | "">("");

  const resetForm = () => {
    setFullName("");
    setAge("");
    setGender("");
    setEditingId(null);
  };

  const openAddModal = () => {
    resetForm();
    setModalVisible(true);
  };

  const openEditModal = (item: TravellerProfile) => {
    setEditingId(item.id);
    setFullName(item.fullName);
    setAge(item.age);
    setGender(item.gender);
    setModalVisible(true);
  };

  const handleSave = () => {
    const name = fullName.trim();
    const parsedAge = Number(age);

    if (!name) {
      Alert.alert("Name required", "Please enter the traveller's full name.");
      return;
    }

    if (!age.trim() || !Number.isInteger(parsedAge) || parsedAge < 1 || parsedAge > 120) {
      Alert.alert("Invalid age", "Please enter an age between 1 and 120.");
      return;
    }

    if (!gender) {
      Alert.alert("Gender required", "Please select a gender.");
      return;
    }

    const profile: TravellerProfile = {
      id: editingId ?? `traveller-${Date.now()}`,
      fullName: name,
      age: String(parsedAge),
      gender,
    };

    if (editingId) {
      updateTraveller(profile);
    } else {
      addTraveller(profile);
    }

    setModalVisible(false);
    resetForm();
  };

  const handleDelete = (item: TravellerProfile) => {
    Alert.alert(
      "Delete traveller?",
      `Remove ${item.fullName} from your saved travellers?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => removeTraveller(item.id),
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
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={21} color={C.primary} />
          </Pressable>

          <View style={{ flex: 1 }}>
            <Text style={styles.eyebrow}>YOUR TRAVEL COMPANIONS</Text>
            <Text style={styles.headerTitle}>Saved Travellers</Text>
            <Text style={styles.headerSubtitle}>
              Manage the people you travel with
            </Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Ionicons name="people-outline" size={24} color={C.secondary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.infoTitle}>Travel made simpler</Text>
            <Text style={styles.infoDescription}>
              Add your details, family members and friends once, then select
              them whenever you book a trip.
            </Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Your Travellers</Text>
            <Text style={styles.sectionSubtitle}>
              {travellers.length} {travellers.length === 1 ? "profile" : "profiles"} saved
            </Text>
          </View>

          <Pressable style={styles.addButton} onPress={openAddModal}>
            <Ionicons name="add" size={19} color={C.white} />
            <Text style={styles.addButtonText}>Add New</Text>
          </Pressable>
        </View>

        {travellers.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <Ionicons name="person-add-outline" size={32} color={C.secondary} />
            </View>
            <Text style={styles.emptyTitle}>No travellers saved yet</Text>
            <Text style={styles.emptyDescription}>
              Add yourself, family members or friends to make your next booking
              quicker.
            </Text>
            <Pressable style={styles.emptyButton} onPress={openAddModal}>
              <Ionicons name="add-circle-outline" size={19} color={C.white} />
              <Text style={styles.emptyButtonText}>Add Your First Traveller</Text>
            </Pressable>
          </View>
        ) : (
          <View style={{ gap: 11 }}>
            {travellers.map((item, index) => (
              <View key={item.id} style={styles.travellerCard}>
                <View style={styles.avatar}>
                  <Ionicons name="person" size={23} color={C.secondary} />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.travellerName}>{item.fullName}</Text>
                  <Text style={styles.travellerMeta}>
                    {item.age} years · {item.gender}
                  </Text>
                  <Text style={styles.travellerNumber}>
                    TRAVELLER {index + 1}
                  </Text>
                </View>

                <Pressable
                  style={styles.actionButton}
                  onPress={() => openEditModal(item)}
                  hitSlop={8}
                >
                  <Ionicons name="create-outline" size={19} color={C.secondary} />
                </Pressable>

                <Pressable
                  style={[styles.actionButton, styles.deleteAction]}
                  onPress={() => handleDelete(item)}
                  hitSlop={8}
                >
                  <Ionicons name="trash-outline" size={18} color={C.danger} />
                </Pressable>
              </View>
            ))}
          </View>
        )}

        <View style={styles.footerNote}>
          <Ionicons name="information-circle-outline" size={17} color={C.secondary} />
          <Text style={styles.footerNoteText}>
            Temporary session data. Profiles reset when the app restarts.
          </Text>
        </View>
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <Pressable
            style={styles.modalBackdrop}
            onPress={() => setModalVisible(false)}
          />

          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />

            <View style={styles.modalHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.modalTitle}>
                  {editingId ? "Edit Traveller" : "Add New Traveller"}
                </Text>
                <Text style={styles.modalSubtitle}>
                  Enter the traveller's details
                </Text>
              </View>

              <Pressable
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Ionicons name="close" size={21} color={C.primary} />
              </Pressable>
            </View>

            <Text style={styles.inputLabel}>FULL NAME</Text>
            <TextInput
              value={fullName}
              onChangeText={setFullName}
              placeholder="Enter full name"
              placeholderTextColor="#AAB6B7"
              style={styles.input}
              autoCapitalize="words"
              returnKeyType="next"
            />

            <Text style={styles.inputLabel}>AGE</Text>
            <TextInput
              value={age}
              onChangeText={(value) => setAge(value.replace(/[^0-9]/g, ""))}
              placeholder="Enter age"
              placeholderTextColor="#AAB6B7"
              style={styles.input}
              keyboardType="number-pad"
              maxLength={3}
            />

            <Text style={styles.inputLabel}>GENDER</Text>
            <View style={styles.genderRow}>
              {(["Male", "Female", "Other"] as TravellerGender[]).map((item) => {
                const selected = gender === item;

                return (
                  <Pressable
                    key={item}
                    onPress={() => setGender(item)}
                    style={[
                      styles.genderOption,
                      selected && styles.genderOptionSelected,
                    ]}
                  >
                    <Text style={[
                      styles.genderText,
                      selected && styles.genderTextSelected,
                    ]}>
                      {item}
                    </Text>
                    {selected && (
                      <Ionicons name="checkmark-circle" size={15} color={C.secondary} />
                    )}
                  </Pressable>
                );
              })}
            </View>

            <Pressable style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>
                {editingId ? "Save Changes" : "Save Traveller"}
              </Text>
              <Ionicons name="arrow-forward" size={18} color={C.white} />
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: C.background },
  scrollContent: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 150 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 23 },
  backButton: {
    width: 43, height: 43, borderRadius: 15, backgroundColor: C.white,
    alignItems: "center", justifyContent: "center", marginRight: 13,
    borderWidth: 1, borderColor: C.border,
  },
  eyebrow: {
    color: C.secondary, fontSize: 9, fontWeight: "800",
    letterSpacing: 1.1, marginBottom: 5,
  },
  headerTitle: {
    fontFamily: "Federant", color: C.primary, fontSize: 25, fontWeight: "800",
  },
  headerSubtitle: { color: C.muted, fontSize: 11, marginTop: 4 },
  infoCard: {
    flexDirection: "row", alignItems: "center", backgroundColor: "#EAF3F1",
    borderRadius: 18, padding: 15, marginBottom: 27,
    borderWidth: 1, borderColor: "#DCEBE7",
  },
  infoIcon: {
    width: 43, height: 43, borderRadius: 14, backgroundColor: C.white,
    alignItems: "center", justifyContent: "center", marginRight: 12,
  },
  infoTitle: { color: C.primary, fontFamily: "Federant", fontSize: 14, fontWeight: "700" },
  infoDescription: { color: "#647B7E", fontSize: 10, lineHeight: 16, marginTop: 4 },
  sectionHeader: {
    flexDirection: "row", justifyContent: "space-between",
    alignItems: "center", marginBottom: 13,
  },
  sectionTitle: { fontFamily: "Federant", color: C.primary, fontSize: 19, fontWeight: "800" },
  sectionSubtitle: { color: C.muted, fontSize: 10, marginTop: 4 },
  addButton: {
    flexDirection: "row", alignItems: "center", backgroundColor: C.primary,
    borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, gap: 5,
  },
  addButtonText: { color: C.white, fontSize: 10, fontWeight: "700" },
  emptyCard: {
    backgroundColor: C.white, borderRadius: 21, borderWidth: 1,
    borderColor: C.border, paddingHorizontal: 22, paddingVertical: 30,
    alignItems: "center",
  },
  emptyIcon: {
    width: 65, height: 65, borderRadius: 22, backgroundColor: "#EAF3F1",
    alignItems: "center", justifyContent: "center", marginBottom: 15,
  },
  emptyTitle: { fontFamily: "Federant", fontSize: 17, color: C.primary, fontWeight: "700" },
  emptyDescription: {
    color: C.muted, fontSize: 11, lineHeight: 18, textAlign: "center",
    marginTop: 8, marginBottom: 19,
  },
  emptyButton: {
    flexDirection: "row", alignItems: "center", justifyContent: "center",
    backgroundColor: C.primary, paddingHorizontal: 17, paddingVertical: 13,
    borderRadius: 13, gap: 8,
  },
  emptyButtonText: { color: C.white, fontSize: 11, fontWeight: "700" },
  travellerCard: {
    flexDirection: "row", alignItems: "center", backgroundColor: C.white,
    borderRadius: 18, padding: 14, borderWidth: 1, borderColor: "#EDF1EF",
    gap: 8,
  },
  avatar: {
    width: 47, height: 47, borderRadius: 16, backgroundColor: "#EAF3F1",
    alignItems: "center", justifyContent: "center", marginRight: 4,
  },
  travellerName: { fontFamily: "Federant", color: C.text, fontSize: 14, fontWeight: "700" },
  travellerMeta: { color: C.muted, fontSize: 10, marginTop: 4 },
  travellerNumber: {
    color: C.secondary, fontSize: 8, fontWeight: "800",
    letterSpacing: 1, marginTop: 7,
  },
  actionButton: {
    width: 34, height: 34, borderRadius: 11, backgroundColor: "#EAF3F1",
    alignItems: "center", justifyContent: "center",
  },
  deleteAction: { backgroundColor: "#FFF0F0" },
  footerNote: {
    flexDirection: "row", alignItems: "center", justifyContent: "center",
    gap: 7, marginTop: 20, paddingHorizontal: 10,
  },
  footerNoteText: { color: C.muted, fontSize: 9 },
  modalOverlay: { flex: 1, justifyContent: "flex-end" },
  modalBackdrop: { ...StyleSheet.absoluteFill, backgroundColor: "rgba(8,30,35,0.48)" },
  modalSheet: {
    backgroundColor: C.background, borderTopLeftRadius: 27,
    borderTopRightRadius: 27, paddingHorizontal: 21, paddingTop: 12,
    paddingBottom: Platform.OS === "ios" ? 35 : 25,
  },
  modalHandle: {
    width: 43, height: 4, borderRadius: 5, backgroundColor: "#CCD7D5",
    alignSelf: "center", marginBottom: 19,
  },
  modalHeader: {
    flexDirection: "row", alignItems: "center",
    justifyContent: "space-between", marginBottom: 22,
  },
  modalTitle: { fontFamily: "Federant", color: C.primary, fontSize: 21, fontWeight: "800" },
  modalSubtitle: { color: C.muted, fontSize: 10, marginTop: 5 },
  closeButton: {
    width: 35, height: 35, borderRadius: 12, backgroundColor: C.white,
    alignItems: "center", justifyContent: "center",
  },
  inputLabel: {
    color: C.secondary, fontSize: 9, fontWeight: "800",
    letterSpacing: 1, marginBottom: 8, marginTop: 13,
  },
  input: {
    height: 49, borderRadius: 13, borderWidth: 1, borderColor: C.border,
    backgroundColor: C.white, paddingHorizontal: 14, color: C.text, fontSize: 12,
  },
  genderRow: { flexDirection: "row", gap: 8 },
  genderOption: {
    flex: 1, minHeight: 43, borderRadius: 12, backgroundColor: C.white,
    borderWidth: 1, borderColor: C.border, flexDirection: "row",
    alignItems: "center", justifyContent: "center", gap: 5,
  },
  genderOptionSelected: { backgroundColor: "#EAF3F1", borderColor: C.secondary },
  genderText: { color: C.muted, fontSize: 10, fontWeight: "600" },
  genderTextSelected: { color: C.primary },
  saveButton: {
    height: 51, borderRadius: 15, backgroundColor: C.primary,
    flexDirection: "row", alignItems: "center", justifyContent: "center",
    gap: 10, marginTop: 25,
  },
  saveButtonText: { color: C.white, fontFamily: "Federant", fontSize: 13, fontWeight: "700" },
});
