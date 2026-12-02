import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  TextInput as RNTextInput,
  StyleSheet,
  View,
  type TextInputProps as RNTextInputProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { EyeIcon, EyeSlashIcon } from "react-native-heroicons/outline";

import {
  Animation,
  BorderRadius,
  FontSize,
  Fonts,
  InputHeight,
  Spacing,
} from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Typography } from "./typography";

export type TextInputProps = RNTextInputProps & {
  /** Label rendered inside the input as a floating label. */
  label?: string;
  /** Error message rendered below the input. Turns the border red. */
  error?: string;
  /** Style applied to the outer container `View` (useful for margin/flex). */
  style?: StyleProp<ViewStyle>;
  /** Style applied to the bordered wrapper `View` (border, background, padding). */
  inputWrapperStyle?: StyleProp<ViewStyle>;
  /** Style applied to the inner `TextInput` element (font, height, etc.). */
  inputStyle?: StyleProp<TextStyle>;
};

/**
 * Themed text input with animated floating label inside the input box, error state,
 * and optional password visibility toggle (eye icons use `theme.primary`). Wire up
 * with `react-hook-form`'s `Controller`.
 */
export function TextInput({
  label,
  error,
  style,
  inputWrapperStyle,
  inputStyle,
  secureTextEntry,
  ...rest
}: TextInputProps) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);

  const hasValue = Boolean(rest.value) || Boolean(rest.defaultValue);
  const labelRaised = focused || hasValue;

  const anim = useRef(new Animated.Value(labelRaised ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: labelRaised ? 1 : 0,
      duration: Animation.fast,
      useNativeDriver: false,
    }).start();
  }, [labelRaised, anim]);

  const animatedTop = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [Spacing.one + Spacing.half + FontSize.caption, Spacing.two],
  });
  const animatedFontSize = anim.interpolate({
    inputRange: [0, 1],
    // Placeholder (label sin subir): Figma Lexend 14; subido: caption (12).
    outputRange: [14, FontSize.caption],
  });

  function borderColor() {
    if (error) return theme.error;
    if (focused) return theme.textPrimary;
    return theme.border;
  }

  const labelColor = error ? theme.error : theme.textSecondary;

  return (
    <View style={[styles.container, style]}>
      <View
        style={[
          styles.inputWrapper,
          {
            borderColor: borderColor(),
            backgroundColor: theme.background,
          },
          inputWrapperStyle,
        ]}
      >
        {Boolean(label) && (
          <Animated.Text
            style={[
              styles.floatingLabel,
              {
                color: labelColor,
                top: animatedTop,
                fontSize: animatedFontSize,
              },
            ]}
          >
            {label}
          </Animated.Text>
        )}
        <RNTextInput
          placeholderTextColor="transparent"
          autoCapitalize="none"
          {...rest}
          secureTextEntry={secureTextEntry && !visible}
          onFocus={(e) => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          cursorColor={theme.textPrimary}
          style={[
            styles.input,
            { color: theme.textPrimary },
            label ? styles.inputWithLabel : undefined,
            inputStyle,
          ]}
        />
        {Boolean(secureTextEntry) && (
          <Pressable
            onPress={() => setVisible((v) => !v)}
            style={styles.eyeButton}
            hitSlop={8}
          >
            {visible ? (
              <EyeSlashIcon size={18} color={theme.primary} />
            ) : (
              <EyeIcon size={18} color={theme.primary} />
            )}
          </Pressable>
        )}
      </View>
      {Boolean(error) && (
        <Typography variant="caption" style={{ color: theme.error }}>
          {error}
        </Typography>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.one,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.three,
    height: InputHeight,
  },
  floatingLabel: {
    position: "absolute",
    left: Spacing.three,
    right: Spacing.three,
    // Figma: placeholder en Lexend Giga Regular.
    fontFamily: Fonts.accent,
    pointerEvents: "none",
  },
  input: {
    flex: 1,
    fontSize: FontSize.body,
    fontFamily: Fonts.regular,
    height: "100%",
  },
  inputWithLabel: {
    paddingTop: Spacing.four + Spacing.half,
    paddingBottom: Spacing.two,
  },
  eyeButton: {
    padding: Spacing.two,
  },
});
