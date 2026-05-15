import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#3A0519' }, // Deep Plum
        headerTintColor: '#EF88AD', // Soft Pink
        headerTitleStyle: { fontWeight: 'bold' },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="index" options={{ title: 'My To-Do' }} />
      <Stack.Screen name="total" options={{ title: 'All Tasks' }} />
      <Stack.Screen name="completed" options={{ title: 'Completed' }} />
      <Stack.Screen name="pending" options={{ title: 'Pending' }} />
    </Stack>
  );
}