import { Image } from "expo-image";
import { useState, type ReactNode } from "react";
import {
  Pressable,
  StyleSheet,
  View,
  type ImageSourcePropType,
} from "react-native";
import { ChevronDownIcon } from "react-native-heroicons/outline";

import { Icon } from "@/components/atoms/icon";
import { Typography } from "@/components/atoms/typography";
import { BorderRadius, Opacity, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

const ACCORDION_ICON_SIZE = 22;

type SettingsAccordionProps = {
  icon: ImageSourcePropType;
  title: string;
  children: ReactNode;
  defaultExpanded?: boolean;
};

export function SettingsAccordion({
  icon,
  title,
  children,
  defaultExpanded = true,
}: SettingsAccordionProps) {
  const theme = useTheme();
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <View style={styles.section}>
      <Pressable
        onPress={() => setExpanded((current) => !current)}
        style={({ pressed }) => [
          styles.header,
          { backgroundColor: theme.searchSurface },
          pressed && styles.pressed,
        ]}
        accessibilityRole="button"
        accessibilityState={{ expanded }}
      >
        <Image
          source={icon}
          style={styles.icon}
          contentFit="contain"
        />
        <Typography
          preset="accordionTitle"
          style={styles.title}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.85}
        >
          {title}
        </Typography>
        <View style={expanded ? undefined : styles.chevronCollapsed}>
          <Icon icon={ChevronDownIcon} size={20} color="textPrimary" />
        </View>
      </Pressable>
      {expanded ? <View style={styles.content}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: Spacing.one,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: BorderRadius.full,
  },
  icon: {
    width: ACCORDION_ICON_SIZE,
    height: ACCORDION_ICON_SIZE,
  },
  title: {
    flex: 1,
  },
  chevronCollapsed: {
    transform: [{ rotate: "180deg" }],
  },
  content: {
    paddingLeft: Spacing.three,
    paddingRight: Spacing.one,
  },
  pressed: {
    opacity: Opacity.pressed,
  },
});
