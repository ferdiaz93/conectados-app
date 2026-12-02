import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Typography } from '@/components/atoms/typography';
import { Spacing } from '@/constants/theme';

export type FormGroupProps = Readonly<{
  label?: string;
  description?: string;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}>;

export function FormGroup({ label, description, children, style }: FormGroupProps) {
  return (
    <View style={[styles.container, style]}>
      {label && (
        <Typography variant="label" color="textPrimary" style={styles.label}>
          {label}
        </Typography>
      )}
      {Boolean(description) && (
        <Typography variant="caption" color="textSecondary" style={styles.description}>
          {description}
        </Typography>
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.four,
  },
  label: {
    marginBottom: Spacing.one,
  },
  description: {
    marginBottom: Spacing.two,
  },
});
