
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
} from "react-native";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import type { ComponentProps } from "react";

type CustomBottomTabProps = Parameters<
  NonNullable<ComponentProps<typeof Tabs>["tabBar"]>
>[0];

const COLORS = {
  deepBlue: "#073B4C",
  turquoise: "#20B8B0",
  gold: "#D9B86C",
  activeGreen: "#20B8B0",
  white: "#FFFFFF",
};

const tabConfig = {
  index: {
    label: "Home",
    icon: "home-outline" as const,
    activeIcon: "home" as const,
  },
  explore: {
    label: "Explore",
    icon: "compass-outline" as const,
    activeIcon: "compass" as const,
  },
  profile: {
    label: "Me",
    icon: "person-circle-outline" as const,
    activeIcon: "person" as const,
  },
};

export default function CustomBottomTab({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: CustomBottomTabProps) {
  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.wrapper,
        { paddingBottom: Math.max(insets.bottom, 10) },
      ]}
    >
      <BlurView
        intensity={Platform.OS === "ios" ? 75 : 90}
        tint="dark"
        style={styles.blurContainer}
      >
        <View style={styles.tabContainer}>
          {state.routes.map((route, index) => {
            const config =
              tabConfig[route.name as keyof typeof tabConfig];

            if (!config) return null;

            const isFocused = state.index === index;

            const onPress = () => {
              const event = emitter.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigateToTab(route.key);
              }
            };

            return (
              <Pressable
                key={route.key}
                onPress={onPress}
                accessibilityRole="tab"
                accessibilityState={{ selected: isFocused }}
                style={styles.tabButton}
              >
                <View
                  style={[
                    styles.iconCircle,
                    isFocused && styles.activeIconCircle,
                  ]}
                >
                  <Ionicons
                    name={isFocused ? config.activeIcon : config.icon}
                    size={22}
                    color={
                      isFocused ? COLORS.deepBlue : COLORS.white
                    }
                  />
                </View>

                <Text
                  style={[
                    styles.tabLabel,
                    isFocused && styles.activeTabLabel,
                  ]}
                >
                  {config.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
  },
  blurContainer: {
    overflow: "hidden",
    borderRadius: 20,
    backgroundColor: "rgba(7, 59, 76, 0.94)",
    borderWidth: 1,
    // borderColor: "rgba(32, 184, 176, 0.35)",
  },
  tabContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 5,
    paddingTop: 10,
    paddingBottom: 8,
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  activeIconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.activeGreen,
    alignItems: "center",
    justifyContent: "center",
  },
  tabLabel: {
    fontSize: 10,
    color: "rgba(255,255,255,0.75)",
    fontWeight: "500",
  },
  activeTabLabel: {
    color: COLORS.gold,
    fontWeight: "700",
  },
});
