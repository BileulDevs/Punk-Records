// Load data/banlist.json into the Restriction table, replacing what it held: the file is the
// source of truth, kept by hand from the official notices.
// Usage: npm run banlist
import 'dotenv/config'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { PrismaClient } from '../server/generated/prisma/client.ts'
import {
  BanlistSchema,
  type RestrictionInput,
} from '../shared/schemas/banlist.ts'

export const BANLIST_FILE = join(
  import.meta.dirname,
  '..',
  'data',
  'banlist.json',
)

export async function readBanlist(file: string): Promise<RestrictionInput[]> {
  return BanlistSchema.parse(JSON.parse(await readFile(file, 'utf8')))
}

/** Replace every restriction with the entries, in one transaction. */
export async function loadBanlist(
  prisma: PrismaClient,
  entries: RestrictionInput[],
): Promise<number> {
  const [, created] = await prisma.$transaction([
    prisma.restriction.deleteMany(),
    prisma.restriction.createMany({
      data: entries.map((e) => ({
        kind: e.kind,
        cardCodes: e.cardCodes,
        maxCopies: e.maxCopies ?? null,
        effectiveFrom: new Date(e.effectiveFrom),
        liftedAt: e.liftedAt ? new Date(e.liftedAt) : null,
        sourceUrl: e.sourceUrl ?? null,
      })),
    }),
  ])
  return created.count
}

async function main(): Promise<void> {
  const entries = await readBanlist(BANLIST_FILE)
  // Imported here so a missing DATABASE_URL is reported only when the load really runs.
  const { prisma } = await import('../server/utils/prisma.ts')
  try {
    const count = await loadBanlist(prisma, entries)
    const inForce = entries.filter((e) => !e.liftedAt).length
    console.log(`${count} restrictions loaded, ${inForce} in force`)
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
