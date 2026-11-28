// Vitest global setup for the db project: bring the test database to the latest migration.
import { execSync } from 'node:child_process'
import { testDatabaseUrl } from './helpers'

export default function setup(): void {
  execSync('npx prisma migrate deploy', {
    env: { ...process.env, DATABASE_URL: testDatabaseUrl() },
    stdio: 'inherit',
  })
}
