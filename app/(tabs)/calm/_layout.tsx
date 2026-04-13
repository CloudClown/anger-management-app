import { Stack } from 'expo-router';

export default function CalmLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        gestureEnabled: true,
        fullScreenGestureEnabled: true,
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="breathing" options={{ headerShown: false, gestureEnabled: true, fullScreenGestureEnabled: true }} />
      <Stack.Screen name="grounding" options={{ headerShown: false, gestureEnabled: true, fullScreenGestureEnabled: true }} />
    </Stack>
  );
}
