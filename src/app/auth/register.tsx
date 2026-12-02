import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import Toast from 'react-native-toast-message';

import { useRegisterMutation } from '@/api/auth/auth-query';
import { RegisterForm } from '@/components/organisms/auth/register-form';

export default function RegisterScreen() {
  const router = useRouter();
  const { t } = useTranslation();

  const registerMutation = useRegisterMutation({
    onSuccess: () => {
      Toast.show({
        type: 'success',
        text1: t('register.success'),
        text2: t('register.successMessageLoggedIn'),
      });
      router.replace('/(tabs)' as never);
    },
  });

  function handleSignInPress() {
    router.push('/auth/login' as never);
  }

  return (
    <RegisterForm
      registerMutation={registerMutation}
      disableTermsLinks
      onSignInPress={handleSignInPress}
    />
  );
}
