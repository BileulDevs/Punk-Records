import type { LocationQuery } from 'vue-router'
import { TYPE_LABELS } from '#shared/card-values'

export interface ActiveFilter {
  key: string
  label: string
  /** The list query without this one value, page reset. */
  query: Record<string, string[]>
}

/** Parameters that tune the list without filtering it. */
const NOT_FILTERS = new Set(['page', 'limit', 'sort', 'order'])

const RANGE_LABELS: Record<string, string> = {
  costMin: 'Coût ≥',
  costMax: 'Coût ≤',
  powerMin: 'Puissance ≥',
  powerMax: 'Puissance ≤',
}

function labelOf(key: string, value: string): string {
  if (key === 'q') return `« ${value} »`
  if (key === 'color')
    return COLOR_LABELS[value as keyof typeof COLOR_LABELS] ?? value
  if (key === 'type')
    return TYPE_LABELS[value as keyof typeof TYPE_LABELS] ?? value
  if (key === 'variant' && value === 'none') return 'Cartes de base'
  if (key === 'includeReleased') return 'Avec les cartes sorties dans le set'
  if (key === 'trait') return `Trait : ${value}`
  if (key === 'timing')
    return TIMING_TAGS[value as keyof typeof TIMING_TAGS] ?? value
  if (key in RANGE_LABELS) return `${RANGE_LABELS[key]} ${value}`
  return value
}

/** One removable chip per filter value of the card list's query. */
export function activeFilters(query: LocationQuery): ActiveFilter[] {
  const keys = Object.keys(query).filter((k) => !NOT_FILTERS.has(k))
  const all = Object.fromEntries(
    Object.keys(query)
      .filter((k) => k !== 'page')
      .map((k) => [k, queryValues(query, k)]),
  )
  return keys.flatMap((key) =>
    queryValues(query, key).map((value) => ({
      key: `${key}=${value}`,
      label: labelOf(key, value),
      query: { ...all, [key]: all[key]!.filter((v) => v !== value) },
    })),
  )
}
