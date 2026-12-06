// GET /images/don/OP17-DON01: a DON!! image from data/images/don (see
// scripts/convert-don.ts): the WebP of npm run convert-webp, else the extraction's own
// PNG or JPEG.
import { join, resolve } from 'node:path'
import { PRINT_ID } from '#shared/card-values'

const TYPES = { webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg' }

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id') ?? ''
  // The id format keeps any path out of the folder.
  if (!PRINT_ID.test(id) || !id.includes('-DON')) throw imageNotFound()
  const dir = resolve(useRuntimeConfig(event).donImagesDir)
  for (const [extension, type] of Object.entries(TYPES)) {
    const sent = await sendImageFile(
      event,
      join(dir, `${id}.${extension}`),
      type,
    )
    if (sent) return sent
  }
  throw imageNotFound()
})
