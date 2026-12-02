import { Image } from "expo-image";
import { Pressable, StyleSheet, View } from "react-native";
import { CameraIcon, UserIcon } from "react-native-heroicons/outline";

import { Icon } from "@/components/atoms/icon";
import { BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

type ProfileAvatarDisplayProps = {
  photoUri: string | null;
  size: number;
  onPress?: () => void;
  showCameraBadge?: boolean;
};

export function ProfileAvatarDisplay({
  photoUri,
  size,
  onPress,
  showCameraBadge = false,
}: ProfileAvatarDisplayProps) {
  const theme = useTheme();

  const content = photoUri ? (
    <Image
      source={{ uri: photoUri }}
      style={[
        styles.image,
        {
          width: size,
          height: size,
          backgroundColor: theme.surface,
        },
      ]}
      contentFit="cover"
    />
  ) : (
    <View
      style={[
        styles.placeholder,
        {
          width: size,
          height: size,
          backgroundColor: theme.surface,
        },
      ]}
    >
      <Icon icon={UserIcon} size={size * 0.4} color="textTertiary" />
    </View>
  );

  const avatar = (
    <View style={{ width: size, height: size }}>
      {content}
      {showCameraBadge ? (
        <View
          style={[
            styles.cameraBadge,
            { backgroundColor: theme.primary },
          ]}
        >
          <Icon icon={CameraIcon} size={16} color="primaryText" />
        </View>
      ) : null}
    </View>
  );

  if (!onPress) {
    return avatar;
  }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => pressed && styles.pressed}
    >
      {avatar}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  image: {
    borderRadius: BorderRadius.full,
    overflow: "hidden",
  },
  placeholder: {
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  cameraBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.7,
  },
});

export const PROFILE_AVATAR_SIZE = 80;
export const PROFILE_EDIT_AVATAR_SIZE = 128;
