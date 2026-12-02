import * as SecureStore from "expo-secure-store";

export const COLOR_SCHEME_KEY = "app_color_scheme";

export type AppColorScheme = "light" | "dark";

export const DEFAULT_COLOR_SCHEME: AppColorScheme = "light";

export function parseStoredColorScheme(
  value: string | null,
): AppColorScheme | null {
  if (value === "light" || value === "dark") return value;
  return null;
}

export async function getStoredColorScheme(): Promise<AppColorScheme | null> {
  const stored = await SecureStore.getItemAsync(COLOR_SCHEME_KEY);
  return parseStoredColorScheme(stored);
}
