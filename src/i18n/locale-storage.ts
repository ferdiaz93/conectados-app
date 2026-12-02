import * as SecureStore from 'expo-secure-store';

import i18n, { type AppLocale, SUPPORTED_LOCALES } from '@/i18n';

export const LANGUAGE_KEY = 'app_locale';

export function parseStoredLocale(value: string | null): AppLocale | null {
  if (!value) return null;
  return SUPPORTED_LOCALES.find((locale) => locale === value) ?? null;
}

export async function getStoredLocale(): Promise<AppLocale | null> {
  const stored = await SecureStore.getItemAsync(LANGUAGE_KEY);
  return parseStoredLocale(stored);
}

export async function getAcceptLanguage(): Promise<AppLocale> {
  const stored = await getStoredLocale();
  if (stored) return stored;
  return (i18n.language as AppLocale) || 'es';
}
