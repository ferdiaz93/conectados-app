import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { BorderRadius, Opacity, Spacing, TextPresets } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Typography } from "./typography";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "small" | "medium" | "large";

const LARGE_HEIGHT = 51;

export type ButtonProps = Omit<PressableProps, "style"> & {
  /** Button label text. */
  label: string;
  /**
   * Visual style:
   * - `'primary'` — filled accent background (default).
   * - `'secondary'` — filled with the primary text color.
   * - `'outline'` — transparent with a border.
   * - `'ghost'` — no background or border.
   */
  variant?: ButtonVariant;
  /** Size preset controlling padding and height. Defaults to `'large'` (CTA Figma 51 / Lexend 20). */
  size?: ButtonSize;
  /** Shows an `ActivityIndicator` in place of the label and disables the button. */
  loading?: boolean;
  /** Stretches the button to 100% of its container width. */
  fullWidth?: boolean;
  /**
   * Shrinks the label font down (hasta ~0.7×) para que un texto largo entre en
   * una sola línea sin achicar el botón. Off por defecto.
   */
  autoShrinkLabel?: boolean;
  /** Style applied to the `Pressable`. */
  style?: StyleProp<ViewStyle>;
};

/**
 * Primary action button with loading state, multiple variants, and sizes.
 *
 * @param label - Button label text.
 * @param variant - Visual style: `'primary'` (accent fill), `'secondary'` (text fill), `'outline'` (bordered), `'ghost'` (no bg). Defaults to `'primary'`.
 * @param size - Size preset. Defaults to `'large'` (alto 51, Lexend Bold 20/26).
 *   `'small'` para cards / acciones compactas. `'medium'` para CTAs secundarios más chicos.
 * @param loading - Shows an `ActivityIndicator` and disables the button.
 * @param fullWidth - Stretches the button to 100% of its container.
 * @param disabled - Disables interaction and reduces opacity.
 * @param onPress - Callback fired on press.
 * @param style - Style applied to the `Pressable`.
 *
 * @example
 * <Button label="Save" onPress={handleSave} loading={isSaving} />
 * <Button label="Cancel" variant="ghost" size="small" />
 */
export function Button({
  label,
  variant = "primary",
  size = "large",
  loading = false,
  fullWidth = false,
  autoShrinkLabel = false,
  disabled,
  style,
  ...rest
}: ButtonProps) {
  const theme = useTheme();

  const bgColor = {
    primary: theme.primary,
    secondary: theme.secondary,
    outline: "transparent",
    ghost: "transparent",
  }[variant];

  const textColor = {
    primary: theme.primaryText,
    secondary: theme.secondaryText,
    outline: theme.textPrimary,
    ghost: theme.textPrimary,
  }[variant];

  const borderColor = {
    primary: "transparent",
    secondary: "transparent",
    outline: theme.border,
    ghost: "transparent",
  }[variant];

  const textVariant = {
    small: "caption",
    medium: "bodySmall",
    large: "body",
  }[size] as "caption" | "bodySmall" | "body";

  return (
    <Pressable
      disabled={disabled || loading}
      style={({ pressed }) => {
        const sizeStyle = styles[size];
        const outlineStyle = variant === "outline" && styles.outlined;
        const fullWidthStyle = fullWidth && styles.fullWidth;
        const colorStyle = { backgroundColor: bgColor, borderColor };
        const pressedStyle = (pressed || disabled) && styles.pressed;
        const disabledStyle = disabled && { opacity: Opacity.disabled };

        return [
          styles.base,
          sizeStyle,
          outlineStyle,
          fullWidthStyle,
          colorStyle,
          pressedStyle,
          disabledStyle,
          style,
        ];
      }}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={textColor} size="small" />
      ) : (
        <Typography
          variant={textVariant}
          family="accent"
          weight="bold"
          numberOfLines={1}
          adjustsFontSizeToFit={autoShrinkLabel}
          minimumFontScale={autoShrinkLabel ? 0.7 : undefined}
          style={[
            size === "large" && styles.largeLabel,
            autoShrinkLabel && styles.fitLabel,
            { color: textColor },
          ]}
        >
          {label}
        </Typography>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: "transparent",
  },
  small: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one + Spacing.half,
  },
  medium: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two + Spacing.half,
  },
  large: {
    height: LARGE_HEIGHT,
    paddingHorizontal: Spacing.five,
    paddingVertical: 0,
  },
  largeLabel: {
    ...TextPresets.button,
    textAlign: "center",
  },
  // Acota el ancho del label para que `adjustsFontSizeToFit` sepa a qué encoger.
  fitLabel: {
    flex: 1,
    textAlign: "center",
  },
  outlined: { borderWidth: 1 },
  fullWidth: { width: "100%" },
  pressed: { opacity: Opacity.pressed },
  primary: {},
  secondary: {},
  outline: {},
  ghost: {},
});
