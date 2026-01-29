import "react-native-get-random-values"; // ✅ MUST BE FIRST - Required for Convex
import "react-native-reanimated";

import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ConvexProvider, ConvexReactClient } from "convex/react";

import { useColorScheme } from "@/hooks/use-color-scheme";

/**
 * Initialize Convex Client
 *
 * Production: Uses EXPO_PUBLIC_CONVEX_URL (set in EAS environment variables)
 * Fallback: Production deployment URL
 *
 * URLs:
 * - Production: https://frugal-fish-92.convex.cloud (your prod deployment)
 * - Development: Use 'npx convex dev' in another terminal for local testing
 */
const CONVEX_URL =
  process.env.EXPO_PUBLIC_CONVEX_URL || "https://frugal-fish-92.convex.cloud";

// Initialize the Convex client with the appropriate URL
const convex = new ConvexReactClient(CONVEX_URL);

/**
 * Navigation settings
 * initialRouteName: Start with the tabs navigation
 */
export const unstable_settings = {
  initialRouteName: "(tabs)",
};

/**
 * Root Layout Component
 * Wraps entire app with:
 * - Convex Provider (database/real-time sync)
 * - Theme Provider (dark/light mode)
 * - Navigation Stack (routing)
 */
export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ConvexProvider client={convex}>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </ConvexProvider>
  );
}
