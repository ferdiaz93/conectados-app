import { yupResolver } from "@hookform/resolvers/yup";
import type { UseMutationResult } from "@tanstack/react-query";
import { useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Platform, StyleSheet } from "react-native";
import * as yup from "yup";

import { Button } from "@/components/atoms/button";
import { TextInput } from "@/components/atoms/text-input";
import { Typography } from "@/components/atoms/typography";
import { Spacing } from "@/constants/theme";

import { AuthScreenLayout } from "./auth-screen-layout";

type VerifyResetCodeFormValues = {
  code: string;
};

type VerifyResetCodeFormProps = Readonly<{
  email: string;
  verifyMutation: UseMutationResult<
    void,
    Error,
    { email: string; code: string },
    unknown
  >;
  onVerified: (code: string) => void;
  onBack: () => void;
}>;

export function VerifyResetCodeForm({
  email,
  verifyMutation,
  onVerified,
  onBack,
}: VerifyResetCodeFormProps) {
  const { t } = useTranslation();

  const schema = useMemo(
    () =>
      yup.object({
        code: yup
          .string()
          .matches(/^\d{6}$/, t("verifyResetCode.errors.invalidCode"))
          .required(t("verifyResetCode.errors.codeRequired")),
      }),
    [t],
  );

  const { control, handleSubmit } = useForm<VerifyResetCodeFormValues>({
    defaultValues: { code: "" },
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: VerifyResetCodeFormValues) => {
    verifyMutation.mutate(
      { email, code: data.code },
      {
        onSuccess: () => onVerified(data.code),
      },
    );
  };

  return (
    <AuthScreenLayout
      title={t("verifyResetCode.title")}
      subtitle={t("verifyResetCode.subtitle")}
      onBack={onBack}
    >
      <Typography variant="body" color="textSecondary">
        {t("verifyResetCode.description", { email })}
      </Typography>
      <Controller
        control={control}
        name="code"
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <TextInput
            label={t("verifyResetCode.code")}
            value={value}
            onChangeText={onChange}
            keyboardType="number-pad"
            autoComplete="one-time-code"
            maxLength={6}
            autoFocus
            error={error?.message}
          />
        )}
      />
      <Button
        label={t("verifyResetCode.submit")}
        variant="primary"
        size="large"
        fullWidth
        loading={verifyMutation.isPending}
        onPress={handleSubmit(onSubmit)}
        style={styles.primaryButton}
      />
    </AuthScreenLayout>
  );
}

const styles = StyleSheet.create({
  primaryButton: {
    marginTop: Spacing.one,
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
