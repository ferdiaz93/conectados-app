import { Picker } from "@react-native-picker/picker";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { ChevronDownIcon } from "react-native-heroicons/outline";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  Animation,
  BorderRadius,
  FontSize,
  Fonts,
  InputHeight,
  Opacity,
  Spacing,
} from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Typography } from "./typography";

export type SelectOption<T extends string = string> = {
  label: string;
  value: T;
};

export type SelectProps<T extends string = string> = Readonly<{
  /** Label rendered as floating label inside the trigger. */
  label?: string;
  /** Currently selected value. */
  value?: T;
  /** Callback fired when the user confirms a selection. */
  onValueChange?: (value: T) => void;
  /** List of options to display in the picker. */
  options: SelectOption<T>[];
  /** Error message rendered below the trigger. */
  error?: string;
  /** Style applied to the outer container. */
  style?: StyleProp<ViewStyle>;
}>;

export function Select<T extends string = string>({
  label,
  value,
  onValueChange,
  options,
  error,
  style,
}: SelectProps<T>) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<T | undefined>(value);

  const hasValue = Boolean(value);
  const selectedLabel = options.find((o) => o.value === value)?.label;
  const labelRaised = hasValue;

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
    outputRange: [FontSize.body, FontSize.caption],
  });

  function handleDone() {
    if (draft !== undefined) onValueChange?.(draft);
    setOpen(false);
  }

  function handleCancel() {
    setDraft(value);
    setOpen(false);
  }

  function handleOpen() {
    setDraft(value);
    setOpen(true);
  }

  return (
    <View style={[styles.container, style]}>
      <Pressable
        onPress={handleOpen}
        style={({ pressed }) => [
          styles.trigger,
          {
            borderColor: error ? theme.error : theme.border,
            backgroundColor: theme.background,
          },
          pressed && styles.pressed,
        ]}
      >
        {Boolean(label) && (
          <Animated.Text
            style={[
              styles.floatingLabel,
              {
                color: error ? theme.error : theme.textSecondary,
                top: animatedTop,
                fontSize: animatedFontSize,
              },
            ]}
          >
            {label}
          </Animated.Text>
        )}
        {hasValue && (
          <Typography
            style={[
              styles.selectedValue,
              { color: theme.textPrimary },
              label ? styles.selectedValueWithLabel : undefined,
            ]}
          >
            {selectedLabel}
          </Typography>
        )}
        <View style={styles.chevron}>
          <ChevronDownIcon size={16} color={theme.textSecondary} />
        </View>
      </Pressable>

      {Boolean(error) && (
        <Typography variant="caption" style={{ color: theme.error }}>
          {error}
        </Typography>
      )}

      <Modal visible={open} transparent animationType="none">
        <View style={[styles.overlay, { backgroundColor: theme.overlay }]}>
          <Pressable
            style={StyleSheet.absoluteFillObject}
            onPress={handleCancel}
          />
          <View
            style={[
              styles.sheet,
              {
                backgroundColor: theme.background,
                paddingBottom: insets.bottom,
              },
            ]}
          >
            <View style={[styles.toolbar, { borderBottomColor: theme.border }]}>
              <Pressable onPress={handleCancel} hitSlop={8}>
                <Typography variant="body" color="textSecondary">
                  Cancel
                </Typography>
              </Pressable>
              <Pressable onPress={handleDone} hitSlop={8}>
                <Typography
                  variant="body"
                  weight="semibold"
                  style={{ color: theme.primary }}
                >
                  Done
                </Typography>
              </Pressable>
            </View>

            <Picker
              selectedValue={draft}
              onValueChange={(v) => setDraft(v)}
              style={{ color: theme.textPrimary }}
            >
              {options.map((opt) => (
                <Picker.Item
                  key={opt.value}
                  label={opt.label}
                  value={opt.value}
                  color={theme.textPrimary}
                  fontFamily={Fonts.regular}
                />
              ))}
            </Picker>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.one,
  },
  trigger: {
    height: InputHeight,
    borderWidth: 1,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.three,
    justifyContent: "flex-end",
    paddingBottom: Spacing.two,
  },
  pressed: {
    opacity: Opacity.pressedStrong,
  },
  floatingLabel: {
    position: "absolute",
    left: Spacing.three,
    right: Spacing.three + Spacing.four,
    fontFamily: Fonts.regular,
    pointerEvents: "none",
  },
  chevron: {
    position: "absolute",
    right: Spacing.three,
    bottom: Spacing.three,
  },
  selectedValue: {
    fontSize: FontSize.body,
    fontFamily: Fonts.regular,
  },
  selectedValueWithLabel: {
    paddingTop: Spacing.four + Spacing.half,
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  sheet: {
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
  },
  toolbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
});
