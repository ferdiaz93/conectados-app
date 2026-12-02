import type { NativeStackHeaderProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, View } from "react-native";
import { ChevronLeftIcon } from "react-native-heroicons/outline";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/atoms/icon";
import { Typography } from "@/components/atoms/typography";
import { Opacity, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

const HEADER_ROW_HEIGHT = 44;

/** `screenOptions` reutilizables: título a la izquierda vía `StackScreenHeader`. */
export const stackScreenHeaderOptions = {
  headerShown: true,
  headerShadowVisible: false,
  header: (props: NativeStackHeaderProps) => <StackScreenHeader {...props} />,
} as const;

/**
 * Header de stack con el título alineado a la IZQUIERDA (Figma), junto al botón
 * de volver. Reemplaza el header nativo entero porque `native-stack` centra el
 * título en iOS y no respeta `headerTitleAlign: 'left'`.
 *
 * Se enchufa vía `header` en las `screenOptions` de un `Stack`. Usa `options.title`
 * como texto (`preset="sectionTitle"`) y renderiza el `options.headerRight` de la
 * pantalla (p. ej. el botón de filtros) a la derecha. Si hay `options.headerLeft`,
 * se usa ese control (p. ej. back con confirmación de salida); si no, el back
 * aparece cuando hay pantalla anterior (`back` o `navigation.canGoBack()`).
 */
export function StackScreenHeader({
  navigation,
  options,
  back,
}: NativeStackHeaderProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  const title = options.title ?? "";
  const canGoBack = Boolean(back) || navigation.canGoBack();
  const headerLeft = options.headerLeft?.({
    tintColor: theme.textPrimary,
    canGoBack,
  });
  const right = options.headerRight?.({
    tintColor: theme.textPrimary,
    canGoBack,
  });

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background, paddingTop: insets.top },
      ]}
    >
      <View style={styles.row}>
        <View style={styles.left}>
          {headerLeft ??
            (canGoBack ? (
              <Pressable
                onPress={() => navigation.goBack()}
                accessibilityRole="button"
                accessibilityLabel={t("common.back")}
                hitSlop={8}
                style={({ pressed }) =>
                  pressed && { opacity: Opacity.pressedStrong }
                }
              >
                <Icon icon={ChevronLeftIcon} size={24} color="textPrimary" />
              </Pressable>
            ) : null)}
          <Typography
            preset="sectionTitle"
            color="textPrimary"
            numberOfLines={2}
            style={styles.title}
          >
            {title}
          </Typography>
        </View>
        {right ? <View style={styles.right}>{right}</View> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  row: {
    minHeight: HEADER_ROW_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
  },
  left: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
  },
  title: {
    flexShrink: 1,
  },
  right: {
    alignItems: "flex-end",
  },
});
