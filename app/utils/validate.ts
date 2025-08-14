import { Task } from '../types/Task';

export const validateTask = (task: Task): string | null => {
  if (!task.title.trim()) return 'Title is required';
  if (!task.description.trim()) return 'Description is required';
  if (!task.dateTime.trim()) return 'Date and Time is required';
  if (!task.location.trim()) return 'Location is required';
  if (isNaN(Date.parse(task.dateTime))) return 'Invalid date format';
  return null;
};