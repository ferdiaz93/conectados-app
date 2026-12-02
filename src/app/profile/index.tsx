import { useFocusEffect, useRouter } from "expo-router";
import { useCallback } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { PencilSquareIcon } from "react-native-heroicons/outline";
import { useTranslation } from "react-i18next";

import { useProfileQuery } from "@/api/profile/profile-query";
import { IconButton } from "@/components/atoms/icon-button";
import { SafeScrollView } from "@/components/atoms/safe-scroll-view";
import { Typography } from "@/components/atoms/typography";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

import { ProfileAccordion } from "./components/profile-accordion";
import {
  PROFILE_AVATAR_SIZE,
  ProfileAvatarDisplay,
} from "./components/profile-avatar-display";

const INFO_ICON = require("@/assets/images/icons/info-icon.png");

export default function ProfileScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { t } = useTranslation();
  const {
    data: profile,
    isLoading,
    refetch: refetchProfile,
  } = useProfileQuery();

  // Refresca al volver a la pantalla para reflejar cambios hechos desde otro
  // dispositivo (p. ej. un email editado).
  useFocusEffect(
    useCallback(() => {
      void refetchProfile();
    }, [refetchProfile]),
  );

  if (isLoading || !profile) {
    return (
      <View style={[styles.loader, { backgroundColor: theme.background }]}>
        <ActivityIndicator color={theme.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <SafeScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <ProfileAvatarDisplay photoUri={null} size={PROFILE_AVATAR_SIZE} />
          <Typography preset="title2" style={styles.name}>
            {profile.name}
          </Typography>
        </View>

        <ProfileAccordion icon={INFO_ICON} title={t("profile.personalInfo")}>
          <Typography preset="bodyText" color="textPrimary">
            {t("profile.emailLabel")}{" "}
            <Typography preset="bodyText" weight="bold">
              {profile.email}
            </Typography>
          </Typography>
          <Typography preset="bodyText" color="textPrimary">
            {t("profile.nameLabel")}{" "}
            <Typography preset="bodyText" weight="bold">
              {profile.name}
            </Typography>
          </Typography>
        </ProfileAccordion>
      </SafeScrollView>

      <View style={styles.fabContainer} pointerEvents="box-none">
        <IconButton
          icon={PencilSquareIcon}
          variant="secondary"
          size={56}
          iconSize={24}
          onPress={() => router.push("/profile/edit" as never)}
          style={styles.fab}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  loader: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.four,
    paddingBottom: Spacing.six,
    gap: Spacing.five,
  },
  hero: {
    alignItems: "center",
    gap: Spacing.three,
  },
  name: {
    textAlign: "center",
  },
  fabContainer: {
    position: "absolute",
    right: Spacing.four,
    bottom: Spacing.four,
  },
  fab: {
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
});
