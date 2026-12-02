/** Lowercases and strips diacritics so "cordoba" matches "Córdoba". */
export function normalizeSearch(value: string): string {
  return value
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase();
}
