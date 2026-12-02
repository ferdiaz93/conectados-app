import { yupResolver } from "@hookform/resolvers/yup";
import type { UseMutationResult } from "@tanstack/react-query";
import { useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { DevSettings, Platform, Pressable, StyleSheet } from "react-native";
import Toast from "react-native-toast-message";
import * as yup from "yup";

import { clearAllAppData } from "@/auth/clear-app-data";
import { Button } from "@/components/atoms/button";
import { TextInput } from "@/components/atoms/text-input";
import { Typography } from "@/components/atoms/typography";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

import { AuthScreenLayout } from "./auth-screen-layout";

type LoginFormValues = {
  email: string;
  password: string;
};

type LoginFormProps = Readonly<{
  loginMutation: UseMutationResult<void, Error, LoginFormValues, unknown>;
  onSignUpPress: () => void;
  onForgotPasswordPress: () => void;
  onBack?: () => void;
  /** Called after RHF validation, right before mutate */
  onSubmitPress?: () => void;
}>;

export function LoginForm({
  loginMutation,
  onSignUpPress,
  onForgotPasswordPress,
  onBack,
  onSubmitPress,
}: LoginFormProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  const loginSchema = useMemo(
    () =>
      yup.object({
        email: yup
          .string()
          .email(t("login.errors.invalidEmail"))
          .required(t("login.errors.emailRequired")),
        password: yup.string().required(t("login.errors.passwordRequired")),
      }),
    [t],
  );

  const { control, handleSubmit } = useForm<LoginFormValues>({
    defaultValues: { email: "", password: "" },
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormValues) => {
    onSubmitPress?.();
    loginMutation.mutate(data);
  };

  const onClearAppData = async () => {
    try {
      await clearAllAppData();
      DevSettings.reload();
    } catch (error) {
      Toast.show({
        type: "error",
        text1: t("login.errors.clearDataFailed"),
        text2: (error as Error).message,
      });
    }
  };

  return (
    <AuthScreenLayout title={t('login.title')} onBack={onBack}>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <TextInput
            label={t("login.email")}
            value={value}
            onChangeText={onChange}
            keyboardType="email-address"
            autoComplete="email"
            error={error?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <TextInput
            label={t("login.password")}
            value={value}
            onChangeText={onChange}
            secureTextEntry
            autoComplete="password"
            error={error?.message}
          />
        )}
      />
      <Pressable
        onPress={onForgotPasswordPress}
        style={styles.forgotPasswordRow}
        accessibilityRole="link"
        accessibilityLabel={t("login.forgotPassword")}
      >
        <Typography
          preset="linkSmall"
          color="textPrimary"
          style={styles.forgotPasswordLink}
        >
          {t("login.forgotPassword")}
        </Typography>
      </Pressable>
      <Button
        label={t("login.submit")}
        variant="primary"
        size="large"
        fullWidth
        loading={loginMutation.isPending}
        onPress={handleSubmit(onSubmit)}
        style={styles.primaryButton}
      />
      <Pressable
        onPress={onSignUpPress}
        style={styles.registerRow}
        accessibilityRole="link"
        accessibilityLabel={t("login.signUp")}
      >
        <Typography preset="footnote" color="textSecondary">
          {t("login.noAccount")}{" "}
        </Typography>
        <Typography
          preset="footnoteStrong"
          style={[styles.signUpLink, { color: theme.primary }]}
        >
          {t("login.signUp")}
        </Typography>
      </Pressable>
      {__DEV__ ? (
        <Button
          label={t("login.devClearData")}
          variant="outline"
          size="medium"
          fullWidth
          onPress={onClearAppData}
          style={styles.devReset}
        />
      ) : null}
    </AuthScreenLayout>
  );
}

const styles = StyleSheet.create({
  primaryButton: {
    marginTop: Spacing.two,
    ...Platform.select({
      ios: {
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  registerRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    marginTop: Spacing.two,
  },
  forgotPasswordRow: {
    alignSelf: "flex-start",
    marginTop: Spacing.one,
  },
  forgotPasswordLink: {
    textDecorationLine: "underline",
  },
  signUpLink: {
    textDecorationLine: "underline",
  },
  devReset: {
    marginTop: Spacing.five,
  },
});
