import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Typography } from "@/components/atoms/typography";
import { BorderRadius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

const ICON_SIZE = 30;

/**
 * Approximate height of the floating pill (excluding the bottom safe-area inset
 * and the outer bottom gap). Screens can use this to offset content or other
 * floating elements so they don't sit behind the tab bar.
 */
export const FLOATING_TAB_BAR_HEIGHT = 78;

/** Bottom gap between the pill and the safe-area inset. */
export const FLOATING_TAB_BAR_GAP = Spacing.two;

/**
 * Floating pill-shaped bottom tab bar shared across role stacks.
 * Renders each route's `tabBarIcon` and `title` from its screen options,
 * so icons/labels stay defined per screen in the `<Tabs.Screen>` config.
 */
export function FloatingTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.container,
        { paddingBottom: insets.bottom + FLOATING_TAB_BAR_GAP },
      ]}
    >
      <View style={[styles.pill, { backgroundColor: theme.tabBarSurface }]}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            typeof options.title === "string" ? options.title : route.name;
          const focused = state.index === index;
          const color = focused ? theme.primary : theme.tabBarInactive;

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name as never);
            }
          };

          const onLongPress = () => {
            navigation.emit({ type: "tabLongPress", target: route.key });
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={focused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
              onPress={onPress}
              onLongPress={onLongPress}
              style={styles.tab}
            >
              {options.tabBarIcon?.({ focused, color, size: ICON_SIZE })}
              <Typography
                preset="tabLabel"
                numberOfLines={1}
                style={[styles.label, { color }]}
              >
                {label}
              </Typography>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: Spacing.four,
    alignItems: "center",
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    alignSelf: "stretch",
    borderRadius: BorderRadius.full,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.two,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.one,
  },
  label: {
    marginTop: Spacing.one,
  },
});
