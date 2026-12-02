export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours > 0 && mins > 0) return `${hours}h ${mins}m`;
  if (hours > 0) return `${hours}h`;
  return `${mins}m`;
}

/** Point media duration: under 1 minute → `Xs`; otherwise minutes via `formatDuration`. */
export function formatDurationFromSeconds(seconds: number): string {
  if (seconds < 60) {
    return `${seconds}s`;
  }

  return formatDuration(Math.ceil(seconds / 60));
}
