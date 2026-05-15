import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { loadTasksFromStorage, Task } from '../store/taskStore';

export default function CompletedScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    loadTasksFromStorage().then(res => setTasks(res.filter(t => t.completed)));
  }, []);

  return (
    <ScrollView className="flex-1 bg-[#3A0519] p-5">
      <Text className="text-[#EF88AD] text-2xl font-bold mb-5">Completed Tasks</Text>
      {tasks.map(t => (
        <View key={t.id} className="bg-[#670D2F] p-4 rounded-xl mb-2">
          <Text className="text-[#EF88AD] line-through italic">{t.title}</Text>
        </View>
      ))}
    </ScrollView>
  );
}