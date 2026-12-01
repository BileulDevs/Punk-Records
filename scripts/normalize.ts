// Normalize the parsed cards (data/parsed/*.json), apply the manual corrections
// (data/corrections.json) and validate each card with CardInputSchema.
// Valid cards go to data/normalized/<set>.json, invalid ones to data/rejects/<set>.json
// with the detailed Zod issues. Usage: npm run normalize
import { existsSync } from 'node:fs'
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { z } from 'zod'
import { type CardInput, CardInputSchema } from '../shared/schemas/card.ts'
import { addDonCards, validateDonCards } from './don-cards.ts'

const ROOT = join(import.meta.dirname, '..')
const PARSED_DIR = join(ROOT, 'data', 'parsed')
const NORMALIZED_DIR = join(ROOT, 'data', 'normalized')
const REJECTS_DIR = join(ROOT, 'data', 'rejects')
const CORRECTIONS_FILE = join(ROOT, 'data', 'corrections.json')
const DON_CARDS_FILE = join(ROOT, 'data', 'don-cards.json')

export interface Reject {
  card: unknown
  issues: { path: string; message: string }[]
}

type Raw = Record<string, unknown>

const CARD_FIELDS = Object.keys(CardInputSchema.shape)

/** A fix for an error of the official card list, applied to one print. */
export const CorrectionSchema = z.strictObject({
  code: z.string(),
  artVariant: z.string().nullable(),
  fields: z
    .record(z.string(), z.unknown())
    .refine((fields) => Object.keys(fields).length > 0, 'nothing to correct')
    .refine(
      (fields) => Object.keys(fields).every((key) => CARD_FIELDS.includes(key)),
      'unknown card field',
    ),
  reason: z.string().trim().min(1),
})
export type Correction = z.infer<typeof CorrectionSchema>

const printKey = (code: unknown, artVariant: unknown): string =>
  `${String(code)}_${String(artVariant ?? '')}`

/**
 * Apply each correction to the print it targets; a corrected card becomes MANUAL.
 * Returns the corrections that matched no card, so a typo never goes unnoticed.
 */
export function applyCorrections(
  cards: Raw[],
  corrections: Correction[],
): { cards: Raw[]; unmatched: Correction[] } {
  const byPrint = new Map(
    corrections.map((c) => [printKey(c.code, c.artVariant), c]),
  )
  const matched = new Set<Correction>()
  const corrected = cards.map((card) => {
    const correction = byPrint.get(printKey(card.code, card.artVariant))
    if (!correction) return card
    matched.add(correction)
    return { ...card, ...correction.fields, source: 'MANUAL' }
  })
  return {
    cards: corrected,
    unmatched: corrections.filter((c) => !matched.has(c)),
  }
}

/** "red" / "RED" -> "Red", "rush: character" -> "Rush: Character" */
export function titleCase(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(
      /(^|[\s:/-])(\p{L})/gu,
      (_, sep: string, ch: string) => sep + ch.toUpperCase(),
    )
}

/** Trimmed text; empty or "-" becomes null. Non-strings are left for the schema to reject. */
export function cleanText(value: unknown): unknown {
  if (typeof value !== 'string') return value
  const text = value.trim()
  return text === '' || text === '-' ? null : text
}

/** "5000", " 5000 " -> 5000; "-" or "" -> null. Anything else is left for the schema to reject. */
export function cleanNumber(value: unknown): unknown {
  if (typeof value !== 'string') return value
  const text = value.trim()
  if (text === '' || text === '-') return null
  return /^\d+$/.test(text) ? Number(text) : value
}

/** Accepts a list or a "/"-separated string; trims, drops empty items and duplicates. */
export function cleanList(
  value: unknown,
  format: (item: string) => string = (s) => s.trim(),
): unknown {
  const items = typeof value === 'string' ? value.split('/') : value
  if (!Array.isArray(items)) return value
  const cleaned = items.map((item) =>
    typeof item === 'string' ? format(item) : item,
  )
  return [...new Set(cleaned.filter((item) => item !== '' && item !== '-'))]
}

/** Bring a parsed card to the CardInputSchema format, without validating it. */
export function normalizeCard(card: Raw): Raw {
  const type = typeof card.type === 'string' ? titleCase(card.type) : card.type
  const cost = cleanNumber(card.cost)
  return {
    ...card,
    code:
      typeof card.code === 'string'
        ? card.code.trim().toUpperCase()
        : card.code,
    name: cleanText(card.name),
    type,
    rarity:
      typeof card.rarity === 'string'
        ? card.rarity.trim().toUpperCase()
        : card.rarity,
    colors: cleanList(card.colors, titleCase),
    // The official list prints "-" for 0-cost Events (e.g. OP02-068 Gum-Gum Rain).
    cost: type === 'Event' && cost === null ? 0 : cost,
    life: cleanNumber(card.life),
    power: cleanNumber(card.power),
    counter: cleanNumber(card.counter),
    attribute: cleanList(card.attribute, titleCase),
    traits: cleanList(card.traits),
    keywords: cleanList(card.keywords, titleCase),
    trigger: cleanText(card.trigger),
    effectText: cleanText(card.effectText),
    block: cleanText(card.block),
    obtainedFrom: cleanList(card.obtainedFrom),
    source: card.source ?? 'SCRAPED',
  }
}

/** Normalize then validate every card: valid ones are typed, invalid ones keep their issues. */
export function normalizeCards(cards: Raw[]): {
  valid: CardInput[]
  rejects: Reject[]
} {
  const valid: CardInput[] = []
  const rejects: Reject[] = []
  for (const card of cards) {
    const normalized = normalizeCard(card)
    const result = CardInputSchema.safeParse(normalized)
    if (result.success) valid.push(result.data)
    else {
      rejects.push({
        card: normalized,
        issues: result.error.issues.map((i) => ({
          path: i.path.join('.'),
          message: i.message,
        })),
      })
    }
  }
  return { valid, rejects }
}

async function writeJson(
  dir: string,
  file: string,
  data: unknown,
): Promise<void> {
  await writeFile(join(dir, file), `${JSON.stringify(data, null, 2)}\n`)
}

async function main(): Promise<void> {
  const files = (await readdir(PARSED_DIR).catch(() => []))
    .filter((f) => f.endsWith('.json') && f !== 'parse-log.json')
    .sort()
  if (files.length === 0)
    throw new Error(`No parsed set in ${PARSED_DIR}: run npm run parse first`)

  const corrections = existsSync(CORRECTIONS_FILE)
    ? z
        .array(CorrectionSchema)
        .parse(JSON.parse(await readFile(CORRECTIONS_FILE, 'utf8')))
    : []
  const pending = new Set(corrections)

  await rm(NORMALIZED_DIR, { recursive: true, force: true })
  await rm(REJECTS_DIR, { recursive: true, force: true })
  await mkdir(NORMALIZED_DIR, { recursive: true })

  let validCount = 0
  let rejectCount = 0
  const bySet = new Map<string, CardInput[]>()
  for (const file of files) {
    const parsed = JSON.parse(
      await readFile(join(PARSED_DIR, file), 'utf8'),
    ) as Raw[]
    const { cards, unmatched } = applyCorrections(parsed, corrections)
    for (const c of corrections) if (!unmatched.includes(c)) pending.delete(c)
    const { valid, rejects } = normalizeCards(cards)
    validCount += valid.length
    rejectCount += rejects.length
    if (valid.length > 0) bySet.set(file.replace(/\.json$/, ''), valid)
    if (rejects.length > 0) {
      await mkdir(REJECTS_DIR, { recursive: true })
      await writeJson(REJECTS_DIR, file, rejects)
      for (const r of rejects) {
        const id = (r.card as Raw).code
        console.log(
          `reject  ${String(id)}: ${r.issues.map((i) => `${i.path} ${i.message}`).join('; ')}`,
        )
      }
    }
  }
  for (const c of pending) {
    console.log(`unmatched correction  ${printKey(c.code, c.artVariant)}`)
  }

  // DON!! cards entered by hand go into the file of their set.
  const don = existsSync(DON_CARDS_FILE)
    ? validateDonCards(JSON.parse(await readFile(DON_CARDS_FILE, 'utf8')))
    : { cards: [], errors: [] }
  for (const error of don.errors) console.log(`invalid DON!!  ${error}`)
  validCount += don.cards.length
  for (const [set, cards] of addDonCards(bySet, don.cards)) {
    await writeJson(NORMALIZED_DIR, `${set}.json`, cards)
  }
  console.log(
    `${validCount} valid cards in ${NORMALIZED_DIR} (${don.cards.length} DON!!), ${rejectCount} rejected${rejectCount ? ` (see ${REJECTS_DIR})` : ''}, ${corrections.length - pending.size} corrected`,
  )
  if (rejectCount > 0 || pending.size > 0 || don.errors.length > 0) {
    process.exitCode = 1
  }
}

if (import.meta.main) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error)
    process.exitCode = 1
  })
}
