import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { CheckCircleIcon, XCircleIcon } from 'react-native-heroicons/solid';

import { Animation, BorderRadius, FontSize, Fonts, IconSize, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { TextInput, type TextInputProps } from './text-input';
import { Typography } from './typography';

// ─── Rules ────────────────────────────────────────────────────────────────────

export type PasswordRule = {
  id: string;
  label: string;
  test: (value: string) => boolean;
};

export const DEFAULT_PASSWORD_RULES: PasswordRule[] = [
  { id: 'length',    label: 'At least 8 characters',              test: (v) => v.length >= 8 },
  { id: 'uppercase', label: 'One uppercase letter (A–Z)',          test: (v) => /[A-Z]/.test(v) },
  { id: 'lowercase', label: 'One lowercase letter (a–z)',          test: (v) => /[a-z]/.test(v) },
  { id: 'number',    label: 'One number (0–9)',                    test: (v) => /[0-9]/.test(v) },
  { id: 'special',   label: 'One special character (!@#$%^&*…)',   test: (v) => /[^A-Za-z0-9]/.test(v) },
];

// ─── Strength ─────────────────────────────────────────────────────────────────

type StrengthLevel = 'empty' | 'weak' | 'fair' | 'good' | 'strong';

function getStrength(value: string, rules: PasswordRule[]): StrengthLevel {
  if (!value) return 'empty';
  const passed = rules.filter((r) => r.test(value)).length;
  if (passed <= 1) return 'weak';
  if (passed === 2) return 'fair';
  if (passed === 3 || passed === 4) return 'good';
  return 'strong';
}

const STRENGTH_LABEL: Record<StrengthLevel, string> = {
  empty:  '',
  weak:   'Weak',
  fair:   'Fair',
  good:   'Good',
  strong: 'Strong',
};

// ─── Animated rule row ────────────────────────────────────────────────────────

function RuleRow({ rule, met }: { rule: PasswordRule; met: boolean }) {
  const theme = useTheme();
  const anim = useRef(new Animated.Value(met ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: met ? 1 : 0,
      duration: Animation.normal,
      useNativeDriver: false,
    }).start();
  }, [met, anim]);

  const color = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [theme.textSecondary, theme.textPrimary],
  });

  const Icon = met ? CheckCircleIcon : XCircleIcon;
  const iconColor = met ? theme.primary : theme.textSecondary;

  return (
    <Animated.View style={styles.ruleRow}>
      <Icon size={IconSize.small} color={iconColor} />
      <Animated.Text
        style={[styles.ruleLabel, { color, fontFamily: Fonts.regular }]}
      >
        {rule.label}
      </Animated.Text>
    </Animated.View>
  );
}

// ─── Strength bar ─────────────────────────────────────────────────────────────

function StrengthBar({
  strength,
  totalSegments,
}: {
  strength: StrengthLevel;
  totalSegments: number;
}) {
  const theme = useTheme();

  const STRENGTH_COLORS: Record<StrengthLevel, string> = {
    empty:  theme.border,
    weak:   theme.error,
    fair:   theme.warning,
    good:   theme.success,
    strong: theme.primary,
  };

  const filledCount: Record<StrengthLevel, number> = {
    empty: 0, weak: 1, fair: 2, good: 3, strong: totalSegments,
  };

  const filled = filledCount[strength];
  const color = STRENGTH_COLORS[strength];

  return (
    <View style={styles.barContainer}>
      <View style={styles.segments}>
        {Array.from({ length: totalSegments }).map((_, i) => (
          <SegmentBar key={i} active={i < filled} color={color} inactiveColor={theme.border} />
        ))}
      </View>
      {strength !== 'empty' && (
        <Typography variant="caption" style={{ color }} weight="medium">
          {STRENGTH_LABEL[strength]}
        </Typography>
      )}
    </View>
  );
}

function SegmentBar({
  active,
  color,
  inactiveColor,
}: {
  active: boolean;
  color: string;
  inactiveColor: string;
}) {
  const anim = useRef(new Animated.Value(active ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: active ? 1 : 0,
      duration: Animation.slow,
      useNativeDriver: false,
    }).start();
  }, [active, anim]);

  const bgColor = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [inactiveColor, color],
  });

  return <Animated.View style={[styles.segment, { backgroundColor: bgColor }]} />;
}

// ─── Public component ─────────────────────────────────────────────────────────

export type PasswordInputProps = Omit<TextInputProps, 'secureTextEntry'> & {
  /** Override the default rule set. */
  rules?: PasswordRule[];
  /** Hide the checklist and only show the strength bar. Default: false. */
  hideChecklist?: boolean;
  /** Container style. */
  style?: StyleProp<ViewStyle>;
};

/**
 * Password field with animated strength bar and per-rule checklist.
 * Drop-in replacement for `TextInput` when collecting a new password.
 *
 * @example
 * <PasswordInput
 *   label="New password"
 *   value={field.value}
 *   onChangeText={field.onChange}
 *   error={errors.newPassword?.message}
 * />
 */
export function PasswordInput({
  rules = DEFAULT_PASSWORD_RULES,
  hideChecklist = false,
  style,
  ...inputProps
}: PasswordInputProps) {
  const value = (inputProps.value as string) ?? '';
  const strength = getStrength(value, rules);
  const showFeedback = value.length > 0;

  return (
    <View style={[styles.container, style]}>
      <TextInput {...inputProps} secureTextEntry />

      {showFeedback && (
        <>
          <StrengthBar strength={strength} totalSegments={rules.length} />
          {!hideChecklist && (
            <View style={styles.checklist}>
              {rules.map((rule) => (
                <RuleRow key={rule.id} rule={rule} met={rule.test(value)} />
              ))}
            </View>
          )}
        </>
      )}
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    gap: Spacing.two,
  },
  barContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  segments: {
    flex: 1,
    flexDirection: 'row',
    gap: Spacing.one,
  },
  segment: {
    flex: 1,
    height: Spacing.one,
    borderRadius: BorderRadius.full,
  },
  checklist: {
    gap: Spacing.one,
    paddingHorizontal: Spacing.half,
  },
  ruleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  ruleLabel: {
    fontSize: FontSize.caption,
  },
});
