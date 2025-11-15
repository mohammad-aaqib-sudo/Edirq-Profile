import { View, ScrollView, Text } from "react-native";
import ProfileHeader from "@/components/ProfileHeader";
import ProfileStats from "@/components/ProfileStats";
import ProfileBio from "@/components/ProfileBio";

export default function TaggedTab() {
  return (
    <ScrollView className="flex-1 bg-white">
      <View className="px-4 mt-8 items-center justify-center">
        <Text className="text-white text-lg">🏷️ Tagged Posts</Text>
        <Text className="text-text-secondary mt-2">No tagged posts yet</Text>
      </View>
    </ScrollView>
  );
}
