// Copy data/normalized/ into data/backup/backup-<yymmdd>/ before editing it by hand or
// re-running the pipeline. Usage: npm run backup-data
// A second backup on the same day gets -2, -3…; an existing backup is never overwritten.
import { cp, stat } from 'node:fs/promises'
import { join } from 'node:path'

const ROOT = join(import.meta.dirname, '..')
const SOURCE_DIR = join(ROOT, 'data', 'normalized')
const BACKUP_PREFIX = join(ROOT, 'data', 'backup', 'backup')

/** Local date as yymmdd, so backups sort by date: 3 December 2026 → "261203". */
function formatDate(date = new Date()): string {
  const yy = String(date.getFullYear() % 100).padStart(2, '0')
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const dd = String(date.getDate()).padStart(2, '0')
  return `${yy}${mm}${dd}`
}

async function exists(path: string): Promise<boolean> {
  return stat(path).then(
    () => true,
    () => false,
  )
}

/** backup-261203, then backup-261203-2, -3… when that folder already exists. */
async function uniqueBackupDir(): Promise<string> {
  const base = `${BACKUP_PREFIX}-${formatDate()}`
  let target = base
  for (let n = 2; await exists(target); n++) target = `${base}-${n}`
  return target
}

async function main(): Promise<void> {
  if (!(await exists(SOURCE_DIR))) {
    throw new Error(`Source folder not found: ${SOURCE_DIR}`)
  }
  const target = await uniqueBackupDir()
  await cp(SOURCE_DIR, target, { recursive: true, errorOnExist: true })
  console.log(`Backup created: ${target}`)
}

try {
  await main()
} catch (error) {
  console.error(
    'Backup failed:',
    error instanceof Error ? error.message : error,
  )
  process.exitCode = 1
}
