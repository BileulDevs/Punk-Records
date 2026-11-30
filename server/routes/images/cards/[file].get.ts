// GET /images/cards/OP01-001.png: a card image from the images folder (npm run images).
import { join, resolve } from 'node:path'
import { PRINT_ID } from '#shared/card-values'

/** "<print id>.png", nothing else: no path can leave the images folder. */
const isImageFile = (file: string) =>
  file.endsWith('.png') && PRINT_ID.test(file.slice(0, -'.png'.length))

export default defineEventHandler(async (event) => {
  const file = getRouterParam(event, 'file') ?? ''
  if (!isImageFile(file)) throw imageNotFound()
  const dir = resolve(useRuntimeConfig(event).imagesDir)
  const sent = await sendImageFile(event, join(dir, file), 'image/png')
  if (!sent) throw imageNotFound()
  return sent
})
