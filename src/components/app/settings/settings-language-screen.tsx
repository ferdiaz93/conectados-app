import { StyleSheet, View } from "react-native";
import { useTranslation } from "react-i18next";

import { FlagIcon } from "@/app/(language)/components/flag-icon";
import { SafeScrollView } from "@/components/atoms/safe-scroll-view";
import { Toggle } from "@/components/atoms/toggle";
import { Typography } from "@/components/atoms/typography";
import { Spacing } from "@/constants/theme";
import { LANGUAGES, useLanguage, type AppLocale } from "@/i18n/language-context";

export function SettingsLanguageScreen() {
  const { t } = useTranslation();
  const { locale, setLocale } = useLanguage();

  async function handleSelect(nextLocale: AppLocale) {
    if (nextLocale === locale) {
      return;
    }
    await setLocale(nextLocale);
  }

  return (
    <SafeScrollView includeTopSafeArea={false} contentContainerStyle={styles.content}>
      <Typography preset="bodyText" color="textSecondary">
        {t("settings.languageScreen.subtitle")}
      </Typography>
      {LANGUAGES.map((language) => {
        const selected = language.code === locale;

        return (
          <View key={language.code} style={styles.row}>
            <FlagIcon locale={language.code} />
            <Typography preset="selectValue" style={styles.label}>
              {language.label}
            </Typography>
            <Toggle
              value={selected}
              onValueChange={(enabled) => {
                if (enabled) {
                  void handleSelect(language.code);
                }
              }}
              accessibilityLabel={language.label}
            />
          </View>
        );
      })}
    </SafeScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.four,
    paddingHorizontal: Spacing.four,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.three,
  },
  label: {
    flex: 1,
  },
});
