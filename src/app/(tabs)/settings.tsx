import { useRouter } from "expo-router";

import { useDeleteAccountMutation } from "@/api/profile/profile-query";
import { useAuth } from "@/auth/auth-context";
import { getAppVersion } from "@/components/app/settings/get-app-version";
import { SettingsScreen } from "@/components/app/settings/settings-screen";

export default function SettingsTabScreen() {
  const router = useRouter();
  const { logout, clearSessionIdentity } = useAuth();
  const deleteMutation = useDeleteAccountMutation();

  const open = (href: string) => () => {
    router.push(href as never);
  };

  return (
    <SettingsScreen
      appVersion={getAppVersion()}
      onPressTerms={open("/settings/terms")}
      onPressPrivacy={open("/settings/privacy")}
      onPressContact={open("/settings/contact")}
      onPressFaqs={open("/settings/faqs")}
      onPressLanguage={open("/settings/language")}
      onLogout={() => {
        void logout();
      }}
      onDeleteAccount={() => {
        deleteMutation.mutate(undefined, {
          onSuccess: () => {
            router.replace("/(language)" as never);
            void clearSessionIdentity();
          },
        });
      }}
      deleteLoading={deleteMutation.isPending}
    />
  );
}
