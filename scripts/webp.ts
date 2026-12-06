// WebP encoding of the downloaded images, with ffmpeg (already needed by scrape-sleeves).
// Re-encoding strips the EXIF and ICC metadata and checks the file really is an image: a
// file ffmpeg cannot decode fails the conversion.
import { execFile } from 'node:child_process'
import { rename, rm, writeFile } from 'node:fs/promises'
import { promisify } from 'node:util'

const run = promisify(execFile)

export interface WebpOptions {
  /** Maximum width in pixels; a smaller image keeps its own. Undefined: never resized. */
  width?: number
  /** libwebp quality, 0–100. */
  quality: number
}

/** Card images: one 600 px size, for the grids, the card page and the 3D viewer. */
export const CARD_WEBP: WebpOptions = { width: 600, quality: 80 }
/** DON!! images: kept at their own size (251 px), smaller than the cards. */
export const DON_WEBP: WebpOptions = { quality: 80 }
/** Set and product pictures (670 px squares on the official site). */
export const PRODUCT_WEBP: WebpOptions = { width: 600, quality: 80 }

/** ffmpeg arguments encoding `input` into `output` as WebP. */
export function webpArgs(
  input: string,
  output: string,
  { width, quality }: WebpOptions,
): string[] {
  return [
    ...['-v', 'error', '-y', '-i', input],
    ...(width ? ['-vf', `scale=w='min(${width},iw)':h=-1`] : []),
    ...['-map_metadata', '-1', '-c:v', 'libwebp', '-quality', String(quality)],
    ...['-f', 'webp', output],
  ]
}

/**
 * Encode `input` into `output` as WebP. Written under a temporary name first: an
 * interrupted or failed run never leaves a half image, and the source is never touched.
 */
export async function toWebp(
  input: string,
  output: string,
  options: WebpOptions,
): Promise<void> {
  const part = `${output}.part`
  try {
    await run('ffmpeg', webpArgs(input, part, options))
    await rename(part, output)
  } catch (error) {
    await rm(part, { force: true })
    throw error
  }
}

/** Write downloaded image bytes as WebP at `output`, through a temporary source file. */
export async function saveAsWebp(
  bytes: Uint8Array,
  output: string,
  options: WebpOptions,
): Promise<void> {
  const source = `${output}.source`
  await writeFile(source, bytes)
  try {
    await toWebp(source, output, options)
  } finally {
    await rm(source, { force: true })
  }
}
