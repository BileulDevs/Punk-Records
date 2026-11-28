// Turn the scraped card list pages (data/raw/scraped/series-*.html) into one JSON file
// per set in data/parsed/. Usage: npm run parse
// Unreadable card blocks and conflicting duplicates go to data/parsed/parse-log.json.
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { type Effect, parseEffects } from './effects.ts'

const ROOT = join(import.meta.dirname, '..')
const SCRAPED_DIR = join(ROOT, 'data', 'raw', 'scraped')
const PARSED_DIR = join(ROOT, 'data', 'parsed')
const SITE_URL = 'https://en.onepiece-cardgame.com/cardlist/'

export interface ParsedCard {
  code: string
  /** Id suffix on the official list: "p1" (alternate art), "r1" (reprint); null for the base print. */
  artVariant: string | null
  name: string
  type: string
  rarity: string
  colors: string[]
  cost: number | null
  life: number | null
  power: number | null
  counter: number | null
  attribute: string[]
  traits: string[]
  /** Permanent keywords: Blocker, Rush, Double Attack… */
  keywords: string[]
  /** One entry per ability of the effect text (see scripts/effects.ts). */
  effects: Effect[]
  /** Trigger text without its "[Trigger]" prefix. */
  trigger: string | null
  /** Official effect text, as printed. */
  effectText: string | null
  /** Block icon as printed: "1"…"5", or "X" on some recent cards. */
  block: string | null
  imageUrl: string | null
  /** Set the card number belongs to: "OP-01", "ST-15", "P" (promos). */
  set: string
  /** Products the print comes from, as written on the official list (one print can be in several). */
  obtainedFrom: string[]
  /** The card on the official list (a search by number: shows the print and its variants). */
  sourceUrl: string
}

export interface ParseError {
  id: string
  file: string
  error: string
}

export function decodeHtml(text: string): string {
  return text
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) =>
      String.fromCodePoint(parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .join('\n')
    .trim()
}

/** "-" or empty -> null, digits -> number, anything else is a parse error. */
export function toNumber(
  value: string | undefined,
  field: string,
): number | null {
  const text = value?.trim() ?? ''
  if (text === '' || text === '-') return null
  if (!/^\d+$/.test(text)) throw new Error(`${field}: not a number ("${text}")`)
  return Number(text)
}

function toList(value: string | undefined): string[] {
  const text = decodeHtml(value ?? '')
  return text === '' || text === '-' ? [] : text.split('/').map((s) => s.trim())
}

function toText(value: string | undefined): string | null {
  const text = decodeHtml(value ?? '')
  return text === '' || text === '-' ? null : text
}

/** "OP01-001" -> "OP-01", "P-001" -> "P" */
export function setFromCode(code: string): string {
  const match = /^([A-Z]+)(\d*)-\d+$/.exec(code)
  if (!match) throw new Error(`unexpected card code "${code}"`)
  return match[2] ? `${match[1]}-${match[2]}` : match[1]!
}

/**
 * Absolute image URL without the query string: the site appends a site-wide
 * cache-busting token ("?261124") that changes on each site update, not per image.
 */
export function imageUrl(src: string): string {
  const url = new URL(src, SITE_URL)
  url.search = ''
  return url.href
}

/**
 * Link to a card on the official list. The site has no page per card (cards open in a
 * modal), so this is a search by card number, which lists the print and its variants.
 */
export function sourceUrl(code: string): string {
  const url = new URL(SITE_URL)
  url.searchParams.set('freewords', code)
  return url.href
}

/** Inner HTML of `<div class="name"><h3>…</h3>VALUE</div>`. */
function field(block: string, name: string): string | undefined {
  return new RegExp(
    `<div class="${name}"><h3>[\\s\\S]*?</h3>([\\s\\S]*?)</div>`,
  ).exec(block)?.[1]
}

export function parseCardBlock(block: string): ParsedCard {
  const id = /<dl class="modalCol"[^>]*id="([^"]+)"/.exec(block)?.[1]
  if (!id) throw new Error('missing card id')
  const [code, artVariant = null] = id.split('_') as [string, string?]

  const [, rarity, type] = [...block.matchAll(/<span>([^<]*)<\/span>/g)].map(
    (m) => decodeHtml(m[1]!),
  )
  const name = decodeHtml(
    /<div class="cardName">([\s\S]*?)<\/div>/.exec(block)?.[1] ?? '',
  )
  if (!rarity || !type || !name) throw new Error('missing rarity, type or name')

  const costLabel = /<div class="cost"><h3>([^<]*)<\/h3>/.exec(block)?.[1]
  const costValue = field(block, 'cost')
  const attribute = /<div class="attrIcon">[\s\S]*?<i>([^<]*)<\/i>/.exec(
    block,
  )?.[1]
  const image = /<img[^>]*data-src="([^"]+)"/.exec(block)?.[1]
  const effectText = toText(field(block, 'text'))
  const { keywords, effects } = parseEffects(effectText)

  return {
    code,
    artVariant,
    name,
    type: type.charAt(0) + type.slice(1).toLowerCase(),
    rarity,
    colors: toList(field(block, 'color')),
    cost: costLabel === 'Life' ? null : toNumber(costValue, 'cost'),
    life: costLabel === 'Life' ? toNumber(costValue, 'life') : null,
    power: toNumber(field(block, 'power'), 'power'),
    counter: toNumber(field(block, 'counter'), 'counter'),
    attribute: toList(attribute),
    traits: toList(field(block, 'feature')),
    keywords,
    effects,
    trigger:
      toText(field(block, 'trigger'))?.replace(/^\[Trigger\]\s*/, '') ?? null,
    effectText,
    block: toText(field(block, 'block')),
    imageUrl: image ? imageUrl(image) : null,
    set: setFromCode(code),
    obtainedFrom: [
      toText(/<div class="getInfo"><h3>[^<]*<\/h3>([^<]*)/.exec(block)?.[1]),
    ].filter((product) => product !== null),
    sourceUrl: sourceUrl(code),
  }
}

/** Parse every card block of a page; a broken block is reported, not fatal. */
export function parsePage(
  html: string,
  file: string,
): { cards: ParsedCard[]; errors: ParseError[] } {
  const cards: ParsedCard[] = []
  const errors: ParseError[] = []
  for (const [block] of html.matchAll(/<dl class="modalCol"[\s\S]*?<\/dl>/g)) {
    try {
      cards.push(parseCardBlock(block))
    } catch (error) {
      const id = /id="([^"]+)"/.exec(block)?.[1] ?? '?'
      errors.push({
        id,
        file,
        error: error instanceof Error ? error.message : String(error),
      })
    }
  }
  return { cards, errors }
}

/** Same print, ignoring the product it was found in. */
export function sameCard(a: ParsedCard, b: ParsedCard): boolean {
  return (
    JSON.stringify({ ...a, obtainedFrom: [] }) ===
    JSON.stringify({ ...b, obtainedFrom: [] })
  )
}

const cardKey = (card: ParsedCard): string =>
  `${card.code}_${card.artVariant ?? ''}`

async function main(): Promise<void> {
  const files = (await readdir(SCRAPED_DIR))
    .filter((f) => /^series-\d+\.html$/.test(f))
    .sort()
  if (files.length === 0)
    throw new Error(
      `No scraped page in ${SCRAPED_DIR}: run npm run scrape -- --all first`,
    )

  const cards = new Map<string, ParsedCard>()
  const errors: ParseError[] = []
  const conflicts: string[] = []
  for (const file of files) {
    const page = parsePage(
      await readFile(join(SCRAPED_DIR, file), 'utf8'),
      file,
    )
    errors.push(...page.errors)
    for (const card of page.cards) {
      const key = cardKey(card)
      const known = cards.get(key)
      if (!known) {
        cards.set(key, card)
        continue
      }
      // Same print on several pages (combined boosters, several products): keep one with
      // every product it comes from; report it if any other field disagrees.
      const merged = {
        ...known,
        obtainedFrom: [
          ...new Set([...known.obtainedFrom, ...card.obtainedFrom]),
        ],
      }
      if (sameCard(known, card)) cards.set(key, merged)
      else conflicts.push(`${key} (${file})`)
    }
  }

  // Tags read at the start of an ability but not mapped yet: add them to scripts/effects.ts.
  const unknownTags = [...cards.values()].flatMap((card) =>
    parseEffects(card.effectText).unknownTags.map(
      (tag) => `${cardKey(card)}: [${tag}]`,
    ),
  )

  const bySet = Map.groupBy(cards.values(), (card) => card.set)
  await rm(PARSED_DIR, { recursive: true, force: true })
  await mkdir(PARSED_DIR, { recursive: true })
  for (const [set, setCards] of bySet) {
    const sorted = setCards.sort((a, b) => cardKey(a).localeCompare(cardKey(b)))
    await writeFile(
      join(PARSED_DIR, `${set}.json`),
      `${JSON.stringify(sorted, null, 2)}\n`,
    )
  }
  await writeFile(
    join(PARSED_DIR, 'parse-log.json'),
    `${JSON.stringify({ finishedAt: new Date().toISOString(), cards: cards.size, errors, conflicts, unknownTags }, null, 2)}\n`,
  )

  console.log(
    `${cards.size} cards in ${bySet.size} sets, ${errors.length} unreadable blocks, ${conflicts.length} conflicts, ${unknownTags.length} unknown tags`,
  )
  for (const t of unknownTags) console.log(`unknown   ${t}`)
  for (const e of errors)
    console.log(`error     ${e.id} (${e.file}): ${e.error}`)
  for (const c of conflicts) console.log(`conflict  ${c}`)
  if (errors.length > 0) process.exitCode = 1
}

if (import.meta.main) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error)
    process.exitCode = 1
  })
}
