// Fill the database in one go from the data files: migrations, cards, banlist, sleeves and
// products, in that order. Usage: npm run seed (PostgreSQL running, DATABASE_URL set)
// The cards come from data/normalized/ (not in git): build it first with npm run scrape --
// --all, npm run parse and npm run normalize. Every step is idempotent, so the seed can be
// run again; it stops at the first step that fails. Products come last: they download their
// images, the only step that needs the network.
import { spawnSync } from 'node:child_process'
import { rm } from 'node:fs/promises'
import { join } from 'node:path'

const ROOT = join(import.meta.dirname, '..')
/** The dev server's API cache (nuxt dev keeps it on disk): stale once the data changes. */
const DEV_API_CACHE = join(ROOT, '.nuxt', 'cache', 'nitro', 'routes')

/** The Prisma CLI, run with this Node: no shell, so it works the same on Windows. */
const PRISMA = join(ROOT, 'node_modules', 'prisma', 'build', 'index.js')

/** Each step is a Node script with its arguments. */
const STEPS: { name: string; args: string[] }[] = [
  { name: 'migrations', args: [PRISMA, 'migrate', 'deploy'] },
  { name: 'cards', args: ['scripts/import.ts'] },
  { name: 'banlist', args: ['scripts/banlist.ts'] },
  { name: 'sleeves', args: ['scripts/sleeves.ts'] },
  { name: 'products', args: ['scripts/products.ts'] },
]

for (const [index, step] of STEPS.entries()) {
  console.log(`\n[${index + 1}/${STEPS.length}] ${step.name}`)
  const result = spawnSync(process.execPath, step.args, {
    cwd: ROOT,
    stdio: 'inherit',
  })
  if (result.status !== 0) {
    console.error(`\nSeed stopped: the ${step.name} step failed.`)
    process.exit(result.status ?? 1)
  }
}

await rm(DEV_API_CACHE, { recursive: true, force: true })
console.log('\nSeed done. The dev API cache was cleared.')
