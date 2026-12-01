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

/**
 * A product a card comes from, as the card list writes it, with the set it points to:
 * "-Anime 25th Collection- [EB-02]" gives set "EB-02" and title "Anime 25th Collection";
 * "[OP05]" becomes "OP-05", and a double code "[OP15-EB04]" points to its first set.
 * A product without a set code (promos, events) keeps its text and no set.
 */
export function productSet(product: string): {
  code: string | null
  title: string
} {
  const match = product.match(/\[([A-Z]+)-?(\d+)(?:-[A-Z]+\d+)?\]\s*$/)
  if (!match) return { code: null, title: product }
  const name = product.slice(0, match.index).trim()
  return {
    code: `${match[1]}-${match[2]!.padStart(2, '0')}`,
    title: titleCase(name.replace(/^[^-]*-(.+)-$/, '$1').trim()) || name,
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
