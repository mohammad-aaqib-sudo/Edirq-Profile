import {
  View,
  Image,
  FlatList,
  Dimensions,
  TouchableOpacity,
} from "react-native";

interface ImageItem {
  id?: number;
  url?: string;
}

interface ImageGridProps {
  images: (ImageItem | string)[];
}

export default function ImageGrid({ images }: ImageGridProps) {
  const screenWidth = Dimensions.get("window").width;
  const imageSize = (screenWidth - 36) / 2; // 2 columns with padding

  return (
    <FlatList
      data={images}
      numColumns={2}
      scrollEnabled={false}
      keyExtractor={(item, index) =>
        typeof item === "string"
          ? index.toString()
          : item.id?.toString() || index.toString()
      }
      contentContainerStyle={{ paddingTop: 8, paddingBottom: 24, flex: 1 }}
      columnWrapperStyle={{ gap: 8 }}
      renderItem={({ item }) => {
        const imageUrl = typeof item === "string" ? item : item.url || "";
        return (
          <TouchableOpacity
            style={{ width: imageSize, height: imageSize }}
            className="rounded-2xl overflow-hidden mb-2"
          >
            <Image
              source={{ uri: imageUrl }}
              className="w-full h-full"
              resizeMode="cover"
            />
          </TouchableOpacity>
        );
      }}
    />
  );
}
