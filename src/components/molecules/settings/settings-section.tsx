import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Spacing } from '@/constants/theme';
import { Typography } from '@/components/atoms/typography';

export type SettingsSectionProps = {
  title?: string;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function SettingsSection({ title, children, style }: SettingsSectionProps) {
  return (
    <View style={[styles.container, style]}>
      {title && (
        <Typography variant="label" color="textSecondary" style={styles.title}>
          {title}
        </Typography>
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.three,
  },
  title: {
    marginBottom: Spacing.two,
  },
});
