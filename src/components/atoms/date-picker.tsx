import RNDateTimePicker, {
  type DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { useRef, useState, type ComponentProps } from "react";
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

import { BorderRadius, FontSize, Fonts, InputHeight, Spacing } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useTheme } from "@/hooks/use-theme";
import { Typography } from "./typography";

type PickerProps = Omit<
  ComponentProps<typeof RNDateTimePicker>,
  "value" | "onChange" | "display" | "textColor" | "themeVariant" | "style"
>;

export type DatePickerProps = PickerProps &
  Readonly<{
    /** Label rendered as floating label inside the trigger. */
    label?: string;
    /** Currently selected date. */
    value?: Date;
    /** Callback fired when the user confirms a selection. */
    onValueChange?: (date: Date) => void;
    /** Error message rendered below the trigger. */
    error?: string;
    /** Style applied to the outer container. */
    style?: StyleProp<ViewStyle>;
    /** Format function for displaying the selected date. Defaults to locale date string. */
    formatDate?: (date: Date) => string;
  }>;

function defaultFormatDate(date: Date): string {
  return date.toLocaleDateString();
}

export function DatePicker({
  label,
  value,
  onValueChange,
  error,
  style,
  formatDate = defaultFormatDate,
  ...pickerProps
}: DatePickerProps) {
  const theme = useTheme();
  const scheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Date | undefined>(value);

  const hasValue = Boolean(value);
  const labelRaised = hasValue;

  const anim = useRef(new Animated.Value(labelRaised ? 1 : 0)).current;

  const animatedTop = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [Spacing.two + Spacing.half + FontSize.caption, Spacing.two],
  });
  const animatedFontSize = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [FontSize.body, FontSize.caption],
  });

  function handleOpen() {
    setDraft(value ?? new Date());
    setOpen(true);
    if (!value) {
      Animated.timing(anim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: false,
      }).start();
    }
  }

  function handleDone() {
    const confirmed = draft ?? new Date();
    onValueChange?.(confirmed);
    setOpen(false);
  }

  function handleCancel() {
    setDraft(value);
    if (!value) {
      Animated.timing(anim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: false,
      }).start();
    }
    setOpen(false);
  }

  function handleChange(_event: DateTimePickerEvent, date?: Date) {
    if (date) setDraft(date);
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
        {hasValue && value && (
          <Typography
            style={[
              styles.selectedValue,
              { color: theme.textPrimary },
              label ? styles.selectedValueWithLabel : undefined,
            ]}
          >
            {formatDate(value)}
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

            <RNDateTimePicker
              {...pickerProps}
              value={draft ?? new Date()}
              display="spinner"
              onChange={handleChange}
              textColor={theme.textPrimary}
              themeVariant={scheme}
              style={styles.picker}
            />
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
    borderRadius: BorderRadius.large,
    paddingHorizontal: Spacing.three,
    justifyContent: "flex-end",
    paddingBottom: Spacing.two,
  },
  pressed: {
    opacity: 0.7,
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
  picker: {
    width: "100%",
    alignSelf: "center",
  },
});
