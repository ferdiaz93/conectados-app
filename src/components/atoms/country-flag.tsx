import { Image } from "expo-image";
import { StyleSheet, type ImageStyle, type StyleProp } from "react-native";

import { BorderRadius } from "@/constants/theme";

const ASPECT_RATIO = 4 / 3;
const CDN_URL = "https://flagcdn.com/w160";

export type CountryFlagProps = Readonly<{
  /** ISO 3166-1 alpha-2 code, e.g. `"ES"`. Case-insensitive. */
  isoCode: string;
  /** Rendered height in pixels. Width is derived from a 4:3 ratio. Defaults to `18`. */
  size?: number;
  /** Style applied to the flag image. */
  style?: StyleProp<ImageStyle>;
}>;

/**
 * Country flag rendered from the flagcdn CDN via `expo-image` (cached, cross-platform).
 * Use ISO alpha-2 codes coming from the backend `Country.iso_code`.
 */
export function CountryFlag({ isoCode, size = 18, style }: CountryFlagProps) {
  return (
    <Image
      source={{ uri: `${CDN_URL}/${isoCode.toLowerCase()}.png` }}
      style={[
        { width: Math.round(size * ASPECT_RATIO), height: size },
        styles.flag,
        style,
      ]}
      contentFit="cover"
      transition={100}
      accessibilityIgnoresInvertColors
    />
  );
}

const styles = StyleSheet.create({
  flag: {
    borderRadius: BorderRadius.small,
  },
});
