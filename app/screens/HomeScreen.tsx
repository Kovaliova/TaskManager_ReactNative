import React, { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';
import { loadTasks, saveTasks } from '../storage/taskStorage';
import { Task, TaskStatus } from '../types/Task';

type SortOption = 'date' | 'status';

const HomeScreen: React.FC = () => {
  // State for storing all tasks
  const [tasks, setTasks] = useState<Task[]>([]);
  // State for sorting option
  const [sortBy, setSortBy] = useState<SortOption>('date');

  // Load tasks from local storage on mount
  useEffect(() => {
    const fetchTasks = async () => {
      const savedTasks = await loadTasks();
      setTasks(savedTasks);
    };
    fetchTasks();
  }, []);

  // Add new task and save to storage
  const addTask = async (task: Task) => {
    try {
      const updated = [...tasks, task];
      setTasks(updated);
      await saveTasks(updated);
    } catch (error) {
      Alert.alert('Error', 'Failed to save task');
    }
  };

  // Update status of a task and save
  const updateTaskStatus = async (id: string, status: TaskStatus) => {
    try {
      const updated = tasks.map(t => (t.id === id ? { ...t, status } : t));
      setTasks(updated);
      await saveTasks(updated);
    } catch (error) {
      Alert.alert('Error', 'Failed to update task status');
    }
  };

  // Delete task with confirmation
  const deleteTask = (id: string) => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const updated = tasks.filter(t => t.id !== id);
              setTasks(updated);
              await saveTasks(updated);
            } catch (error) {
              Alert.alert('Error', 'Failed to delete task');
            }
          },
        },
      ]
    );
  };

  // Sort tasks by date or status
  const getSortedTasks = () => {
    if (sortBy === 'date') {
      return [...tasks].sort(
        (a, b) =>
          new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime()
      );
    }
    // Custom order for status sorting
    const order = ['In Progress', 'Completed', 'Cancelled'];
    return [...tasks].sort(
      (a, b) => order.indexOf(a.status) - order.indexOf(b.status)
    );
  };

  // Show task details in an alert
  const viewDetails = (task: Task) => {
    Alert.alert(
      task.title,
      `Description: ${task.description}\nLocation: ${task.location}\nDate: ${new Date(task.dateTime).toLocaleString()}\nStatus: ${task.status}`
    );
  };

  // Sorting options for UI
  const sortOptions = [
    { label: 'Sort by Date', value: 'date' as SortOption },
    { label: 'Sort by Status', value: 'status' as SortOption },
  ];

  return (
    <View style={styles.container}>
      {/* Task input form */}
      <TaskForm onSubmit={addTask} />

      {/* Sorting buttons */}
      <View style={styles.sortButtons}>
        {sortOptions.map((option, index) => (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.sortButton,
              sortBy === option.value && styles.activeSort,
              index === sortOptions.length - 1 ? { marginRight: 0 } : {},
            ]}
            onPress={() => setSortBy(option.value)}
          >
            <Text style={styles.sortButtonText}>{option.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Task list */}
      <FlatList
        data={getSortedTasks()}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onUpdateStatus={updateTaskStatus}
            onDelete={deleteTask}
            onViewDetails={viewDetails}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  sortButtons: { flexDirection: 'row', marginBottom: 10 },
  sortButton: {
    backgroundColor: '#5bc0de',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginRight: 10,
  },
  activeSort: { backgroundColor: '#0275d8' },
  sortButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
});

export default HomeScreen;