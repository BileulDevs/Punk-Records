// Load data/sleeves.json into the Sleeve table, replacing what it held: the file is the source
// of truth, kept by hand. Each sleeve's art goes by hand into NUXT_SLEEVE_IMAGES_DIR (default
// data/images/sleeves) as "<slug>.webp", 600×838 like the card images.
// Usage: npm run sleeves
import 'dotenv/config'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { PrismaClient } from '../server/generated/prisma/client.ts'
import { type SleeveInput, SleevesSchema } from '../shared/schemas/sleeve.ts'

export const SLEEVES_FILE = join(
  import.meta.dirname,
  '..',
  'data',
  'sleeves.json',
)

export async function readSleeves(file: string): Promise<SleeveInput[]> {
  return SleevesSchema.parse(JSON.parse(await readFile(file, 'utf8')))
}

/** Replace every sleeve with the entries, in one transaction. */
export async function loadSleeves(
  prisma: PrismaClient,
  sleeves: SleeveInput[],
): Promise<number> {
  const [, created] = await prisma.$transaction([
    prisma.sleeve.deleteMany(),
    prisma.sleeve.createMany({
      data: sleeves.map((s) => ({
        slug: s.slug,
        name: s.name,
        character: s.character ?? null,
        releasedAt: s.releasedAt ? new Date(s.releasedAt) : null,
        obtainedFrom: s.obtainedFrom,
        sourceUrl: s.sourceUrl ?? null,
      })),
    }),
  ])
  return created.count
}

async function main(): Promise<void> {
  const sleeves = await readSleeves(SLEEVES_FILE)
  // Imported here so a missing DATABASE_URL is reported only when the load really runs.
  const { prisma } = await import('../server/utils/prisma.ts')
  try {
    console.log(`${await loadSleeves(prisma, sleeves)} sleeves loaded`)
  } finally {
    await prisma.$disconnect()
  }
}

if (import.meta.main) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error)
    process.exitCode = 1
  })
}
