import * as SecureStore from "expo-secure-store";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  COLOR_SCHEME_KEY,
  DEFAULT_COLOR_SCHEME,
  getStoredColorScheme,
  type AppColorScheme,
} from "@/theme/color-scheme-storage";

export type { AppColorScheme };

type ColorSchemeContextValue = {
  colorScheme: AppColorScheme;
  loading: boolean;
  setColorScheme: (scheme: AppColorScheme) => Promise<void>;
  setDarkMode: (enabled: boolean) => Promise<void>;
};

const ColorSchemeContext = createContext<ColorSchemeContextValue | null>(null);

export function ColorSchemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [colorScheme, setColorSchemeState] =
    useState<AppColorScheme>(DEFAULT_COLOR_SCHEME);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStoredColorScheme().then((stored) => {
      if (stored) {
        setColorSchemeState(stored);
      }
      setLoading(false);
    });
  }, []);

  const setColorScheme = useCallback(async (scheme: AppColorScheme) => {
    await SecureStore.setItemAsync(COLOR_SCHEME_KEY, scheme);
    setColorSchemeState(scheme);
  }, []);

  const setDarkMode = useCallback(
    async (enabled: boolean) => {
      await setColorScheme(enabled ? "dark" : "light");
    },
    [setColorScheme],
  );

  const value = useMemo(
    () => ({ colorScheme, loading, setColorScheme, setDarkMode }),
    [colorScheme, loading, setColorScheme, setDarkMode],
  );

  return (
    <ColorSchemeContext.Provider value={value}>
      {children}
    </ColorSchemeContext.Provider>
  );
}

export function useColorSchemePreference() {
  const context = useContext(ColorSchemeContext);
  if (!context) {
    throw new Error(
      "useColorSchemePreference must be used within ColorSchemeProvider",
    );
  }
  return context;
}

/** Color scheme for theming. Defaults to light outside the provider (e.g. tests). */
export function useColorScheme(): AppColorScheme {
  const context = useContext(ColorSchemeContext);
  return context?.colorScheme ?? DEFAULT_COLOR_SCHEME;
}
