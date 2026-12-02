import { Switch, type SwitchProps } from "react-native";

import { useTheme } from "@/hooks/use-theme";

export type ToggleProps = Omit<
  SwitchProps,
  "trackColor" | "thumbColor" | "ios_backgroundColor"
> & {
  /** Current on/off state. */
  value: boolean;
  /** Callback fired when the user flips the toggle. */
  onValueChange: (value: boolean) => void;
  /** Disables interaction when `true`. */
  disabled?: boolean;
};

/**
 * Themed wrapper around React Native's `Switch`.
 * Applies track and thumb colors from the active theme automatically.
 *
 * @param value - Current on/off state.
 * @param onValueChange - Callback fired when the user flips the toggle.
 * @param disabled - Disables interaction when `true`.
 *
 * @example
 * <Toggle value={notifications} onValueChange={setNotifications} />
 */
export function Toggle({
  value,
  onValueChange,
  disabled,
  ...rest
}: ToggleProps) {
  const theme = useTheme();

  return (
    <Switch
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      trackColor={{ false: theme.toggleTrackOff, true: theme.primary }}
      thumbColor={theme.toggleThumb}
      ios_backgroundColor={theme.toggleTrackOff}
      {...rest}
    />
  );
}
