import { httpClient } from '@/api/http-client';
import { tokensFromResponse, type TokenResponse } from '@/api/token-response';
import type {
  AuthTokens,
  ForgotPasswordCredentials,
  LoginCredentials,
  RegisterCredentials,
} from '@/auth/types';

const LOGIN_PATH = '/api/app/login';
const REGISTER_PATH = '/api/app/register';
const FORGOT_PASSWORD_PATH = '/api/app/forgot-password';
const VERIFY_RESET_CODE_PATH = '/api/app/verify-reset-code';
const RESET_PASSWORD_PATH = '/api/app/reset-password';

export type VerifyResetCodeCredentials = {
  email: string;
  code: string;
};

export type ResetPasswordWithCodeCredentials = {
  email: string;
  code: string;
  password: string;
  password_confirmation: string;
};

export async function loginWithPassword(credentials: LoginCredentials): Promise<AuthTokens> {
  const { data } = await httpClient.post<TokenResponse>(LOGIN_PATH, credentials);
  return tokensFromResponse(data);
}

export async function registerWithPassword(credentials: RegisterCredentials): Promise<AuthTokens> {
  const { data } = await httpClient.post<TokenResponse>(REGISTER_PATH, credentials);
  return tokensFromResponse(data);
}

export async function requestPasswordReset(
  credentials: ForgotPasswordCredentials,
): Promise<void> {
  await httpClient.post(FORGOT_PASSWORD_PATH, credentials);
}

export async function verifyResetCode(
  credentials: VerifyResetCodeCredentials,
): Promise<void> {
  await httpClient.post(VERIFY_RESET_CODE_PATH, credentials);
}

export async function resetPassword(
  credentials: ResetPasswordWithCodeCredentials,
): Promise<void> {
  await httpClient.post(RESET_PASSWORD_PATH, credentials);
}
