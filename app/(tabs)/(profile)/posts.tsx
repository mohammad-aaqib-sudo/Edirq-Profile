import { Animated, View } from "react-native";
import ImageGrid from "../../../components/ImageGrid";
import { images } from "../../../constants/mockData";
import { useScroll } from "../../../contexts/ScrollContext";
import { useState, useEffect } from "react";

interface Image {
  id?: number;
  url?: string;
}

export default function PostsTab() {
  const { scrollY } = useScroll();
  const [fetchedImages, setFetchedImages] = useState<Image[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch("http://localhost:3000/images");
        const data = await response.json();
        setFetchedImages(data);
      } catch (error) {
        console.error("Error fetching images:", error);
        setFetchedImages(images.map((url, index) => ({ id: index + 1, url })));
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  const displayImages =
    fetchedImages.length > 0
      ? fetchedImages
      : images.map((url, index) => ({ id: index + 1, url }));

  return (
    <Animated.ScrollView
      className="flex-1 bg-white"
      onScroll={Animated.event(
        [{ nativeEvent: { contentOffset: { y: scrollY } } }],
        { useNativeDriver: true }
      )}
      scrollEventThrottle={16}
      showsVerticalScrollIndicator={false}
    >
      <View className="pb-6 px-4">
        <ImageGrid images={displayImages} />
      </View>
    </Animated.ScrollView>
  );
}
