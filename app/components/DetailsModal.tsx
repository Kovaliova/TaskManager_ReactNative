import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Task } from '../types/Task';

interface DetailsModalProps {
  visible: boolean;
  task: Task | null;
  onClose: () => void;
}

const DetailsModal: React.FC<DetailsModalProps> = ({ visible, task, onClose }) => {
  if (!task) return null;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>{task.title}</Text>
          <Text style={styles.item}>Description: {task.description || '—'}</Text>
          <Text style={styles.item}>Location: {task.location || '—'}</Text>
          <Text style={styles.item}>Date: {new Date(task.dateTime).toLocaleString()}</Text>
          <Text style={styles.item}>Status: {task.status}</Text>

          <TouchableOpacity style={styles.btn} onPress={onClose}>
            <Text style={styles.btnText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 8,
    width: '80%',
    maxWidth: 400,
  },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  item: { fontSize: 16, marginBottom: 5 },
  btn: {
    backgroundColor: '#2196F3',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 15,
  },
  btnText: { color: '#fff', fontWeight: 'bold' },
});

export default DetailsModal;