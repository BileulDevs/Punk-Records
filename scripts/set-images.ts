// Download the product image of each set (data/set-images.json, read from the official
// product list) into the set images folder, one WebP file per set code.
// Usage: npm run set-images
// The folder is NUXT_SET_IMAGES_DIR (default data/images/sets), the one the site serves.
// Images already on disk are never requested again; delete a file to fetch it again.
import 'dotenv/config'
import { existsSync } from 'node:fs'
import { mkdir, readFile, readdir, rename, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { z } from 'zod'
import { SetCodeSchema } from '../shared/schemas/card.ts'
import { MIN_DELAY_MS, USER_AGENT } from './scrape.ts'

const ROOT = join(import.meta.dirname, '..')
const SET_IMAGES_FILE = join(ROOT, 'data', 'set-images.json')

/** data/set-images.json: set code → URL of its product image on the official site. */
export const SetImagesSchema = z.record(SetCodeSchema, z.url())

/** Folder of the set images, shared with the server (runtimeConfig.setImagesDir). */
export function setImagesDir(env: NodeJS.ProcessEnv = process.env): string {
  return resolve(env.NUXT_SET_IMAGES_DIR || join('data', 'images', 'sets'))
}

/** Sets whose image is not on disk yet ("OP-01.webp"), in code order. */
export function setImageTargets(
  images: Record<string, string>,
  existing: Set<string>,
): { code: string; url: string }[] {
  return Object.entries(images)
    .filter(([code]) => !existing.has(`${code}.webp`))
    .map(([code, url]) => ({ code, url }))
}

async function download(
  target: { code: string; url: string },
  dir: string,
): Promise<void> {
  const response = await fetch(target.url, {
    headers: { 'User-Agent': USER_AGENT },
  })
  const type = response.headers.get('content-type') ?? ''
  if (!response.ok || !type.startsWith('image/webp')) {
    throw new Error(`HTTP ${response.status} ${type}`)
  }
  // Written under a temporary name first: an interrupted run never leaves a half image.
  const file = join(dir, `${target.code}.webp`)
  await writeFile(`${file}.part`, Buffer.from(await response.arrayBuffer()))
  await rename(`${file}.part`, file)
}

async function main(): Promise<void> {
  const images = SetImagesSchema.parse(
    JSON.parse(await readFile(SET_IMAGES_FILE, 'utf8')),
  )
  const dir = setImagesDir()
  await mkdir(dir, { recursive: true })
  const existing = new Set(existsSync(dir) ? await readdir(dir) : [])
  const targets = setImageTargets(images, existing)
  console.log(`${targets.length} set images to download into ${dir}`)

  const failed: string[] = []
  for (const [index, target] of targets.entries()) {
    if (index > 0) await new Promise((r) => setTimeout(r, MIN_DELAY_MS))
    try {
      await download(target, dir)
    } catch (error) {
      failed.push(target.code)
      console.error(
        `${target.code}: ${error instanceof Error ? error.message : error}`,
      )
    }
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
