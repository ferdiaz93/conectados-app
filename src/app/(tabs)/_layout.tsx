import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from '@react-navigation/native';
import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useColorScheme } from '@/hooks/use-color-scheme';

import { AuthGuard } from '@/app/_layout';
import {
  HomeTabIcon,
  SettingsTabIcon,
} from '@/app/components/tab-icons';
import { FloatingTabBar } from '@/components/organisms/navigation/floating-tab-bar';
import { useBlockBackNavigation } from '@/hooks/use-block-back-navigation';

export default function TabsLayout() {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();

  useBlockBackNavigation();

  return (
    <AuthGuard>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <Tabs
          tabBar={(props) => <FloatingTabBar {...props} />}
          screenOptions={{
            headerShown: false,
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: t("tabs.home"),
              tabBarIcon: HomeTabIcon,
            }}
          />
          <Tabs.Screen
            name="settings"
            options={{
              title: t("tabs.settings"),
              tabBarIcon: SettingsTabIcon,
            }}
          />
        </Tabs>
      </ThemeProvider>
    </AuthGuard>
  );
}
