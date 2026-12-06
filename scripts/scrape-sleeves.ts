// Fetch every official sleeve product from en.onepiece-cardgame.com (pages sleeve001…, in the
// old products/other/sleeveNNN.php or the new products/sleeveNNN.html format), write
// data/sleeves.json and the art of each design into data/images/sleeves/<slug>.webp, cropped to
// the sleeve and resized to 600×838 like the card images. Then npm run sleeves loads the file.
// Only the newer pages show each design on its own (img_item02…): the older ones have a single
// banner, too small to cut out, so their art comes from data/sleeve-art.json (slug → address
// of a product picture found by hand on a shop). Needs ffmpeg on the PATH for the images.
// Usage: npm run scrape-sleeves
import { execFile } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { promisify } from 'node:util'
import { z } from 'zod'
import { type SleeveInput, SleevesSchema } from '../shared/schemas/sleeve.ts'
import { searchKey } from '../shared/search.ts'
import { MIN_DELAY_MS, USER_AGENT } from './scrape.ts'
import { SLEEVES_FILE } from './sleeves.ts'

const run = promisify(execFile)
const SLEEVE_ART_FILE = join(
  import.meta.dirname,
  '..',
  'data',
  'sleeve-art.json',
)

/** data/sleeve-art.json: slug of a sleeve without art on its page → https address of a picture. */
export const SleeveArtSchema = z.record(
  z
    .string()
    .regex(/^sleeve\d{3}/, 'expected a sleeve slug like sleeve001-kaido'),
  z.url({ protocol: /^https$/ }),
)
const SITE = 'https://en.onepiece-cardgame.com'
/** Pixels of the picture's edge left out when looking for the sleeve. */
const EDGE = 6
/** Numbers are not contiguous (034–038 do not exist): stop after this many misses in a row. */
const MAX_MISSES = 10
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

/** One design of a sleeve product, with the address of its art if the page has one. */
export interface ScrapedSleeve extends SleeveInput {
  imageUrl: string | null
}

const decode = (text: string) =>
  text
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(+code))
    .replace(/&amp;/g, '&')

/** The visible text of a page, one line per block element. */
function textLines(html: string): string[] {
  return html
    .replace(/<(script|style|noscript)[\s\S]*?<\/\1>/gi, '')
    .replace(/<br\s*\/?>|<li[\s>]|<\/(li|p|div|dt|dd|h\d|tr|th|td)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .split('\n')
    .map((line) => decode(line).replace(/\s+/g, ' ').trim())
    .filter(Boolean)
}

/** "December 2, 2022" → "2022-12-02"; undefined for anything else ("TBA"). */
export function isoDate(text: string): string | undefined {
  const match = /([A-Z][a-z]+) (\d{1,2}), (\d{4})/.exec(text)
  const month = match ? MONTHS.indexOf(match[1]!) : -1
  if (!match || month < 0) return undefined
  return new Date(Date.UTC(+match[3]!, month, +match[2]!))
    .toISOString()
    .slice(0, 10)
}

/** What the designs share at the start ("Official Sleeves 1 "), cut at a word boundary. */
function commonPrefix(names: string[]): string {
  if (names.length < 2) return ''
  let prefix = names[0]!
  for (const name of names) {
    while (!name.toLowerCase().startsWith(prefix.toLowerCase()))
      prefix = prefix.slice(0, -1)
  }
  return prefix.slice(0, prefix.lastIndexOf(' ') + 1)
}

/** "sleeve001-monkey-d-luffy": the page number and the design (NFKC: "②" gives "2"). */
const slugOf = (number: string, design: string) =>
  `sleeve${number}-${searchKey(design.normalize('NFKC')).replace(/ /g, '-')}`

/** The sleeves of one product page: one entry per design. */
export function parseSleevePage(
  html: string,
  url: string,
  number: string,
): ScrapedSleeve[] {
  const title = /<title>([^<]*)/i.exec(html)?.[1] ?? ''
  const product = decode(title)
    .split(/ [−|] | ?｜/)[0]!
    .replace(/^\s*GOODS\s+/, '')
    .trim()
  const lines = textLines(html)
  // The details open on the first of these; an undated product has no "Release Date".
  const start = lines.findIndex((l) =>
    /^(Products? Name|Release Date|MSRP|Number of Types)$/.test(l),
  )
  const end = lines.findIndex((l, i) => i > start && /^RELATED/.test(l))
  const block = start < 0 ? [] : lines.slice(start, end < 0 ? undefined : end)
  const dateLine = block[block.indexOf('Release Date') + 1] ?? ''
  const releasedAt = block.includes('Release Date')
    ? isoDate(dateLine)
    : undefined

  // Designs are the "・" items listed before "Contents" (after it come the shops: "Available
  // at ・ UK Games Expo"); strip what they share, or the product name if alone.
  const contents = block.indexOf('Contents')
  const items = block
    .slice(0, contents < 0 ? undefined : contents)
    .filter((l) => l.startsWith('・'))
    .map((l) => l.slice(1).trim())
    .filter(Boolean)
  // A page without names still says how many designs: "Total 4 types".
  const typeCount = Number(
    block.join(' ').match(/Total (?:of )?(\d+) types/)?.[1] ?? 0,
  )
  const prefix = commonPrefix(items)
  const characters = items.map((item) => {
    const own = item.slice(prefix.length)
    const character = own.toLowerCase().startsWith(product.toLowerCase())
      ? own.slice(product.length).trim() || own
      : own
    // "-Monkey.D.Luffy- ②" (Limited Card Sleeve -Monkey.D.Luffy- ②) → "Monkey.D.Luffy ②".
    return character
      .replace(/^-\s*/, '')
      .replace(/\s*-(\s|$)/, '$1')
      .trim()
  })

  // The art of each design: img_item02, 03… in the order of the list (01 shows them all).
  // Only before the related products, whose pictures are named the same way.
  const own = html.split(/>\s*RELATED/)[0]!
  const absolute = (src: string) => new URL(src, url).href.replace(/\?.*$/, '')
  const images = new Map<number, string>()
  for (const [, src, n] of own.matchAll(
    /(?:data-)?src="([^"]*img_item(\d+)\.webp[^"]*)"/g,
  )) {
    if (!images.has(+n!)) images.set(+n!, absolute(src!))
  }
  const art = [...images.entries()]
    .filter(([n]) => n >= 2)
    .sort(([a], [b]) => a - b)
    .map(([, u]) => u)

  // A sleeve sold alone lists no design: the product is the design, and on the newer pages
  // its picture is img.webp, or img_item01 when there is no img.webp.
  const count = Math.max(characters.length, art.length, typeCount, 1)
  if (count === 1 && !characters.length) {
    const main = /(?:data-)?src="([^"]*\/img\.webp[^"]*)"/.exec(own)?.[1]
    return [
      {
        slug: `sleeve${number}`,
        name: product,
        ...(releasedAt && { releasedAt }),
        obtainedFrom: [product],
        sourceUrl: url,
        imageUrl: art[0] ?? (main ? absolute(main) : (images.get(1) ?? null)),
      },
    ]
  }
  return Array.from({ length: count }, (_, i) => {
    const character = characters[i]
    return {
      slug: slugOf(number, character ?? String(i + 1)),
      name: character ? `${product} – ${character}` : `${product} ${i + 1}`,
      ...(character && { character }),
      ...(releasedAt && { releasedAt }),
      obtainedFrom: [product],
      sourceUrl: url,
      imageUrl: art[i] ?? null,
    }
  })
}

const wait = () => new Promise((r) => setTimeout(r, MIN_DELAY_MS))

async function fetchText(url: string): Promise<string | null> {
  const response = await fetch(url, { headers: { 'User-Agent': USER_AGENT } })
  if (response.status === 404) return null
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`)
  return response.text()
}

/** The product page of a number, in whichever format it exists, or null. */
async function fetchProduct(
  number: string,
): Promise<{ url: string; html: string } | null> {
  for (const path of [
    `/products/other/sleeve${number}.php`,
    `/products/sleeve${number}.html`,
  ]) {
    const url = `${SITE}${path}`
    // Past the last number the site sometimes answers 502, not 404: a miss, said aloud.
    const html = await fetchText(url).catch((error: unknown) => {
      console.warn(error instanceof Error ? error.message : error)
      return null
    })
    await wait()
    if (html) return { url, html }
  }
  return null
}

/** Folder of the sleeve art, shared with the server (runtimeConfig.sleeveImagesDir). */
function sleeveImagesDir(env: NodeJS.ProcessEnv = process.env): string {
  return resolve(
    env.NUXT_SLEEVE_IMAGES_DIR || join('data', 'images', 'sleeves'),
  )
}

/** Download a design, crop the white around the sleeve, write it as 600×838 webp. */
async function saveArt(url: string, file: string): Promise<void> {
  const response = await fetch(url, { headers: { 'User-Agent': USER_AGENT } })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const source = `${file}.source`
  // Decoded to PNG first: ffmpeg's webp decoder trips filters that need the size up front.
  const png = `${file}.png`
  await writeFile(source, Buffer.from(await response.arrayBuffer()))
  try {
    await run('ffmpeg', ['-v', 'error', '-y', '-i', source, png])
    // The sleeve is what is not background: transparent on the newer pictures (alpha),
    // white on others (negated, it turns black). skip=0: a still has a single frame.
    // The edge is left out: some shop photos draw a thin frame around their white margin.
    const detect = async (filter: string) => {
      const { stderr } = await run('ffmpeg', [
        ...['-hide_banner', '-i', png],
        ...[
          '-vf',
          `crop=iw-${2 * EDGE}:ih-${2 * EDGE}:${EDGE}:${EDGE},${filter},cropdetect=limit=0.1:round=2:reset=0:skip=0`,
        ],
        ...['-f', 'null', '-'],
      ])
      const found = [...stderr.matchAll(/crop=(\d+):(\d+):(\d+):(\d+)/g)].at(-1)
      if (!found) return undefined
      const [, w, h, x, y] = found.map(Number)
      return `${w}:${h}:${x! + EDGE}:${y! + EDGE}`
    }
    const crop =
      (await detect('alphaextract').catch(() => undefined)) ??
      (await detect('negate'))
    if (!crop) throw new Error('no sleeve found in the image')
    // A sleeve pictured lying down is stood up, like every other one.
    const [width, height] = crop.split(':').map(Number)
    const upright = width! > height! ? ',transpose=1' : ''
    // Written under a temporary name first: an interrupted run never leaves a half image.
    await run('ffmpeg', [
      ...['-v', 'error', '-y', '-i', png],
      ...['-vf', `crop=${crop}${upright},scale=600:838`],
      ...['-c:v', 'libwebp', '-quality', '88', '-f', 'webp', `${file}.part`],
    ])
    await rename(`${file}.part`, file)
  } finally {
    await rm(source, { force: true })
    await rm(png, { force: true })
  }
}

async function main(): Promise<void> {
  const sleeves: ScrapedSleeve[] = []
  let misses = 0
  for (let n = 1; misses < MAX_MISSES; n++) {
    const number = String(n).padStart(3, '0')
    const page = await fetchProduct(number)
    if (!page) {
      misses++
      continue
    }
    misses = 0
    const found = parseSleevePage(page.html, page.url, number)
    console.log(
      `${number}: ${found.length} designs, ${found.filter((s) => s.imageUrl).length} with art`,
    )
    if (!found.length) console.warn(`${number}: no design read on ${page.url}`)
    sleeves.push(...found)
  }

  // Validated like npm run sleeves will, before anything is written.
  const entries = SleevesSchema.parse(
    sleeves.map(({ imageUrl: _imageUrl, ...sleeve }) => sleeve),
  )
  await writeFile(SLEEVES_FILE, `${JSON.stringify(entries, null, 2)}\n`)

  // The page's own art first; otherwise the picture listed by hand.
  const manual = SleeveArtSchema.parse(
    JSON.parse(await readFile(SLEEVE_ART_FILE, 'utf8')),
  )
  for (const slug of Object.keys(manual)) {
    if (!entries.some((s) => s.slug === slug)) {
      console.warn(`${SLEEVE_ART_FILE}: ${slug} is not a sleeve of the site`)
    }
  }
  const dir = sleeveImagesDir()
  await mkdir(dir, { recursive: true })
  const targets = sleeves
    .map((s) => ({ ...s, imageUrl: s.imageUrl ?? manual[s.slug] ?? null }))
    .filter((s) => s.imageUrl && !existsSync(join(dir, `${s.slug}.webp`)))
  const failed: string[] = []
  for (const sleeve of targets) {
    try {
      await saveArt(sleeve.imageUrl!, join(dir, `${sleeve.slug}.webp`))
    } catch (error) {
      failed.push(sleeve.slug)
      console.error(
        `${sleeve.slug}: ${error instanceof Error ? error.message : error}`,
      )
    }
    await wait()
  }
  const missing = await writeMissingArt(entries, dir)
  console.log(
    `${entries.length} sleeves written to ${SLEEVES_FILE}; ${targets.length - failed.length} images saved into ${dir}, ${failed.length} failed; ${missing} without art, listed in ${MISSING_ART_FILE}`,
  )
  if (failed.length) process.exitCode = 1
}

export const MISSING_ART_FILE = join(
  import.meta.dirname,
  '..',
  'data',
  'reports',
  'sleeves-missing-art.json',
)

/**
 * List the sleeves whose art is not on disk, with the file to add by hand (600×838 webp),
 * into MISSING_ART_FILE, rewritten on each run. Returns how many there are.
 */
export async function writeMissingArt(
  entries: SleeveInput[],
  dir: string,
): Promise<number> {
  const missing = entries
    .filter((s) => !existsSync(join(dir, `${s.slug}.webp`)))
    .map((s) => ({
      slug: s.slug,
      name: s.name,
      character: s.character ?? null,
      sourceUrl: s.sourceUrl ?? null,
      file: `${s.slug}.webp`,
    }))
  await mkdir(join(MISSING_ART_FILE, '..'), { recursive: true })
  await writeFile(MISSING_ART_FILE, `${JSON.stringify(missing, null, 2)}\n`)
  return missing.length
}

if (import.meta.main) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error)
    process.exitCode = 1
  })
}
