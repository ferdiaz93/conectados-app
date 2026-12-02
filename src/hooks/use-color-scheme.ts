import { useColorScheme as useSystemColorScheme } from "react-native";

export type AppColorScheme = "light" | "dark";

/** Sigue el tema del sistema (claro / oscuro). */
export function useColorScheme(): AppColorScheme {
  return useSystemColorScheme() === "dark" ? "dark" : "light";
}
