import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Task, TaskStatus } from '../types/Task';

interface TaskItemProps {
  task: Task;
  onUpdateStatus: (id: string, status: TaskStatus) => void;
  onDelete: (id: string) => void;
  onViewDetails: (task: Task) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onUpdateStatus, onDelete, onViewDetails }) => {
  /**
   * Determines background color based on task status
   * Helps visually distinguish tasks at a glance
   */
  const getBackgroundColor = () => {
    switch (task.status) {
      case 'In Progress':
        return '#fff3cd';
      case 'Completed':
        return '#d4edda';
      case 'Cancelled':
        return '#f8d7da';
      default:
        return '#ffffff';
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: getBackgroundColor() }]}>
      {/* Task info */}
      <Text style={styles.title}>{task.title}</Text>
      <Text style={styles.text}>{task.description}</Text>
      <Text style={styles.text}>Location: {task.location}</Text>
      <Text style={styles.text}>Date: {new Date(task.dateTime).toLocaleString()}</Text>
      <Text style={styles.text}>Status: {task.status}</Text>

      {/* Hint for swipe actions */}
      <Text style={styles.scrollHint}>Swipe → for actions</Text>

      {/* Action buttons */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.buttonRow}
        contentContainerStyle={{ paddingHorizontal: 5 }}
      >
        {/* Status buttons with distinct colors for contrast */}
        <TouchableOpacity
          style={[styles.statusButton, { backgroundColor: '#ffc107' }]} // yellow for In Progress
          onPress={() => onUpdateStatus(task.id, 'In Progress')}
        >
          <Text style={styles.buttonText}>In Progress</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.statusButton, { backgroundColor: '#28a745' }]} // green for Completed
          onPress={() => onUpdateStatus(task.id, 'Completed')}
        >
          <Text style={styles.buttonText}>Completed</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.statusButton, { backgroundColor: '#dc3545' }]} // red for Cancelled
          onPress={() => onUpdateStatus(task.id, 'Cancelled')}
        >
          <Text style={styles.buttonText}>Cancelled</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.statusButton, { backgroundColor: '#6c757d' }]} // gray for Delete
          onPress={() => onDelete(task.id)}
        >
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.statusButton, { backgroundColor: '#17a2b8' }]} // blue for Details
          onPress={() => onViewDetails(task)}
        >
          <Text style={styles.buttonText}>Details</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    borderBottomWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 10,
  },
  title: { fontWeight: 'bold', fontSize: 18, marginBottom: 5 },
  text: { fontSize: 14, marginBottom: 3, color: '#000000' },
  scrollHint: { fontSize: 12, color: '#007bff', marginTop: 5, marginBottom: 2 },
  buttonRow: { flexDirection: 'row', marginTop: 5 },
  statusButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 5,
    marginRight: 8,
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
});

export default TaskItem;