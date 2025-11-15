import {
  MaterialTopTabNavigationOptions,
  createMaterialTopTabNavigator,
} from "@react-navigation/material-top-tabs";
import { withLayoutContext } from "expo-router";

const { Navigator } = createMaterialTopTabNavigator();

export const MaterialTopTabs = withLayoutContext<
  MaterialTopTabNavigationOptions,
  typeof Navigator,
  any,
  any
>(Navigator);

export default function ProfileLayout() {
  return (
    <MaterialTopTabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderBottomWidth: 1,
          borderBottomColor: "#E5E5E5",
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarIndicatorStyle: {
          backgroundColor: "#00D9FF",
          height: 2,
        },
        tabBarActiveTintColor: "#00D9FF",
        tabBarInactiveTintColor: "#888888",
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: "600",
          textTransform: "none",
        },
        tabBarPressColor: "transparent",
      }}
    >
      <MaterialTopTabs.Screen name="posts" options={{ title: "Posts" }} />
      <MaterialTopTabs.Screen name="clips" options={{ title: "Clips" }} />
      <MaterialTopTabs.Screen name="tagged" options={{ title: "Tagged" }} />
    </MaterialTopTabs>
  );
}
