import {
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { BorderRadius, Opacity } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Icon, type HeroIconComponent } from "./icon";

export type IconButtonVariant = "default" | "primary" | "secondary" | "outline" | "ghost" | "overlay";

export type IconButtonProps = {
  /** Heroicon component to render inside the button. */
  icon: HeroIconComponent;
  /** Callback fired on press. */
  onPress: () => void;
  /**
   * Visual style:
   * - `'default'` — subtle surface fill (default).
   * - `'primary'` — filled accent background with contrast icon.
   * - `'secondary'` — filled secondary color with contrast icon.
   * - `'outline'` — transparent with a border.
   * - `'ghost'` — no background or border.
   * - `'overlay'` — semi-transparent dark background for use over images.
   */
  variant?: IconButtonVariant;
  /** Diameter of the circular touch target in pixels. Defaults to `36`. */
  size?: number;
  /** Size of the icon inside the button in pixels. Defaults to `18`. */
  iconSize?: number;
  /** Style applied to the outer `Pressable`. */
  style?: StyleProp<ViewStyle>;
  /** Label for screen readers (the button has no visible text). */
  accessibilityLabel?: string;
};

/**
 * Circular pressable icon button with three visual variants.
 * Always provide `accessibilityLabel` for screen reader support.
 *
 * @param icon - Heroicon component to render inside the button.
 * @param onPress - Callback fired on press.
 * @param variant - Visual style: `'default'` (subtle fill), `'primary'` (accent fill), `'secondary'` (secondary fill), `'outline'` (bordered), `'ghost'` (no bg), `'overlay'` (dark, for use over images). Defaults to `'default'`.
 * @param size - Diameter of the circular touch target in pixels. Defaults to `36`.
 * @param iconSize - Size of the icon inside the button in pixels. Defaults to `18`.
 * @param accessibilityLabel - Required label for screen readers.
 * @param style - Style applied to the outer `Pressable`.
 *
 * @example
 * <IconButton icon={XMarkIcon} onPress={onClose} accessibilityLabel="Close" />
 * <IconButton icon={HeartIcon} variant="overlay" onPress={onFave} accessibilityLabel="Favourite" />
 */
export function IconButton({
  icon,
  onPress,
  variant = "default",
  size = 36,
  iconSize = 18,
  style,
  accessibilityLabel,
}: Readonly<IconButtonProps>) {
  const theme = useTheme();

  const bgColor = {
    default: theme.surface,
    primary: theme.primary,
    secondary: theme.secondary,
    outline: "transparent",
    ghost: "transparent",
    overlay: theme.overlay,
  }[variant];

  const iconColor = {
    default: theme.textPrimary,
    primary: theme.primaryText,
    secondary: theme.secondaryText,
    outline: theme.textPrimary,
    ghost: theme.textPrimary,
    overlay: theme.primaryText,
  }[variant];

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={8}
      style={({ pressed }) => [pressed && styles.pressed, style]}
    >
      <View
        style={[
          styles.container,
          { width: size, height: size, backgroundColor: bgColor, borderColor: variant === "outline" ? theme.border : undefined },
          variant === "outline" && styles.outlined,
        ]}
      >
        <Icon icon={icon} size={iconSize} color={iconColor} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  outlined: { borderWidth: 1 },
  pressed: { opacity: Opacity.pressedStrong },
});
