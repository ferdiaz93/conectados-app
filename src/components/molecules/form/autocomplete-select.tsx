import { useEffect, useMemo, useRef, useState } from "react";
import {
  Keyboard,
  Platform,
  Pressable,
  TextInput as RNTextInput,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { Icon, type HeroIconComponent } from "@/components/atoms/icon";
import type { SelectOption } from "@/components/atoms/select";
import { Typography } from "@/components/atoms/typography";
import {
  BorderRadius,
  IconSize,
  InputHeight,
  Opacity,
  Spacing,
  TextPresets,
} from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { normalizeSearch } from "@/utils/normalize-search";

export type AutocompleteSelectProps<T extends string = string> = Readonly<{
  /** Label rendered above the input. */
  label?: string;
  /** Currently selected value. */
  value?: T;
  /**
   * Fired when the user picks an option, or `undefined` when the typed
   * text no longer matches the current selection.
   */
  onValueChange?: (value: T | undefined) => void;
  /** List of options to filter and display. */
  options: SelectOption<T>[];
  /** Optional icon rendered before each option label. */
  optionIcon?: HeroIconComponent;
  /** Error message rendered below the input. */
  error?: string;
  /** Style applied to the outer container. */
  style?: StyleProp<ViewStyle>;
}>;

/** Ignores a leftover tap after selecting an option (Android keyboard/layout jump). */
let suppressOpenUntil = 0;
const SUPPRESS_OPEN_MS = 500;

/**
 * Searchable select: a pill text field that filters options as the user types
 * and shows a dropdown list below. Selecting an option commits the value.
 *
 * When closed the field is a Pressable (no native TextInput) so Android cannot
 * transfer focus to a sibling AutocompleteSelect after a selection.
 */
export function AutocompleteSelect<T extends string = string>({
  label,
  value,
  onValueChange,
  options,
  optionIcon,
  error,
  style,
}: AutocompleteSelectProps<T>) {
  const theme = useTheme();

  const selectedLabel = options.find((o) => o.value === value)?.label ?? "";
  const [query, setQuery] = useState(selectedLabel);
  const [open, setOpen] = useState(false);
  const selectingRef = useRef(false);
  const openRef = useRef(open);
  openRef.current = open;

  useEffect(() => {
    if (openRef.current) return;
    setQuery(selectedLabel);
  }, [selectedLabel]);

  const filtered = useMemo(() => {
    const q = normalizeSearch(query);
    if (!q) return options;
    return options.filter((o) => normalizeSearch(o.label).includes(q));
  }, [options, query]);

  const borderColor = error
    ? theme.error
    : open
      ? theme.textPrimary
      : theme.border;

  function openDropdown() {
    if (Date.now() < suppressOpenUntil) return;
    setQuery(selectedLabel);
    setOpen(true);
  }

  function closeDropdown() {
    setOpen(false);
    setQuery(selectedLabel);
  }

  function handleChangeText(text: string) {
    setQuery(text);
    setOpen(true);
    if (value !== undefined && text !== selectedLabel) {
      onValueChange?.(undefined);
    }
  }

  function handleBlur() {
    setTimeout(() => {
      if (selectingRef.current) return;
      closeDropdown();
    }, 150);
  }

  function selectOption(option: SelectOption<T>) {
    selectingRef.current = true;
    suppressOpenUntil = Date.now() + SUPPRESS_OPEN_MS;
    onValueChange?.(option.value);
    setQuery(option.label);
    setOpen(false);
    Keyboard.dismiss();
    setTimeout(() => {
      selectingRef.current = false;
    }, 200);
  }

  return (
    <View style={[styles.container, style, open && styles.containerOpen]}>
      {Boolean(label) && (
        <Typography preset="formLabel" color="textPrimary" style={styles.label}>
          {label}
        </Typography>
      )}

      <View
        style={[
          styles.inputWrapper,
          { backgroundColor: theme.background, borderColor },
        ]}
      >
        {open ? (
          <RNTextInput
            value={query}
            onChangeText={handleChangeText}
            onBlur={handleBlur}
            autoFocus
            autoCorrect={false}
            autoCapitalize="none"
            cursorColor={theme.textPrimary}
            accessibilityLabel={label}
            placeholderTextColor={theme.textTertiary}
            style={[
              styles.input,
              TextPresets.fieldInput,
              { color: theme.textPrimary },
            ]}
          />
        ) : (
          <Pressable
            onPress={openDropdown}
            style={styles.inputPressable}
            accessibilityRole="button"
            accessibilityLabel={label}
          >
            <Typography
              preset="fieldInput"
              color={selectedLabel || query ? "textPrimary" : "textTertiary"}
              numberOfLines={1}
            >
              {selectedLabel || query || label}
            </Typography>
          </Pressable>
        )}
      </View>

      {Boolean(error) && (
        <Typography variant="caption" color="error" style={styles.error}>
          {error}
        </Typography>
      )}

      {open && filtered.length > 0 && (
        <View
          style={[
            styles.dropdown,
            {
              backgroundColor: theme.background,
              borderColor: theme.border,
              shadowColor: theme.textPrimary,
            },
          ]}
        >
          <ScrollView
            keyboardShouldPersistTaps="always"
            nestedScrollEnabled
            bounces={false}
            style={styles.list}
          >
            {filtered.map((item) => (
              <Pressable
                key={item.value}
                onPressIn={() => {
                  selectingRef.current = true;
                }}
                onPress={() => selectOption(item)}
                style={({ pressed }) => [
                  styles.option,
                  pressed && styles.pressed,
                ]}
              >
                {optionIcon ? (
                  <Icon
                    icon={optionIcon}
                    size={IconSize.medium}
                    color="primary"
                  />
                ) : null}
                <Typography
                  preset="selectValue"
                  color="textPrimary"
                  numberOfLines={1}
                  style={styles.optionLabel}
                >
                  {item.label}
                </Typography>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const DROPDOWN_MAX_HEIGHT = 200;

const styles = StyleSheet.create({
  container: {
    overflow: "visible",
    zIndex: 0,
  },
  containerOpen: {
    zIndex: 10,
    elevation: 12,
  },
  label: {
    marginBottom: Spacing.one,
    marginLeft: Spacing.two,
  },
  inputWrapper: {
    height: InputHeight,
    borderWidth: 1,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.three,
    justifyContent: "center",
  },
  inputPressable: {
    flex: 1,
    justifyContent: "center",
  },
  input: {
    flex: 1,
    height: "100%",
    padding: 0,
    margin: 0,
    textAlignVertical: "center",
    includeFontPadding: false,
  },
  error: {
    marginTop: Spacing.one,
    marginLeft: Spacing.three,
  },
  dropdown: {
    marginTop: Spacing.one,
    maxHeight: DROPDOWN_MAX_HEIGHT,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: BorderRadius.large,
    overflow: "hidden",
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  list: {
    maxHeight: DROPDOWN_MAX_HEIGHT,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.three,
  },
  optionLabel: {
    flex: 1,
  },
  pressed: {
    opacity: Opacity.pressedStrong,
  },
});
