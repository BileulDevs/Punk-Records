// Single validation schema for a card: used by the data scripts before writing to the
// database and by the admin API routes. The closed lists of values are in
// shared/card-values.ts.
import { z } from 'zod'
import {
  ATTRIBUTES,
  CARD_TYPES,
  COLORS,
  KEYWORDS,
  RARITIES,
  SOURCES,
  TIMINGS,
} from '../card-values.ts'

export * from '../card-values.ts'

const text = z.string().trim().min(1)
const amount = z.int().min(0).nullable()

export const EffectSchema = z.strictObject({
  /** "passive" when the ability has no trigger tag (continuous, or a trigger written in prose). */
  timing: z.enum(TIMINGS),
  don: z.int().min(1).optional(),
  turn: z.enum(['yours', 'opponents']).optional(),
  oncePerTurn: z.literal(true).optional(),
  text,
})

export const CardCodeSchema = z
  .string()
  .regex(/^[A-Z]+\d*-\d{3}$/, 'expected a card code like OP01-001 or P-001')

export const SetCodeSchema = z
  .string()
  .regex(/^([A-Z]+-\d{2}|P)$/, 'expected a set code like OP-01 or P')

/** Official print id: "OP01-001", "OP01-001_p1". */
export const CardIdSchema = z
  .string()
  .regex(
    /^[A-Z]+\d*-\d{3}(_[pr]\d+)?$/,
    'expected a print id like OP01-001 or OP01-001_p1',
  )

/** Official id suffix: "p1" alternate art, "r1" reprint. */
export const ArtVariantSchema = z
  .string()
  .regex(/^[pr]\d+$/, 'expected a variant like p1 or r1')

export const CardInputSchema = z
  .strictObject({
    code: CardCodeSchema,
    /** null for the base print. */
    artVariant: ArtVariantSchema.nullable(),
    name: text,
    type: z.enum(CARD_TYPES),
    rarity: z.enum(RARITIES),
    colors: z.array(z.enum(COLORS)).min(1),
    cost: amount,
    life: amount,
    power: amount,
    counter: amount,
    attribute: z.array(z.enum(ATTRIBUTES)),
    traits: z.array(text),
    keywords: z.array(z.enum(KEYWORDS)),
    effects: z.array(EffectSchema),
    trigger: text.nullable(),
    effectText: text.nullable(),
    /** Block icon as printed: "1"…"9", or "X". */
    block: z
      .string()
      .regex(/^([1-9]|X)$/)
      .nullable(),
    imageUrl: z.url({ protocol: /^https$/ }).nullable(),
    set: SetCodeSchema,
    obtainedFrom: z.array(text),
    /** Where the card is on the official list; null for a card entered by hand that it lacks. */
    sourceUrl: z.url({ protocol: /^https$/ }).nullable(),
    source: z.enum(SOURCES),
  })
  .superRefine((card, ctx) => {
    const issue = (path: string, message: string) =>
      ctx.addIssue({ code: 'custom', path: [path], message })

    if (card.type === 'Leader') {
      if (card.life === null) issue('life', 'a Leader has life')
      if (card.cost !== null) issue('cost', 'a Leader has no cost')
    } else {
      if (card.life !== null) issue('life', 'only a Leader has life')
      if (card.cost === null) issue('cost', `${card.type} cards have a cost`)
    }
    if (
      (card.type === 'Event' || card.type === 'Stage') &&
      card.power !== null
    ) {
      issue('power', `${card.type} cards have no power`)
    }
    if (
      card.effectText === null &&
      (card.effects.length > 0 || card.keywords.length > 0)
    ) {
      issue('effectText', 'effects and keywords need the official effect text')
    }
  })

export type CardInput = z.infer<typeof CardInputSchema>
export type Effect = z.infer<typeof EffectSchema>
export type Timing = Effect['timing']

/** A print as the API returns it. */
export type CardItem = CardInput & {
  /** Official print id: "OP01-001", "OP01-001_p1". */
  id: string
}

/** GET /api/cards/:code: one print, with the variants of the same card number. */
export type CardResponse = CardItem & {
  /** Variants of this card number, base print excluded: ["p1", "p2", "r1"]. */
  variants: string[]
}

/** Product name of a set, as written by an admin; null if unknown. */
const SetNameSchema = z.string().trim().min(1).max(200).nullable()

/** Body of POST /api/admin/sets. */
export const SetInputSchema = z.strictObject({
  code: SetCodeSchema,
  name: SetNameSchema,
})

/** Body of PUT /api/admin/sets/:code: the code is the set's identity and stays. */
export const SetUpdateSchema = z.strictObject({ name: SetNameSchema })

/** A set as the API returns it: GET /api/sets and /api/sets/:code. */
export interface SetResponse {
  code: string
  /** Product name on the official list; null if unknown. */
  name: string | null
  /** Number of prints in the set, variants included. */
  cardCount: number
}
