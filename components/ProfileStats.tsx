import { View, Text, TouchableOpacity, Image } from "react-native";

export default function ProfileStats() {
  return (
    <View className=" mt-4 flex-row justify-between items-center">
      <View className=" flex-row items-center gap-4">
        <View className="w-24 h-24 rounded-full border-2 border-background overflow-hidden">
          <Image
            source={{ uri: "https://i.pravatar.cc/300" }}
            className="w-full h-full"
            resizeMode="cover"
          />
        </View>
        <View>
          <Text className="text-background text-xl font-bold">
            Joy Alexander
          </Text>
          <Text className=" text-gray-400 text-sm font-semibold">J_Jay</Text>
        </View>
      </View>
      <View className=" flex-row gap-2 items-center">
        <TouchableOpacity className="bg-primary px-6 py-2 rounded-full">
          <Text className="text-white font-semibold">Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text className="text-background text-lg">⋯</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
