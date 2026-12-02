import { useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";
import { useTranslation } from "react-i18next";
import { MagnifyingGlassIcon } from "react-native-heroicons/outline";

import { Icon } from "@/components/atoms/icon";
import { SafeScrollView } from "@/components/atoms/safe-scroll-view";
import { TextInput } from "@/components/atoms/text-input";
import { Typography } from "@/components/atoms/typography";
import { BorderRadius, InputHeight, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

const FAQ_ITEM_KEYS = ["whatIs", "pay", "reserve"] as const;

export function SettingsFaqsScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const [query, setQuery] = useState("");

  const items = useMemo(
    () =>
      FAQ_ITEM_KEYS.map((key) => ({
        key,
        question: t(`settings.faqs.items.${key}.question`),
        answer: t(`settings.faqs.items.${key}.answer`),
      })),
    [t],
  );

  const filtered = items.filter((item) => {
    const haystack = `${item.question} ${item.answer}`.toLowerCase();
    return haystack.includes(query.trim().toLowerCase());
  });

  return (
    <SafeScrollView
      includeTopSafeArea={false}
      bottomOffset={InputHeight * 4}
      contentContainerStyle={styles.content}
    >
      <Typography preset="bodyText" color="textSecondary">
        {t("settings.faqs.subtitle")}
      </Typography>
      <View>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={t("settings.faqs.searchPlaceholder")}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
          inputWrapperStyle={[
            styles.searchWrapper,
            { backgroundColor: theme.searchSurface, borderColor: theme.searchSurface },
          ]}
          accessibilityLabel={t("settings.faqs.searchPlaceholder")}
        />
        <View style={styles.searchIcon} pointerEvents="none">
          <Icon icon={MagnifyingGlassIcon} size={20} color="textSecondary" />
        </View>
      </View>
      {filtered.length === 0 ? (
        <Typography preset="bodyText" color="textSecondary">
          {t("settings.faqs.empty")}
        </Typography>
      ) : (
        filtered.map((item) => (
          <View key={item.key} style={styles.item}>
            <Typography preset="bodyText" weight="bold">
              {item.question}
            </Typography>
            <Typography preset="bodyText" color="textSecondary">
              {item.answer}
            </Typography>
          </View>
        ))
      )}
    </SafeScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.four,
    paddingHorizontal: Spacing.four,
  },
  searchWrapper: {
    borderRadius: BorderRadius.full,
    paddingRight: Spacing.five,
  },
  searchIcon: {
    position: "absolute",
    right: Spacing.three,
    top: 0,
    bottom: 0,
    justifyContent: "center",
  },
  item: {
    gap: Spacing.one,
  },
});
