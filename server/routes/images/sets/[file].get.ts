// GET /images/sets/OP-01.webp: the product image of a set (npm run set-images).
import { join, resolve } from 'node:path'
import { SetCodeSchema } from '#shared/schemas/card'

/** "<set code>.webp", nothing else: no path can leave the images folder. */
const isSetImageFile = (file: string) =>
  file.endsWith('.webp') &&
  SetCodeSchema.safeParse(file.slice(0, -'.webp'.length)).success

export default defineEventHandler(async (event) => {
  const file = getRouterParam(event, 'file') ?? ''
  if (!isSetImageFile(file)) throw imageNotFound()
  const dir = resolve(useRuntimeConfig(event).setImagesDir)
  const sent = await sendImageFile(event, join(dir, file), 'image/webp')
  if (!sent) throw imageNotFound()
  return sent
})
