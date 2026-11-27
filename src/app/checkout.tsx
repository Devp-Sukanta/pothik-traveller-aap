
import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  useSavedTravellers,
  addTraveller,
  type TravellerProfile,
} from "../utils/travellers";

import { addTickets } from "../utils/tickets";

const COLORS = {
  primary: "#073B4C",
  secondary: "#0B777C",
  gold: "#D9B86C",
  background: "#F5F8F7",
  white: "#FFFFFF",
  text: "#173D46",
  muted: "#819395",
  border: "#E5ECEA",
  lightTeal: "#EAF4F2",
  lightGold: "#FFF6E4",
};

const FONT = "Federant";
const GST_RATE = 0.18;
const MAX_PERSONS = 20;

const formatPrice = (amount: number) =>
  `₹${amount.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const parsePrice = (value?: string | string[]) => {
  if (!value) return 0;

  const raw = Array.isArray(value) ? value[0] : value;
  const parsed = Number(raw.replace(/[^\d.]/g, ""));

  return Number.isFinite(parsed) ? parsed : 0;
};

export default function CheckoutScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{
    tourName?: string;
    packageName?: string;
    price?: string;
    pricePerPerson?: string;
  }>();

  const tourName =
    params.tourName ||
    params.packageName ||
    "Selected Tour Package";

  const pricePerPerson = parsePrice(
    params.pricePerPerson || params.price
  );

  // Shared in-memory traveller list.
  const savedTravellers = useSavedTravellers();

  const [persons, setPersons] = useState(1);

  const [travellers, setTravellers] = useState<
    (TravellerProfile | null)[]
  >([null]);

  const [showTravellerModal, setShowTravellerModal] =
    useState(false);

  const [showAddTraveller, setShowAddTraveller] =
    useState(false);

  const [activeTravellerIndex, setActiveTravellerIndex] =
    useState<number | null>(null);

  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState("");
  const [newGender, setNewGender] = useState("");

  // Keep traveller cards in sync with person count.
  useEffect(() => {
    setTravellers((current) =>
      Array.from(
        { length: persons },
        (_, index) => current[index] ?? null
      )
    );
  }, [persons]);

  // Price calculations.
  const subtotal = useMemo(
    () => persons * pricePerPerson,
    [persons, pricePerPerson]
  );

  const gst = useMemo(
    () => subtotal * GST_RATE,
    [subtotal]
  );

  const grandTotal = subtotal + gst;

  const selectedCount = travellers.filter(Boolean).length;

  const allTravellersSelected =
    travellers.length === persons &&
    travellers.every((traveller) => traveller !== null);

  const increasePersons = () => {
    setPersons((current) =>
      Math.min(current + 1, MAX_PERSONS)
    );
  };

  const decreasePersons = () => {
    setPersons((current) =>
      Math.max(current - 1, 1)
    );
  };

  // Open saved traveller selector.
  const openTravellerSelector = (index: number) => {
    setActiveTravellerIndex(index);
    setShowAddTraveller(false);
    setShowTravellerModal(true);
  };

  const closeTravellerModal = () => {
    setShowTravellerModal(false);
    setShowAddTraveller(false);
    setActiveTravellerIndex(null);
  };

  // Prevent selecting the same traveller twice.
  const isTravellerAlreadySelected = (id: string) => {
    return travellers.some(
      (item, index) =>
        item?.id === id && index !== activeTravellerIndex
    );
  };

  const selectTraveller = (traveller: TravellerProfile) => {
    if (activeTravellerIndex === null) return;

    if (isTravellerAlreadySelected(traveller.id)) {
      Alert.alert(
        "Already selected",
        "This traveller has already been added to this booking."
      );
      return;
    }

    setTravellers((current) => {
      const updated = [...current];
      updated[activeTravellerIndex] = traveller;
      return updated;
    });

    closeTravellerModal();
  };

  // Add a new traveller to the shared store and select immediately.
  const addNewTraveller = () => {
    const age = Number(newAge);

    if (!newName.trim() || !newAge.trim() || !newGender) {
      Alert.alert(
        "Incomplete details",
        "Please enter the full name, age and gender."
      );
      return;
    }

    if (!Number.isInteger(age) || age < 1 || age > 120) {
      Alert.alert(
        "Invalid age",
        "Please enter a valid age between 1 and 120."
      );
      return;
    }

    const newTraveller: TravellerProfile = {
      id: `traveller-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`,
      fullName: newName.trim(),
      age: String(age),
      gender: newGender as TravellerProfile["gender"],
    };

    // Add to shared traveller list.
    addTraveller(newTraveller);

    // Automatically assign to the active traveller slot.
    if (activeTravellerIndex !== null) {
      setTravellers((current) => {
        const updated = [...current];
        updated[activeTravellerIndex] = newTraveller;
        return updated;
      });
    }

    setNewName("");
    setNewAge("");
    setNewGender("");

    closeTravellerModal();
  };

  // Create one ticket for each traveller after demo payment success.
  const completeDemoPayment = () => {
    if (pricePerPerson <= 0) {
      Alert.alert(
        "Price unavailable",
        "Please select a valid tour package."
      );
      return;
    }

    if (!allTravellersSelected) {
      Alert.alert(
        "Traveller details required",
        "Please select all travellers before proceeding."
      );
      return;
    }

    const bookingTimestamp = Date.now();

    const bookingId = `PTH${bookingTimestamp}`;
    const paymentId = `DEMO${bookingTimestamp}`;

    const amountPerPerson = grandTotal / persons;

    const bookingTickets = travellers.map(
      (traveller, index) => ({
        id: `TKT${bookingTimestamp}${index + 1}`,
        bookingId,
        destination: tourName,
        location: tourName,
        date: "Date to be confirmed",
        duration: "As per package",
        travelers: persons,
        travellerName: traveller!.fullName,
        travellerAge: traveller!.age,
        travellerGender: traveller!.gender,
        amount: amountPerPerson,
        paymentId,
        status: "upcoming" as const,
      })
    );

    // Save all tickets in the shared in-memory ticket store.
    addTickets(bookingTickets);

    Alert.alert(
      "Payment Successful!",
      `Your demo payment was successful.\n\nBooking ID: ${bookingId}\nTravellers: ${persons}\nTickets generated: ${bookingTickets.length}\nAmount Paid: ${formatPrice(grandTotal)}`,
      [
        {
          text: "View My Tickets",
          onPress: () => {
            router.replace("/tickets" as any);
          },
        },
      ],
      { cancelable: false }
    );
  };

  // Demo payment selector.
  const handlePayment = () => {
    if (pricePerPerson <= 0) {
      Alert.alert(
        "Price unavailable",
        "Please select a valid tour package."
      );
      return;
    }

    if (!allTravellersSelected) {
      Alert.alert(
        "Traveller details required",
        "Please select all travellers before proceeding."
      );
      return;
    }

    Alert.alert(
      "Demo Payment",
      `Pay ${formatPrice(grandTotal)} for ${persons} traveller(s)?\n\nChoose a payment result to test the booking flow.`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Simulate Failure",
          style: "destructive",
          onPress: () => {
            Alert.alert(
              "Payment Failed",
              "Your demo payment was unsuccessful. No tickets have been generated. You can try again."
            );
          },
        },
        {
          text: "Simulate Success",
          onPress: completeDemoPayment,
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.75}
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color={COLORS.primary}
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Checkout</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        {/* BOOKING PROGRESS */}
        <View style={styles.progressRow}>
          <View style={styles.progressStep}>
            <View style={styles.completedStep}>
              <Ionicons
                name="checkmark"
                size={15}
                color={COLORS.white}
              />
            </View>

            <Text style={styles.progressText}>Package</Text>
          </View>

          <View style={styles.progressLine} />

          <View style={styles.progressStep}>
            <View style={styles.activeStep}>
              <Text style={styles.activeStepText}>2</Text>
            </View>

            <Text style={styles.activeProgressText}>
              Checkout
            </Text>
          </View>

          <View style={styles.progressLine} />

          <View style={styles.progressStep}>
            <View style={styles.pendingStep}>
              <Text style={styles.pendingStepText}>3</Text>
            </View>

            <Text style={styles.progressText}>Payment</Text>
          </View>
        </View>

        {/* PACKAGE DETAILS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Package</Text>

          <View style={styles.packageCard}>
            <LinearGradient
              colors={[COLORS.primary, COLORS.secondary]}
              style={styles.packageIcon}
            >
              <Ionicons
                name="airplane-outline"
                size={28}
                color={COLORS.gold}
              />
            </LinearGradient>

            <View style={styles.packageInfo}>
              <Text style={styles.packageLabel}>
                SELECTED TOUR
              </Text>

              <Text style={styles.packageName}>
                {tourName}
              </Text>

              <Text style={styles.packagePrice}>
                {formatPrice(pricePerPerson)}
                <Text style={styles.perPerson}>
                  {" "}/ person
                </Text>
              </Text>
            </View>
          </View>
        </View>

        {/* PERSON COUNTER */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Travellers</Text>

          <View style={styles.travellerCard}>
            <View style={styles.travellerLeft}>
              <View style={styles.travellerIcon}>
                <Ionicons
                  name="people-outline"
                  size={24}
                  color={COLORS.secondary}
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.travellerTitle}>
                  Number of persons
                </Text>

                <Text style={styles.travellerSubtitle}>
                  Select your travelling group size
                </Text>
              </View>
            </View>

            <View style={styles.counter}>
              <TouchableOpacity
                onPress={decreasePersons}
                disabled={persons <= 1}
                style={[
                  styles.counterButton,
                  persons <= 1 && styles.disabledCounter,
                ]}
                activeOpacity={0.7}
              >
                <Ionicons
                  name="remove"
                  size={19}
                  color={
                    persons <= 1
                      ? COLORS.muted
                      : COLORS.white
                  }
                />
              </TouchableOpacity>

              <Text style={styles.personCount}>
                {persons}
              </Text>

              <TouchableOpacity
                onPress={increasePersons}
                disabled={persons >= MAX_PERSONS}
                style={[
                  styles.counterButton,
                  persons >= MAX_PERSONS &&
                    styles.disabledCounter,
                ]}
                activeOpacity={0.7}
              >
                <Ionicons
                  name="add"
                  size={19}
                  color={
                    persons >= MAX_PERSONS
                      ? COLORS.muted
                      : COLORS.white
                  }
                />
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.counterHint}>
            Minimum 1 person · Maximum {MAX_PERSONS} persons
          </Text>
        </View>

        {/* TRAVELLER DETAILS */}
        <View style={styles.section}>
          <View style={styles.travellerSectionHeading}>
            <View style={{ flex: 1 }}>
              <Text style={styles.sectionTitle}>
                Traveller Details
              </Text>

              <Text style={styles.travellerSectionSubtitle}>
                Select details for every person travelling
              </Text>
            </View>

            <View style={styles.travellerProgressBadge}>
              <Text style={styles.travellerProgress}>
                {selectedCount}/{persons}
              </Text>
            </View>
          </View>

          {travellers.map((traveller, index) => (
            <View
              key={index}
              style={styles.travellerDetailCard}
            >
              <View style={styles.travellerDetailHeader}>
                <View style={styles.travellerNumber}>
                  <Text style={styles.travellerNumberText}>
                    {index + 1}
                  </Text>
                </View>

                <Text style={styles.travellerDetailTitle}>
                  Traveller {index + 1}
                </Text>

                {traveller ? (
                  <View style={styles.selectedBadge}>
                    <Ionicons
                      name="checkmark-circle"
                      size={15}
                      color={COLORS.secondary}
                    />

                    <Text style={styles.selectedBadgeText}>
                      Selected
                    </Text>
                  </View>
                ) : (
                  <Text style={styles.requiredText}>
                    Required
                  </Text>
                )}
              </View>

              {traveller ? (
                <View style={styles.selectedTraveller}>
                  <View style={styles.selectedAvatar}>
                    <Ionicons
                      name="person-outline"
                      size={21}
                      color={COLORS.secondary}
                    />
                  </View>

                  <View style={styles.selectedTravellerInfo}>
                    <Text style={styles.selectedTravellerName}>
                      {traveller.fullName}
                    </Text>

                    <Text style={styles.selectedTravellerMeta}>
                      {traveller.age} years · {traveller.gender}
                    </Text>
                  </View>

                  <TouchableOpacity
                    onPress={() =>
                      openTravellerSelector(index)
                    }
                    activeOpacity={0.7}
                    style={styles.changeButton}
                  >
                    <Text style={styles.changeTravellerText}>
                      Change
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity
                  style={styles.selectTravellerButton}
                  activeOpacity={0.8}
                  onPress={() =>
                    openTravellerSelector(index)
                  }
                >
                  <Ionicons
                    name="person-add-outline"
                    size={20}
                    color={COLORS.secondary}
                  />

                  <Text style={styles.selectTravellerText}>
                    Select Traveller
                  </Text>

                  <Ionicons
                    name="chevron-forward"
                    size={18}
                    color={COLORS.muted}
                  />
                </TouchableOpacity>
              )}
            </View>
          ))}

          <View style={styles.travellerNote}>
            <Ionicons
              name="information-circle-outline"
              size={17}
              color={COLORS.secondary}
            />

            <Text style={styles.travellerNoteText}>
              Each traveller must have a unique profile. You can
              change your selection anytime before payment.
            </Text>
          </View>
        </View>

        {/* PRICE BREAKDOWN */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Price Details</Text>

          <View style={styles.priceCard}>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>
                Price per person
              </Text>

              <Text style={styles.priceValue}>
                {formatPrice(pricePerPerson)}
              </Text>
            </View>

            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>
                Number of persons
              </Text>

              <Text style={styles.priceValue}>
                × {persons}
              </Text>
            </View>

            <View style={styles.subtotalRow}>
              <Text style={styles.subtotalLabel}>
                Package Subtotal
              </Text>

              <Text style={styles.subtotalValue}>
                {formatPrice(subtotal)}
              </Text>
            </View>

            <View style={styles.priceRow}>
              <View style={styles.gstLabelContainer}>
                <Text style={styles.priceLabel}>GST</Text>

                <View style={styles.gstBadge}>
                  <Text style={styles.gstBadgeText}>
                    18%
                  </Text>
                </View>
              </View>

              <Text style={styles.priceValue}>
                {formatPrice(gst)}
              </Text>
            </View>

            <View style={styles.dashedDivider} />

            <View style={styles.grandTotalRow}>
              <View>
                <Text style={styles.grandTotalLabel}>
                  Grand Total
                </Text>

                <Text style={styles.inclusiveText}>
                  Inclusive of 18% GST
                </Text>
              </View>

              <Text style={styles.grandTotalValue}>
                {formatPrice(grandTotal)}
              </Text>
            </View>
          </View>
        </View>

        {/* SECURE PAYMENT */}
        <View style={styles.secureCard}>
          <View style={styles.secureIcon}>
            <Ionicons
              name="shield-checkmark-outline"
              size={22}
              color={COLORS.secondary}
            />
          </View>

          <View style={styles.secureContent}>
            <Text style={styles.secureTitle}>
              Payment Testing Mode
            </Text>

            <Text style={styles.secureDescription}>
              This is a simulated payment flow. No actual money
              will be charged and no Razorpay transaction will
              take place.
            </Text>
          </View>

          <Ionicons
            name="flask-outline"
            size={19}
            color={COLORS.secondary}
          />
        </View>
      </ScrollView>

      {/* BOTTOM PAYMENT BAR */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomPrice}>
          <Text style={styles.bottomLabel}>
            Total Payable
          </Text>

          <Text style={styles.bottomAmount}>
            {formatPrice(grandTotal)}
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.payButton,
            (!allTravellersSelected || pricePerPerson <= 0) &&
              styles.disabledPayButton,
          ]}
          disabled={
            !allTravellersSelected || pricePerPerson <= 0
          }
          onPress={handlePayment}
          activeOpacity={0.85}
        >
          <Text style={styles.payButtonText}>
            Simulate Payment
          </Text>

          <Ionicons
            name="arrow-forward"
            size={19}
            color={COLORS.white}
          />
        </TouchableOpacity>
      </View>

      {/* TRAVELLER SELECTOR MODAL */}
      <Modal
        visible={showTravellerModal}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={closeTravellerModal}
      >
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <TouchableOpacity
            style={styles.modalBackdrop}
            activeOpacity={1}
            onPress={closeTravellerModal}
          />

          <View style={styles.modalContent}>
            <View style={styles.modalHandle} />

            <View style={styles.modalHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.modalTitle}>
                  {showAddTraveller
                    ? "Add Traveller"
                    : "Select Traveller"}
                </Text>

                <Text style={styles.modalSubtitle}>
                  {showAddTraveller
                    ? "Enter the traveller's details"
                    : `Choose a profile for Traveller ${
                        (activeTravellerIndex ?? 0) + 1
                      }`}
                </Text>
              </View>

              <TouchableOpacity
                onPress={closeTravellerModal}
                style={styles.modalClose}
              >
                <Ionicons
                  name="close"
                  size={22}
                  color={COLORS.primary}
                />
              </TouchableOpacity>
            </View>

            {!showAddTraveller ? (
              <>
                <ScrollView
                  style={styles.savedList}
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="handled"
                >
                  {savedTravellers
                    .filter(
                      (item) =>
                        !isTravellerAlreadySelected(item.id)
                    )
                    .map((item) => (
                      <TouchableOpacity
                        key={item.id}
                        style={styles.savedTravellerOption}
                        onPress={() => selectTraveller(item)}
                        activeOpacity={0.75}
                      >
                        <View style={styles.savedTravellerAvatar}>
                          <Ionicons
                            name="person-outline"
                            size={21}
                            color={COLORS.secondary}
                          />
                        </View>

                        <View style={{ flex: 1 }}>
                          <Text style={styles.selectedTravellerName}>
                            {item.fullName}
                          </Text>

                          <Text style={styles.selectedTravellerMeta}>
                            {item.age} years · {item.gender}
                          </Text>
                        </View>

                        <Ionicons
                          name="chevron-forward"
                          size={18}
                          color={COLORS.muted}
                        />
                      </TouchableOpacity>
                    ))}

                  {savedTravellers.length === 0 && (
                    <View style={styles.noTraveller}>
                      <View style={styles.noTravellerIcon}>
                        <Ionicons
                          name="people-outline"
                          size={31}
                          color={COLORS.secondary}
                        />
                      </View>

                      <Text style={styles.noTravellerTitle}>
                        No saved travellers
                      </Text>

                      <Text style={styles.noTravellerText}>
                        Add your first traveller to continue with
                        this booking.
                      </Text>
                    </View>
                  )}

                  {savedTravellers.length > 0 &&
                    savedTravellers.every((item) =>
                      isTravellerAlreadySelected(item.id)
                    ) && (
                      <View style={styles.noTraveller}>
                        <Text style={styles.noTravellerTitle}>
                          All profiles are assigned
                        </Text>

                        <Text style={styles.noTravellerText}>
                          Add another traveller or change an
                          existing assignment.
                        </Text>
                      </View>
                    )}
                </ScrollView>

                <TouchableOpacity
                  style={styles.addTravellerButton}
                  onPress={() => setShowAddTraveller(true)}
                  activeOpacity={0.85}
                >
                  <Ionicons
                    name="add-circle-outline"
                    size={21}
                    color={COLORS.white}
                  />

                  <Text style={styles.addTravellerButtonText}>
                    Add New Traveller
                  </Text>
                </TouchableOpacity>
              </>
            ) : (
              <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                style={styles.addForm}
              >
                <Text style={styles.inputLabel}>Full Name</Text>

                <TextInput
                  style={styles.formInput}
                  placeholder="Enter full name"
                  placeholderTextColor={COLORS.muted}
                  value={newName}
                  onChangeText={setNewName}
                  autoCapitalize="words"
                  returnKeyType="next"
                />

                <Text style={styles.inputLabel}>Age</Text>

                <TextInput
                  style={styles.formInput}
                  placeholder="Enter age"
                  placeholderTextColor={COLORS.muted}
                  keyboardType="number-pad"
                  value={newAge}
                  onChangeText={(value) =>
                    setNewAge(
                      value.replace(/\D/g, "").slice(0, 3)
                    )
                  }
                  returnKeyType="done"
                />

                <Text style={styles.inputLabel}>Gender</Text>

                <View style={styles.genderOptions}>
                  {["Male", "Female", "Other"].map((gender) => (
                    <TouchableOpacity
                      key={gender}
                      onPress={() => setNewGender(gender)}
                      style={[
                        styles.genderOption,
                        newGender === gender &&
                          styles.genderOptionActive,
                      ]}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.genderOptionText,
                          newGender === gender &&
                            styles.genderOptionTextActive,
                        ]}
                      >
                        {gender}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <TouchableOpacity
                  style={styles.addTravellerButton}
                  onPress={addNewTraveller}
                  activeOpacity={0.85}
                >
                  <Ionicons
                    name="checkmark-circle-outline"
                    size={20}
                    color={COLORS.white}
                  />

                  <Text style={styles.addTravellerButtonText}>
                    Save & Select Traveller
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.cancelAddButton}
                  onPress={() => setShowAddTraveller(false)}
                >
                  <Text style={styles.cancelAddText}>
                    Back to saved travellers
                  </Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    height: 58,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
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
    paddingTop: 14,
    paddingBottom: 170,
  },
  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 27,
  },
  progressStep: {
    alignItems: "center",
    gap: 6,
  },
  completedStep: {
    width: 27,
    height: 27,
    borderRadius: 14,
    backgroundColor: COLORS.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  activeStep: {
    width: 27,
    height: 27,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  activeStepText: {
    fontFamily: FONT,
    fontSize: 13,
    color: COLORS.white,
  },
  pendingStep: {
    width: 27,
    height: 27,
    borderRadius: 14,
    backgroundColor: "#E5ECEA",
    alignItems: "center",
    justifyContent: "center",
  },
  pendingStepText: {
    fontFamily: FONT,
    fontSize: 13,
    color: COLORS.muted,
  },
  progressLine: {
    width: 43,
    height: 2,
    backgroundColor: COLORS.border,
    marginHorizontal: 7,
    marginBottom: 19,
  },
  progressText: {
    fontFamily: FONT,
    fontSize: 11,
    color: COLORS.muted,
  },
  activeProgressText: {
    fontFamily: FONT,
    fontSize: 11,
    color: COLORS.primary,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontFamily: FONT,
    fontSize: 21,
    color: COLORS.primary,
    marginBottom: 13,
  },
  packageCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  packageIcon: {
    width: 58,
    height: 58,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  packageInfo: {
    flex: 1,
  },
  packageLabel: {
    fontFamily: FONT,
    fontSize: 10,
    letterSpacing: 1,
    color: COLORS.secondary,
    marginBottom: 5,
  },
  packageName: {
    fontFamily: FONT,
    fontSize: 17,
    color: COLORS.primary,
    marginBottom: 5,
  },
  packagePrice: {
    fontFamily: FONT,
    fontSize: 15,
    color: COLORS.secondary,
  },
  perPerson: {
    fontSize: 12,
    color: COLORS.muted,
  },
  travellerCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  travellerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },
  travellerIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: COLORS.lightTeal,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  travellerTitle: {
    fontFamily: FONT,
    fontSize: 15,
    color: COLORS.primary,
  },
  travellerSubtitle: {
    fontFamily: FONT,
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 4,
  },
  counter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
  counterButton: {
    width: 32,
    height: 32,
    borderRadius: 11,
    backgroundColor: COLORS.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  disabledCounter: {
    backgroundColor: "#E8EEEC",
  },
  personCount: {
    fontFamily: FONT,
    fontSize: 17,
    color: COLORS.primary,
    minWidth: 16,
    textAlign: "center",
  },
  counterHint: {
    fontFamily: FONT,
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 9,
    marginLeft: 3,
  },
  travellerSectionHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  travellerSectionSubtitle: {
    fontFamily: FONT,
    fontSize: 12,
    color: COLORS.muted,
    marginTop: -7,
    marginBottom: 13,
  },
  travellerProgressBadge: {
    backgroundColor: COLORS.lightTeal,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 7,
    marginBottom: 13,
  },
  travellerProgress: {
    fontFamily: FONT,
    fontSize: 14,
    color: COLORS.secondary,
  },
  travellerDetailCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  travellerDetailHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 14,
  },
  travellerNumber: {
    width: 29,
    height: 29,
    borderRadius: 10,
    backgroundColor: COLORS.lightTeal,
    alignItems: "center",
    justifyContent: "center",
  },
  travellerNumberText: {
    fontFamily: FONT,
    color: COLORS.secondary,
    fontSize: 14,
  },
  travellerDetailTitle: {
    fontFamily: FONT,
    fontSize: 16,
    color: COLORS.primary,
    flex: 1,
  },
  selectedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  selectedBadgeText: {
    fontFamily: FONT,
    fontSize: 11,
    color: COLORS.secondary,
  },
  requiredText: {
    fontFamily: FONT,
    fontSize: 11,
    color: "#B08A40",
  },
  selectedTraveller: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.lightTeal,
    borderRadius: 13,
    padding: 12,
  },
  selectedAvatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },
  selectedTravellerInfo: {
    flex: 1,
  },
  selectedTravellerName: {
    fontFamily: FONT,
    fontSize: 15,
    color: COLORS.primary,
  },
  selectedTravellerMeta: {
    fontFamily: FONT,
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 4,
  },
  changeButton: {
    paddingHorizontal: 9,
    paddingVertical: 7,
  },
  changeTravellerText: {
    fontFamily: FONT,
    fontSize: 13,
    color: COLORS.secondary,
  },
  selectTravellerButton: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderStyle: "dashed",
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    gap: 10,
  },
  selectTravellerText: {
    fontFamily: FONT,
    color: COLORS.secondary,
    fontSize: 14,
    flex: 1,
  },
  travellerNote: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    marginTop: 3,
  },
  travellerNoteText: {
    fontFamily: FONT,
    fontSize: 11,
    color: COLORS.muted,
    lineHeight: 18,
    flex: 1,
  },
  priceCard: {
    backgroundColor: COLORS.white,
    borderRadius: 21,
    padding: 19,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  priceLabel: {
    fontFamily: FONT,
    fontSize: 14,
    color: COLORS.muted,
  },
  priceValue: {
    fontFamily: FONT,
    fontSize: 14,
    color: COLORS.primary,
  },
  subtotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 16,
  },
  subtotalLabel: {
    fontFamily: FONT,
    fontSize: 15,
    color: COLORS.primary,
  },
  subtotalValue: {
    fontFamily: FONT,
    fontSize: 15,
    color: COLORS.primary,
  },
  gstLabelContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  gstBadge: {
    backgroundColor: COLORS.lightGold,
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  gstBadgeText: {
    fontFamily: FONT,
    fontSize: 10,
    color: "#A17A2C",
  },
  dashedDivider: {
    borderTopWidth: 1,
    borderStyle: "dashed",
    borderColor: COLORS.border,
    marginVertical: 5,
  },
  grandTotalRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 14,
  },
  grandTotalLabel: {
    fontFamily: FONT,
    fontSize: 17,
    color: COLORS.primary,
  },
  inclusiveText: {
    fontFamily: FONT,
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 5,
  },
  grandTotalValue: {
    fontFamily: FONT,
    fontSize: 23,
    color: COLORS.secondary,
  },
  secureCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.lightTeal,
    borderRadius: 17,
    padding: 15,
    marginBottom: 10,
  },
  secureIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  secureContent: {
    flex: 1,
    marginRight: 8,
  },
  secureTitle: {
    fontFamily: FONT,
    fontSize: 14,
    color: COLORS.primary,
  },
  secureDescription: {
    fontFamily: FONT,
    fontSize: 11,
    color: COLORS.muted,
    lineHeight: 17,
    marginTop: 3,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 28,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  bottomPrice: {
    flex: 1,
  },
  bottomLabel: {
    fontFamily: FONT,
    fontSize: 12,
    color: COLORS.muted,
    marginBottom: 4,
  },
  bottomAmount: {
    fontFamily: FONT,
    fontSize: 21,
    color: COLORS.primary,
  },
  payButton: {
    flex: 1.35,
    minHeight: 53,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  disabledPayButton: {
    backgroundColor: "#AAB9B8",
    opacity: 0.75,
  },
  payButtonText: {
    fontFamily: FONT,
    fontSize: 14,
    color: COLORS.white,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFill,
  },
  modalContent: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: 21,
    paddingTop: 12,
    paddingBottom: 30,
    maxHeight: "82%",
  },
  modalHandle: {
    width: 42,
    height: 4,
    borderRadius: 3,
    backgroundColor: "#CED9D6",
    alignSelf: "center",
    marginBottom: 18,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  modalTitle: {
    fontFamily: FONT,
    fontSize: 21,
    color: COLORS.primary,
  },
  modalSubtitle: {
    fontFamily: FONT,
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 4,
  },
  modalClose: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },
  savedList: {
    maxHeight: 310,
  },
  savedTravellerOption: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 13,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  savedTravellerAvatar: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: COLORS.lightTeal,
    alignItems: "center",
    justifyContent: "center",
  },
  noTraveller: {
    alignItems: "center",
    paddingVertical: 28,
    paddingHorizontal: 15,
  },
  noTravellerIcon: {
    width: 62,
    height: 62,
    borderRadius: 20,
    backgroundColor: COLORS.lightTeal,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },
  noTravellerTitle: {
    fontFamily: FONT,
    fontSize: 16,
    color: COLORS.primary,
  },
  noTravellerText: {
    fontFamily: FONT,
    fontSize: 12,
    color: COLORS.muted,
    textAlign: "center",
    lineHeight: 19,
    marginTop: 6,
  },
  addTravellerButton: {
    backgroundColor: COLORS.primary,
    minHeight: 52,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginTop: 14,
  },
  addTravellerButtonText: {
    fontFamily: FONT,
    fontSize: 15,
    color: COLORS.white,
  },
  addForm: {
    maxHeight: 390,
  },
  inputLabel: {
    fontFamily: FONT,
    fontSize: 14,
    color: COLORS.primary,
    marginBottom: 7,
    marginTop: 12,
  },
  formInput: {
    height: 49,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    fontFamily: FONT,
    fontSize: 14,
    color: COLORS.primary,
  },
  genderOptions: {
    flexDirection: "row",
    gap: 9,
  },
  genderOption: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    alignItems: "center",
  },
  genderOptionActive: {
    backgroundColor: COLORS.lightTeal,
    borderColor: COLORS.secondary,
  },
  genderOptionText: {
    fontFamily: FONT,
    fontSize: 13,
    color: COLORS.muted,
  },
  genderOptionTextActive: {
    color: COLORS.secondary,
  },
  cancelAddButton: {
    alignItems: "center",
    padding: 14,
  },
  cancelAddText: {
    fontFamily: FONT,
    fontSize: 13,
    color: COLORS.secondary,
  },
});
