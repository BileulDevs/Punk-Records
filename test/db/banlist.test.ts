import { afterAll, describe, expect, it } from 'vitest'
import { loadBanlist } from '../../scripts/banlist'
import { createTestClient } from './helpers'

const prisma = createTestClient()

afterAll(() => prisma.$disconnect())

describe('loadBanlist', () => {
  it('replaces every restriction with the file entries', async () => {
    await loadBanlist(prisma, [
      { kind: 'BANNED', cardCodes: ['OP02-052'], effectiveFrom: '2023-12-08' },
    ])
    const count = await loadBanlist(prisma, [
      {
        kind: 'PAIR',
        cardCodes: ['EB05-001', 'OP13-001'],
        effectiveFrom: '2026-11-27',
      },
      {
        kind: 'BANNED',
        cardCodes: ['OP02-024'],
        effectiveFrom: '2023-12-08',
        liftedAt: '2026-04-01',
      },
    ])
    expect(count).toBe(2)
    const rows = await prisma.restriction.findMany({ orderBy: { id: 'asc' } })
    expect(rows).toMatchObject([
      {
        kind: 'PAIR',
        cardCodes: ['EB05-001', 'OP13-001'],
        maxCopies: null,
        liftedAt: null,
      },
      {
        kind: 'BANNED',
        cardCodes: ['OP02-024'],
        effectiveFrom: new Date('2023-12-08'),
        liftedAt: new Date('2026-04-01'),
      },
    ])
  })
})
