import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import type { H3Event } from 'h3'

/** Card images change only with a new extraction: a month in browser caches. */
const MAX_AGE_SECONDS = 30 * 24 * 3600

/**
 * Streams an image file with its type, size, date and a long browser cache. Returns null
 * when nothing is at `path`, so the caller can try another name or answer 404. The caller
 * builds `path` from a validated id: this function trusts it.
 */
export async function sendImageFile(
  event: H3Event,
  path: string,
  type: string,
): Promise<ReturnType<typeof sendStream> | null> {
  const info = await stat(path).catch(() => null)
  if (!info?.isFile()) return null
  setResponseHeaders(event, {
    'Content-Type': type,
    'Content-Length': String(info.size),
    'Cache-Control': `public, max-age=${MAX_AGE_SECONDS}`,
    'Last-Modified': info.mtime.toUTCString(),
  })
  return sendStream(event, createReadStream(path))
}

export function imageNotFound(): Error {
  return createError({ statusCode: 404, statusMessage: 'Image not found' })
}
