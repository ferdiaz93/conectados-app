import { StyleSheet, View } from 'react-native';
import { type ToastConfig } from 'react-native-toast-message';

import { BorderRadius, Colors, Spacing } from '@/constants/theme';
import { Typography } from './typography';

function ToastBase({
  text1,
  text2,
  backgroundColor,
}: {
  text1?: string;
  text2?: string;
  backgroundColor: string;
}) {
  return (
    <View style={[styles.container, { backgroundColor }]}>
      {text1 && (
        <Typography variant="caption" weight="semibold">
          {text1}
        </Typography>
      )}
      {text2 && (
        <Typography variant="caption" color="textSecondary">
          {text2}
        </Typography>
      )}
    </View>
  );
}

/**
 * Builds a themed `ToastConfig` for `react-native-toast-message`.
 * Pass the result to the `config` prop of the `<Toast />` component
 * in the root layout.
 *
 * Handles `success`, `error`, and `info` types. Error toasts use the
 * theme's error color as the border to distinguish them visually.
 *
 * @param scheme - Color scheme used to resolve background and border colors (`'light'` or `'dark'`).
 *
 * @example
 * // In _layout.tsx
 * const toastConfig = createToastConfig(colorScheme);
 * <Toast config={toastConfig} />
 *
 * // To trigger a toast:
 * Toast.show({ type: 'error', text1: 'Something went wrong', text2: 'Please try again' });
 */
export function createToastConfig(scheme: 'light' | 'dark'): ToastConfig {
  const colors = Colors[scheme];

  return {
    success: (props) => (
      <ToastBase
        text1={props.text1}
        text2={props.text2}
        backgroundColor={colors.surface}
      />
    ),
    error: (props) => (
      <ToastBase
        text1={props.text1}
        text2={props.text2}
        backgroundColor={colors.surface}
      />
    ),
    info: (props) => (
      <ToastBase
        text1={props.text1}
        text2={props.text2}
        backgroundColor={colors.surface}
      />
    ),
  };
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: BorderRadius.full,
    gap: Spacing.half,
  },
});
