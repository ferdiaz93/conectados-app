import { Image } from "expo-image";
import type { ImageSourcePropType } from "react-native";

export type TabIconProps = {
  focused: boolean;
  color: string;
  size: number;
};

type TabImageIconProps = TabIconProps & {
  source: ImageSourcePropType;
};

/** Single template asset + tint keeps idle/selected icons the same visual size. */
function TabImageIcon({ size, color, source }: TabImageIconProps) {
  return (
    <Image
      source={source}
      style={{ width: size, height: size }}
      tintColor={color}
      contentFit="contain"
    />
  );
}

export function HomeTabIcon(props: TabIconProps) {
  return (
    <TabImageIcon
      {...props}
      source={require("@/assets/images/icons/home-icon.png")}
    />
  );
}

export function SettingsTabIcon(props: TabIconProps) {
  return (
    <TabImageIcon
      {...props}
      source={require("@/assets/images/icons/settings-icon.png")}
    />
  );
}
