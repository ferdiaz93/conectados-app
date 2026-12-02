import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';

import { hasSeenOnboarding } from '@/auth/onboarding-storage';
import { useAuth } from '@/auth/auth-context';
import { useLanguage } from '@/i18n/language-context';

export default function Index() {
  const { locale, loading: languageLoading } = useLanguage();
  const { hasSession, loading: authLoading } = useAuth();
  const [onboardingSeen, setOnboardingSeen] = useState<boolean | null>(null);

  useEffect(() => {
    hasSeenOnboarding().then(setOnboardingSeen);
  }, []);

  if (languageLoading || authLoading || onboardingSeen === null) {
    return null;
  }
  if (!locale) return <Redirect href={'/(language)' as never} />;
  if (!onboardingSeen) return <Redirect href={'/(onboarding)' as never} />;
  if (!hasSession) return <Redirect href={'/auth/login' as never} />;

  return <Redirect href={'/(tabs)' as never} />;
}
