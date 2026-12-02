import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  TextInput as RNTextInput,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import {
  ChevronDownIcon,
  GlobeAltIcon,
  MagnifyingGlassIcon,
} from "react-native-heroicons/outline";
import { CheckIcon } from "react-native-heroicons/solid";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CountryFlag } from "@/components/atoms/country-flag";
import { Icon } from "@/components/atoms/icon";
import { Typography } from "@/components/atoms/typography";
import {
  BorderRadius,
  FontSize,
  Fonts,
  IconSize,
  InputHeight,
  Opacity,
  Spacing,
} from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export type PhoneCountry = {
  id: string | number;
  name: string;
  /** ISO 3166-1 alpha-2 code, e.g. `"ES"`. */
  isoCode: string;
  /** Dial code with leading `+`, e.g. `"+34"`. */
  phonePrefix: string;
};

export type PhoneInputProps = Readonly<{
  /** Label rendered above the pill. */
  label?: string;
  /** Phone number value (without prefix). */
  value: string;
  onChangeText: (value: string) => void;
  onBlur?: () => void;
  /** Full list of selectable countries for the prefix picker. */
  countries: PhoneCountry[];
  /** Currently selected prefix country. */
  selectedCountry: PhoneCountry | null;
  onCountryChange: (country: PhoneCountry) => void;
  /** Error message rendered below the pill. Turns the border red. */
  error?: string;
  /** Placeholder for the number field. */
  placeholder?: string;
  /** Style applied to the outer container. */
  style?: StyleProp<ViewStyle>;
}>;

/**
 * Phone field: a single rounded pill with a country-prefix selector
 * (flag + dial code + chevron), a divider, and the number input.
 * Tapping the prefix opens a searchable country picker.
 */
export function PhoneInput({
  label,
  value,
  onChangeText,
  onBlur,
  countries,
  selectedCountry,
  onCountryChange,
  error,
  placeholder,
  style,
}: PhoneInputProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();

  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countries;
    return countries.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.phonePrefix.includes(q) ||
        c.isoCode.toLowerCase().includes(q),
    );
  }, [countries, query]);

  function closePicker() {
    setOpen(false);
    setQuery("");
  }

  function selectCountry(country: PhoneCountry) {
    onCountryChange(country);
    closePicker();
  }

  const borderColor = error
    ? theme.error
    : focused
      ? theme.textPrimary
      : theme.border;

  return (
    <View style={style}>
      {Boolean(label) && (
        <Typography
          preset="formLabel"
          color="textPrimary"
          style={styles.label}
        >
          {label}
        </Typography>
      )}

      <View
        style={[
          styles.pill,
          { backgroundColor: theme.background, borderColor },
        ]}
      >
        <Pressable
          onPress={() => setOpen(true)}
          accessibilityRole="button"
          accessibilityLabel={selectedCountry?.name ?? label}
          style={({ pressed }) => [
            styles.prefixTrigger,
            pressed && styles.pressed,
          ]}
        >
          {selectedCountry ? (
            <CountryFlag isoCode={selectedCountry.isoCode} size={FontSize.body} />
          ) : (
            <Icon icon={GlobeAltIcon} size={IconSize.large} color="textTertiary" />
          )}
          <Typography
            variant="body"
            color={selectedCountry ? "textPrimary" : "textTertiary"}
          >
            {selectedCountry?.phonePrefix ?? "+--"}
          </Typography>
          <Icon icon={ChevronDownIcon} size={IconSize.small} color="textPrimary" />
        </Pressable>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        <RNTextInput
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            onBlur?.();
          }}
          keyboardType="phone-pad"
          autoComplete="tel"
          placeholder={
            placeholder && selectedCountry
              ? `${selectedCountry.phonePrefix} ${placeholder}`
              : placeholder
          }
          placeholderTextColor={theme.textTertiary}
          cursorColor={theme.textPrimary}
          style={[styles.numberInput, { color: theme.textPrimary }]}
        />
      </View>

      {Boolean(error) && (
        <Typography variant="caption" color="error" style={styles.error}>
          {error}
        </Typography>
      )}

      <Modal visible={open} transparent animationType="slide" onRequestClose={closePicker}>
        <View style={[styles.overlay, { backgroundColor: theme.overlay }]}>
          <Pressable style={StyleSheet.absoluteFillObject} onPress={closePicker} />
          <View
            style={[
              styles.sheet,
              { backgroundColor: theme.background, paddingBottom: insets.bottom },
            ]}
          >
            <View style={styles.grabber}>
              <View style={[styles.grabberBar, { backgroundColor: theme.border }]} />
            </View>

            <View
              style={[
                styles.searchBox,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              <Icon
                icon={MagnifyingGlassIcon}
                size={IconSize.medium}
                color="textSecondary"
              />
              <RNTextInput
                value={query}
                onChangeText={setQuery}
                placeholder={t("common.search")}
                placeholderTextColor={theme.textTertiary}
                cursorColor={theme.textPrimary}
                autoCorrect={false}
                style={[styles.searchInput, { color: theme.textPrimary }]}
              />
            </View>

            <FlatList
              data={filtered}
              keyExtractor={(item) => String(item.id)}
              keyboardShouldPersistTaps="handled"
              style={styles.list}
              renderItem={({ item }) => {
                const isSelected = item.id === selectedCountry?.id;
                return (
                  <Pressable
                    onPress={() => selectCountry(item)}
                    style={({ pressed }) => [
                      styles.row,
                      pressed && styles.pressed,
                    ]}
                  >
                    <CountryFlag isoCode={item.isoCode} size={FontSize.h2} />
                    <Typography
                      variant="body"
                      color="textPrimary"
                      numberOfLines={1}
                      style={styles.rowName}
                    >
                      {item.name}
                    </Typography>
                    <Typography variant="body" color="textSecondary">
                      {item.phonePrefix}
                    </Typography>
                    {isSelected && (
                      <Icon icon={CheckIcon} size={IconSize.medium} color="primary" />
                    )}
                  </Pressable>
                );
              }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    marginBottom: Spacing.one,
    marginLeft: Spacing.two,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    height: InputHeight,
    borderWidth: 1,
    borderRadius: BorderRadius.full,
    paddingLeft: Spacing.three,
    paddingRight: Spacing.four,
  },
  prefixTrigger: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.one,
    paddingVertical: Spacing.two,
  },
  pressed: {
    opacity: Opacity.pressedStrong,
  },
  divider: {
    width: StyleSheet.hairlineWidth,
    alignSelf: "stretch",
    marginVertical: Spacing.two,
    marginHorizontal: Spacing.three,
  },
  numberInput: {
    flex: 1,
    height: "100%",
    fontSize: FontSize.body,
    fontFamily: Fonts.regular,
  },
  error: {
    marginTop: Spacing.one,
    marginLeft: Spacing.three,
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  sheet: {
    maxHeight: "80%",
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.four,
  },
  grabber: {
    alignItems: "center",
    paddingVertical: Spacing.three,
  },
  grabberBar: {
    width: Spacing.six,
    height: Spacing.one,
    borderRadius: BorderRadius.full,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
    height: InputHeight,
    borderWidth: 1,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.three,
    marginBottom: Spacing.two,
  },
  searchInput: {
    flex: 1,
    fontSize: FontSize.body,
    fontFamily: Fonts.regular,
  },
  list: {
    marginHorizontal: -Spacing.two,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.three,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.two,
  },
  rowName: {
    flex: 1,
  },
});
