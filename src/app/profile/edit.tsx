import { yupResolver } from "@hookform/resolvers/yup";
import { isAxiosError } from "axios";
import { useRouter } from "expo-router";
import { useEffect, useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { useTranslation } from "react-i18next";
import Toast from "react-native-toast-message";
import * as yup from "yup";

import { getMutationErrorMessage } from "@/api/query-client";
import {
  useProfileQuery,
  useUpdateProfileMutation,
} from "@/api/profile/profile-query";
import { Button } from "@/components/atoms/button";
import { SafeScrollView } from "@/components/atoms/safe-scroll-view";
import { TextInput } from "@/components/atoms/text-input";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

type EditFormValues = {
  name: string;
  email: string;
};

export default function ProfileEditScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { t } = useTranslation();
  const { data: profile, isLoading } = useProfileQuery();
  const updateProfile = useUpdateProfileMutation();

  const schema = useMemo(
    () =>
      yup.object({
        name: yup
          .string()
          .trim()
          .min(2, t("profile.errors.nameMinLength"))
          .required(t("profile.errors.nameRequired")),
        email: yup
          .string()
          .trim()
          .email(t("profile.errors.emailInvalid"))
          .required(t("profile.errors.emailRequired")),
      }),
    [t],
  );

  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty },
  } = useForm<EditFormValues>({
    resolver: yupResolver(schema),
    defaultValues: { name: "", email: "" },
  });

  useEffect(() => {
    if (!profile || isDirty) {
      return;
    }

    reset({ name: profile.name, email: profile.email });
  }, [profile, isDirty, reset]);

  const onSubmit = async (values: EditFormValues) => {
    try {
      await updateProfile.mutateAsync({
        name: values.name.trim(),
        email: values.email.trim(),
      });
      Toast.show({
        type: "success",
        text1: t("profile.saveSuccess"),
      });
      router.back();
    } catch (error) {
      // El nombre ya se valida en el cliente: un 422 del backend corresponde al
      // email (formato o ya en uso por otra cuenta).
      if (isAxiosError(error) && error.response?.status === 422) {
        setError("email", {
          type: "server",
          message:
            getMutationErrorMessage(error) ?? t("profile.saveError"),
        });
        return;
      }

      Toast.show({
        type: "error",
        text1: t("profile.saveError"),
      });
    }
  };

  if (isLoading || !profile) {
    return (
      <View style={[styles.loader, { backgroundColor: theme.background }]}>
        <ActivityIndicator color={theme.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <SafeScrollView contentContainerStyle={styles.content}>
        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              label={t("profile.nameLabel")}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.name?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              label={t("profile.emailLabel")}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.email?.message}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect={false}
            />
          )}
        />

        <Button
          label={t("profile.save")}
          onPress={handleSubmit(onSubmit)}
          loading={updateProfile.isPending}
          fullWidth
        />
      </SafeScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  loader: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.five,
    paddingBottom: Spacing.six,
    gap: Spacing.five,
  },
});
