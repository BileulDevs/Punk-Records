import type { SetResponse } from '#shared/schemas/card'

const SMALL_WORDS = new Set([
  'a',
  'an',
  'and',
  'of',
  'on',
  'the',
  'in',
  'to',
  'vs',
])

/** "THE DOMINANCE OF GOD" → "The Dominance of God"; mixed case is kept as written. */
function titleCase(text: string): string {
  if (text !== text.toUpperCase()) return text
  return text
    .toLowerCase()
    .split(' ')
    .map((word, i) =>
      i > 0 && SMALL_WORDS.has(word)
        ? word
        : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(' ')
}

/**
 * Product name of a set split for display: "BOOSTER PACK -ROMANCE DAWN- [OP-01]" gives
 * kind "Booster pack" and title "Romance Dawn". A name without that shape is the title.
 */
export function splitSetName(name: SetResponse['name']): {
  kind: string | null
  title: string | null
} {
  if (!name) return { kind: null, title: null }
  const match = name.match(/^(.+?)\s+-(.+)-\s*(\[.*\])?$/)
  if (!match) return { kind: null, title: titleCase(name.trim()) }
  const kind = match[1]!.trim().toLowerCase()
  return {
    kind: kind.charAt(0).toUpperCase() + kind.slice(1),
    title: titleCase(match[2]!.trim()),
  }
}

/** The newest main booster ("OP-18"), the set the home page showcases. */
export function latestBooster(sets: SetResponse[]): SetResponse | null {
  const number = (s: SetResponse) =>
    Number(s.code.match(/^OP-(\d+)$/)?.[1] ?? -1)
  return sets.reduce<SetResponse | null>(
    (best, s) => (number(s) > (best ? number(best) : -1) ? s : best),
    null,
  )
}
