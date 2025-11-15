import { View, ScrollView, Text } from "react-native";
import ProfileHeader from "@/components/ProfileHeader";
import ProfileStats from "@/components/ProfileStats";
import ProfileBio from "@/components/ProfileBio";

export default function ClipsTab() {
  return (
    <ScrollView className="flex-1 bg-white">
      <View className="px-4 mt-8 items-center justify-center">
        <Text className="text-white text-lg">📹 Clips Coming Soon</Text>
        <Text className="text-text-secondary mt-2">No clips yet</Text>
      </View>
    </ScrollView>
  );
}
