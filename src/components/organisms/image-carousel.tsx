import { Image, type ImageSource } from "expo-image";
import { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import {
  ChevronLeftIcon,
  HeartIcon,
  ShareIcon,
} from "react-native-heroicons/outline";
import { HeartIcon as HeartSolidIcon } from "react-native-heroicons/solid";

import { Badge } from "@/components/atoms/badge";
import { IconButton } from "@/components/atoms/icon-button";
import { Spacing } from "@/constants/theme";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const DEFAULT_HEIGHT = 300;

export type ImageCarouselProps = {
  images: ImageSource[];
  height?: number;
  onPressBack?: () => void;
  onPressShare?: () => void;
  onPressHeart?: () => void;
  isHeartActive?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function ImageCarousel({
  images,
  height = DEFAULT_HEIGHT,
  onPressBack,
  onPressShare,
  onPressHeart,
  isHeartActive = false,
  style,
}: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  return (
    <View style={[{ height }, style]}>
      <FlatList
        ref={flatListRef}
        data={images}
        keyExtractor={(_, i) => String(i)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(
            e.nativeEvent.contentOffset.x / SCREEN_WIDTH,
          );
          setCurrentIndex(index);
        }}
        renderItem={({ item }) => (
          <Image
            source={item}
            style={{ width: SCREEN_WIDTH, height }}
            contentFit="cover"
          />
        )}
        getItemLayout={(_, index) => ({
          length: SCREEN_WIDTH,
          offset: SCREEN_WIDTH * index,
          index,
        })}
      />

      {/* Top overlay controls */}
      <View style={styles.topLeft}>
        {onPressBack && (
          <IconButton
            icon={ChevronLeftIcon}
            onPress={onPressBack}
            variant="overlay"
          />
        )}
      </View>
      <View style={styles.topRight}>
        {onPressShare && (
          <IconButton
            icon={ShareIcon}
            onPress={onPressShare}
            variant="overlay"
          />
        )}
        {onPressHeart && (
          <IconButton
            icon={isHeartActive ? HeartSolidIcon : HeartIcon}
            onPress={onPressHeart}
            variant="overlay"
          />
        )}
      </View>

      {/* Counter badge */}
      {images.length > 1 && (
        <View style={styles.counter}>
          <Badge
            label={`${currentIndex + 1} / ${images.length}`}
            variant="default"
            size="medium"
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  topLeft: {
    position: "absolute",
    top: Spacing.three,
    left: Spacing.three,
  },
  topRight: {
    position: "absolute",
    top: Spacing.three,
    right: Spacing.three,
    flexDirection: "row",
    gap: Spacing.two,
  },
  counter: {
    position: "absolute",
    bottom: Spacing.three,
    right: Spacing.three,
  },
});
