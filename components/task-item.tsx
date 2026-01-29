import { StyleSheet, TouchableOpacity, View } from "react-native";
import React, { useCallback } from "react";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";

export type Task = {
  _id: string;
  _creationTime: number;
  title: string;
  completed: boolean;
};

type TaskItemProps = {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
};

export const TaskItem = React.memo(function TaskItem({
  task,
  onToggle,
  onDelete,
}: TaskItemProps) {
  const iconColor = useThemeColor({}, "icon");
  const tintColor = useThemeColor({}, "tint");

  return (
    <ThemedView style={styles.container}>
      <TouchableOpacity
        style={styles.content}
        onPress={onToggle}
        activeOpacity={0.7}
      >
        <View style={styles.checkbox}>
          {task.completed ? (
            <IconSymbol name="check-circle" size={24} color={tintColor} />
          ) : (
            <IconSymbol
              name="radio-button-unchecked"
              size={24}
              color={iconColor}
            />
          )}
        </View>
        <ThemedText
          style={[styles.title, task.completed && styles.titleCompleted]}
        >
          {task.title}
        </ThemedText>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={onDelete}
        style={styles.deleteButton}
        activeOpacity={0.7}
      >
        <IconSymbol name="delete" size={20} color="#ff3b30" />
      </TouchableOpacity>
    </ThemedView>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginVertical: 6,
    borderRadius: 10,
    borderWidth: 0,
    backgroundColor: "rgba(0,0,0,0.02)",
  },
  content: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    marginRight: 14,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
  },
  titleCompleted: {
    textDecorationLine: "line-through",
    opacity: 0.4,
  },
  deleteButton: {
    padding: 10,
    marginLeft: 10,
    justifyContent: "center",
    alignItems: "center",
    minWidth: 44,
    minHeight: 44,
    opacity: 0.7,
  },
});
