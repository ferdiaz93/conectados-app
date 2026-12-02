import * as SecureStore from 'expo-secure-store';

import { clearOnboardingSeen } from '@/auth/onboarding-storage';

const LANGUAGE_KEY = 'app_locale';
const ACCESS_TOKEN_KEY = 'auth_access_token';
const USER_KEY = 'auth_user';

export async function clearAllAppData(): Promise<void> {
  await Promise.all([
    SecureStore.deleteItemAsync(LANGUAGE_KEY),
    clearOnboardingSeen(),
    SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY),
    SecureStore.deleteItemAsync(USER_KEY),
  ]);
}
