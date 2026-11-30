// GET /images/don/OP17-DON01: a DON!! image from data/images/don (npm convert, see
// scripts/convert-don.ts), served in its own format: the extraction mixes PNG and JPEG.
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { PRINT_ID } from '#shared/card-values'

const TYPES = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp' }
/** DON!! images only change with a new extraction: a month in browser caches. */
const MAX_AGE_SECONDS = 30 * 24 * 3600

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id') ?? ''
  // The id format keeps any path out of the folder.
  if (PRINT_ID.test(id) && id.includes('-DON')) {
    const dir = resolve(useRuntimeConfig(event).donImagesDir)
    for (const [extension, type] of Object.entries(TYPES)) {
      const path = join(dir, `${id}.${extension}`)
      const info = await stat(path).catch(() => null)
      if (!info?.isFile()) continue
      setResponseHeaders(event, {
        'Content-Type': type,
        'Content-Length': String(info.size),
        'Cache-Control': `public, max-age=${MAX_AGE_SECONDS}`,
        'Last-Modified': info.mtime.toUTCString(),
      })
      return sendStream(event, createReadStream(path))
    }
  }
  throw createError({ statusCode: 404, statusMessage: 'Image not found' })
})
