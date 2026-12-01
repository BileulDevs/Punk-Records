// GET /images/sleeves/sleeve-15-enel.webp: the art of a sleeve (see scripts/sleeves.ts).
import { join, resolve } from 'node:path'

/** "<slug>.webp", nothing else: no path can leave the images folder. */
const SLEEVE_IMAGE_FILE = /^[a-z0-9]+(-[a-z0-9]+)*\.webp$/

export default defineEventHandler(async (event) => {
  const file = getRouterParam(event, 'file') ?? ''
  if (!SLEEVE_IMAGE_FILE.test(file)) throw imageNotFound()
  const dir = resolve(useRuntimeConfig(event).sleeveImagesDir)
  const sent = await sendImageFile(event, join(dir, file), 'image/webp')
  if (!sent) throw imageNotFound()
  return sent
})
