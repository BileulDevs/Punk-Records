import { afterAll, describe, expect, it } from 'vitest'
import { onPrismaError } from '../../server/utils/prisma-errors'
import { createTestClient } from './helpers'

const prisma = createTestClient()

afterAll(() => prisma.$disconnect())

// The admin routes rely on these codes through the pg adapter: each write below fails
// and changes nothing.
describe('Prisma error codes the admin routes map', () => {
  const mapped = new Error('mapped')
  const expectCode = (write: PromiseLike<unknown>, code: string) =>
    expect(onPrismaError(write, { [code]: () => mapped })).rejects.toBe(mapped)

  it('P2002 for a taken unique key', async () => {
    const set = await prisma.cardSet.findFirstOrThrow()
    await expectCode(
      prisma.cardSet.create({ data: { code: set.code, name: 'x' } }),
      'P2002',
    )
  })

  it('P2025 for a missing row', async () => {
    await expectCode(
      prisma.cardSet.update({ where: { code: 'ZZ-99' }, data: { name: 'x' } }),
      'P2025',
    )
  })

  it('P2003 for a set that still has cards', async () => {
    const set = await prisma.cardSet.findFirstOrThrow({
      where: { cards: { some: {} } },
    })
    await expectCode(prisma.cardSet.delete({ where: { id: set.id } }), 'P2003')
  })
})
