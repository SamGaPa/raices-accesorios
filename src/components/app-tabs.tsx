import { Stack } from 'expo-router';

/** Keeps file-based routing ready for future prototype screens. */
export default function AppTabs() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
