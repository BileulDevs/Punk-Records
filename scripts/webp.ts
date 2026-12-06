// WebP encoding of the downloaded images, with ffmpeg (already needed by scrape-sleeves).
// Re-encoding strips the EXIF and ICC metadata and checks the file really is an image: a
// file ffmpeg cannot decode fails the conversion.
import { execFile } from 'node:child_process'
import { rename, rm } from 'node:fs/promises'
import { promisify } from 'node:util'

const run = promisify(execFile)

/** One encoded size of an image: written as `<id><suffix>.webp`. */
export interface WebpVariant {
  suffix: string
  /** Maximum width in pixels; a smaller image keeps its own. Undefined: never resized. */
  width?: number
  /** libwebp quality, 0–100. */
  quality: number
}

/** Card images: 600 px for the card page and the 3D viewer, 300 px for the grids. */
export const CARD_VARIANTS: WebpVariant[] = [
  { suffix: '', width: 600, quality: 80 },
  { suffix: '-300', width: 300, quality: 75 },
]

/** ffmpeg arguments encoding `input` into `output` as WebP. */
export function webpArgs(
  input: string,
  output: string,
  { width, quality }: Omit<WebpVariant, 'suffix'>,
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
  options: Omit<WebpVariant, 'suffix'>,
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
