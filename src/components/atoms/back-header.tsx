import { Pressable, StyleSheet } from 'react-native';
import { ArrowLeftIcon } from 'react-native-heroicons/outline';
import Animated, {
  Extrapolation,
  interpolate,
  interpolateColor,
  useAnimatedStyle,
} from 'react-native-reanimated';

import { BorderRadius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { useBackHeaderContext } from './back-header-context';
import { Icon } from './icon';

const SCROLL_THRESHOLD = 10;
const SCROLL_FULL = 40;

export const BACK_HEADER_BUTTON_SIZE = 36;
const ICON_SIZE = 18;

export type BackHeaderProps = {
  /** Callback fired when the back button is pressed. */
  onBack: () => void;
};

/**
 * Scroll-aware back button for use inside `PageScrollView`'s `header` prop.
 * Reads scroll position from context — no extra wiring needed.
 *
 * @example
 * <PageScrollView header={<BackHeader onBack={router.back} />}>
 *   <Typography>Content</Typography>
 * </PageScrollView>
 */
export function BackHeader({ onBack }: Readonly<BackHeaderProps>) {
  const theme = useTheme();
  const ctx = useBackHeaderContext();

  const { background, surface } = theme;

  const iconBgStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      ctx?.scrollY.value ?? 0,
      [0, SCROLL_THRESHOLD, SCROLL_FULL],
      [surface, surface, background],
    ),
  }));

  const borderStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      ctx?.scrollY.value ?? 0,
      [0, SCROLL_THRESHOLD, SCROLL_FULL],
      [0, 0, 1],
      Extrapolation.CLAMP,
    ),
  }));

  return (
    <Animated.View style={styles.container}>
      <Pressable
        onPress={onBack}
        accessibilityLabel="Go back"
        accessibilityRole="button"
        style={({ pressed }) => pressed && styles.pressed}>
        <Animated.View style={[styles.iconButton, iconBgStyle]}>
          <Icon icon={ArrowLeftIcon} size={ICON_SIZE} color="textPrimary" />
        </Animated.View>
      </Pressable>
      <Animated.View style={[styles.border, { backgroundColor: theme.border }, borderStyle]} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    justifyContent: 'flex-end',
  },
  iconButton: {
    width: BACK_HEADER_BUTTON_SIZE,
    height: BACK_HEADER_BUTTON_SIZE,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  border: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: StyleSheet.hairlineWidth,
  },
});
