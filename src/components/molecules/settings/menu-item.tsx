import {
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { ChevronRightIcon } from "react-native-heroicons/outline";

import { Icon, type HeroIconComponent } from "@/components/atoms/icon";
import { Typography } from "@/components/atoms/typography";
import { Spacing } from "@/constants/theme";

export type MenuItemProps = {
  icon?: HeroIconComponent;
  label: string;
  subtitle?: string;
  onPress: () => void;
  rightElement?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

const ICON_SIZE = 22;
const ICON_GAP = Spacing.three;

export function MenuItem({
  icon,
  label,
  subtitle,
  onPress,
  rightElement,
  style,
}: MenuItemProps) {
  return (
    <View style={style}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      >
        {icon && <Icon icon={icon} size={ICON_SIZE} />}
        <View style={styles.content}>
          <Typography variant="body" weight="medium">
            {label}
          </Typography>
          {subtitle && (
            <Typography
              variant="bodySmall"
              color="textSecondary"
              style={styles.subtitle}
            >
              {subtitle}
            </Typography>
          )}
        </View>
        {rightElement ?? (
          <Icon icon={ChevronRightIcon} size={14} color="textSecondary" />
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.three,
    gap: ICON_GAP,
  },
  pressed: { opacity: 0.7 },
  content: {
    flex: 1,
  },
  subtitle: {
    marginTop: Spacing.half,
  },
});
