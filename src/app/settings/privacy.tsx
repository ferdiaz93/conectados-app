import { useTranslation } from "react-i18next";

import { LegalDocumentScreen } from "@/components/app/settings/legal-document-screen";

export default function PrivacyScreen() {
  const { t } = useTranslation();

  return <LegalDocumentScreen body={t("settings.privacy.body")} />;
}
