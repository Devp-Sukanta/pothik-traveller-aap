
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useTickets } from "../utils/tickets";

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

const FILTERS = ["Upcoming", "Completed", "Cancelled"] as const;

export default function MyTicketsScreen() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FILTERS)[number]>("Upcoming");

  // Read tickets from the shared in-memory store
  const tickets = useTickets();

  const filteredTickets = tickets.filter(
    (ticket) => ticket.status === activeFilter.toLowerCase()
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons
              name="arrow-back"
              size={21}
              color={COLORS.primary}
            />
          </Pressable>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>My Tickets</Text>
            <Text style={styles.headerSubtitle}>
              All your journeys in one place
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons
              name="ticket-outline"
              size={23}
              color={COLORS.secondary}
            />
          </View>
        </View>

        {/* Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <Ionicons
              name="airplane-outline"
              size={25}
              color={COLORS.gold}
            />
          </View>

          <View style={styles.summaryText}>
            <Text style={styles.summaryLabel}>YOUR JOURNEYS</Text>
            <Text style={styles.summaryTitle}>
              Every trip tells a story.
            </Text>
            <Text style={styles.summaryDescription}>
              You have {tickets.length} ticket
              {tickets.length === 1 ? "" : "s"} in your collection.
            </Text>
          </View>

          <Ionicons
            name="compass-outline"
            size={43}
            color="rgba(255,255,255,0.18)"
          />
        </View>

        {/* Filters */}
        <View style={styles.filterContainer}>
          {FILTERS.map((filter) => {
            const selected = activeFilter === filter;

            return (
              <Pressable
                key={filter}
                onPress={() => setActiveFilter(filter)}
                style={[
                  styles.filterButton,
                  selected && styles.activeFilter,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    selected && styles.activeFilterText,
                  ]}
                >
                  {filter}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Ticket list / Empty state */}
        {filteredTickets.length > 0 ? (
          <View style={styles.ticketList}>
            {filteredTickets.map((ticket) => {
              const statusLabel =
                ticket.status.charAt(0).toUpperCase() +
                ticket.status.slice(1);

              return (
                <View key={ticket.id} style={styles.ticketCard}>
                  <View style={styles.ticketTop}>
                    <View style={styles.destinationContainer}>
                      <Text style={styles.ticketLabel}>DESTINATION</Text>
                      <Text style={styles.destination}>
                        {ticket.destination}
                      </Text>
                      <View style={styles.locationRow}>
                        <Ionicons
                          name="location-outline"
                          size={12}
                          color={COLORS.secondary}
                        />
                        <Text style={styles.location}>
                          {ticket.location}
                        </Text>
                      </View>
                    </View>

                    <View
                      style={[
                        styles.statusBadge,
                        ticket.status === "completed" &&
                          styles.completedBadge,
                        ticket.status === "cancelled" &&
                          styles.cancelledBadge,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          ticket.status === "completed" &&
                            styles.completedText,
                          ticket.status === "cancelled" &&
                            styles.cancelledText,
                        ]}
                      >
                        {statusLabel}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.dashedDivider} />

                  {/* Journey details */}
                  <View style={styles.detailsRow}>
                    <TicketDetail
                      icon="calendar-outline"
                      label="TRAVEL DATE"
                      value={ticket.date}
                    />
                    <TicketDetail
                      icon="time-outline"
                      label="DURATION"
                      value={ticket.duration}
                    />
                    <TicketDetail
                      icon="people-outline"
                      label="TRAVELERS"
                      value={`${ticket.travelers}`}
                    />
                  </View>

                  {/* Traveller information */}
                  <View style={styles.travellerInfo}>
                    <View style={styles.travellerIcon}>
                      <Ionicons
                        name="person-outline"
                        size={17}
                        color={COLORS.secondary}
                      />
                    </View>

                    <View style={styles.travellerText}>
                      <Text style={styles.bookingLabel}>
                        TICKET HOLDER
                      </Text>
                      <Text style={styles.travellerName}>
                        {ticket.travellerName || "Traveller"}
                      </Text>
                      <Text style={styles.travellerMeta}>
                        {[
                          ticket.travellerAge
                            ? `${ticket.travellerAge} years`
                            : null,
                          ticket.travellerGender || null,
                        ]
                          .filter(Boolean)
                          .join(" • ")}
                      </Text>
                    </View>
                  </View>

                  {/* Booking information */}
                  <View style={styles.ticketFooter}>
                    <View>
                      <Text style={styles.bookingLabel}>BOOKING ID</Text>
                      <Text style={styles.bookingId}>
                        {ticket.bookingId}
                      </Text>
                    </View>

                    <View style={styles.amountContainer}>
                      <Text style={styles.bookingLabel}>
                        TICKET AMOUNT
                      </Text>
                      <Text style={styles.amount}>
                        ₹{Number(ticket.amount).toLocaleString("en-IN")}
                      </Text>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        ) : (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIllustration}>
              <View style={styles.emptyCircle}>
                <Ionicons
                  name="ticket-outline"
                  size={47}
                  color={COLORS.secondary}
                />
              </View>
              <View style={styles.smallPlane}>
                <Ionicons
                  name="airplane"
                  size={21}
                  color={COLORS.gold}
                />
              </View>
            </View>

            <Text style={styles.emptyTitle}>
              {activeFilter === "Upcoming"
                ? "No upcoming journeys"
                : `No ${activeFilter.toLowerCase()} tickets`}
            </Text>

            <Text style={styles.emptyDescription}>
              {activeFilter === "Upcoming"
                ? "Your next adventure is waiting. Explore amazing destinations and book your next journey with Pothik."
                : `Your ${activeFilter.toLowerCase()} travel tickets will appear here.`}
            </Text>

            {activeFilter === "Upcoming" && (
              <Pressable
                onPress={() => router.push("/(tabs)" as never)}
                style={({ pressed }) => [
                  styles.exploreButton,
                  pressed && { opacity: 0.8 },
                ]}
              >
                <Text style={styles.exploreButtonText}>
                  Explore Destinations
                </Text>
                <Ionicons
                  name="arrow-forward"
                  size={17}
                  color={COLORS.white}
                />
              </Pressable>
            )}
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Ionicons
            name="shield-checkmark-outline"
            size={15}
            color={COLORS.secondary}
          />
          <Text style={styles.footerText}>
            Your travel memories, safely kept with Pothik.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function TicketDetail({
  icon,
  label,
  value,
}: {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  label: string;
  value: string;
}) {
  return (
    <View style={styles.detailItem}>
      <Ionicons name={icon} size={16} color={COLORS.secondary} />
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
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
    fontSize: 23,
  },
  headerSubtitle: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 3,
  },
  headerIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#E5F0ED",
    alignItems: "center",
    justifyContent: "center",
  },

  summaryCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 21,
    padding: 19,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
    overflow: "hidden",
  },
  summaryIcon: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },
  summaryText: {
    flex: 1,
  },
  summaryLabel: {
    fontFamily: "Federant",
    color: COLORS.gold,
    fontSize: 9,
    letterSpacing: 1.5,
  },
  summaryTitle: {
    fontFamily: "Federant",
    color: COLORS.white,
    fontSize: 16,
    marginTop: 5,
  },
  summaryDescription: {
    fontFamily: "Federant",
    color: "#D0E4DF",
    fontSize: 9,
    marginTop: 5,
  },

  filterContainer: {
    flexDirection: "row",
    backgroundColor: "#E9F0EE",
    borderRadius: 14,
    padding: 4,
    marginBottom: 19,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 11,
    alignItems: "center",
    borderRadius: 11,
  },
  activeFilter: {
    backgroundColor: COLORS.primary,
  },
  filterText: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 11,
  },
  activeFilterText: {
    color: COLORS.white,
  },

  ticketList: {
    gap: 15,
  },
  ticketCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  ticketTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  destinationContainer: {
    flex: 1,
    marginRight: 10,
  },
  ticketLabel: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 9,
    letterSpacing: 1.2,
  },
  destination: {
    fontFamily: "Federant",
    color: COLORS.primary,
    fontSize: 20,
    marginTop: 5,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
    gap: 3,
  },
  location: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 10,
  },
  statusBadge: {
    backgroundColor: "#E6F3EE",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    fontFamily: "Federant",
    color: COLORS.secondary,
    fontSize: 9,
  },
  completedBadge: {
    backgroundColor: "#EEF0F0",
  },
  completedText: {
    color: "#657678",
  },
  cancelledBadge: {
    backgroundColor: "#FFF0EF",
  },
  cancelledText: {
    color: "#D15C5C",
  },
  dashedDivider: {
    borderTopWidth: 1,
    borderStyle: "dashed",
    borderColor: COLORS.border,
    marginVertical: 17,
  },
  detailsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  detailItem: {
    flex: 1,
    gap: 5,
  },
  detailLabel: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 8,
    marginTop: 3,
  },
  detailValue: {
    fontFamily: "Federant",
    color: COLORS.text,
    fontSize: 11,
  },

  travellerInfo: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F8F7",
    borderRadius: 12,
    padding: 11,
    marginTop: 17,
  },
  travellerIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: "#E5F0ED",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  travellerText: {
    flex: 1,
  },
  travellerName: {
    fontFamily: "Federant",
    color: COLORS.primary,
    fontSize: 12,
    marginTop: 3,
  },
  travellerMeta: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 9,
    marginTop: 2,
  },

  ticketFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginTop: 17,
    paddingTop: 13,
  },
  bookingLabel: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 8,
    letterSpacing: 0.7,
  },
  bookingId: {
    fontFamily: "Federant",
    color: COLORS.primary,
    fontSize: 11,
    marginTop: 4,
  },
  amountContainer: {
    alignItems: "flex-end",
  },
  amount: {
    fontFamily: "Federant",
    color: COLORS.secondary,
    fontSize: 15,
    marginTop: 4,
  },

  emptyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 22,
    paddingHorizontal: 23,
    paddingVertical: 30,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emptyIllustration: {
    width: 105,
    height: 105,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 17,
  },
  emptyCircle: {
    width: 85,
    height: 85,
    borderRadius: 30,
    backgroundColor: "#E9F3F0",
    alignItems: "center",
    justifyContent: "center",
  },
  smallPlane: {
    position: "absolute",
    right: 0,
    top: 2,
    width: 37,
    height: 37,
    borderRadius: 13,
    backgroundColor: "#FFF8E9",
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: {
    fontFamily: "Federant",
    color: COLORS.primary,
    fontSize: 19,
    textAlign: "center",
  },
  emptyDescription: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 20,
    textAlign: "center",
    marginTop: 10,
    marginBottom: 21,
  },
  exploreButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 19,
    paddingVertical: 13,
    borderRadius: 13,
  },
  exploreButtonText: {
    fontFamily: "Federant",
    color: COLORS.white,
    fontSize: 12,
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginTop: 24,
  },
  footerText: {
    fontFamily: "Federant",
    color: COLORS.muted,
    fontSize: 9,
  },
});
