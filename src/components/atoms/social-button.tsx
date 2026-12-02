import {
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import Svg, { Path } from "react-native-svg";

import { BorderRadius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Typography } from "./typography";

function GoogleLogo({ size = 18 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <Path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <Path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
        fill="#FBBC05"
      />
      <Path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </Svg>
  );
}

function AppleLogo({ size = 20, color }: { size?: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.4c1.39.07 2.36.74 3.17.8 1.2-.24 2.36-.93 3.64-.84 1.55.12 2.71.72 3.46 1.84-3.18 1.9-2.43 5.78.5 6.93-.57 1.5-1.31 2.99-2.77 4.15zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"
        fill={color}
      />
    </Svg>
  );
}

export type SocialProvider = "google" | "apple";

export type SocialButtonProps = Omit<PressableProps, "style"> & {
  /** OAuth provider to render. Determines the logo and label. */
  provider: SocialProvider;
  /** Style applied to the `Pressable`. */
  style?: StyleProp<ViewStyle>;
};

const LABELS: Record<SocialProvider, string> = {
  google: "Continue with Google",
  apple: "Continue with Apple",
};

/**
 * Full-width OAuth button for Google and Apple sign-in flows.
 * Renders the provider's official logo alongside a localized label.
 *
 * @param provider - OAuth provider to render (`'google'` or `'apple'`). Determines the logo and label.
 * @param onPress - Callback fired on press.
 * @param disabled - Disables interaction when `true`.
 * @param style - Style applied to the `Pressable`.
 *
 * @example
 * <SocialButton provider="google" onPress={handleGoogleSignIn} />
 * <SocialButton provider="apple" onPress={handleAppleSignIn} />
 */
export function SocialButton({ provider, style, ...rest }: SocialButtonProps) {
  const theme = useTheme();

  const icon =
    provider === "google" ? <GoogleLogo /> : <AppleLogo color={theme.textPrimary} />;

  return (
    <Pressable
      style={({ pressed }) => [
        styles.base,
        { borderColor: theme.border, backgroundColor: theme.background },
        pressed && styles.pressed,
        style,
      ]}
      {...rest}
    >
      <View style={styles.iconWrapper}>{icon}</View>
      <Typography variant="bodySmall" weight="semibold">
        {LABELS[provider]}
      </Typography>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    paddingHorizontal: Spacing.five,
    paddingVertical: Spacing.three,
    width: "100%",
    gap: Spacing.two,
  },
  iconWrapper: {
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.85,
  },
});
