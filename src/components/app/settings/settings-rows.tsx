import { Image } from "expo-image";
import { Pressable, StyleSheet, View } from "react-native";
import { ChevronRightIcon } from "react-native-heroicons/outline";

import { Icon } from "@/components/atoms/icon";
import { Toggle } from "@/components/atoms/toggle";
import { Typography } from "@/components/atoms/typography";
import { Opacity, Spacing } from "@/constants/theme";

const LOGOUT_ICON = require("@/assets/images/icons/logout-black-icon.png");
const DELETE_ICON = require("@/assets/images/icons/trash-red-icon.png");
const ACTION_ICON_SIZE = 18;

type SettingsLinkRowProps = {
  label: string;
  onPress: () => void;
  variant?: "default" | "logout" | "delete";
};

export function SettingsLinkRow({
  label,
  onPress,
  variant = "default",
}: SettingsLinkRowProps) {
  const isDelete = variant === "delete";
  const color = isDelete ? "error" : "textPrimary";

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Typography preset="settingsItem" color={color} style={styles.label}>
        {label}
      </Typography>
      {variant === "logout" ? (
        <Image
          source={LOGOUT_ICON}
          style={styles.actionIcon}
          contentFit="contain"
        />
      ) : variant === "delete" ? (
        <Image
          source={DELETE_ICON}
          style={styles.actionIcon}
          contentFit="contain"
        />
      ) : (
        <Icon icon={ChevronRightIcon} size={16} color="textSecondary" />
      )}
    </Pressable>
  );
}

type SettingsToggleRowProps = {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
};

export function SettingsToggleRow({
  label,
  value,
  onValueChange,
  disabled,
}: SettingsToggleRowProps) {
  return (
    <View style={styles.row}>
      <Typography preset="settingsItem" color="textPrimary" style={styles.label}>
        {label}
      </Typography>
      <Toggle
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        accessibilityLabel={label}
        style={styles.switch}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.three,
    gap: Spacing.two,
  },
  label: {
    flex: 1,
  },
  actionIcon: {
    width: ACTION_ICON_SIZE,
    height: ACTION_ICON_SIZE,
  },
  switch: {
    transform: [{ scale: 0.75 }],
  },
  pressed: {
    opacity: Opacity.pressed,
  },
});
