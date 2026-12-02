export type DateRange = {
  from: Date;
  to: Date;
};

export const DEFAULT_DATE_RANGE_PRESETS = [7, 14, 30, 90] as const;

function startOfDay(date: Date): Date {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next;
}

export function toApiDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Inclusive last N calendar days ending today. */
export function rangeForPreset(days: number): DateRange {
  const to = startOfDay(new Date());
  const from = startOfDay(new Date());
  from.setDate(from.getDate() - (days - 1));
  return { from, to };
}

export function rangesEqual(a: DateRange, b: DateRange): boolean {
  return (
    toApiDate(a.from) === toApiDate(b.from) && toApiDate(a.to) === toApiDate(b.to)
  );
}

export function matchPreset(
  range: DateRange,
  presets: readonly number[] = DEFAULT_DATE_RANGE_PRESETS,
): number | "custom" {
  for (const days of presets) {
    if (rangesEqual(range, rangeForPreset(days))) {
      return days;
    }
  }
  return "custom";
}

export function formatPeriodLabel(
  range: DateRange,
  locale: string,
  presetLabel: (days: number) => string,
  presets: readonly number[] = DEFAULT_DATE_RANGE_PRESETS,
): string {
  const preset = matchPreset(range, presets);
  if (preset !== "custom") {
    return presetLabel(preset);
  }

  const formatter = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  return `${formatter.format(range.from)} - ${formatter.format(range.to)}`;
}

export function formatShortDate(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatMonthYear(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  }).format(date);
}

export function addMonths(date: Date, delta: number): Date {
  const next = startOfDay(date);
  next.setMonth(next.getMonth() + delta);
  return next;
}

export function isSameDay(a: Date, b: Date): boolean {
  return toApiDate(a) === toApiDate(b);
}

export function isBeforeDay(a: Date, b: Date): boolean {
  return toApiDate(a) < toApiDate(b);
}

export function isWithinRange(
  day: Date,
  from: Date | null,
  to: Date | null,
): boolean {
  if (!from || !to) {
    return false;
  }
  const key = toApiDate(day);
  return key >= toApiDate(from) && key <= toApiDate(to);
}

export function buildMonthGrid(month: Date): (Date | null)[] {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const daysInMonth = new Date(
    month.getFullYear(),
    month.getMonth() + 1,
    0,
  ).getDate();
  const startWeekday = first.getDay();
  const cells: (Date | null)[] = [];

  for (let i = 0; i < startWeekday; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(new Date(month.getFullYear(), month.getMonth(), day));
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  return cells;
}
