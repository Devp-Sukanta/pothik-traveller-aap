
import { useSyncExternalStore } from "react";

export type TravellerGender = "Male" | "Female" | "Other";

export type TravellerProfile = {
  id: string;
  fullName: string;
  age: string;
  gender: TravellerGender;
};

let travellers: TravellerProfile[] = [];

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return travellers;
}

export function useSavedTravellers() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function addTraveller(profile: TravellerProfile) {
  travellers = [...travellers, profile];
  notify();
}

export function updateTraveller(profile: TravellerProfile) {
  travellers = travellers.map((item) =>
    item.id === profile.id ? profile : item
  );
  notify();
}

export function removeTraveller(id: string) {
  travellers = travellers.filter((item) => item.id !== id);
  notify();
}
