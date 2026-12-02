import { Image } from 'expo-image';

import type { AppLocale } from '@/i18n/language-context';

const FLAG_WIDTH = 36;
const FLAG_HEIGHT = 24;

const FLAG_SOURCES: Record<AppLocale, number> = {
  es: require('@/assets/images/flag-es.png'),
  en: require('@/assets/images/flag-en.png'),
};

type FlagIconProps = {
  locale: AppLocale;
};

export function FlagIcon({ locale }: FlagIconProps) {
  return (
    <Image
      source={FLAG_SOURCES[locale]}
      style={{ width: FLAG_WIDTH, height: FLAG_HEIGHT }}
      contentFit="cover"
      accessibilityIgnoresInvertColors
    />
  );
}
