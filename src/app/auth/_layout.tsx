import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { GuestGuard } from '@/app/_layout';
import { stackScreenHeaderOptions } from '@/components/organisms/navigation/stack-screen-header';

export default function AuthLayout() {
  const { t } = useTranslation();

  return (
    <GuestGuard>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="login" />
        <Stack.Screen
          name="register"
          options={{
            ...stackScreenHeaderOptions,
            title: t('register.title'),
          }}
        />
        <Stack.Screen name="forgot-password" />
        <Stack.Screen name="verify-reset-code" />
        <Stack.Screen name="reset-password" />
      </Stack>
    </GuestGuard>
  );
}
