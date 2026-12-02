import type { AuthTokens } from '@/auth/types';

/** Backend auth endpoints return `{ "token": "..." }` as JSON. */
export type TokenResponse = {
  token: string;
};

export function tokensFromResponse(data: TokenResponse): AuthTokens {
  return { accessToken: data.token };
}
