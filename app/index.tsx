import React, { useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ToDoForm from "../ToDoForm";
import ToDoList from "../ToDoList";

export default function Page() {
  const [tasks, setTasks] = useState([
    { id: "1", text: "Buy groceries" },
    { id: "2", text: "Complete assignment" },
    { id: "3", text: "Go to the gym" },
  ]);

  const addTask = (task: string) => {
    if (task.trim() === "") {
      Alert.alert("Error", "Task cannot be empty");
      return;
    }
    const newTask = { id: Math.random().toString(), text: task };
    setTasks([...tasks, newTask]);
  };

  const removeTask = (taskId: string) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const clearTasks = () => {
    if (tasks.length === 0) {
      Alert.alert("Error", "No tasks to clear");
      return;
    }
    setTasks([]);
  };

  return (
    <View style={styles.container}>
      <ToDoList tasks={tasks} removeTask={removeTask} />
      <ToDoForm addTask={addTask} />
      <TouchableOpacity onPress={clearTasks} style={styles.clearButton}>
        <Text style={styles.clearButtonText}>Clear All Tasks</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  clearButton: {
    marginTop: 20,
    backgroundColor: "#d9534f",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
  },
  clearButtonText: {
    color: "#fff",
    fontSize: 16,
  },
});
