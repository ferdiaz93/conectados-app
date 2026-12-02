import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { HistoryProvider } from "@/game/history-context";
import { OrientationProvider, useOrientation } from "@/game/orientation-context";
import { useTheme } from "@/hooks/use-theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import "@/i18n";

SplashScreen.preventAutoHideAsync();

function AppReady() {
  const [fontsLoaded] = useFonts({
    "UrbaneRounded-Light": require("@/assets/fonts/UrbaneRounded-Light.ttf"),
    "UrbaneRounded-Medium": require("@/assets/fonts/UrbaneRounded-Medium.ttf"),
    "UrbaneRounded-DemiBold": require("@/assets/fonts/UrbaneRounded-DemiBold.ttf"),
    "UrbaneRounded-Bold": require("@/assets/fonts/UrbaneRounded-Bold.ttf"),
    "LexendGiga-Regular": require("@/assets/fonts/LexendGiga-Regular.ttf"),
    "LexendGiga-Medium": require("@/assets/fonts/LexendGiga-Medium.ttf"),
    "LexendGiga-Bold": require("@/assets/fonts/LexendGiga-Bold.ttf"),
  });
  const scheme = useColorScheme();
  const theme = useTheme();
  const { flipped } = useOrientation();
  const ready = fontsLoaded;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  return (
    <>
      {/* Girada, la barra de estado quedaría abajo y al revés: se oculta. */}
      <StatusBar style={scheme === "dark" ? "light" : "dark"} hidden={flipped} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.background },
        }}
      />
    </>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <HistoryProvider>
          <OrientationProvider>
            <AppReady />
          </OrientationProvider>
        </HistoryProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
