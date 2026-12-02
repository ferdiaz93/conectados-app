import { type Href, router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import { useAuth } from '@/auth/auth-context';
import { Typography } from '@/components/atoms/typography';
import { HomeHeader } from '@/components/molecules/home-header';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const NAME_MAX_LENGTH = 10;

function truncateName(name?: string): string | undefined {
  if (!name) {
    return undefined;
  }
  return name.length > NAME_MAX_LENGTH
    ? `${name.slice(0, NAME_MAX_LENGTH)}…`
    : name;
}

export default function HomeScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const { user } = useAuth();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
      edges={['top']}
    >
      <HomeHeader
        userName={truncateName(user?.name)}
        onPressProfile={() => router.push('/profile' as Href)}
      />

      <View style={styles.content}>
        <Typography preset="sectionTitle">
          {t('home.welcome', { name: user?.name ?? '' })}
        </Typography>
        <Typography preset="bodyText" color="textSecondary">
          {t('home.subtitle')}
        </Typography>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.four,
    marginTop: Spacing.four,
    gap: Spacing.two,
  },
});
