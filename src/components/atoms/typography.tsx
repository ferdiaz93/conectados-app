import { StyleSheet, Text, type TextProps } from "react-native";

import {
  FontSize,
  Fonts,
  LineHeight,
  TextPresets,
  type TextPreset,
  ThemeColor,
} from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export type TypographyVariant =
  | "h1"
  | "h2"
  | "h3"
  | "body"
  | "bodySmall"
  | "caption"
  | "label";
export type TypographyWeight = "light" | "regular" | "medium" | "semibold" | "bold";
/**
 * Font family:
 * - `"brand"` (default) → Urbane Rounded, para títulos y párrafos.
 * - `"accent"` → Lexend Giga, para textos de acento / tarjetas.
 */
export type TypographyFamily = "brand" | "accent";

export type TypographyProps = TextProps & {
  /**
   * Design-system text token (Figma scale): sets family + size + line-height.
   * Prefer this over `variant` for new UI. `weight`/`family`/`style` still override.
   */
  preset?: TextPreset;
  /** Visual style preset. Defaults to `'body'`. Ignored when `preset` is set. */
  variant?: TypographyVariant;
  /** Overrides the font weight defined by the variant/preset. */
  weight?: TypographyWeight;
  /** Font family. `'brand'` (Urbane Rounded, default) or `'accent'` (Lexend Giga). */
  family?: TypographyFamily;
  /** Theme color key for the text. Defaults to `'text'`. */
  color?: ThemeColor;
  /** Text alignment. */
  align?: "left" | "center" | "right";
  /** Renders a line-through decoration. */
  strikethrough?: boolean;
};

// Peso por defecto de cada variante (se usa cuando no se pasa `weight`).
const VARIANT_WEIGHT: Record<TypographyVariant, TypographyWeight> = {
  h1: "semibold",
  h2: "semibold",
  h3: "semibold",
  body: "medium",
  bodySmall: "medium",
  caption: "regular",
  label: "medium",
};

// Urbane Rounded no tiene Light real en algunos pesos; se mapea lo cargado.
const BRAND_FAMILY: Record<TypographyWeight, string> = {
  light: Fonts.light,
  regular: Fonts.regular,
  medium: Fonts.medium,
  semibold: Fonts.semibold,
  bold: Fonts.bold,
};

// Lexend Giga: cargamos Regular / Medium / Bold; el resto cae al más cercano.
const ACCENT_FAMILY: Record<TypographyWeight, string> = {
  light: Fonts.accent,
  regular: Fonts.accent,
  medium: Fonts.accentMedium,
  semibold: Fonts.accentBold,
  bold: Fonts.accentBold,
};

function resolveFontFamily(family: TypographyFamily, weight: TypographyWeight) {
  return (family === "accent" ? ACCENT_FAMILY : BRAND_FAMILY)[weight];
}

/**
 * Base text component. Always use this instead of React Native's `Text`
 * to ensure consistent typography and theme-aware colors.
 *
 * La app usa dos familias: `'brand'` (Urbane Rounded, títulos y párrafos) por
 * defecto, y `'accent'` (Lexend Giga, textos de acento / tarjetas) vía `family`.
 *
 * @param variant - Visual style preset (`h1`–`h3`, `body`, `bodySmall`, `caption`, `label`). Defaults to `'body'`.
 * @param weight - Overrides the font weight defined by the variant.
 * @param family - Font family: `'brand'` (Urbane Rounded, default) o `'accent'` (Lexend Giga).
 * @param color - Theme color key for the text. Defaults to `'text'`.
 * @param align - Text alignment.
 * @param strikethrough - Renders a line-through decoration.
 * @param style - Additional styles forwarded to the inner `Text`.
 *
 * @example
 * <Typography variant="h2" weight="bold" color="textSecondary">Hello</Typography>
 * <Typography family="accent">Label de tarjeta</Typography>
 */
export function Typography({
  preset,
  variant = "body",
  weight,
  family,
  color = "textPrimary",
  align,
  strikethrough,
  style,
  ...rest
}: TypographyProps) {
  const theme = useTheme();

  const presetStyle = preset ? TextPresets[preset] : undefined;

  // fontFamily: `weight`/`family` explícitos ganan; luego el preset (que ya
  // trae su fontFamily); si no hay preset, se resuelve desde el variant.
  const fontFamilyOverride =
    weight || family
      ? resolveFontFamily(family ?? "brand", weight ?? VARIANT_WEIGHT[variant])
      : presetStyle
        ? undefined
        : resolveFontFamily("brand", VARIANT_WEIGHT[variant]);

  return (
    <Text
      style={[
        !presetStyle && styles[variant],
        presetStyle,
        fontFamilyOverride ? { fontFamily: fontFamilyOverride } : undefined,
        { color: theme[color] },
        align && { textAlign: align },
        strikethrough && { textDecorationLine: "line-through" },
        style,
      ]}
      {...rest}
    />
  );
}

// Las variantes definen tamaño / interlineado; la familia y el peso se
// resuelven en `resolveFontFamily` (arriba).
const styles = StyleSheet.create({
  h1: {
    fontSize: FontSize.h1,
    lineHeight: LineHeight.h1,
  },
  h2: {
    fontSize: FontSize.h2,
    lineHeight: LineHeight.h2,
  },
  h3: {
    fontSize: FontSize.h3,
    lineHeight: LineHeight.h3,
  },
  body: {
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
  },
  bodySmall: {
    fontSize: FontSize.bodySmall,
    lineHeight: LineHeight.bodySmall,
  },
  caption: {
    fontSize: FontSize.caption,
    lineHeight: LineHeight.caption,
  },
  label: {
    fontSize: FontSize.bodySmall,
    lineHeight: LineHeight.bodySmall,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
});
