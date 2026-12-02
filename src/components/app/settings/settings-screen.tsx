import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTranslation } from "react-i18next";

import { SafeScrollView } from "@/components/atoms/safe-scroll-view";
import { Typography } from "@/components/atoms/typography";
import {
  FLOATING_TAB_BAR_GAP,
  FLOATING_TAB_BAR_HEIGHT,
} from "@/components/organisms/navigation/floating-tab-bar";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

import { SettingsAccordion } from "./settings-accordion";
import { SettingsConfirmModal } from "./settings-confirm-modal";
import { SettingsLinkRow } from "./settings-rows";

const TERMS_ICON = require("@/assets/images/icons/dashboard-black-icon.png");
const SESSION_ICON = require("@/assets/images/icons/sesion-black-icon.png");
const PREFERENCES_ICON = require("@/assets/images/icons/star-black-icon.png");
const SUPPORT_ICON = require("@/assets/images/icons/support-black-icon.png");

export type SettingsScreenProps = {
  appVersion: string;
  onPressTerms: () => void;
  onPressPrivacy: () => void;
  onPressContact: () => void;
  onPressFaqs: () => void;
  onPressLanguage: () => void;
  onLogout: () => void;
  /** Sin handler, la fila "Eliminar cuenta" se muestra pero no abre el modal. */
  onDeleteAccount?: () => void;
  logoutLoading?: boolean;
  deleteLoading?: boolean;
};

export function SettingsScreen({
  appVersion,
  onPressTerms,
  onPressPrivacy,
  onPressContact,
  onPressFaqs,
  onPressLanguage,
  onLogout,
  onDeleteAccount,
  logoutLoading = false,
  deleteLoading = false,
}: SettingsScreenProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const [logoutVisible, setLogoutVisible] = useState(false);
  const [deleteVisible, setDeleteVisible] = useState(false);

  return (
    <>
      <SafeAreaView
        style={[styles.container, { backgroundColor: theme.background }]}
        edges={["top"]}
      >
      <SafeScrollView
        includeTopSafeArea={false}
        topSpacing={Spacing.four}
        contentContainerStyle={styles.content}
        bottomSpacing={
          FLOATING_TAB_BAR_HEIGHT + FLOATING_TAB_BAR_GAP + Spacing.four
        }
      >
        <Typography preset="title3">
          {t("settings.title")}
        </Typography>

        <SettingsAccordion
          icon={TERMS_ICON}
          title={t("settings.legal.title")}
        >
          <SettingsLinkRow label={t("settings.legal.terms")} onPress={onPressTerms} />
          <SettingsLinkRow
            label={t("settings.legal.privacy")}
            onPress={onPressPrivacy}
          />
        </SettingsAccordion>

        <SettingsAccordion icon={SESSION_ICON} title={t("settings.session.title")}>
          <SettingsLinkRow
            label={t("settings.session.logout")}
            variant="logout"
            onPress={() => setLogoutVisible(true)}
          />
          <SettingsLinkRow
            label={t("settings.session.deleteAccount")}
            variant="delete"
            onPress={() => {
              if (onDeleteAccount) {
                setDeleteVisible(true);
              }
            }}
          />
        </SettingsAccordion>

        <SettingsAccordion icon={PREFERENCES_ICON} title={t("settings.preferences.title")}>
          <SettingsLinkRow
            label={t("settings.preferences.language")}
            onPress={onPressLanguage}
          />
        </SettingsAccordion>

        <SettingsAccordion icon={SUPPORT_ICON} title={t("settings.help.title")}>
          <SettingsLinkRow label={t("settings.help.contact")} onPress={onPressContact} />
          <SettingsLinkRow label={t("settings.help.faqs")} onPress={onPressFaqs} />
        </SettingsAccordion>

        <View style={styles.versionRow}>
          <Typography preset="bodyText" color="textSecondary">
            {t("settings.version")}
          </Typography>
          <Typography preset="bodyText" weight="semibold" color="primary">
            {t("settings.versionValue", { version: appVersion })}
          </Typography>
        </View>
      </SafeScrollView>
      </SafeAreaView>

      <SettingsConfirmModal
        visible={logoutVisible}
        title={t("settings.logoutModal.title")}
        confirmLabel={t("settings.logoutModal.confirm")}
        cancelLabel={t("common.cancel")}
        loading={logoutLoading}
        onConfirm={() => {
          setLogoutVisible(false);
          onLogout();
        }}
        onCancel={() => {
          setLogoutVisible(false);
        }}
      />
      <SettingsConfirmModal
        visible={deleteVisible}
        title={t("settings.deleteModal.title")}
        warning={t("settings.deleteModal.warning")}
        confirmLabel={t("settings.deleteModal.confirm")}
        cancelLabel={t("common.cancel")}
        loading={deleteLoading}
        onConfirm={() => {
          onDeleteAccount?.();
        }}
        onCancel={() => {
          setDeleteVisible(false);
        }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    gap: Spacing.four,
    paddingHorizontal: Spacing.four,
  },
  versionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: Spacing.two,
  },
});
