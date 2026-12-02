import { yupResolver } from "@hookform/resolvers/yup";
import { useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Platform, StyleSheet } from "react-native";
import * as yup from "yup";

import { Button } from "@/components/atoms/button";
import { TextInput } from "@/components/atoms/text-input";
import { Spacing } from "@/constants/theme";

import { AuthScreenLayout } from "./auth-screen-layout";

type ResetPasswordFormValues = {
  password: string;
  confirmPassword: string;
};

type ResetPasswordFormProps = Readonly<{
  passwordMinLength?: number;
  isPending?: boolean;
  onSubmitPasswords: (data: {
    password: string;
    passwordConfirmation: string;
  }) => void;
  onBack?: () => void;
}>;

export function ResetPasswordForm({
  passwordMinLength = 6,
  isPending = false,
  onSubmitPasswords,
  onBack,
}: ResetPasswordFormProps) {
  const { t } = useTranslation();

  const resetSchema = useMemo(
    () =>
      yup.object({
        password: yup
          .string()
          .min(passwordMinLength, t("resetPassword.errors.passwordMinLength"))
          .required(t("resetPassword.errors.passwordRequired")),
        confirmPassword: yup
          .string()
          .oneOf(
            [yup.ref("password")],
            t("resetPassword.errors.passwordsMustMatch"),
          )
          .required(t("resetPassword.errors.confirmPasswordRequired")),
      }),
    [passwordMinLength, t],
  );

  const { control, handleSubmit } = useForm<ResetPasswordFormValues>({
    defaultValues: { password: "", confirmPassword: "" },
    resolver: yupResolver(resetSchema),
  });

  const onSubmit = (data: ResetPasswordFormValues) => {
    onSubmitPasswords({
      password: data.password,
      passwordConfirmation: data.confirmPassword,
    });
  };

  return (
    <AuthScreenLayout
      title={t('resetPassword.title')}
      subtitle={t('resetPassword.subtitle')}
      onBack={onBack}
    >
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <TextInput
            label={t("resetPassword.password")}
            value={value}
            onChangeText={onChange}
            secureTextEntry
            autoComplete="new-password"
            error={error?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="confirmPassword"
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <TextInput
            label={t("resetPassword.confirmPassword")}
            value={value}
            onChangeText={onChange}
            secureTextEntry
            autoComplete="new-password"
            error={error?.message}
          />
        )}
      />
      <Button
        label={t("resetPassword.submit")}
        variant="primary"
        size="large"
        fullWidth
        loading={isPending}
        onPress={handleSubmit(onSubmit)}
        style={styles.primaryButton}
      />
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
});
