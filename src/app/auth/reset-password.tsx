import { useLocalSearchParams, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import Toast from "react-native-toast-message";

import { useResetPasswordMutation } from "@/api/auth/auth-query";
import { Typography } from "@/components/atoms/typography";
import { ResetPasswordForm } from "@/components/organisms/auth/reset-password-form";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function ResetPasswordScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { t } = useTranslation();
  const { code, email } = useLocalSearchParams<{
    code?: string;
    email?: string;
  }>();

  const resetPasswordMutation = useResetPasswordMutation({
    onSuccess: () => {
      Toast.show({
        type: "success",
        text1: t("resetPassword.success.title"),
        text2: t("resetPassword.success.message"),
      });
      router.replace("/auth/login" as never);
    },
  });

  function handleSubmitPasswords({
    password,
    passwordConfirmation,
  }: {
    password: string;
    passwordConfirmation: string;
  }) {
    if (!code || !email) return;

    resetPasswordMutation.mutate({
      email,
      code,
      password,
      passwordConfirmation,
    });
  }

  function handleBack() {
    router.replace("/auth/login" as never);
  }

  if (!code || !email) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Typography variant="body" color="textSecondary" align="center">
          {t("resetPassword.errors.invalidCode")}
        </Typography>
      </View>
    );
  }

  return (
    <ResetPasswordForm
      passwordMinLength={6}
      isPending={resetPasswordMutation.isPending}
      onSubmitPasswords={handleSubmitPasswords}
      onBack={handleBack}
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
