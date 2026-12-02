import { useTranslation } from "react-i18next";
import { Linking, StyleSheet, View } from "react-native";

import { Toggle } from "@/components/atoms/toggle";
import { Typography } from "@/components/atoms/typography";
import { Spacing } from "@/constants/theme";
import environment from "@/environment/environment";
import { useTheme } from "@/hooks/use-theme";

type TermsConsentRowProps = Readonly<{
  value: boolean;
  onValueChange: (value: boolean) => void;
  error?: string;
  /** When true, terms/privacy labels stay visible but do not open URLs. */
  disableLinks?: boolean;
}>;

export function TermsConsentRow({
  value,
  onValueChange,
  error,
  disableLinks = false,
}: TermsConsentRowProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  async function openUrl(url: string | undefined) {
    if (disableLinks || !url) return;
    await Linking.openURL(url);
  }

  function handleTermsPress() {
    void openUrl(environment.termsUrl);
  }

  function handlePrivacyPress() {
    void openUrl(environment.privacyUrl);
  }

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Toggle value={value} onValueChange={onValueChange} />
        <Typography preset="legal" style={styles.text}>
          {t("register.termsPrefix")}
          <Typography
            preset="legal"
            onPress={handleTermsPress}
            style={[styles.link, { color: theme.textPrimary }]}
            accessibilityRole="link"
            accessibilityLabel={t("register.termsLink")}
          >
            {t("register.termsLink")}
          </Typography>
          {t("register.termsAnd")}
          <Typography
            preset="legal"
            onPress={handlePrivacyPress}
            style={[styles.link, { color: theme.textPrimary }]}
            accessibilityRole="link"
            accessibilityLabel={t("register.privacyLink")}
          >
            {t("register.privacyLink")}
          </Typography>
        </Typography>
      </View>
      {error ? (
        <Typography variant="caption" color="error" style={styles.error}>
          {error}
        </Typography>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.one,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
  },
  text: {
    flex: 1,
    textAlign: "left",
  },
  link: {
    textDecorationLine: "underline",
  },
  error: {
    marginLeft: Spacing.one,
  },
});
