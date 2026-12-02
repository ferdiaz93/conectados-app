import type { ComponentType } from "react";
import type { SvgProps } from "react-native-svg";

import { ThemeColor } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

/** Type signature shared by all `react-native-heroicons` components. */
export type HeroIconComponent = ComponentType<
  SvgProps & { size?: number; color?: string; strokeWidth?: number }
>;

export type IconVariant = "outline" | "solid" | "mini";

export type IconProps = {
  /** A heroicon component, e.g. `HomeIcon` from `react-native-heroicons/outline`. */
  icon: HeroIconComponent;
  /** Icon size in pixels. Defaults to `20`. */
  size?: number;
  /**
   * Either a `ThemeColor` key (resolved to the current theme value)
   * or a raw CSS/hex color string. Defaults to `'text'`.
   */
  color?: ThemeColor | (string & {});
  /** Intended icon variant — informational only, does not change rendering. */
  variant?: IconVariant;
  /** SVG stroke width for outline icons. Defaults to `1.5`. */
  strokeWidth?: number;
};

/**
 * Thin wrapper around heroicon SVG components that resolves theme color keys
 * and applies consistent defaults.
 *
 * @param icon - A heroicon component, e.g. `HomeIcon` from `react-native-heroicons/outline`.
 * @param size - Icon size in pixels. Defaults to `20`.
 * @param color - Theme color key or raw hex/CSS string. Defaults to `'text'`.
 * @param variant - Informational only — does not change rendering.
 * @param strokeWidth - SVG stroke width for outline icons. Defaults to `1.5`.
 *
 * @example
 * import { HomeIcon } from 'react-native-heroicons/outline';
 * <Icon icon={HomeIcon} size={24} color="accent" />
 */
export function Icon({
  icon: IconComponent,
  size = 20,
  color = "text",
  strokeWidth = 1.5,
}: IconProps) {
  const theme = useTheme();

  const resolvedColor =
    color in theme ? theme[color as ThemeColor] : (color as string);

  return (
    <IconComponent
      size={size}
      color={resolvedColor}
      strokeWidth={strokeWidth}
    />
  );
}
