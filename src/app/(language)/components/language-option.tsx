import { Pressable, StyleSheet } from 'react-native';
import { ChevronRightIcon } from 'react-native-heroicons/outline';

import { Icon } from '@/components/atoms/icon';
import { Typography } from '@/components/atoms/typography';
import { Opacity, Spacing } from '@/constants/theme';

import type { AppLocale } from '@/i18n/language-context';

import { FlagIcon } from './flag-icon';

// Figma: fila de 198px de ancho, gap 23 entre bandera / texto / flecha.
const ROW_WIDTH = 198;
const ROW_GAP = 23;

type LanguageOptionProps = {
  label: string;
  locale: AppLocale;
  onPress: () => void;
};

export function LanguageOption({ label, locale, onPress }: LanguageOptionProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <FlagIcon locale={locale} />
      <Typography preset="option" numberOfLines={1} style={styles.label}>
        {label}
      </Typography>
      <Icon icon={ChevronRightIcon} size={16} color="textPrimary" strokeWidth={2} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: ROW_WIDTH,
    gap: ROW_GAP,
    paddingVertical: Spacing.two,
  },
  pressed: {
    opacity: Opacity.pressed,
  },
  label: {
    flex: 1,
    textAlign: 'center',
  },
});
