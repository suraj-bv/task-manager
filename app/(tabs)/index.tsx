import { FlatList, StyleSheet, View } from "react-native";
import { useState, useCallback } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { TaskItem, type Task } from "@/components/task-item";
import { TaskInput } from "@/components/task-input";
import { Toast, type ToastType } from "@/components/toast";
import { Id } from "@/convex/_generated/dataModel";

export default function HomeScreen() {
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState<ToastType>("success");
  const [optimisticTasks, setOptimisticTasks] = useState<
    Record<string, boolean>
  >({});

  const tasks = useQuery(api.tasks.list) ?? [];
  const createTask = useMutation(api.tasks.create);
  const updateTask = useMutation(api.tasks.update);
  const deleteTask = useMutation(api.tasks.remove);

  const showToast = useCallback(
    (message: string, type: ToastType = "success") => {
      setToastMessage(message);
      setToastType(type);
      setToastVisible(true);
    },
    [],
  );

  const handleCreateTask = useCallback(
    (title: string) => {
      createTask({ title })
        .then(() => {
          showToast(`✓ Task "${title}" added successfully!`, "success");
        })
        .catch((error) => {
          showToast("Failed to add task. Please try again.", "error");
          console.error(error);
        });
    },
    [createTask, showToast],
  );

  const handleToggleTask = useCallback(
    (task: Task) => {
      // Optimistic update - update UI immediately
      const newCompletedState = !task.completed;
      setOptimisticTasks((prev) => ({
        ...prev,
        [task._id]: newCompletedState,
      }));

      // Send update to server
      updateTask({
        id: task._id as Id<"tasks">,
        completed: newCompletedState,
      }).catch(() => {
        // Revert on error
        setOptimisticTasks((prev) => {
          const updated = { ...prev };
          delete updated[task._id];
          return updated;
        });
      });
    },
    [updateTask],
  );

  const handleDeleteTask = useCallback(
    (taskId: string, taskTitle: string) => {
      deleteTask({ id: taskId as any })
        .then(() => {
          showToast(`✓ Task "${taskTitle}" deleted successfully!`, "success");
        })
        .catch((error) => {
          showToast("Failed to delete task. Please try again.", "error");
          console.error(error);
        });
    },
    [deleteTask, showToast],
  );

  const handleHideToast = useCallback(() => {
    setToastVisible(false);
  }, []);

  // Apply optimistic updates to tasks for instant UI feedback
  const displayTasks = tasks.map((task) => ({
    ...task,
    completed:
      optimisticTasks[task._id] !== undefined
        ? optimisticTasks[task._id]
        : task.completed,
  }));

  const completedCount = displayTasks.filter((t) => t.completed).length;
  const totalCount = displayTasks.length;

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.title}>
          My Tasks
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          {completedCount} of {totalCount} completed
        </ThemedText>
      </View>

      <TaskInput onSubmit={handleCreateTask} />

      <FlatList
        data={displayTasks}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={() => handleToggleTask(item)}
            onDelete={() => handleDeleteTask(item._id, item.title)}
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <ThemedView style={styles.emptyContainer}>
            <ThemedText style={styles.emptyText}>
              No tasks yet. Add one above to get started!
            </ThemedText>
          </ThemedView>
        }
      />

      <Toast
        visible={toastVisible}
        message={toastMessage}
        type={toastType}
        onHide={handleHideToast}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 32,
  },
  title: {
    marginBottom: 8,
    fontSize: 28,
    fontWeight: "600",
  },
  subtitle: {
    opacity: 0.6,
    fontSize: 14,
    fontWeight: "500",
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  emptyContainer: {
    padding: 60,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    textAlign: "center",
    opacity: 0.5,
    fontSize: 15,
    lineHeight: 22,
  },
});
