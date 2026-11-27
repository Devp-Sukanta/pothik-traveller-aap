
import { useSyncExternalStore } from "react";

export type TicketStatus = "upcoming" | "completed" | "cancelled";

export type Ticket = {
  id: string;
  bookingId: string;
  destination: string;
  location: string;
  date: string;
  duration: string;
  travelers: number;
  travellerName: string;
  travellerAge: string;
  travellerGender: string;
  amount: number;
  paymentId: string;
  status: TicketStatus;
};

let tickets: Ticket[] = [];

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return tickets;
}

export function useTickets() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function addTickets(newTickets: Ticket[]) {
  tickets = [...newTickets, ...tickets];
  notify();
}

export function updateTicketStatus(
  ticketId: string,
  status: TicketStatus
) {
  tickets = tickets.map((ticket) =>
    ticket.id === ticketId ? { ...ticket, status } : ticket
  );
  notify();
}

export function clearTickets() {
  tickets = [];
  notify();
}
