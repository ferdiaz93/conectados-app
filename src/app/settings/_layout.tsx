import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { AuthGuard } from '@/app/_layout';
import { stackScreenHeaderOptions } from '@/components/organisms/navigation/stack-screen-header';

export default function SettingsLayout() {
  const { t } = useTranslation();

  return (
    <AuthGuard>
      <Stack screenOptions={stackScreenHeaderOptions}>
        <Stack.Screen name="terms" options={{ title: t('settings.terms.title') }} />
        <Stack.Screen name="privacy" options={{ title: t('settings.privacy.title') }} />
        <Stack.Screen name="contact" options={{ title: t('settings.contact.title') }} />
        <Stack.Screen name="faqs" options={{ title: t('settings.faqs.title') }} />
        <Stack.Screen
          name="language"
          options={{ title: t('settings.languageScreen.title') }}
        />
      </Stack>
    </AuthGuard>
  );
}
