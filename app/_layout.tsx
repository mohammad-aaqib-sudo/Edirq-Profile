import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ScrollProvider } from "../contexts/ScrollContext";
// @ts-ignore: side-effect import without type declarations
import "../global.css";

export default function RootLayout() {
  return (
    <ScrollProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </ScrollProvider>
  );
}
