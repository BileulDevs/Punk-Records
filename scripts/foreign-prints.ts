// Prints the English list lacks: the TRs of the French, Japanese and Chinese lists, entered
// by hand in data/foreign-prints.json. Each entry gives only what tells the print apart; the
// rest (name, effect, stats…) is copied from the base print of its number, so a correction
// of the card applies to them too.
import { z } from 'zod'
import { cardId } from '../shared/card-data.ts'
import {
  type CardInput,
  CardIdSchema,
  CardInputSchema,
  SPECIAL_RARITIES,
} from '../shared/schemas/card.ts'

/** "OP06-118_p2-FR": number, variant and language, as on the site of that language. */
const FOREIGN_ID = /^(.+)_([pr]\d+-(FR|JP|CN))$/

const ForeignPrintSchema = z.object({
  id: CardIdSchema.regex(FOREIGN_ID, 'expected an id like OP06-118_p2-FR'),
  /** The rarity is the card's, from its base print. */
  specialRarities: z.array(z.enum(SPECIAL_RARITIES)).min(1),
  obtainedFrom: z.array(z.string().min(1)).min(1),
  imageUrl: z.url(),
  sourceUrl: z.url(),
})

export interface ForeignPrintsResult {
  cards: CardInput[]
  /** One line per invalid entry; the normalization fails when there is any. */
  errors: string[]
}

/**
 * The cards of data/foreign-prints.json, built on the base print of their number found in
 * the normalized sets. An entry is rejected when it is invalid, listed twice, already a
 * print of the list or has no base print.
 */
export function foreignPrints(
  raw: unknown,
  bySet: Map<string, CardInput[]>,
): ForeignPrintsResult {
  if (!Array.isArray(raw)) {
    return {
      cards: [],
      errors: ['data/foreign-prints.json must hold an array'],
    }
  }
  const all = [...bySet.values()].flat()
  const known = new Set(all.map(cardId))
  const bases = new Map(
    all.filter((c) => c.artVariant === null).map((c) => [c.code, c]),
  )
  const cards: CardInput[] = []
  const errors: string[] = []
  raw.forEach((entry: unknown, index) => {
    const parsed = ForeignPrintSchema.safeParse(entry)
    if (!parsed.success) {
      const issues = parsed.error.issues.map(
        (i) => `${i.path.join('.')} ${i.message}`,
      )
      errors.push(`entry ${index}: ${issues.join('; ')}`)
      return
    }
    const { id, ...fields } = parsed.data
    const [, code, artVariant, language] = id.match(FOREIGN_ID)!
    const base = bases.get(code!)
    if (known.has(id)) {
      errors.push(`${id}: listed twice or already a print of the list`)
    } else if (!base) {
      errors.push(`${id}: no base print ${code}`)
    } else {
      known.add(id)
      cards.push(
        CardInputSchema.parse({
          ...base,
          ...fields,
          artVariant,
          language,
          artists: [],
          source: 'MANUAL',
        }),
      )
    }
  })
  return { cards, errors }
}
