import { StyleSheet, View, type ScrollViewProps } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import Animated, { useAnimatedScrollHandler } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

import { useBackHeaderContext } from "./back-header-context";

export type SafeScrollViewProps = ScrollViewProps & {
  /** Extra padding added on top of the safe area inset. Defaults to `Spacing.five`. */
  topSpacing?: number;
  /** When `false`, skips the top safe area inset (e.g. inside a stack header). Defaults to `true`. */
  includeTopSafeArea?: boolean;
  /** Extra padding added on top of the safe area bottom inset. Defaults to `Spacing.four`. */
  bottomSpacing?: number;
  /** Enables keyboard-aware scrolling. Defaults to `true`. */
  keyboardAvoiding?: boolean;
  /** Space between the focused input and the keyboard. Defaults to `Spacing.five`. */
  bottomOffset?: number;
};

/**
 * Full-screen scrollable container that handles safe area insets and
 * keyboard avoidance automatically. Use this as the root of any
 * scrollable form or content screen.
 *
 * When nested inside `BackHeader`, scroll position is automatically
 * forwarded to the header animation — no extra wiring needed.
 *
 * @param topSpacing - Extra padding added on top of the safe area inset. Defaults to `Spacing.five`.
 * @param bottomSpacing - Extra padding added on top of the safe area bottom inset. Defaults to `Spacing.four`.
 * @param keyboardAvoiding - Enables keyboard-aware scrolling. Defaults to `true`.
 * @param bottomOffset - Space between the focused input and the keyboard. Defaults to `Spacing.five`.
 * @param contentContainerStyle - Style forwarded to the `ScrollView`'s `contentContainerStyle`.
 * @param style - Style applied to the `ScrollView` itself.
 *
 * @example
 * <SafeScrollView>
 *   <TextInput label="Email" />
 *   <Button label="Submit" />
 * </SafeScrollView>
 */
export function SafeScrollView({
  children,
  topSpacing = Spacing.five,
  includeTopSafeArea = true,
  bottomSpacing = Spacing.four,
  keyboardAvoiding = true,
  bottomOffset = Spacing.five,
  contentContainerStyle,
  style,
  onScroll: onScrollProp,
  scrollEventThrottle = 16,
  ...rest
}: SafeScrollViewProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const backHeader = useBackHeaderContext();

  const onScrollHandler = useAnimatedScrollHandler((event) => {
    if (backHeader != null) {
      backHeader.scrollY.value = event.contentOffset.y;
    }
  });

  const paddingTop =
    backHeader == null
      ? (includeTopSafeArea ? insets.top : 0) + topSpacing
      : backHeader.headerHeight + topSpacing;

  return (
    <View style={[styles.flex, { backgroundColor: theme.background }]}>
      <KeyboardAwareScrollView
        ScrollViewComponent={Animated.ScrollView}
        enabled={keyboardAvoiding}
        bottomOffset={bottomOffset}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop,
            paddingBottom: insets.bottom + bottomSpacing,
          },
          contentContainerStyle,
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={false}
        style={[styles.flex, style]}
        onScroll={backHeader != null ? onScrollHandler : onScrollProp}
        scrollEventThrottle={scrollEventThrottle}
        {...rest}
      >
        {children}
      </KeyboardAwareScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    overflow: "visible",
  },
});
