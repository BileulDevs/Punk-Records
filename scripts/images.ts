// Download card images from the official list into the images folder, one file per print.
// Usage: npm run images                (every normalized card)
//        npm run images -- OP-01 ST-11 (chosen sets)
// The folder is NUXT_IMAGES_DIR (default data/images/cards), the one the site serves.
// Images already on disk are never requested again, so an interrupted run resumes where it
// stopped; delete a file to fetch it again. The official site forbids showing its images on
// other sites (Cross-Origin-Resource-Policy: same-site), hence a copy served by Punk-Records.
import 'dotenv/config'
import { existsSync } from 'node:fs'
import { mkdir, readFile, readdir, rename, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { PRINT_ID } from '../shared/card-values.ts'
import type { CardInput } from '../shared/schemas/card.ts'
import { cardId } from '../shared/card-data.ts'
import { MIN_DELAY_MS, normalizeSetCode, USER_AGENT } from './scrape.ts'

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
      return card.imageUrl &&
        IMAGE_ID.test(id) &&
        !existing.has(`${id}.png`) &&
        !existing.has(`${id}.webp`)
        ? [{ id, url: card.imageUrl }]
        : []
    })
}

/** File extension of each image type the lists serve. */
const IMAGE_TYPES: Record<string, string> = {
  'image/png': 'png',
  'image/webp': 'webp',
}

async function download(target: ImageTarget, dir: string): Promise<void> {
  const response = await fetch(target.url, {
    headers: { 'User-Agent': USER_AGENT },
  })
  const type = response.headers.get('content-type') ?? ''
  // PNG on the official lists, WebP on the French one (data/foreign-prints.json).
  const extension = IMAGE_TYPES[type.split(';')[0]!.trim()]
  if (!response.ok || !extension) {
    throw new Error(`HTTP ${response.status} ${type}`)
  }
  // Written under a temporary name first: an interrupted run never leaves a half image.
  const file = join(dir, `${target.id}.${extension}`)
  await writeFile(`${file}.part`, Buffer.from(await response.arrayBuffer()))
  await rename(`${file}.part`, file)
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
