import { StyleSheet } from "react-native";

import { Collapsible } from "@/components/ui/collapsible";
import { ExternalLink } from "@/components/external-link";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";

export default function AboutScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="code"
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">About</ThemedText>
      </ThemedView>
      <ThemedText>
        This is a task manager app built with React Native, Expo, and Convex.
      </ThemedText>
      <Collapsible title="Technologies">
        <ThemedText>This app uses:</ThemedText>
        <ThemedText>• React Native with Expo Router</ThemedText>
        <ThemedText>• Convex for backend and real-time data</ThemedText>
        <ThemedText>• TypeScript for type safety</ThemedText>
        <ExternalLink href="https://docs.convex.dev">
          <ThemedText type="link">Learn more about Convex</ThemedText>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="Features">
        <ThemedText>• Create, update, and delete tasks</ThemedText>
        <ThemedText>• Mark tasks as complete</ThemedText>
        <ThemedText>• Real-time synchronization</ThemedText>
        <ThemedText>• Dark mode support</ThemedText>
      </Collapsible>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#808080",
    bottom: -90,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
});
