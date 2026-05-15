import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { loadTasksFromStorage, Task } from '../store/taskStore';

export default function TotalScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    loadTasksFromStorage().then(setTasks);
  }, []);

  return (
    <ScrollView className="flex-1 bg-[#3A0519] p-5">
      <Text className="text-[#EF88AD] text-2xl font-bold mb-4">Task History</Text>
      {tasks.map((t) => (
        <View key={t.id} className="bg-[#670D2F] p-4 rounded-xl mb-3 border-l-4 border-[#A53860]">
          <Text className={`text-[#EF88AD] ${t.completed ? 'line-through opacity-50' : ''}`}>
            {t.title}
          </Text>
        </View>
      ))}
      {tasks.length === 0 && <Text className="text-[#A53860] text-center mt-10">No history found.</Text>}
    </ScrollView>
  );
}