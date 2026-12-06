// GET /images/cards/OP01-001.webp: a card image from the images folder (npm run images,
// then npm run convert-webp), 600 px wide.
import { PRINT_ID } from '#shared/card-values'

export default defineEventHandler((event) =>
  serveWebp(event, useRuntimeConfig(event).imagesDir, (name) =>
    PRINT_ID.test(name),
  ),
)
