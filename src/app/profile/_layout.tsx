import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { AuthGuard } from '@/app/_layout';
import { stackScreenHeaderOptions } from '@/components/organisms/navigation/stack-screen-header';

export default function ProfileLayout() {
  const { t } = useTranslation();

  return (
    <AuthGuard>
      <Stack screenOptions={stackScreenHeaderOptions}>
        <Stack.Screen name="index" options={{ title: t('profile.title') }} />
        <Stack.Screen name="edit" options={{ title: t('profile.editTitle') }} />
      </Stack>
    </AuthGuard>
  );
}
