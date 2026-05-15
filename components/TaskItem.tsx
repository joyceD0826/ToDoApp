import { View, Text, Pressable } from 'react-native';
import { Task } from '../store/taskStore';

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TaskItem = ({ task, onToggle, onDelete }: Props) => (
  <View className={`flex-row items-center bg-[#670D2F] p-4 rounded-xl mb-3 ${task.completed ? 'opacity-50' : 'opacity-100'}`}>
    <Pressable onPress={() => onToggle(task.id)} className="flex-1 flex-row items-center">
      <View className={`w-6 h-6 rounded border-2 border-[#EF88AD] mr-3 items-center justify-center ${task.completed ? 'bg-[#A53860]' : ''}`}>
        {task.completed && <Text className="text-white text-xs">✓</Text>}
      </View>
      <Text className={`text-[#EF88AD] text-lg ${task.completed ? 'line-through italic' : ''}`}>
        {task.title}
      </Text>
    </Pressable>
    
    <Pressable onPress={() => onDelete(task.id)} className="bg-[#3A0519] p-2 rounded-lg">
      <Text>🗑️</Text>
    </Pressable>
  </View>
);