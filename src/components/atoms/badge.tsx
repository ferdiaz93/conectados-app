import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

import { BorderRadius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Typography } from "./typography";

export type BadgeVariant =
  | "default"
  | "primary"
  | "secondary"
  | "outline"
  | "ghost";
export type BadgeSize = "small" | "medium";

export type BadgeProps = {
  /** Text displayed inside the badge. */
  label: string;
  /**
   * Visual style:
   * - `'default'` — muted surface background with primary text (default).
   * - `'primary'` — filled accent background with contrast text.
   * - `'secondary'` — filled secondary color with contrast text.
   * - `'outline'` — transparent background with a border.
   * - `'ghost'` — no background or border.
   */
  variant?: BadgeVariant;
  /** Size preset. Defaults to `'medium'`. */
  size?: BadgeSize;
  /** Style applied to the outer `View`. */
  style?: StyleProp<ViewStyle>;
};

/**
 * Pill-shaped label for categories, statuses, or counts.
 *
 * @param label - Text displayed inside the badge.
 * @param variant - Visual style: `'default'` (muted), `'primary'` (accent fill), `'secondary'` (secondary fill), `'outline'` (bordered), `'ghost'` (no bg). Defaults to `'default'`.
 * @param size - Size preset controlling padding. Defaults to `'medium'`.
 * @param style - Style applied to the outer `View`.
 *
 * @example
 * <Badge label="New" variant="primary" />
 * <Badge label="Sold" variant="outline" size="small" />
 */
export function Badge({
  label,
  variant = "default",
  size = "medium",
  style,
}: BadgeProps) {
  const theme = useTheme();

  const bgColor = {
    default: theme.surface,
    primary: theme.primary,
    secondary: theme.secondary,
    outline: "transparent",
    ghost: "transparent",
  }[variant];

  const textColor = {
    default: theme.textPrimary,
    primary: theme.primaryText,
    secondary: theme.secondaryText,
    outline: theme.textPrimary,
    ghost: theme.textPrimary,
  }[variant];

  const borderColor = {
    default: "transparent",
    primary: "transparent",
    secondary: "transparent",
    outline: theme.border,
    ghost: "transparent",
  }[variant];

  const sizeStyle = {
    small: styles.small,
    medium: styles.medium,
  }[size];

  return (
    <View
      style={[
        styles.base,
        sizeStyle,
        { backgroundColor: bgColor, borderColor },
        style,
      ]}
    >
      <Typography
        variant="caption"
        weight="medium"
        style={{ color: textColor }}
      >
        {label}
      </Typography>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    alignSelf: "flex-start",
  },
  small: {
    paddingHorizontal: Spacing.one,
    paddingVertical: Spacing.half,
  },
  medium: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
  },
});
