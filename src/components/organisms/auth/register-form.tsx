import { yupResolver } from '@hookform/resolvers/yup';
import { useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import * as yup from 'yup';
import type { UseMutationResult } from '@tanstack/react-query';

import { Button } from '@/components/atoms/button';
import { SafeScrollView } from '@/components/atoms/safe-scroll-view';
import { TextInput } from '@/components/atoms/text-input';
import { Typography } from '@/components/atoms/typography';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { TermsConsentRow } from './terms-consent-row';

type RegisterFormValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

type RegisterMutationInput = {
  name: string;
  email: string;
  password: string;
  passwordConfirmation: string;
};

type RegisterFormProps = Readonly<{
  registerMutation: UseMutationResult<unknown, Error, RegisterMutationInput, unknown>;
  onSignInPress: () => void;
  disableTermsLinks?: boolean;
  /** Called after RHF validation, right before mutate */
  onSubmitPress?: () => void;
}>;

export function RegisterForm({
  registerMutation,
  onSignInPress,
  disableTermsLinks = false,
  onSubmitPress,
}: RegisterFormProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  const registerSchema = useMemo(
    () =>
      yup.object({
        name: yup.string().required(t('register.errors.nameRequired')),
        email: yup
          .string()
          .email(t('register.errors.invalidEmail'))
          .required(t('register.errors.emailRequired')),
        password: yup
          .string()
          .min(6, t('register.errors.passwordMinLength'))
          .required(t('register.errors.passwordRequired')),
        confirmPassword: yup
          .string()
          .oneOf([yup.ref('password')], t('register.errors.passwordsMustMatch'))
          .required(t('register.errors.confirmPasswordRequired')),
        terms: yup
          .boolean()
          .oneOf([true], t('register.errors.termsRequired'))
          .required(t('register.errors.termsRequired')),
      }),
    [t],
  );

  const { control, handleSubmit } = useForm<RegisterFormValues>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      terms: false,
    },
    resolver: yupResolver(registerSchema),
  });

  const onSubmit = (data: RegisterFormValues) => {
    onSubmitPress?.();
    registerMutation.mutate({
      name: data.name,
      email: data.email,
      password: data.password,
      passwordConfirmation: data.confirmPassword,
    });
  };

  return (
    <SafeScrollView
      includeTopSafeArea={false}
      contentContainerStyle={styles.content}
    >
      <Typography variant="body" color="textSecondary" style={styles.subtitle}>
        {t('register.subtitle')}
      </Typography>
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <TextInput
            label={t('register.name')}
            value={value}
            onChangeText={onChange}
            autoComplete="name"
            error={error?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <TextInput
            label={t('register.email')}
            value={value}
            onChangeText={onChange}
            keyboardType="email-address"
            autoComplete="email"
            error={error?.message}
          />
        )}
      />
      <View style={styles.passwordField}>
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <TextInput
              label={t('register.password')}
              value={value}
              onChangeText={onChange}
              secureTextEntry
              autoComplete="new-password"
              error={error?.message}
            />
          )}
        />
        <Typography
          preset="helperText"
          color="textSecondary"
          style={styles.hint}
        >
          {t('register.passwordHint')}
        </Typography>
      </View>
      <Controller
        control={control}
        name="confirmPassword"
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <TextInput
            label={t('register.confirmPassword')}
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
        name="terms"
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <TermsConsentRow
            value={value}
            onValueChange={onChange}
            error={error?.message}
            disableLinks={disableTermsLinks}
          />
        )}
      />
      <Button
        label={t('register.submit')}
        variant="primary"
        size="large"
        fullWidth
        loading={registerMutation.isPending}
        onPress={handleSubmit(onSubmit)}
        style={styles.primaryButton}
      />
      <Pressable
        onPress={onSignInPress}
        style={styles.signInRow}
        accessibilityRole="link"
      >
        <Typography preset="footnote" color="textSecondary">
          {t('register.hasAccount')}{' '}
        </Typography>
        <Typography
          preset="footnoteStrong"
          style={{ color: theme.primary, textDecorationLine: 'underline' }}
        >
          {t('register.signIn')}
        </Typography>
      </Pressable>
    </SafeScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.four,
    gap: Spacing.three,
  },
  subtitle: {
    marginBottom: Spacing.one,
  },
  passwordField: {
    gap: Spacing.one,
  },
  hint: {
    marginLeft: Spacing.three,
  },
  primaryButton: {
    marginTop: Spacing.two,
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  signInRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: Spacing.two,
  },
});
