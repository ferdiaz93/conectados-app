import { useMemo, type ReactNode } from 'react';
import {
  StyleSheet,
  View,
  type ScrollViewProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { BackHeaderContext } from './back-header-context';
import { BACK_HEADER_BUTTON_SIZE } from './back-header';

const HEADER_CONTENT_HEIGHT = Spacing.two + BACK_HEADER_BUTTON_SIZE + Spacing.two;

export type PageScrollViewProps = ScrollViewProps & {
  /**
   * Optional header rendered as a fixed overlay above the scroll content.
   * Use `BackHeader` here — it reads scroll position from context automatically.
   */
  header?: ReactNode;
  /** Extra padding added below the header (or safe-area top when no header). Defaults to `Spacing.two`. */
  topSpacing?: number;
  /** Extra padding added on top of the safe-area bottom inset. Defaults to `Spacing.four`. */
  bottomSpacing?: number;
  /** Enables keyboard-aware scrolling. Defaults to `true`. */
  keyboardAvoiding?: boolean;
  /** Space between the focused input and the keyboard. Defaults to `Spacing.five`. */
  bottomOffset?: number;
  /** Style applied to the outer container. */
  containerStyle?: StyleProp<ViewStyle>;
};

/**
 * Full-screen scrollable page container. Handles safe-area insets, keyboard
 * avoidance, and an optional fixed header overlay.
 *
 * Pass a `BackHeader` (or any component) to the `header` prop — it will float
 * above the scroll content and receive scroll position via context.
 *
 * @example
 * <PageScrollView header={<BackHeader onBack={router.back} />}>
 *   <Typography variant="h2">Title</Typography>
 * </PageScrollView>
 */
export function PageScrollView({
  children,
  header,
  topSpacing = Spacing.two,
  bottomSpacing = Spacing.four,
  keyboardAvoiding = true,
  bottomOffset = Spacing.five,
  contentContainerStyle,
  containerStyle,
  style,
  scrollEventThrottle = 16,
  ...rest
}: PageScrollViewProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const scrollY = useSharedValue(0);

  const headerHeight = header != null ? insets.top + HEADER_CONTENT_HEIGHT : 0;
  const paddingTop = header != null
    ? headerHeight + topSpacing
    : insets.top + topSpacing;

  const contextValue = useMemo(
    () => ({ scrollY, headerHeight }),
    [scrollY, headerHeight],
  );

  const onScroll = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  return (
    <BackHeaderContext.Provider value={contextValue}>
      <View style={[styles.flex, { backgroundColor: theme.background }, containerStyle]}>
        <KeyboardAwareScrollView
          ScrollViewComponent={Animated.ScrollView}
          enabled={keyboardAvoiding}
          bottomOffset={bottomOffset}
          contentContainerStyle={[
            styles.content,
            { paddingTop, paddingBottom: insets.bottom + bottomSpacing },
            contentContainerStyle,
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          style={[styles.flex, style]}
          onScroll={onScroll}
          scrollEventThrottle={scrollEventThrottle}
          {...rest}>
          {children}
        </KeyboardAwareScrollView>
        {header != null && (
          <View
            style={[
              styles.header,
              { height: headerHeight, backgroundColor: theme.background },
            ]}>
            {header}
          </View>
        )}
      </View>
    </BackHeaderContext.Provider>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
});
