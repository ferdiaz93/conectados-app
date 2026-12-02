import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type DividerProps = {
  /** Vertical margin around the line, mapped to a `Spacing` key. Defaults to `'two'`. */
  spacing?: keyof typeof Spacing;
  /** Left offset in pixels, useful for list items with icons. Defaults to `0`. */
  inset?: number;
  /** Style applied to the line `View`. */
  style?: StyleProp<ViewStyle>;
};

/**
 * Horizontal rule using `StyleSheet.hairlineWidth` and the theme border color.
 *
 * @param spacing - Vertical margin mapped to a `Spacing` key. Defaults to `'two'`.
 * @param inset - Left offset in pixels, useful for list items with icons. Defaults to `0`.
 * @param style - Style applied to the line `View`.
 *
 * @example
 * <Divider spacing="four" inset={48} />
 */
export function Divider({ spacing = 'two', inset = 0, style }: DividerProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.base,
        {
          backgroundColor: theme.border,
          marginVertical: Spacing[spacing],
          marginLeft: inset,
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    height: StyleSheet.hairlineWidth,
  },
});
