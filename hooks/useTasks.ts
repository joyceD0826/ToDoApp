import { useState, useEffect } from 'react';
import { Task, loadTasksFromStorage, saveTasksToStorage } from '../store/taskStore';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    loadTasksFromStorage().then(setTasks);
  }, []);

  const updateTasks = (newTasks: Task[]) => {
    setTasks(newTasks);
    saveTasksToStorage(newTasks);
  };

  const addTask = (title: string) => {
    const newTask: Task = { id: Date.now().toString(), title, completed: false };
    updateTasks([newTask, ...tasks]);
  };

  const toggleTask = (id: string) => {
    updateTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    updateTasks(tasks.filter(t => t.id !== id));
  };

  return { tasks, addTask, toggleTask, deleteTask, updateTasks };
};