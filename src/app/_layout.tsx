import { useFonts } from "expo-font";
import { Redirect, SplashScreen, Stack } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { View } from "react-native";
import { KeyboardProvider } from "react-native-keyboard-controller";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

import { QueryProvider } from "@/api/query-provider";
import { AuthProvider, useAuth } from "@/auth/auth-context";
import { createToastConfig } from "@/components/atoms/toast-config";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import "@/i18n";
import { LanguageProvider, useLanguage } from "@/i18n/language-context";
import {
  ColorSchemeProvider,
  useColorSchemePreference,
} from "@/theme/color-scheme-context";

import { AnimatedSplash } from "./components/animated-splash";

SplashScreen.preventAutoHideAsync();

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { hasSession, loading } = useAuth();

  if (loading) return null;

  if (!hasSession) {
    return <Redirect href={"/auth/login" as never} />;
  }

  return <>{children}</>;
}

function GuestGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return null;

  // Only bounce away from auth when there is a real logged-in profile.
  if (isAuthenticated) {
    return <Redirect href={"/(tabs)" as never} />;
  }

  return <>{children}</>;
}

function RootNavigator() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(language)" />
      <Stack.Screen name="(onboarding)" />
      <Stack.Screen name="auth" />
      <Stack.Screen name="(tabs)" options={{ gestureEnabled: false }} />
      <Stack.Screen name="profile" />
      <Stack.Screen name="settings" />
    </Stack>
  );
}

function ThemedToast() {
  const scheme = useColorScheme();
  const { top } = useSafeAreaInsets();
  const toastConfig = createToastConfig(scheme);
  return <Toast config={toastConfig} topOffset={top} />;
}

function AppReady() {
  const [fontsLoaded] = useFonts({
    // Urbane Rounded — fuente principal (títulos y párrafos).
    "UrbaneRounded-Light": require("@/assets/fonts/UrbaneRounded-Light.ttf"),
    "UrbaneRounded-Medium": require("@/assets/fonts/UrbaneRounded-Medium.ttf"),
    "UrbaneRounded-DemiBold": require("@/assets/fonts/UrbaneRounded-DemiBold.ttf"),
    "UrbaneRounded-Bold": require("@/assets/fonts/UrbaneRounded-Bold.ttf"),
    // Lexend Giga — textos de acento / tarjetas.
    "LexendGiga-Regular": require("@/assets/fonts/LexendGiga-Regular.ttf"),
    "LexendGiga-Medium": require("@/assets/fonts/LexendGiga-Medium.ttf"),
    "LexendGiga-Bold": require("@/assets/fonts/LexendGiga-Bold.ttf"),
  });
  const { loading: authLoading } = useAuth();
  const { loading: languageLoading } = useLanguage();
  const { loading: colorSchemeLoading } = useColorSchemePreference();
  const [showSplash, setShowSplash] = useState(true);

  const appReady =
    fontsLoaded &&
    !authLoading &&
    !languageLoading &&
    !colorSchemeLoading;

  useEffect(() => {
    if (!fontsLoaded || !showSplash) return;

    // Hide the native splash only after the React splash is on screen,
    // so the user never sees a black root view underneath.
    const frame = requestAnimationFrame(() => {
      SplashScreen.hideAsync();
    });
    return () => cancelAnimationFrame(frame);
  }, [fontsLoaded, showSplash]);

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.light.background }} />
    );
  }

  if (showSplash) {
    return <AnimatedSplash appReady={appReady} onFinish={handleSplashFinish} />;
  }

  return <RootNavigator />;
}

export { AuthGuard, GuestGuard };

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <KeyboardProvider>
        <QueryProvider>
          <ColorSchemeProvider>
            <LanguageProvider>
              <AuthProvider>
                <AppReady />
                <ThemedToast />
              </AuthProvider>
            </LanguageProvider>
          </ColorSchemeProvider>
        </QueryProvider>
      </KeyboardProvider>
    </SafeAreaProvider>
  );
}
