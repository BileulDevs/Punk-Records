// GET /images/cards/OP01-001.png: a card image from the images folder (npm run images).
// The file name is checked against the print id format, so no path can leave the folder.
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { join, resolve } from 'node:path'

const FILE = /^[A-Z]+\d*-\d{3}(_[pr]\d+)?\.png$/
/** Images change only if the official list replaces one: a month in browser caches. */
const MAX_AGE_SECONDS = 30 * 24 * 3600

export default defineEventHandler(async (event) => {
  const file = getRouterParam(event, 'file') ?? ''
  const dir = resolve(useRuntimeConfig(event).imagesDir)
  const path = join(dir, file)
  const info = FILE.test(file) ? await stat(path).catch(() => null) : null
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
