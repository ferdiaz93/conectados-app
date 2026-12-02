import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, View, type ImageSourcePropType } from "react-native";

import { Typography } from "@/components/atoms/typography";
import { Spacing } from "@/constants/theme";

import { OnImage } from "./on-image-colors";

export type OnboardingSlide = {
  id: string;
  image: ImageSourcePropType;
  title: string;
  subtitle: string;
  /** Override del tamaño del título (preset `title3`=24 por defecto; slide 3 usa 22). */
  titleFontSize?: number;
};

type OnboardingSlideProps = {
  slide: OnboardingSlide;
  width: number;
  bottomOffset: number;
};

/** Portion of the slide covered by the photo; the rest is the solid scrim color. */
const IMAGE_HEIGHT = "75%";

export function OnboardingSlide({
  slide,
  width,
  bottomOffset,
}: OnboardingSlideProps) {
  return (
    <View style={[styles.slide, { width }]}>
      <View style={styles.imageArea}>
        <Image
          source={slide.image}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          accessibilityIgnoresInvertColors
        />
        <LinearGradient
          colors={OnImage.scrimGradient}
          style={styles.scrim}
          pointerEvents="none"
        />
      </View>

      <View style={[styles.textContainer, { bottom: bottomOffset }]}>
        <Typography
          preset="title3"
          style={[
            slide.titleFontSize ? { fontSize: slide.titleFontSize } : undefined,
            { color: OnImage.textPrimary },
          ]}
        >
          {slide.title}
        </Typography>
        <Typography
          preset="body"
          style={{ color: OnImage.textSecondary }}
        >
          {slide.subtitle}
        </Typography>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  slide: {
    flex: 1,
    overflow: "hidden",
  },
  imageArea: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: IMAGE_HEIGHT,
  },
  scrim: {
    position: "absolute",
    left: 0,
    right: 0,
    top: "45%",
    bottom: 0,
  },
  textContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.four,
    gap: Spacing.two,
  },
});
