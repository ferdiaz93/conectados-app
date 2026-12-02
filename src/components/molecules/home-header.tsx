import { Image } from "expo-image";
import { Pressable, StyleSheet, View } from "react-native";
import { UserIcon } from "react-native-heroicons/outline";

import { Icon } from "@/components/atoms/icon";
import { Typography } from "@/components/atoms/typography";
import { Opacity, Spacing } from "@/constants/theme";

type HomeHeaderProps = {
  userName?: string;
  onPressProfile?: () => void;
};

export function HomeHeader({
  userName,
  onPressProfile,
}: HomeHeaderProps) {
  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/logo.png")}
        style={styles.logo}
        contentFit="contain"
      />

      <View style={styles.actions}>
        <Pressable
          onPress={onPressProfile}
          style={({ pressed }) => [styles.profile, pressed && styles.pressed]}
          accessibilityRole="button"
        >
          <Icon icon={UserIcon} size={24} color="primary" />
          {userName ? (
            <Typography preset="userName" numberOfLines={1}>
              {userName}
            </Typography>
          ) : null}
        </Pressable>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
  },
  logo: {
    width: 64,
    height: 48,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.three,
  },
  profile: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.one,
    maxWidth: 140,
  },
  pressed: {
    opacity: Opacity.pressed,
  },
});
