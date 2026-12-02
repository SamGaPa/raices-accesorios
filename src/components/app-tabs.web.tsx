import { Stack } from 'expo-router';

/** Web uses the same Expo Router stack as native for predictable routing. */
export default function AppTabs() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
