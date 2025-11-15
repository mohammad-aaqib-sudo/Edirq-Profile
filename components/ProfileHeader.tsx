import { View, Image, Text, TouchableOpacity } from "react-native";

export default function ProfileHeader() {
  return (
    <View className="relative h-72 overflow-hidden">
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        }}
        className="w-full h-full"
        resizeMode="cover"
      />
      <View className="absolute top-12 right-3 flex-row gap-2">
        <TouchableOpacity className="w-10 h-10 bg-black/50 rounded-full items-center justify-center">
          <Text className="text-white text-lg">⚙️</Text>
        </TouchableOpacity>
        <TouchableOpacity className="w-10 h-10 bg-black/50 rounded-full items-center justify-center">
          <Text className="text-white text-lg">📤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
