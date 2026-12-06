import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { importCards } from '../../scripts/import'
import { createTestClient, FIXTURE_PATHS, loadFixtures } from './helpers'

const prisma = createTestClient()

afterAll(() => prisma.$disconnect())

describe('import of the test dataset', () => {
  beforeAll(() => loadFixtures(prisma))

  it('creates every set and print', async () => {
    const sets = await prisma.cardSet.findMany({ orderBy: { code: 'asc' } })
    expect(sets.map((s) => s.code)).toEqual([
      'EB-01',
      'OP-01',
      'OP-02',
      'P',
      'ST-11',
    ])
    expect(await prisma.card.count()).toBe(12)
    const leader = await prisma.card.findUniqueOrThrow({
      where: { id: 'OP01-001_p1' },
      include: { set: true },
    })
    expect(leader).toMatchObject({
      code: 'OP01-001',
      artVariant: 'p1',
      type: 'Leader',
      life: 5,
      cost: null,
      set: { code: 'OP-01' },
    })
  })

  it('records the sets a print came out in', async () => {
    const releasedIn = async (id: string) =>
      (
        await prisma.card.findUniqueOrThrow({
          where: { id },
          select: { releasedIn: true },
        })
      ).releasedIn
    expect(await releasedIn('OP01-006_r1')).toEqual(['PRB-01'])
    // A combined booster counts for both its sets.
    expect(await releasedIn('EB01-023_p1')).toEqual(['EB-04', 'OP-14'])
    expect(await releasedIn('OP01-006')).toEqual(['OP-01'])
    // A prize, given outside any set.
    expect(await releasedIn('EB01-023_p2')).toEqual([])
  })

  it('changes nothing on a second run', async () => {
    const report = await importCards(prisma, FIXTURE_PATHS)
    expect(report.counts).toEqual({
      create: 0,
      update: 0,
      unchanged: 12,
      keepManual: 0,
      rejected: 0,
    })
    expect(report.discrepancies).toEqual([])
    expect(report.manualCards).toEqual([
      {
        id: 'EB01-023_p1',
        name: 'Edward Weevil',
        reason: expect.stringContaining('8000 power'),
      },
      {
        id: 'ST11-005',
        name: "I'm invincible",
        reason: expect.stringContaining('音楽'),
      },
    ])
  })
})

describe('a card edited in the database', () => {
  beforeAll(async () => {
    await loadFixtures(prisma)
    await prisma.card.update({
      where: { id: 'OP01-001_p1' },
      data: { power: 9999, source: 'MANUAL' },
    })
  })

  it('is kept MANUAL and reported as a discrepancy', async () => {
    const report = await importCards(prisma, FIXTURE_PATHS)
    expect(report.counts).toMatchObject({ unchanged: 11, keepManual: 1 })
    expect(
      await prisma.card.findUniqueOrThrow({ where: { id: 'OP01-001_p1' } }),
    ).toMatchObject({ power: 9999, source: 'MANUAL' })
    expect(report.manualCards).toContainEqual({
      id: 'OP01-001_p1',
      name: 'Roronoa Zoro',
      reason: null,
    })
    expect(report.discrepancies).toEqual([
      {
        code: 'OP01-001',
        field: 'power',
        values: { 'OP01-001': 5000, 'OP01-001_p1': 9999 },
      },
    ])
  })
})

describe('a set renamed by an admin', () => {
  beforeAll(async () => {
    await loadFixtures(prisma)
    await prisma.cardSet.update({
      where: { code: 'OP-02' },
      data: { name: 'Named by an admin' },
    })
  })

  it('keeps its name when the import has none for it', async () => {
    await importCards(prisma, FIXTURE_PATHS)
    expect(
      await prisma.cardSet.findUniqueOrThrow({ where: { code: 'OP-02' } }),
    ).toMatchObject({ name: 'Named by an admin' })
  })
})
