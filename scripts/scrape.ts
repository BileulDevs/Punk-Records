// Download raw official card list pages into data/raw/scraped/.
// Usage: npm run scrape -- OP-01 ST-01   (chosen sets)
//        npm run scrape -- --all         (every page of the series select, promos included)
// Series pages are cached: a page already on disk is never requested again (delete the file
// to refresh), so an interrupted run resumes where it stopped. The list of series is read
// again on every run, so a new set shows up as soon as the official list has it (the cached
// copy is used only when the site cannot be reached). Each run writes scrape-log.json.
import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const CARDLIST_URL = 'https://en.onepiece-cardgame.com/cardlist/'
const CACHE_DIR = join(import.meta.dirname, '..', 'data', 'raw', 'scraped')
const LOG_FILE = join(CACHE_DIR, 'scrape-log.json')
export const USER_AGENT =
  'Punk-Records/0.1 (+https://github.com/BileulDevs/Punk-Records)'
export const MIN_DELAY_MS = 2000

export interface Series {
  id: string
  label: string
  /** Set codes held by the page; several for a combined booster, none for promos. */
  codes: string[]
}

export interface Target {
  name: string
  seriesIds: string[]
  /** Only count cards of this set; undefined counts every card on the pages. */
  code?: string
}

export interface LogEntry {
  name: string
  status: 'ok' | 'error'
  cards: number
  fetched: number
  cached: number
  error?: string
}

/** "op01", "OP01", "op-01" -> "OP-01" */
export function normalizeSetCode(input: string): string {
  const match = /^([a-z]+)-?(\d+)$/i.exec(input.trim())
  if (!match) throw new Error(`Invalid set code: "${input}" (e.g. OP-01)`)
  return `${match[1]!.toUpperCase()}-${match[2]!.padStart(2, '0')}`
}

function decodeLabel(raw: string): string {
  return raw
    .replace(/&lt;br.*?&gt;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Every page of the card list's series select, with the set codes it holds. */
export function parseSeries(html: string): Series[] {
  const select =
    /<select[^>]*name="series"[^>]*>([\s\S]*?)<\/select>/.exec(html)?.[1] ?? ''
  return [...select.matchAll(/<option value="(\d+)"[^>]*>([^<]*)/g)].map(
    ([, id, raw]) => {
      const label = decodeLabel(raw!)
      // "[OP-01]", or "[OP14-EB04]" for a combined booster
      const bracket = /\[([A-Z0-9-]+)\]$/.exec(label)?.[1] ?? ''
      const codes = [...bracket.matchAll(/[A-Z]+-?\d+/g)].map(([part]) =>
        normalizeSetCode(part),
      )
      return { id: id!, label, codes }
    },
  )
}

/** What to download: one target per page for --all, one per set code otherwise. */
export function resolveTargets(series: Series[], args: string[]): Target[] {
  if (args.includes('--all')) {
    return series.map((s) => ({
      name: s.codes.join('/') || s.label,
      seriesIds: [s.id],
    }))
  }
  if (args.length === 0) {
    throw new Error('Usage: npm run scrape -- <set code…> | --all')
  }
  return args.map((arg) => {
    const code = normalizeSetCode(arg)
    const seriesIds = series
      .filter((s) => s.codes.includes(code))
      .map((s) => s.id)
    if (seriesIds.length === 0) {
      const known = [...new Set(series.flatMap((s) => s.codes))].sort()
      throw new Error(`Unknown set ${code}. Known sets: ${known.join(', ')}`)
    }
    return { name: code, seriesIds, code }
  })
}

/** Count cards on a page, optionally only those of one set ("OP-01" matches OP01-001_p1). */
export function countCards(html: string, code?: string): number {
  const prefix = code && `${code.replace('-', '')}-`
  return [...html.matchAll(/<dl class="modalCol"[^>]*id="([^"]+)"/g)].filter(
    ([, id]) => !prefix || id!.startsWith(prefix),
  ).length
}

let lastRequestAt = 0

/** Download a card list page into the cache, politely spaced from the previous request. */
async function download(url: string, path: string): Promise<string> {
  const wait = lastRequestAt + MIN_DELAY_MS - Date.now()
  if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait))
  lastRequestAt = Date.now()

  const response = await fetch(url, { headers: { 'User-Agent': USER_AGENT } })
  if (!response.ok) {
    throw new Error(
      `GET ${url} failed: ${response.status} ${response.statusText}`,
    )
  }
  const html = await response.text()
  // Never cache a page without cards (maintenance page, layout change): it would stick forever.
  if (countCards(html) === 0) throw new Error(`GET ${url}: no card on the page`)
  await mkdir(CACHE_DIR, { recursive: true })
  await writeFile(path, html)
  return html
}

async function fetchCached(
  url: string,
  file: string,
): Promise<{ html: string; fromCache: boolean }> {
  const path = join(CACHE_DIR, file)
  if (existsSync(path)) {
    return { html: await readFile(path, 'utf8'), fromCache: true }
  }
  return { html: await download(url, path), fromCache: false }
}

/**
 * The list of series, read again on every run: a cached copy would hide every set released
 * since it was saved. Falls back to that copy, with a warning, when the site is unreachable.
 */
async function fetchSeriesIndex(): Promise<string> {
  const path = join(CACHE_DIR, 'index.html')
  try {
    return await download(CARDLIST_URL, path)
  } catch (error) {
    if (!existsSync(path)) throw error
    const reason = error instanceof Error ? error.message : String(error)
    console.warn(
      `warning  series list not refreshed (${reason}): using the cached copy`,
    )
    return readFile(path, 'utf8')
  }
}

async function scrapeTarget(target: Target): Promise<LogEntry> {
  const entry: LogEntry = {
    name: target.name,
    status: 'ok',
    cards: 0,
    fetched: 0,
    cached: 0,
  }
  try {
    for (const id of target.seriesIds) {
      // Cached by series id: a combined booster page is shared by the sets it holds.
      const page = await fetchCached(
        `${CARDLIST_URL}?series=${id}`,
        `series-${id}.html`,
      )
      entry[page.fromCache ? 'cached' : 'fetched']++
      entry.cards += countCards(page.html, target.code)
    }
    if (entry.cards === 0) throw new Error('no card found')
  } catch (error) {
    entry.status = 'error'
    entry.error = error instanceof Error ? error.message : String(error)
  }
  return entry
}

async function main(args: string[]): Promise<void> {
  const targets = resolveTargets(parseSeries(await fetchSeriesIndex()), args)

  // Keep going after a failure: the other sets are still worth downloading.
  const log: LogEntry[] = []
  for (const target of targets) {
    const entry = await scrapeTarget(target)
    log.push(entry)
    console.log(
      entry.status === 'ok'
        ? `ok     ${entry.name}: ${entry.cards} cards (${entry.fetched} fetched, ${entry.cached} cached)`
        : `error  ${entry.name}: ${entry.error}`,
    )
  }

  const failed = log.filter((e) => e.status === 'error').length
  await writeFile(
    LOG_FILE,
    JSON.stringify(
      { finishedAt: new Date().toISOString(), args, entries: log },
      null,
      2,
    ),
  )
  console.log(`\n${log.length - failed} ok, ${failed} failed. Log: ${LOG_FILE}`)
  if (failed > 0) process.exitCode = 1
}

if (import.meta.main) {
  main(process.argv.slice(2)).catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error)
    process.exitCode = 1
  })
}
