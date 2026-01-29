import { useState, useCallback } from "react";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import React from "react";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";

type TaskInputProps = {
  onSubmit: (title: string) => void;
};

export const TaskInput = React.memo(function TaskInput({
  onSubmit,
}: TaskInputProps) {
  const [text, setText] = useState("");
  const backgroundColor = useThemeColor({}, "background");
  const textColor = useThemeColor({}, "text");
  const tintColor = useThemeColor({}, "tint");
  const borderColor = useThemeColor({}, "icon");

  const handleSubmit = useCallback(() => {
    if (text.trim()) {
      onSubmit(text.trim());
      setText("");
    }
  }, [text, onSubmit]);

  return (
    <ThemedView style={[styles.container, { borderColor }]}>
      <TextInput
        style={[styles.input, { color: textColor, backgroundColor }]}
        placeholder="Add a new task..."
        placeholderTextColor={borderColor}
        value={text}
        onChangeText={setText}
        onSubmitEditing={handleSubmit}
        returnKeyType="done"
      />
      <TouchableOpacity
        onPress={handleSubmit}
        style={[styles.button, { backgroundColor: tintColor }]}
        activeOpacity={0.7}
      >
        <IconSymbol name="add-circle" size={24} color="#fff" />
      </TouchableOpacity>
    </ThemedView>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginHorizontal: 16,
    marginVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 10,
    borderColor: "rgba(0,0,0,0.08)",
    backgroundColor: "rgba(0,0,0,0.02)",
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    fontWeight: "500",
  },
  button: {
    padding: 10,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    minWidth: 44,
    minHeight: 44,
    opacity: 0.9,
  },
});
