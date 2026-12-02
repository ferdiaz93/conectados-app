import { Pressable, StyleSheet, View } from "react-native";

import { BorderRadius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

import { OnImage } from "./on-image-colors";

type PaginationDotsProps = {
  count: number;
  activeIndex: number;
  onPress: (index: number) => void;
};

export function PaginationDots({
  count,
  activeIndex,
  onPress,
}: PaginationDotsProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      {Array.from({ length: count }).map((_, index) => {
        const isActive = index === activeIndex;
        return (
          <Pressable key={index} onPress={() => onPress(index)} hitSlop={8}>
            <View
              style={[
                styles.dot,
                {
                  backgroundColor: isActive
                    ? theme.primary
                    : OnImage.dotInactive,
                },
              ]}
            />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.two,
  },
  dot: {
    width: Spacing.three,
    height: Spacing.three,
    borderRadius: BorderRadius.full,
  },
});
