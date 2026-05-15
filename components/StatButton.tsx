import React from 'react';
import { Text, Pressable } from 'react-native';

interface Props {
  label: string;
  count: number;
  onPress: () => void;
}

export const StatButton = ({ label, count, onPress }: Props) => (
  <Pressable 
    onPress={onPress} 
    className="bg-[#A53860] p-4 rounded-2xl flex-1 mx-1 items-center justify-center shadow-lg active:bg-[#EF88AD]"
  >
    <Text className="text-white font-black text-xl">{count}</Text>
    <Text className="text-[#EF88AD] text-[10px] uppercase font-bold text-center">
      {label}
    </Text>
  </Pressable>
);