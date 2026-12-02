import * as Localization from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from '@/i18n/locales/en';
import es from '@/i18n/locales/es';

export const SUPPORTED_LOCALES = ['es', 'en'] as const;
export type AppLocale = (typeof SUPPORTED_LOCALES)[number];

const DEFAULT_LOCALE: AppLocale = 'es';

function resolveDeviceLocale(): AppLocale {
  const deviceCode = Localization.getLocales()[0]?.languageCode;
  if (deviceCode && SUPPORTED_LOCALES.includes(deviceCode as AppLocale)) {
    return deviceCode as AppLocale;
  }
  return DEFAULT_LOCALE;
}

i18n.use(initReactI18next).init({
  resources: {
    es: { translation: es },
    en: { translation: en },
  },
  lng: resolveDeviceLocale(),
  fallbackLng: DEFAULT_LOCALE,
  interpolation: {
    escapeValue: false,
  },
  compatibilityJSON: 'v4',
});

export default i18n;
