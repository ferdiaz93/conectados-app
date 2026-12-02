import { useLocalSearchParams, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";

import { useVerifyResetCodeMutation } from "@/api/auth/auth-query";
import { Typography } from "@/components/atoms/typography";
import { VerifyResetCodeForm } from "@/components/organisms/auth/verify-reset-code-form";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function VerifyResetCodeScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { t } = useTranslation();
  const { email } = useLocalSearchParams<{ email?: string }>();
  const verifyMutation = useVerifyResetCodeMutation();

  function handleBack() {
    router.back();
  }

  function handleVerified(code: string) {
    if (!email) return;

    router.push({
      pathname: "/auth/reset-password",
      params: { email, code },
    } as never);
  }

  if (!email) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Typography variant="body" color="textSecondary" align="center">
          {t("verifyResetCode.errors.missingEmail")}
        </Typography>
      </View>
    );
  }

  return (
    <VerifyResetCodeForm
      email={email}
      verifyMutation={verifyMutation}
      onBack={handleBack}
      onVerified={handleVerified}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: Spacing.four,
  },
});
