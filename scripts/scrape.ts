// Download the raw official card list page of one set into data/raw/scraped/.
// Usage: npm run scrape -- OP-01
// Pages are cached: a page already on disk is never requested again (delete the file to refresh).
import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const CARDLIST_URL = 'https://en.onepiece-cardgame.com/cardlist/'
const CACHE_DIR = join(import.meta.dirname, '..', 'data', 'raw', 'scraped')
const USER_AGENT =
  'Punk-Records/0.1 (+https://github.com/BileulDevs/Punk-Records)'
const MIN_DELAY_MS = 2000

/** "op01", "OP01", "op-01" -> "OP-01" */
export function normalizeSetCode(input: string): string {
  const match = /^([a-z]+)-?(\d+)$/i.exec(input.trim())
  if (!match) throw new Error(`Invalid set code: "${input}" (e.g. OP-01)`)
  return `${match[1]!.toUpperCase()}-${match[2]!.padStart(2, '0')}`
}

/**
 * Map set codes ("OP-01") to the card list's `series` ids, from the select on the page.
 * A combined booster ("[OP14-EB04]") holds several sets, and a set can span several
 * boosters (EB-04 is split between OP-14 and OP-15), hence a list of ids per code.
 */
export function parseSeriesOptions(html: string): Map<string, string[]> {
  const series = new Map<string, string[]>()
  for (const [, id, label] of html.matchAll(
    /<option value="(\d+)"[^>]*>([^<]*)/g,
  )) {
    const bracket = /\[([A-Z0-9-]+)\]\s*$/.exec(label!)?.[1]
    if (!bracket) continue
    for (const [part] of bracket.matchAll(/[A-Z]+-?\d+/g)) {
      const code = normalizeSetCode(part)
      series.set(code, [...(series.get(code) ?? []), id!])
    }
  }
  return series
}

/** Count the cards of one set on a page ("OP-01" matches ids OP01-001, OP01-001_p1…). */
export function countCards(html: string, code: string): number {
  const prefix = code.replace('-', '')
  return [...html.matchAll(/<dl class="modalCol"[^>]*id="([^"]+)"/g)].filter(
    ([, id]) => id!.startsWith(`${prefix}-`),
  ).length
}

let lastRequestAt = 0

async function fetchCached(url: string, file: string): Promise<string> {
  const path = join(CACHE_DIR, file)
  if (existsSync(path)) {
    console.log(`cache  ${file}`)
    return readFile(path, 'utf8')
  }

  const wait = lastRequestAt + MIN_DELAY_MS - Date.now()
  if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait))
  lastRequestAt = Date.now()

  console.log(`fetch  ${url}`)
  const response = await fetch(url, { headers: { 'User-Agent': USER_AGENT } })
  if (!response.ok) {
    throw new Error(
      `GET ${url} failed: ${response.status} ${response.statusText}`,
    )
  }
  const html = await response.text()
  await mkdir(CACHE_DIR, { recursive: true })
  await writeFile(path, html)
  return html
}

async function main(arg: string | undefined): Promise<void> {
  if (!arg) throw new Error('Usage: npm run scrape -- <set code>, e.g. OP-01')
  const code = normalizeSetCode(arg)

  const series = parseSeriesOptions(
    await fetchCached(CARDLIST_URL, 'index.html'),
  )
  const seriesIds = series.get(code)
  if (!seriesIds) {
    throw new Error(
      `Unknown set ${code}. Known sets: ${[...series.keys()].sort().join(', ')}`,
    )
  }

  let cards = 0
  for (const id of seriesIds) {
    // Cached by series id: a combined booster page is shared by the sets it holds.
    const html = await fetchCached(
      `${CARDLIST_URL}?series=${id}`,
      `series-${id}.html`,
    )
    cards += countCards(html, code)
  }
  if (cards === 0) throw new Error(`No ${code} card found`)
  console.log(`${code}: ${cards} cards (variants included)`)
}

if (import.meta.main) {
  main(process.argv[2]).catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error)
    process.exitCode = 1
  })
}
