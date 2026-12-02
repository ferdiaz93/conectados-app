import { yupResolver } from "@hookform/resolvers/yup";
import type { UseMutationResult } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Modal, Platform, Pressable, StyleSheet } from "react-native";
import * as yup from "yup";

import { Button } from "@/components/atoms/button";
import { TextInput } from "@/components/atoms/text-input";
import { Typography } from "@/components/atoms/typography";
import { BorderRadius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

import { AuthScreenLayout } from "./auth-screen-layout";

type ForgotPasswordFormValues = {
  email: string;
};

type ForgotPasswordFormProps = Readonly<{
  forgotPasswordMutation: UseMutationResult<
    void,
    Error,
    { email: string },
    unknown
  >;
  onBack: () => void;
  /** When set, success modal continues here with the submitted email instead of `onBack`. */
  onSuccessContinue?: (email: string) => void;
}>;

export function ForgotPasswordForm({
  forgotPasswordMutation,
  onBack,
  onSuccessContinue,
}: ForgotPasswordFormProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const [successVisible, setSuccessVisible] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const forgotSchema = useMemo(
    () =>
      yup.object({
        email: yup
          .string()
          .email(t("forgotPassword.errors.invalidEmail"))
          .required(t("forgotPassword.errors.emailRequired")),
      }),
    [t],
  );

  const { control, handleSubmit } = useForm<ForgotPasswordFormValues>({
    defaultValues: { email: "" },
    resolver: yupResolver(forgotSchema),
  });

  const onSubmit = (data: ForgotPasswordFormValues) => {
    forgotPasswordMutation.mutate(
      { email: data.email },
      {
        onSuccess: () => {
          setSubmittedEmail(data.email);
          setSuccessVisible(true);
        },
      },
    );
  };

  const dismissSuccess = () => {
    setSuccessVisible(false);
    if (onSuccessContinue && submittedEmail) {
      onSuccessContinue(submittedEmail);
      return;
    }
    onBack();
  };

  function handleDialogPress(event: { stopPropagation: () => void }) {
    event.stopPropagation();
  }

  return (
    <>
      <AuthScreenLayout
        title={t('forgotPassword.title')}
        subtitle={t('forgotPassword.subtitle')}
        onBack={onBack}
      >
        <Typography variant="body" color="textSecondary">
          {t('forgotPassword.description')}
        </Typography>
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <TextInput
              label={t("forgotPassword.email")}
              value={value}
              onChangeText={onChange}
              keyboardType="email-address"
              autoComplete="email"
              autoFocus
              error={error?.message}
            />
          )}
        />
        <Button
          label={t('forgotPassword.submit')}
          variant="primary"
          size="large"
          fullWidth
          loading={forgotPasswordMutation.isPending}
          onPress={handleSubmit(onSubmit)}
          style={styles.primaryButton}
        />
      </AuthScreenLayout>

      <Modal
        visible={successVisible}
        transparent
        animationType="fade"
        onRequestClose={dismissSuccess}
      >
        <Pressable style={styles.backdrop} onPress={dismissSuccess}>
          <Pressable
            style={[styles.dialog, { backgroundColor: theme.background }]}
            onPress={handleDialogPress}
          >
            <Typography variant="h2" weight="bold" align="center">
              {t('forgotPassword.success.title')}
            </Typography>
            <Typography
              variant="body"
              color="textSecondary"
              align="center"
              style={styles.successMessage}
            >
              {t('forgotPassword.success.message')}
            </Typography>
            <Button
              label={t('forgotPassword.success.ok')}
              variant="primary"
              size="large"
              fullWidth
              onPress={dismissSuccess}
              style={styles.dialogButton}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </>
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
  backdrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Spacing.four,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
  },
  dialog: {
    width: "100%",
    borderRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.five,
  },
  successMessage: {
    marginTop: Spacing.three,
    marginBottom: Spacing.four,
  },
  dialogButton: {
    marginTop: Spacing.two,
  },
});
