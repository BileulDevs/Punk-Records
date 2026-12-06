// Encode the images already on disk as WebP (see scripts/webp.ts): card images at 600 and
// 300 px, DON!! at their own size. The PNG and JPEG sources stay: delete them once the
// site is checked. Safe to run again: an image whose WebP exists is skipped, so an
// interrupted run resumes where it stopped.
// Usage: npm run convert-webp
import 'dotenv/config'
import { readdir, statfs } from 'node:fs/promises'
import { availableParallelism } from 'node:os'
import { join, resolve } from 'node:path'
import { PRINT_ID } from '../shared/card-values.ts'
import { imagesDir } from './images.ts'
import { CARD_VARIANTS, toWebp, type WebpVariant } from './webp.ts'

/** An image file: "<id>.<extension>". */
const IMAGE_FILE = /^(.+)\.(png|jpe?g|webp)$/
/** Sources by preference: the WebP is the source only when nothing else is there. */
const SOURCE_ORDER = ['png', 'jpg', 'jpeg', 'webp']
/** Upper bound of one encoded image, for the free space check (600 px cards: ~120 KB). */
const BYTES_PER_TASK = 200 * 1024

export interface WebpTask {
  input: string
  output: string
  variant: WebpVariant
}

/** The print id a file name belongs to, or undefined for a variant or a stranger. */
function sourceId(base: string, variants: WebpVariant[]): string | undefined {
  // "OP01-001-300" is a variant, but "P-300" is a print: only a valid id counts.
  const isVariant = variants.some(
    ({ suffix }) =>
      suffix &&
      base.endsWith(suffix) &&
      PRINT_ID.test(base.slice(0, -suffix.length)),
  )
  return !isVariant && PRINT_ID.test(base) ? base : undefined
}

/** WebP files to write in a folder of images, from the names of its files. */
export function webpTasks(
  files: string[],
  variants: WebpVariant[],
): WebpTask[] {
  const sources = new Map<string, string>()
  for (const file of files) {
    const [, base = '', extension = ''] = IMAGE_FILE.exec(file) ?? []
    const id = sourceId(base, variants)
    if (!id) continue
    const current = sources.get(id)?.split('.').at(-1) ?? ''
    if (
      !current ||
      SOURCE_ORDER.indexOf(extension) < SOURCE_ORDER.indexOf(current)
    ) {
      sources.set(id, file)
    }
  }
  const existing = new Set(files)
  return [...sources].flatMap(([id, input]) =>
    variants
      .map((variant) => ({
        input,
        output: `${id}${variant.suffix}.webp`,
        variant,
      }))
      .filter(({ output }) => output !== input && !existing.has(output)),
  )
}

/** Run `work` on every item, `limit` at a time. */
async function inPool<T>(
  items: T[],
  limit: number,
  work: (item: T) => Promise<void>,
): Promise<void> {
  let next = 0
  const worker = async () => {
    while (next < items.length) await work(items[next++]!)
  }
  await Promise.all(Array.from({ length: limit }, worker))
}

async function convertFolder(
  dir: string,
  variants: WebpVariant[],
): Promise<number> {
  const files = await readdir(dir).catch(() => null)
  if (!files) {
    console.log(`${dir}: missing, skipped`)
    return 0
  }
  const tasks = webpTasks(files, variants)
  const { bavail, bsize } = await statfs(dir)
  if (bavail * bsize < tasks.length * BYTES_PER_TASK) {
    throw new Error(`${dir}: not enough free space for ${tasks.length} images`)
  }
  console.log(`${dir}: ${tasks.length} images to encode`)
  let failed = 0
  await inPool(
    tasks,
    Math.max(1, availableParallelism() - 1),
    async ({ input, output, variant }) => {
      try {
        await toWebp(join(dir, input), join(dir, output), variant)
      } catch (error) {
        failed++
        console.error(
          `${input}: ${error instanceof Error ? error.message : error}`,
        )
      }
    },
  )
  console.log(`${dir}: ${tasks.length - failed} encoded, ${failed} failed`)
  return failed
}

async function main(): Promise<void> {
  const donDir = resolve(
    process.env.NUXT_DON_IMAGES_DIR || join('data', 'images', 'don'),
  )
  const failed =
    (await convertFolder(imagesDir(), CARD_VARIANTS)) +
    (await convertFolder(donDir, [{ suffix: '', quality: 80 }]))
  // The sources are kept: replace a broken one, then run again for the missing WebP.
  if (failed) throw new Error(`${failed} images could not be encoded`)
}

if (import.meta.main) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error)
    process.exitCode = 1
  })
}
