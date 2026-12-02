import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { SafeAreaInsetsContext, useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "@/hooks/use-theme";

/**
 * Orientación de la app para jugar con el celular en el centro de la mesa:
 * `flipped` gira toda la interfaz 180° para que la lea quien está enfrente.
 *
 * El giro es solo visual (un transform sobre la raíz), así que dos cosas no
 * lo siguen solas y hay que compensarlas:
 * - Los márgenes seguros: el notch queda abajo, por eso se invierten los
 *   insets que ven las pantallas.
 * - Los gestos: las traslaciones del pan llegan en coordenadas de la
 *   pantalla física; `gestureSign` las da vuelta (ver `DeckStack`).
 * Los `Modal` se abren fuera de esta vista y se giran aparte (`modalRotation`).
 */

const ROTATE_DURATION = 600;
// A mitad del giro la pantalla queda "acostada": se achica para que entre.
const MID_ROTATION_SCALE = 0.5;

type OrientationContextValue = {
  flipped: boolean;
  toggle: () => void;
  /** 1 normal, -1 girada: multiplica traslaciones de gestos. */
  gestureSign: 1 | -1;
  /** Transform para contenido de `Modal`, que no hereda el giro. */
  modalRotation: { transform: { rotate: string }[] } | undefined;
};

const OrientationContext = createContext<OrientationContextValue | null>(null);

export function OrientationProvider({ children }: { children: React.ReactNode }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [flipped, setFlipped] = useState(false);
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withTiming(flipped ? 180 : 0, {
      duration: ROTATE_DURATION,
      easing: Easing.inOut(Easing.cubic),
    });
  }, [flipped, rotation]);

  const toggle = useCallback(() => setFlipped((f) => !f), []);

  const rotatedStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: `${rotation.value}deg` },
      { scale: interpolate(rotation.value, [0, 90, 180], [1, MID_ROTATION_SCALE, 1]) },
    ],
  }));

  const visualInsets = useMemo(
    () =>
      flipped
        ? { top: insets.bottom, bottom: insets.top, left: insets.right, right: insets.left }
        : insets,
    [flipped, insets],
  );

  const value = useMemo<OrientationContextValue>(
    () => ({
      flipped,
      toggle,
      gestureSign: flipped ? -1 : 1,
      modalRotation: flipped ? { transform: [{ rotate: "180deg" }] } : undefined,
    }),
    [flipped, toggle],
  );

  return (
    <OrientationContext.Provider value={value}>
      <View style={[styles.fill, { backgroundColor: theme.background }]}>
        <Animated.View style={[styles.fill, rotatedStyle]}>
          <SafeAreaInsetsContext.Provider value={visualInsets}>
            {children}
          </SafeAreaInsetsContext.Provider>
        </Animated.View>
      </View>
    </OrientationContext.Provider>
  );
}

export function useOrientation() {
  const context = useContext(OrientationContext);
  if (!context) {
    throw new Error("useOrientation must be used within OrientationProvider");
  }
  return context;
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
