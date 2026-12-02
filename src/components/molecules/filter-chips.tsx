import { ScrollView, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { Spacing } from '@/constants/theme';
import { Chip, type ChipVariant } from '@/components/atoms/chip';

export type FilterChip = {
  key: string;
  label: string;
};

export type FilterChipsProps = {
  chips: FilterChip[];
  activeKey: string;
  onSelect: (key: string) => void;
  /** Visual style of every chip. Defaults to `'default'`. */
  variant?: ChipVariant;
  style?: StyleProp<ViewStyle>;
};

export function FilterChips({ chips, activeKey, onSelect, variant, style }: FilterChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
      style={style}>
      {chips.map((chip) => (
        <Chip
          key={chip.key}
          label={chip.label}
          selected={chip.key === activeKey}
          variant={variant}
          onPress={() => onSelect(chip.key)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
  },
});
