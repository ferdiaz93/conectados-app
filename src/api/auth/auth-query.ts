import { useMutation } from '@tanstack/react-query';

import { useAuth } from '@/auth/auth-context';
import { saveTokens } from '@/auth/storage';
import { getProfile, profileToUser } from '@/api/profile/profile-api';

import {
  loginWithPassword,
  registerWithPassword,
  requestPasswordReset,
  resetPassword,
  verifyResetCode,
} from './auth-api';

export function useLoginMutation() {
  const { signIn } = useAuth();

  return useMutation({
    meta: { errorTitleKey: 'login.errors.loginFailed' },
    mutationFn: async ({ email, password }: { email: string; password: string }) => {
      const tokens = await loginWithPassword({ email, password });
      await saveTokens(tokens);
      const profile = await getProfile();
      await signIn(tokens, profileToUser(profile));
    },
  });
}

type RegisterMutationInput = {
  name: string;
  email: string;
  password: string;
  passwordConfirmation: string;
};

export function useRegisterMutation(options?: { onSuccess?: () => void }) {
  const { signIn } = useAuth();

  return useMutation({
    meta: { errorTitleKey: 'register.errors.registerFailed' },
    mutationFn: async (input: RegisterMutationInput) => {
      const tokens = await registerWithPassword(input);
      await saveTokens(tokens);
      const profile = await getProfile();
      return { tokens, user: profileToUser(profile) };
    },
    onSuccess: async (data) => {
      // signIn before navigate so AuthGuard on tabs does not bounce back to login.
      await signIn(data.tokens, data.user);
      options?.onSuccess?.();
    },
  });
}

export function useForgotPasswordMutation() {
  return useMutation({
    meta: { errorTitleKey: 'forgotPassword.errors.requestFailed' },
    mutationFn: async ({ email }: { email: string }) => {
      await requestPasswordReset({ email });
    },
  });
}

export function useVerifyResetCodeMutation() {
  return useMutation({
    meta: { errorTitleKey: 'verifyResetCode.errors.verifyFailed' },
    mutationFn: async ({ email, code }: { email: string; code: string }) => {
      await verifyResetCode({ email, code });
    },
  });
}

export function useResetPasswordMutation(options?: { onSuccess?: () => void }) {
  return useMutation({
    meta: { errorTitleKey: 'resetPassword.errors.resetFailed' },
    mutationFn: async (input: {
      email: string;
      code: string;
      password: string;
      passwordConfirmation: string;
    }) => {
      await resetPassword({
        email: input.email,
        code: input.code,
        password: input.password,
        password_confirmation: input.passwordConfirmation,
      });
    },
    onSuccess: options?.onSuccess,
  });
}
