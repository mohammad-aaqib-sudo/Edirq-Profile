import { View, Text, TouchableOpacity } from "react-native";

export default function ProfileBio() {
  return (
    <View className="mt-4">
      <Text className="text-text-secondary mb-2">
        Better things are coming !!
      </Text>
      <TouchableOpacity>
        <Text className="text-blue-400 mb-4">
          https://yourdesignagency.bkko.frame...
          <Text className="text-text-secondary"> See more</Text>
        </Text>
      </TouchableOpacity>

      <View className="flex-row justify-around pt-4">
        <View className="items-center">
          <Text className="text-background text-lg font-extrabold">14K</Text>
          <Text className="text-text-secondary text-sm">Posts</Text>
        </View>
        <View className="items-center">
          <Text className="text-background text-lg font-bold">12K</Text>
          <Text className="text-text-secondary text-sm">Followers</Text>
        </View>
        <View className="items-center">
          <Text className="text-background text-lg font-bold">2K</Text>
          <Text className="text-text-secondary text-sm">Following</Text>
        </View>
      </View>
    </View>
  );
}
