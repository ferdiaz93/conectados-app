import type { TFunction } from "i18next";

const DAY_MS = 24 * 60 * 60 * 1000;

export function formatRelativeTime(isoDate: string, t: TFunction): string {
  const diffMs = Math.max(0, Date.now() - new Date(isoDate).getTime());
  const days = Math.floor(diffMs / DAY_MS);

  if (days === 0) {
    return t("common.timeAgo.today");
  }

  return days === 1
    ? t("common.timeAgo.oneDayAgo")
    : t("common.timeAgo.daysAgo", { count: days });
}
