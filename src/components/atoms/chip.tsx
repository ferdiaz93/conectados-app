import {
  Pressable,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { BorderRadius, IconSize, Opacity, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Icon, type HeroIconComponent } from "./icon";
import { Typography } from "./typography";

export type ChipVariant =
  | "default"
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "overlay";

export type ChipProps = {
  /** Text displayed inside the chip. */
  label: string;
  /** Whether the chip is in the active/selected state. Defaults to `false`. */
  selected?: boolean;
  /** Callback fired on press. */
  onPress?: () => void;
  /**
   * Visual style:
   * - `'default'` — subtle surface fill (default).
   * - `'primary'` — filled accent background.
   * - `'secondary'` — filled secondary color.
   * - `'outline'` — transparent with a border.
   * - `'ghost'` — no background or border.
   * - `'overlay'` — semi-transparent dark background for use over images.
   */
  variant?: ChipVariant;
  /** Optional heroicon rendered to the left of the label. */
  leftIcon?: HeroIconComponent;
  /** Screen reader label; defaults to `label`. */
  accessibilityLabel?: string;
  /** Style applied to the `Pressable`. */
  style?: StyleProp<ViewStyle>;
};

/**
 * Selectable filter chip. Typically used in horizontal filter rows.
 *
 * @param label - Text displayed inside the chip.
 * @param selected - Whether the chip is in the active/selected state. Defaults to `false`.
 * @param onPress - Callback fired on press.
 * @param variant - Visual style: `'default'` (subtle fill), `'primary'` (accent fill), `'secondary'` (secondary fill), `'outline'` (bordered), `'ghost'` (no bg), `'overlay'` (dark, for use over images). Defaults to `'default'`.
 * @param leftIcon - Optional heroicon rendered to the left of the label.
 * @param style - Style applied to the `Pressable`.
 *
 * @example
 * <Chip label="Apartments" selected={selected} onPress={toggle} variant="primary" />
 */
export function Chip({
  label,
  selected = false,
  onPress,
  variant = "default",
  leftIcon,
  accessibilityLabel,
  style,
}: ChipProps) {
  const theme = useTheme();

  let bgColor: string = {
    default:   "transparent",
    primary:   "transparent",
    secondary: "transparent",
    outline:   "transparent",
    ghost:     "transparent",
    overlay:   "transparent",
  }[variant];

  if (selected) {
    bgColor = {
      default:   theme.surface,
      primary:   theme.primary,
      secondary: theme.secondary,
      outline:   "transparent",
      ghost:     "transparent",
      overlay:   theme.overlay,
    }[variant];
  }

  let fgColor: string = {
    default:   theme.textPrimary,
    primary:   theme.textPrimary,
    secondary: theme.textPrimary,
    outline:   theme.textPrimary,
    ghost:     theme.textPrimary,
    overlay:   theme.textPrimary,
  }[variant];

  if (selected) {
    fgColor = {
      default:   theme.textPrimary,
      primary:   theme.primaryText,
      secondary: theme.secondaryText,
      outline:   theme.textPrimary,
      ghost:     theme.textPrimary,
      overlay:   theme.primaryText,
    }[variant];
  }

  const textColor = fgColor;

  let borderColor: string = {
    default:   theme.border,
    primary:   theme.border,
    secondary: theme.border,
    outline:   theme.border,
    ghost:     "transparent",
    overlay:   "transparent",
  }[variant];

  if (selected) {
    borderColor = {
      default:   theme.border,
      primary:   "transparent",
      secondary: "transparent",
      outline:   theme.border,
      ghost:     "transparent",
      overlay:   "transparent",
    }[variant];
  }

  const iconColor = fgColor;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: bgColor, borderColor },
        pressed && styles.pressed,
        style,
      ]}
    >
      {leftIcon && (
        <Icon icon={leftIcon} size={IconSize.small} color={iconColor} />
      )}
      <Typography
        variant="bodySmall"
        weight="medium"
        style={{ color: textColor }}
      >
        {label}
      </Typography>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: Spacing.one,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  pressed: { opacity: Opacity.pressedStrong },
});
