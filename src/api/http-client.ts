import { handleUnauthorized } from '@/auth/unauthorized-handler';
import { getAccessToken } from '@/auth/storage';
import environment from '@/environment/environment';
import { getAcceptLanguage } from '@/i18n/locale-storage';

import { createApiClient } from './api-client';

/**
 * Shared Axios instance for the backend API.
 * `baseURL` comes from the active EAS environment (see `@/environment/environment`).
 *
 * Single-token model: attaches the access token on each request and logs out on 401.
 */
export const httpClient = createApiClient(
  environment.backEnd ?? '',
  getAccessToken,
  handleUnauthorized,
  getAcceptLanguage,
);
