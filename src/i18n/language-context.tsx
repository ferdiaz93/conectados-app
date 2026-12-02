import * as SecureStore from 'expo-secure-store';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import i18n, { type AppLocale } from '@/i18n';
import { getStoredLocale, LANGUAGE_KEY } from '@/i18n/locale-storage';

export type { AppLocale };

export const LANGUAGES = [
  { code: 'es', label: 'Español' },
  { code: 'en', label: 'Inglés' },
] as const satisfies ReadonlyArray<{ code: AppLocale; label: string }>;

type LanguageContextValue = {
  locale: AppLocale | null;
  loading: boolean;
  languages: typeof LANGUAGES;
  setLocale: (locale: AppLocale) => Promise<void>;
  clearLocale: () => Promise<void>;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<AppLocale | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStoredLocale().then((parsed) => {
      if (parsed) {
        void i18n.changeLanguage(parsed);
        setLocaleState(parsed);
      }
      setLoading(false);
    });
  }, []);

  const setLocale = useCallback(async (nextLocale: AppLocale) => {
    await SecureStore.setItemAsync(LANGUAGE_KEY, nextLocale);
    await i18n.changeLanguage(nextLocale);
    setLocaleState(nextLocale);
  }, []);

  const clearLocale = useCallback(async () => {
    await SecureStore.deleteItemAsync(LANGUAGE_KEY);
    setLocaleState(null);
  }, []);

  const value = useMemo(
    () => ({ locale, loading, languages: LANGUAGES, setLocale, clearLocale }),
    [locale, loading, setLocale, clearLocale],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
