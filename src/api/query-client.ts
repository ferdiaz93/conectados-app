import { MutationCache, QueryClient } from '@tanstack/react-query';
import axios from 'axios';
import Toast from 'react-native-toast-message';

import i18n from '@/i18n';

declare module '@tanstack/react-query' {
  interface Register {
    mutationMeta: {
      errorTitleKey?: string;
      skipErrorToast?: boolean;
    };
  }
}

type ApiErrorBody = {
  messages?: string[];
};

export function getMutationErrorMessage(error: unknown): string | undefined {
  if (axios.isAxiosError(error) && error.response?.data) {
    const { messages } = error.response.data as ApiErrorBody;

    if (Array.isArray(messages) && messages.length > 0) {
      return messages.filter(Boolean).join('\n');
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return undefined;
}

const mutationCache = new MutationCache({
  onError: (error, _variables, _context, mutation) => {
    if (mutation.meta?.skipErrorToast) {
      return;
    }

    const titleKey = mutation.meta?.errorTitleKey ?? 'common.errors.requestFailed';

    Toast.show({
      type: 'error',
      text1: i18n.t(titleKey),
      text2: getMutationErrorMessage(error),
    });
  },
});

export const queryClient = new QueryClient({
  mutationCache,
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
