// Download card images from the official list into the images folder, one file per print.
// Usage: npm run images                (every normalized card)
//        npm run images -- OP-01 ST-11 (chosen sets)
// The folder is NUXT_IMAGES_DIR (default data/images/cards), the one the site serves.
// Each image is saved as <id>.webp, 600 px (needs ffmpeg, see scripts/webp.ts); the corners
// TCGplayer fills with white (data/extra-prints.json) are made transparent. Images
// already on disk are never requested again, so an interrupted run resumes where it
// stopped; delete a file to fetch it again. The official site forbids showing its images on
// other sites (Cross-Origin-Resource-Policy: same-site), hence a copy served by Punk-Records.
import 'dotenv/config'
import { existsSync } from 'node:fs'
import { mkdir, readFile, readdir } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { PRINT_ID } from '../shared/card-values.ts'
import type { CardInput } from '../shared/schemas/card.ts'
import { cardId } from '../shared/card-data.ts'
import { MIN_DELAY_MS, normalizeSetCode, USER_AGENT } from './scrape.ts'
import {
  CARD_WEBP,
  saveAsWebp,
  TCG_CARD_WEBP,
  type WebpOptions,
} from './webp.ts'

const ROOT = join(import.meta.dirname, '..')
const NORMALIZED_DIR = join(ROOT, 'data', 'normalized')

/** Official print id, safe as a file name: "OP01-001", "OP01-001_p1". */
export const IMAGE_ID = PRINT_ID

export interface ImageTarget {
  id: string
  url: string
}

/** Folder of the card images, shared with the server (runtimeConfig.imagesDir). */
export function imagesDir(env: NodeJS.ProcessEnv = process.env): string {
  return resolve(env.NUXT_IMAGES_DIR || join('data', 'images', 'cards'))
}

/** Images to download: cards with an image URL, of the chosen sets, not on disk yet. */
export function imageTargets(
  cards: Pick<CardInput, 'code' | 'artVariant' | 'imageUrl' | 'set'>[],
  existing: Set<string>,
  sets: string[] = [],
): ImageTarget[] {
  return cards
    .filter((card) => sets.length === 0 || sets.includes(card.set))
    .flatMap((card) => {
      const id = cardId(card)
      return card.imageUrl && IMAGE_ID.test(id) && !existing.has(`${id}.webp`)
        ? [{ id, url: card.imageUrl }]
        : []
    })
}

/** Image types the lists serve: PNG, WebP on the French one, JPEG on TCGplayer. */
const IMAGE_TYPES = new Set(['image/png', 'image/webp', 'image/jpeg'])

/** TCGplayer fills the card corners with white: they are made transparent again. */
export function webpOptionsFor(url: string): WebpOptions {
  return new URL(url).hostname === 'tcgplayer-cdn.tcgplayer.com'
    ? TCG_CARD_WEBP
    : CARD_WEBP
}

async function download(target: ImageTarget, dir: string): Promise<void> {
  const response = await fetch(target.url, {
    headers: { 'User-Agent': USER_AGENT },
  })
  const type = response.headers.get('content-type') ?? ''
  if (!response.ok || !IMAGE_TYPES.has(type.split(';')[0]!.trim())) {
    throw new Error(`HTTP ${response.status} ${type}`)
  }
  // Re-encoded as the 600 px WebP the site serves (scripts/webp.ts).
  await saveAsWebp(
    new Uint8Array(await response.arrayBuffer()),
    join(dir, `${target.id}.webp`),
    webpOptionsFor(target.url),
  )
}

async function main(): Promise<void> {
  const sets = process.argv.slice(2).map(normalizeSetCode)
  const files = (await readdir(NORMALIZED_DIR).catch(() => [])).filter((f) =>
    f.endsWith('.json'),
  )
  if (files.length === 0) {
    throw new Error(
      `No normalized set in ${NORMALIZED_DIR}: run npm run normalize first`,
    )
  }
  const cards: CardInput[] = []
  for (const file of files) {
    cards.push(
      ...(JSON.parse(
        await readFile(join(NORMALIZED_DIR, file), 'utf8'),
      ) as CardInput[]),
    )
  }

  const dir = imagesDir()
  await mkdir(dir, { recursive: true })
  const existing = new Set(existsSync(dir) ? await readdir(dir) : [])
  const targets = imageTargets(cards, existing, sets)
  console.log(
    `${targets.length} images to download into ${dir} (about ${Math.ceil((targets.length * MIN_DELAY_MS) / 60_000)} min)`,
  )

  const failed: string[] = []
  for (const [index, target] of targets.entries()) {
    if (index > 0) await new Promise((r) => setTimeout(r, MIN_DELAY_MS))
    try {
      await download(target, dir)
    } catch (error) {
      failed.push(target.id)
      console.error(
        `${target.id}: ${error instanceof Error ? error.message : error}`,
      )
    }
    if ((index + 1) % 100 === 0) console.log(`${index + 1}/${targets.length}`)
  }
  console.log(
    `${targets.length - failed.length} downloaded, ${failed.length} failed`,
  )
  if (failed.length > 0) process.exitCode = 1
}

if (import.meta.main) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error)
    process.exitCode = 1
  })
}
