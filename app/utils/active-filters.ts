import type { LocationQuery } from 'vue-router'
import { COLORS, TYPE_LABELS } from '#shared/card-values'

/** vue-i18n's t(), passed in so this stays a plain function. */
export type Translate = (key: string, named?: Record<string, unknown>) => string

export interface ActiveFilter {
  key: string
  label: string
  /** The list query without this one value, page reset. */
  query: Record<string, string[]>
}

/** Parameters that tune the list without filtering it. */
const NOT_FILTERS = new Set(['page', 'limit', 'sort', 'order'])

/** Filters shown as "<label> <value>", with their message key. */
const LABELLED = new Set([
  'trait',
  'artist',
  'costMin',
  'costMax',
  'powerMin',
  'powerMax',
])

// Card values (types, effect tags, rarities…) stay as printed, in English.
function labelOf(t: Translate, key: string, value: string): string {
  if (key === 'q') return t('filters.active.search', { value })
  if (key === 'color' && (COLORS as readonly string[]).includes(value))
    return t(`colors.${value}`)
  if (key === 'type')
    return TYPE_LABELS[value as keyof typeof TYPE_LABELS] ?? value
  if (key === 'variant' && value === 'none') return t('filters.active.baseOnly')
  if (key === 'includeReleased') return t('filters.active.includeReleased')
  if (key === 'timing')
    return TIMING_TAGS[value as keyof typeof TIMING_TAGS] ?? value
  if (LABELLED.has(key)) return t(`filters.active.${key}`, { value })
  return value
}

/** One removable chip per filter value of the card list's query. */
export function activeFilters(
  query: LocationQuery,
  t: Translate,
): ActiveFilter[] {
  const keys = Object.keys(query).filter((k) => !NOT_FILTERS.has(k))
  const all = Object.fromEntries(
    Object.keys(query)
      .filter((k) => k !== 'page')
      .map((k) => [k, queryValues(query, k)]),
  )
  return keys.flatMap((key) =>
    queryValues(query, key).map((value) => ({
      key: `${key}=${value}`,
      label: labelOf(t, key, value),
      query: { ...all, [key]: all[key]!.filter((v) => v !== value) },
    })),
  )
}
