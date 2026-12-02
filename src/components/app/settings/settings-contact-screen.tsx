import { Linking, Pressable, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";

import { SafeScrollView } from "@/components/atoms/safe-scroll-view";
import { Typography } from "@/components/atoms/typography";
import { Spacing } from "@/constants/theme";

export function SettingsContactScreen() {
  const { t } = useTranslation();
  const email = t("settings.contact.email");

  return (
    <SafeScrollView includeTopSafeArea={false} contentContainerStyle={styles.content}>
      <Typography preset="contactIntro">{t("settings.contact.intro")}</Typography>
      <Pressable
        onPress={() => {
          void Linking.openURL(`mailto:${email}`);
        }}
        accessibilityRole="link"
        accessibilityLabel={email}
      >
        <Typography
          preset="contactEmail"
          color="primary"
          style={styles.email}
        >
          {email}
        </Typography>
      </Pressable>
    </SafeScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
  },
  email: {
    textDecorationLine: "underline",
  },
});
