import { Animated, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Tabs } from "expo-router";
import ProfileHeader from "../../components/ProfileHeader";
import ProfileStats from "../../components/ProfileStats";
import ProfileBio from "../../components/ProfileBio";
import { HEADER_HEIGHT } from "../../constants/constantValues";
import { useScroll } from "../../contexts/ScrollContext";

export default function TabsLayout() {
  const { scrollY } = useScroll();

  const headerTranslate = scrollY.interpolate({
    inputRange: [0, HEADER_HEIGHT],
    outputRange: [0, -HEADER_HEIGHT],
    extrapolate: "clamp",
  });

  const tabsTranslate = scrollY.interpolate({
    inputRange: [0, HEADER_HEIGHT],
    outputRange: [0, -HEADER_HEIGHT],
    extrapolate: "clamp",
  });

  const smallHeaderOpacity = scrollY.interpolate({
    inputRange: [HEADER_HEIGHT - 40, HEADER_HEIGHT],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Sticky small header - shows on scroll */}
      <Animated.View
        className="absolute top-10 h-16 bg-white px-4 z-30 w-full justify-center border-b border-gray-200"
        style={{ opacity: smallHeaderOpacity }}
      >
        <Text className="text-xl font-bold">Joy Alexander</Text>
      </Animated.View>

      {/* Animated header section */}
      <Animated.View
        style={{
          transform: [{ translateY: headerTranslate }],
          zIndex: 10,
        }}
      >
        <ProfileHeader />
        <View className="px-4 bg-white relative -top-14 rounded-t-3xl">
          <ProfileStats />
          <ProfileBio />
        </View>
      </Animated.View>

      {/* Tabs container with animation */}
      <Animated.View
        className="flex-1"
        style={{
          transform: [{ translateY: tabsTranslate }],
          zIndex: 20,
        }}
      >
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: { display: "none" },
          }}
        >
          <Tabs.Screen name="(profile)" />
        </Tabs>
      </Animated.View>
    </SafeAreaView>
  );
}
