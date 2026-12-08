// Our own numbering of the prints: the variants of a card number are counted 1, 2, 3… with no
// gap, whatever the source of the print. The sources number them their own way (the English
// list skips numbers, TCGplayer prints come after it): data/artists.json, data/corrections.json
// and the print files keep those source ids, and only the normalized cards get ours.
import { cardId } from '../shared/card-data.ts'
import type { CardInput } from '../shared/schemas/card.ts'

/** "p5", "r2", "p2-FR": kind, number and language of a variant. */
const VARIANT = /^([pr])(\d+)(-(?:FR|JP|CN))?$/

/**
 * Renumber the variants of each card number, alternate arts (p) and reprints (r) apart, and
 * each other language apart: the prints of the official list first, in their order, then
 * those of `added` (ids of the prints out of the list), in theirs. Returns the cards with
 * their new artVariant and the ids that changed, old id to new id.
 */
export function renumberPrints(
  bySet: Map<string, CardInput[]>,
  added: Set<string>,
): { bySet: Map<string, CardInput[]>; renamed: Map<string, string> } {
  const groups = new Map<string, { card: CardInput; rank: number[] }[]>()
  for (const card of [...bySet.values()].flat()) {
    const match = card.artVariant?.match(VARIANT)
    if (!match) continue
    const key = `${card.code}_${match[1]}${match[3] ?? ''}`
    const rank = [added.has(cardId(card)) ? 1 : 0, Number(match[2])]
    groups.set(key, [...(groups.get(key) ?? []), { card, rank }])
  }
  const variants = new Map<CardInput, string>()
  for (const [key, prints] of groups) {
    const [kind, language = ''] = key.slice(key.indexOf('_') + 1).split(/(?=-)/)
    prints
      .sort((a, b) => a.rank[0]! - b.rank[0]! || a.rank[1]! - b.rank[1]!)
      .forEach(({ card }, index) =>
        variants.set(card, `${kind}${index + 1}${language}`),
      )
  }
  const renamed = new Map<string, string>()
  const renumbered = new Map(
    [...bySet].map(([set, cards]) => [
      set,
      cards.map((card) => {
        const artVariant = variants.get(card) ?? card.artVariant
        if (artVariant === card.artVariant) return card
        const next = { ...card, artVariant }
        renamed.set(cardId(card), cardId(next))
        return next
      }),
    ]),
  )
  return { bySet: renumbered, renamed }
}
