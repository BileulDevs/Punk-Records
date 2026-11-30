// GET /images/cards/OP01-001.png: a card image from the images folder (npm run images).
// The file name is checked against the print id format, so no path can leave the folder.
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { PRINT_ID } from '#shared/card-values'

/** "<print id>.png", nothing else: no path can leave the images folder. */
const isImageFile = (file: string) =>
  file.endsWith('.png') && PRINT_ID.test(file.slice(0, -'.png'.length))
/** Images change only if the official list replaces one: a month in browser caches. */
const MAX_AGE_SECONDS = 30 * 24 * 3600

export default defineEventHandler(async (event) => {
  const file = getRouterParam(event, 'file') ?? ''
  const dir = resolve(useRuntimeConfig(event).imagesDir)
  const path = join(dir, file)
  const info = isImageFile(file) ? await stat(path).catch(() => null) : null
  if (!info?.isFile()) {
    throw createError({ statusCode: 404, statusMessage: 'Image not found' })
  }
  setResponseHeaders(event, {
    'Content-Type': 'image/png',
    'Content-Length': String(info.size),
    'Cache-Control': `public, max-age=${MAX_AGE_SECONDS}`,
    'Last-Modified': info.mtime.toUTCString(),
  })
  return sendStream(event, createReadStream(path))
})
