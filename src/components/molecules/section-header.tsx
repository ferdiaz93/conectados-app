import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

import { Button } from "@/components/atoms/button";
import { Typography } from "@/components/atoms/typography";
import { Spacing } from "@/constants/theme";

export type SectionHeaderProps = {
  title: string;
  action?: {
    label: string;
    onPress: () => void;
  };
  style?: StyleProp<ViewStyle>;
};

export function SectionHeader({ title, action, style }: SectionHeaderProps) {
  return (
    <View style={[styles.container, style]}>
      <Typography variant="h3" weight="bold" style={styles.title}>
        {title}
      </Typography>
      {action && (
        <Button
          label={action.label}
          variant="ghost"
          size="small"
          onPress={action.onPress}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  title: {
    flex: 1,
  },
});
