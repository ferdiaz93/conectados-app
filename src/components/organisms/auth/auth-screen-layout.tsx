import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { ChevronLeftIcon } from 'react-native-heroicons/outline';

import { Icon } from '@/components/atoms/icon';
import { SafeScrollView } from '@/components/atoms/safe-scroll-view';
import { Typography } from '@/components/atoms/typography';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type AuthScreenLayoutProps = Readonly<{
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  includeTopSafeArea?: boolean;
  topSpacing?: number;
  onBack?: () => void;
}>;

export function AuthScreenLayout({
  title,
  subtitle,
  children,
  style,
  includeTopSafeArea,
  topSpacing,
  onBack,
}: AuthScreenLayoutProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <SafeScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[styles.content, style]}
      includeTopSafeArea={includeTopSafeArea}
      topSpacing={topSpacing}
    >
      <View style={styles.logoSection}>
        {onBack ? (
          <Pressable
            onPress={onBack}
            style={styles.backButton}
            accessibilityRole="button"
            accessibilityLabel={t('register.back')}
          >
            <Icon icon={ChevronLeftIcon} size={24} color="textPrimary" />
          </Pressable>
        ) : null}
        <View style={styles.logoContainer}>
          <Image
            source={require('@/assets/images/logo.png')}
            style={styles.logo}
            contentFit="contain"
            accessibilityLabel={t('login.logoAccessibilityLabel')}
          />
        </View>
      </View>
      <Typography
        preset="title3"
        align="center"
        style={[styles.title, !subtitle && styles.titleAlone]}
      >
        {title}
      </Typography>
      {subtitle ? (
        <Typography variant="body" color="textSecondary" style={styles.subtitle}>
          {subtitle}
        </Typography>
      ) : null}
      <View style={styles.body}>{children}</View>
    </SafeScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.five,
  },
  logoSection: {
    position: 'relative',
    marginTop: Spacing.five,
    marginBottom: Spacing.five,
  },
  backButton: {
    position: 'absolute',
    top: 0,
    left: -Spacing.one,
    zIndex: 1,
    padding: Spacing.one,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    width: 150,
    height: 170,
  },
  title: {
    marginBottom: Spacing.two,
  },
  titleAlone: {
    marginBottom: Spacing.four,
  },
  subtitle: {
    marginBottom: Spacing.four,
  },
  body: {
    gap: Spacing.three,
  },
});
