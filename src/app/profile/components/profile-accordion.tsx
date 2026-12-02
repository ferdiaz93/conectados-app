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
import { Spacing } from "@/constants/theme";

const ACCORDION_ICON_SIZE = 28;

type ProfileAccordionProps = {
  icon: ImageSourcePropType;
  title: string;
  children: ReactNode;
  defaultExpanded?: boolean;
};

export function ProfileAccordion({
  icon,
  title,
  children,
  defaultExpanded = false,
}: ProfileAccordionProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <View style={styles.section}>
      <Pressable
        onPress={() => setExpanded((current) => !current)}
        style={({ pressed }) => [styles.header, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityState={{ expanded }}
      >
        <Image
          source={icon}
          style={styles.icon}
          contentFit="contain"
        />
        <Typography variant="body" weight="bold" style={styles.title}>
          {title}
        </Typography>
        <View style={expanded ? styles.chevronExpanded : undefined}>
          <Icon icon={ChevronDownIcon} size={20} color="primary" />
        </View>
      </Pressable>
      {expanded ? <View style={styles.content}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: Spacing.two,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
  },
  icon: {
    width: ACCORDION_ICON_SIZE,
    height: ACCORDION_ICON_SIZE,
  },
  title: {
    flex: 1,
  },
  chevronExpanded: {
    transform: [{ rotate: "180deg" }],
  },
  content: {
    paddingLeft: Spacing.one,
    gap: Spacing.two,
  },
  pressed: {
    opacity: 0.7,
  },
});
