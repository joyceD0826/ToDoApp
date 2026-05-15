import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, TextInput, ScrollView, Pressable, Alert } from 'react-native';
import { useRouter, Href } from 'expo-router';
import { Task, loadTasksFromStorage, saveTasksToStorage } from '../store/taskStore';
import { StatButton } from '../components/StatButton';
import { TaskItem } from '../components/TaskItem';

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputText, setInputText] = useState('');
  const router = useRouter();

  // Load data when the screen opens
  useEffect(() => {
    const init = async () => {
      const data = await loadTasksFromStorage();
      setTasks(data);
    };
    init();
  }, []);

  // Save data whenever the task list changes
  const updateAndSave = (newTasks: Task[]) => {
    setTasks(newTasks);
    saveTasksToStorage(newTasks);
  };

  const handleAddTask = () => {
    if (!inputText.trim()) {
      Alert.alert("Required", "Please enter a task.");
      return;
    }
    const newTask: Task = { 
      id: Date.now().toString(), 
      title: inputText.trim(), 
      completed: false 
    };
    updateAndSave([newTask, ...tasks]);
    setInputText('');
  };

  const toggleTask = (id: string) => {
    const updated = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    updateAndSave(updated);
  };

  const deleteTask = (id: string) => {
    Alert.alert("Delete Task", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => {
          updateAndSave(tasks.filter(t => t.id !== id));
        } 
      }
    ]);
  };

  // Calculate stats using useMemo for performance and reliability
  const stats = useMemo(() => ({
    total: tasks.length,
    done: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length
  }), [tasks]);

  return (
    <View className="flex-1 bg-[#3A0519] p-5">
      {/* Statistics Panel with Href Typecasting to fix Type Errors */}
      <View className="flex-row justify-between mb-6">
        <StatButton 
          label="Total" 
          count={stats.total} 
          onPress={() => router.push('/total' as Href)} 
        />
        <StatButton 
          label="Done" 
          count={stats.done} 
          onPress={() => router.push('/completed' as Href)} 
        />
        <StatButton 
          label="Pending" 
          count={stats.pending} 
          onPress={() => router.push('/pending' as Href)} 
        />
      </View>

      {/* Input Section */}
      <View className="flex-row mb-6">
        <TextInput
          className="flex-1 bg-[#670D2F] text-[#EF88AD] p-4 rounded-l-xl text-lg"
          placeholder="New task..."
          placeholderTextColor="#A53860"
          value={inputText}
          onChangeText={setInputText}
        />
        <Pressable 
          className="bg-[#A53860] px-6 justify-center rounded-r-xl active:bg-[#EF88AD]" 
          onPress={handleAddTask}
        >
          <Text className="text-white font-bold">ADD</Text>
        </Pressable>
      </View>

      {/* Main Task List */}
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {tasks.length === 0 ? (
          <View className="items-center mt-20">
            <Text className="text-[#A53860] text-xl font-bold">Nothing to do!</Text>
            <Text className="text-[#EF88AD] opacity-50">Add something to your list.</Text>
          </View>
        ) : (
          tasks.map((item) => (
            <TaskItem 
              key={item.id} 
              task={item} 
              onToggle={toggleTask} 
              onDelete={deleteTask} 
            />
          ))
        )}
      </ScrollView>

      {/* Bulk Actions Footer */}
      <View className="flex-row justify-around py-4 border-t border-[#670D2F] mt-2">
        <Pressable onPress={() => updateAndSave(tasks.map(t => ({...t, completed: true})))}>
          <Text className="text-[#EF88AD] font-bold">Mark All Done</Text>
        </Pressable>
        <Pressable onPress={() => updateAndSave(tasks.filter(t => !t.completed))}>
          <Text className="text-red-400 font-bold">Clear Finished</Text>
        </Pressable>
      </View>
    </View>
  );
}