import { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { Animation, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';


export type TabItem = {
  key: string;
  label: string;
};

export type TabsProps = {
  tabs: TabItem[];
  activeKey: string;
  onSelect: (key: string) => void;
  /** Optional slot rendered above the label inside each tab. */
  renderPrefix?: (tab: TabItem, isActive: boolean) => React.ReactNode;
  /** Centers tabs horizontally when content is narrower than the container. */
  centered?: boolean;
};

type AnimatedTabProps = {
  tab: TabItem;
  isActive: boolean;
  onPress: () => void;
  renderPrefix?: TabsProps['renderPrefix'];
};

function AnimatedTab({ tab, isActive, onPress, renderPrefix }: AnimatedTabProps) {
  const theme = useTheme();
  const progress = useSharedValue(isActive ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(isActive ? 1 : 0, { duration: Animation.normal });
  }, [isActive]);

  const underlineStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ scaleX: interpolate(progress.value, [0, 1], [0.4, 1]) }],
  }));

  const labelColor = useAnimatedStyle(() => ({
    color: interpolateColor(progress.value, [0, 1], [theme.textSecondary, theme.textPrimary]),
  }));

  return (
    <Pressable onPress={onPress} style={styles.tab}>
      {renderPrefix?.(tab, isActive)}
      <Animated.Text style={[styles.label, labelColor]}>{tab.label}</Animated.Text>
      <Animated.View style={[styles.underline, { backgroundColor: theme.textPrimary }, underlineStyle]} />
    </Pressable>
  );
}

/**
 * Horizontally scrollable tab bar with an animated underline indicator.
 *
 * @example
 * <Tabs
 *   tabs={[{ key: 'all', label: 'All' }, { key: 'new', label: 'New' }]}
 *   activeKey={active}
 *   onSelect={setActive}
 * />
 */
export function Tabs({ tabs, activeKey, onSelect, renderPrefix, centered }: TabsProps) {
  return (
    <ScrollView
      horizontal
      style={styles.bar}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[styles.content, centered && styles.centered]}>
      {tabs.map((tab) => (
        <AnimatedTab
          key={tab.key}
          tab={tab}
          isActive={tab.key === activeKey}
          onPress={() => onSelect(tab.key)}
          renderPrefix={renderPrefix}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexGrow: 0,
  },
  content: {
    paddingHorizontal: Spacing.four,
    gap: Spacing.five,
    paddingTop: Spacing.three,
  },
  tab: {
    alignItems: 'center',
    gap: Spacing.half,
    paddingBottom: Spacing.two,
  },
  label: {
    fontSize: FontSize.caption,
    fontFamily: Fonts.medium,
  },
  underline: {
    height: 2,
    width: '100%',
    marginTop: Spacing.one,
  },
  centered: {
    flexGrow: 1,
    justifyContent: 'center',
  },
});
