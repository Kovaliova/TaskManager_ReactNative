import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import { Alert, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { v4 as uuidv4 } from 'uuid';
import { Task } from '../types/Task';

interface TaskFormProps {
  // Callback triggered when a new task is created
  onSubmit: (task: Task) => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onSubmit }) => {
  // Local state for the form fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [dateTime, setDateTime] = useState<Date>(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  /**
   * Date picker handler
   * On Android, close the picker after selecting a date
   * Updates the date part of the dateTime state
   * Opens the time picker immediately on Android
   */
  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') setShowDatePicker(false);
    if (selectedDate) {
      const updatedDate = new Date(dateTime);
      updatedDate.setFullYear(selectedDate.getFullYear());
      updatedDate.setMonth(selectedDate.getMonth());
      updatedDate.setDate(selectedDate.getDate());
      setDateTime(updatedDate);

      if (Platform.OS === 'android') {
        setShowTimePicker(true); // open time picker immediately after date
      }
    }
  };

  /**
   * Time picker handler
   * On Android, close the picker after selecting time
   * Updates the time part of the dateTime state
   */
  const handleTimeChange = (event: any, selectedTime?: Date) => {
    if (Platform.OS === 'android') setShowTimePicker(false);
    if (selectedTime) {
      const updatedDate = new Date(dateTime);
      updatedDate.setHours(selectedTime.getHours());
      updatedDate.setMinutes(selectedTime.getMinutes());
      setDateTime(updatedDate);
    }
  };

  /**
   * Form submission
   * Creates a new task object and calls onSubmit
   * Resets the form after successful submission
   */
  const handleSubmit = () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a task title');
      return;
    }

    const newTask: Task = {
      id: uuidv4(), // generate a unique ID
      title,
      description,
      location,
      dateTime: dateTime.toISOString(),
      status: 'In Progress',
    };

    onSubmit(newTask);

    // Reset the form fields after adding a task
    setTitle('');
    setDescription('');
    setLocation('');
    setDateTime(new Date());
  };

  return (
    <View style={styles.container}>
      {/* 
        TextInputs with explicit text and placeholder colors
        placeholderTextColor ensures readability on iOS
        selectionColor sets the cursor color while editing
      */}
      <TextInput
        placeholder="Task Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
        placeholderTextColor="#888"
        selectionColor="#000"
      />
      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        style={styles.input}
        placeholderTextColor="#888"
        selectionColor="#000"
      />
      <TextInput
        placeholder="Location"
        value={location}
        onChangeText={setLocation}
        style={styles.input}
        placeholderTextColor="#888"
        selectionColor="#000"
      />

      {/* Date selection button */}
      <TouchableOpacity style={styles.dateButton} onPress={() => setShowDatePicker(true)}>
        <Text style={styles.dateButtonText}>
          {`Date & Time: ${dateTime.toLocaleString()}`}
        </Text>
      </TouchableOpacity>

      {/* Date picker */}
      {showDatePicker && (
        <DateTimePicker
          value={dateTime}
          mode="date"
          display="default"
          onChange={handleDateChange}
        />
      )}

      {/* Time picker */}
      {showTimePicker && (
        <DateTimePicker
          value={dateTime}
          mode="time"
          display="default"
          onChange={handleTimeChange}
        />
      )}

      {/* Submit button */}
      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitButtonText}>Add Task</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
    padding: 10,
    borderRadius: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff', // required for text visibility on iOS
    color: '#000', // text color
  },
  dateButton: {
    backgroundColor: '#5bc0de',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  dateButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  submitButton: {
    backgroundColor: '#5cb85c',
    padding: 10,
    borderRadius: 5,
  },
  submitButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default TaskForm;