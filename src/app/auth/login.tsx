import { useRouter } from 'expo-router';

import { useLoginMutation } from '@/api/auth/auth-query';
import { LoginForm } from '@/components/organisms/auth/login-form';

export default function LoginScreen() {
  const router = useRouter();
  const loginMutation = useLoginMutation();

  function handleSignUpPress() {
    router.push('/auth/register' as never);
  }

  function handleForgotPasswordPress() {
    router.push('/auth/forgot-password' as never);
  }

  function handleBack() {
    router.replace('/(onboarding)' as never);
  }

  return (
    <LoginForm
      loginMutation={loginMutation}
      onSignUpPress={handleSignUpPress}
      onForgotPasswordPress={handleForgotPasswordPress}
      onBack={handleBack}
    />
  );
}
