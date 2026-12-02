import { useEffect, useMemo, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from "react-native-heroicons/outline";
import { useTranslation } from "react-i18next";

import { Icon } from "@/components/atoms/icon";
import { Typography } from "@/components/atoms/typography";
import { BottomSheet } from "@/components/organisms/bottom-sheet";
import {
  BorderRadius,
  FontSize,
  LineHeight,
  Opacity,
  Spacing,
} from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

import {
  addMonths,
  buildMonthGrid,
  DEFAULT_DATE_RANGE_PRESETS,
  formatMonthYear,
  formatShortDate,
  isBeforeDay,
  isSameDay,
  isWithinRange,
  matchPreset,
  rangeForPreset,
  type DateRange,
} from "./date-range-utils";

export type DateRangeBottomSheetProps = {
  visible: boolean;
  range: DateRange;
  onDismiss: () => void;
  onApply: (range: DateRange) => void;
  /** Inclusive day counts for quick-select chips. Defaults to 7 / 14 / 30 / 90. */
  presets?: readonly number[];
  /** BCP 47 locale for month/day formatting. Defaults to `i18n.language`. */
  locale?: string;
};

const DAY_INNER_SIZE = 36;

export function DateRangeBottomSheet({
  visible,
  range,
  onDismiss,
  onApply,
  presets = DEFAULT_DATE_RANGE_PRESETS,
  locale: localeProp,
}: DateRangeBottomSheetProps) {
  const theme = useTheme();
  const { t, i18n } = useTranslation();
  const dateLocale = localeProp ?? i18n.language ?? "es";

  const [draftFrom, setDraftFrom] = useState<Date>(range.from);
  const [draftTo, setDraftTo] = useState<Date>(range.to);
  const [pickingEnd, setPickingEnd] = useState(false);
  const [visibleMonth, setVisibleMonth] = useState(() => range.from);

  useEffect(() => {
    if (!visible) {
      return;
    }
    setDraftFrom(range.from);
    setDraftTo(range.to);
    setPickingEnd(false);
    setVisibleMonth(range.from);
  }, [visible, range.from, range.to]);

  const activePreset = matchPreset({ from: draftFrom, to: draftTo }, presets);

  const weekdayLabels = useMemo(
    () => [
      t("common.dateRange.weekdaySun"),
      t("common.dateRange.weekdayMon"),
      t("common.dateRange.weekdayTue"),
      t("common.dateRange.weekdayWed"),
      t("common.dateRange.weekdayThu"),
      t("common.dateRange.weekdayFri"),
      t("common.dateRange.weekdaySat"),
    ],
    [t],
  );

  const cells = useMemo(() => buildMonthGrid(visibleMonth), [visibleMonth]);

  const handleSelectPreset = (days: number) => {
    const next = rangeForPreset(days);
    setDraftFrom(next.from);
    setDraftTo(next.to);
    setPickingEnd(false);
    setVisibleMonth(next.from);
  };

  const handleSelectDay = (day: Date) => {
    if (!pickingEnd) {
      setDraftFrom(day);
      setDraftTo(day);
      setPickingEnd(true);
      return;
    }

    if (isBeforeDay(day, draftFrom)) {
      setDraftFrom(day);
      setDraftTo(draftFrom);
    } else {
      setDraftTo(day);
    }
    setPickingEnd(false);
  };

  const handleApply = () => {
    onApply({ from: draftFrom, to: draftTo });
    onDismiss();
  };

  return (
    <BottomSheet visible={visible} onDismiss={onDismiss}>
      <View style={styles.headerRow}>
        <Pressable onPress={handleApply} hitSlop={8}>
          <Typography
            variant="caption"
            weight="semibold"
            style={[styles.headerAction, { color: theme.primary }]}
          >
            {t("common.dateRange.update")}
          </Typography>
        </Pressable>
        <Typography
          variant="caption"
          weight="bold"
          color="textPrimary"
          align="center"
          style={[styles.headerAction, styles.rangeLabel]}
          numberOfLines={1}
        >
          {`${formatShortDate(draftFrom, dateLocale)} - ${formatShortDate(draftTo, dateLocale)}`}
        </Typography>
        <Pressable onPress={onDismiss} hitSlop={8}>
          <Typography
            variant="caption"
            weight="medium"
            style={[styles.headerAction, { color: theme.secondary }]}
          >
            {t("common.cancel")}
          </Typography>
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled
        contentContainerStyle={styles.chipsContent}
        style={styles.chipsScroll}
      >
        {presets.map((days) => {
          const selected = activePreset === days;
          return (
            <Pressable
              key={days}
              onPress={() => handleSelectPreset(days)}
              style={({ pressed }) => [
                styles.presetChip,
                {
                  backgroundColor: selected ? theme.primary : "transparent",
                  borderColor: selected ? "transparent" : theme.border,
                },
                pressed && styles.presetChipPressed,
              ]}
            >
              <Typography
                variant="caption"
                weight="medium"
                style={[
                  styles.presetChipLabel,
                  {
                    color: selected ? theme.primaryText : theme.textPrimary,
                  },
                ]}
              >
                {t("common.dateRange.lastDays", { count: days })}
              </Typography>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.calendarBody}>
        <View style={styles.monthHeader}>
          <Pressable
            onPress={() => setVisibleMonth((m) => addMonths(m, -1))}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={t("common.dateRange.prevMonth")}
          >
            <Icon icon={ChevronLeftIcon} color="primary" size={22} />
          </Pressable>
          <Typography variant="body" weight="bold" color="textPrimary">
            {formatMonthYear(visibleMonth, dateLocale)}
          </Typography>
          <Pressable
            onPress={() => setVisibleMonth((m) => addMonths(m, 1))}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={t("common.dateRange.nextMonth")}
          >
            <Icon icon={ChevronRightIcon} color="primary" size={22} />
          </Pressable>
        </View>

        <View style={styles.weekdays}>
          {weekdayLabels.map((label) => (
            <Typography
              key={label}
              variant="caption"
              color="textTertiary"
              align="center"
              style={styles.weekday}
            >
              {label}
            </Typography>
          ))}
        </View>

        <View style={styles.grid}>
          {cells.map((day, index) => {
            if (!day) {
              return <View key={`empty-${index}`} style={styles.dayCell} />;
            }

            const selectedStart = isSameDay(day, draftFrom);
            const selectedEnd = isSameDay(day, draftTo);
            const inRange = isWithinRange(day, draftFrom, draftTo);
            const isEndpoint = selectedStart || selectedEnd;
            const isSingleDay = isSameDay(draftFrom, draftTo);

            return (
              <Pressable
                key={toDayKey(day)}
                onPress={() => handleSelectDay(day)}
                style={styles.dayCell}
              >
                {inRange && !isSingleDay ? (
                  <View
                    style={[
                      styles.rangeBand,
                      { backgroundColor: theme.searchSurface },
                      selectedStart && styles.rangeBandStart,
                      selectedEnd && styles.rangeBandEnd,
                    ]}
                  />
                ) : null}
                <View
                  style={[
                    styles.dayInner,
                    isEndpoint && {
                      backgroundColor: theme.primary,
                      borderRadius: BorderRadius.full,
                    },
                  ]}
                >
                  <Typography
                    variant="bodySmall"
                    weight={isEndpoint ? "bold" : "medium"}
                    style={{
                      color: isEndpoint
                        ? theme.primaryText
                        : theme.textPrimary,
                    }}
                  >
                    {day.getDate()}
                  </Typography>
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>
    </BottomSheet>
  );
}

function toDayKey(day: Date): string {
  return `${day.getFullYear()}-${day.getMonth()}-${day.getDate()}`;
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
    marginBottom: Spacing.three,
  },
  rangeLabel: {
    flex: 1,
    textAlign: "center",
  },
  headerAction: {
    fontSize: FontSize.compact,
    lineHeight: LineHeight.compact,
  },
  chipsScroll: {
    marginBottom: Spacing.four,
  },
  chipsContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
  },
  presetChip: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  presetChipPressed: {
    opacity: Opacity.pressedStrong,
  },
  presetChipLabel: {
    fontSize: FontSize.tiny,
    lineHeight: LineHeight.tiny,
  },
  calendarBody: {
    paddingHorizontal: Spacing.four,
  },
  monthHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.three,
  },
  weekdays: {
    flexDirection: "row",
    marginBottom: Spacing.one,
  },
  weekday: {
    flex: 1,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  dayCell: {
    width: "14.2857%",
    aspectRatio: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  rangeBand: {
    position: "absolute",
    left: 0,
    right: 0,
    height: DAY_INNER_SIZE,
    top: "50%",
    marginTop: -(DAY_INNER_SIZE / 2),
  },
  rangeBandStart: {
    left: "50%",
  },
  rangeBandEnd: {
    right: "50%",
  },
  dayInner: {
    width: DAY_INNER_SIZE,
    height: DAY_INNER_SIZE,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
});
