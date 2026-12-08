/**
 * What an event is called on the site, read from its code: the years of a championship
 * ("CS-2023" → 2023, "CS-25-26-S1" → 2025-2026) and its season (1), null when it has none.
 * Another code is shown as is.
 */
export function eventLabel(code: string): {
  years: string
  season: number | null
} {
  const year = /^CS-(\d{4})$/.exec(code)
  if (year) return { years: year[1]!, season: null }
  const split = /^CS-(\d{2})-(\d{2})-S(\d+)$/.exec(code)
  if (split) {
    return { years: `20${split[1]}-20${split[2]}`, season: Number(split[3]) }
  }
  return { years: code, season: null }
}
