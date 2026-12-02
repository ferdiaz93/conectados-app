import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Typography } from '@/components/atoms/typography';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { type AppLocale, useLanguage } from '@/i18n/language-context';

import { LanguageOption } from './components/language-option';

export default function LanguageScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { languages, setLocale } = useLanguage();
  const { t } = useTranslation();

  async function handleSelect(locale: AppLocale) {
    await setLocale(locale);
    router.replace('/' as never);
  }

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      <View style={styles.content}>
        <View
          style={[styles.header, { marginTop: Math.max(0, 170 - insets.top) }]}
        >
          <Typography preset="title1" align="center" style={styles.title}>
            {t('language.title')}
          </Typography>
          <Typography preset="subtitle" align="center" style={styles.subtitle}>
            {t('language.subtitle')}
          </Typography>
        </View>

        <View style={styles.options}>
          {languages.map((language) => (
            <LanguageOption
              key={language.code}
              locale={language.code}
              label={language.label}
              onPress={() => handleSelect(language.code)}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.four,
  },
  header: {
    alignItems: 'center',
    // Figma: título top 170 (marginTop se calcula con el safe-area inset),
    // gap título→subtítulo 27, subtítulo→opciones 97.
    gap: 27,
    marginBottom: 97,
  },
  title: {
    maxWidth: 306,
  },
  subtitle: {
    maxWidth: 277,
  },
  options: {
    alignItems: 'center',
    gap: Spacing.three,
  },
});
