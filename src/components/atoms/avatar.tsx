import { Image, type ImageSource } from 'expo-image';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { BorderRadius, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type AvatarSize = 'xs' | 'small' | 'medium' | 'large' | 'xl';

const SIZES: Record<AvatarSize, number> = {
  xs: 24,
  small: 32,
  medium: 48,
  large: 64,
  xl: 80,
};

// ---------- Avatar.Badge ----------

type AvatarBadgeProps = {
  /** Size in pixels. Defaults to 12. */
  size?: number;
  /** Design-system color token. Defaults to `'success'`. */
  color?: ThemeColor;
  style?: StyleProp<ViewStyle>;
};

function AvatarBadge({ size = 12, color = 'success', style }: AvatarBadgeProps) {
  const theme = useTheme();
  const bg = theme[color];

  return (
    <View
      style={[
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bg,
          borderWidth: 2,
          borderColor: theme.background,
        },
        style,
      ]}
    />
  );
}

// ---------- Avatar ----------

export type AvatarProps = {
  /** Image source passed to `expo-image`. */
  source: ImageSource;
  /** Diameter preset. Defaults to `'medium'` (48px). */
  size?: AvatarSize;
  /**
   * Optional node rendered as an absolute overlay in the bottom-right corner.
   * Typically an `<Avatar.Badge>` or a custom status indicator.
   */
  badge?: React.ReactNode;
  /** Style applied to the outer `View` container. */
  style?: StyleProp<ViewStyle>;
};

/**
 * Circular user avatar backed by `expo-image`.
 * Supports an optional `toolbar` overlay (bottom-right corner).
 *
 * Use `Avatar.Badge` for a ready-made status dot, or pass any node.
 *
 * @example
 * <Avatar source={{ uri: user.photo }} size="large" badge={<Avatar.Badge />} />
 */
export function Avatar({ source, size = 'medium', badge, style }: AvatarProps) {
  const theme = useTheme();
  const dim = SIZES[size];

  return (
    <View style={[{ width: dim, height: dim }, style]}>
      <Image
        source={source}
        style={[styles.image, { width: dim, height: dim, backgroundColor: theme.surface }]}
        contentFit="cover"
      />
      {badge && <View style={styles.toolbar}>{badge}</View>}
    </View>
  );
}

Avatar.Badge = AvatarBadge;

export type { AvatarBadgeProps };

const styles = StyleSheet.create({
  image: {
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  toolbar: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
});
