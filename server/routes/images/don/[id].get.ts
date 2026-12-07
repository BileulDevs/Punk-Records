// GET /images/don/OP17-DON01: a DON!! image, data/images/don/OP17-DON01.webp (written by
// scripts/convert-don.ts, or npm run convert-webp for an older extraction).
import { join, resolve } from 'node:path'
import { PRINT_ID } from '#shared/card-values'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id') ?? ''
  // The id format keeps any path out of the folder.
  if (!PRINT_ID.test(id) || !id.includes('-DON')) throw imageNotFound()
  const dir = resolve(useRuntimeConfig(event).donImagesDir)
  const sent = await sendImageFile(event, join(dir, `${id}.webp`), 'image/webp')
  if (!sent) throw imageNotFound()
  return sent
})
