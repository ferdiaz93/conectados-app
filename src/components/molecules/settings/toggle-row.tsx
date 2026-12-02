import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Spacing } from '@/constants/theme';
import { Toggle } from '@/components/atoms/toggle';
import { Typography } from '@/components/atoms/typography';

export type ToggleRowProps = {
  title: string;
  description?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function ToggleRow({ title, description, value, onValueChange, disabled, style }: ToggleRowProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.textContainer}>
        <Typography variant="body" weight="medium">
          {title}
        </Typography>
        {description && (
          <Typography variant="bodySmall" color="textSecondary" style={styles.description}>
            {description}
          </Typography>
        )}
      </View>
      <Toggle value={value} onValueChange={onValueChange} disabled={disabled} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.three,
  },
  textContainer: {
    flex: 1,
    marginRight: Spacing.three,
  },
  description: {
    marginTop: Spacing.half,
  },
});
