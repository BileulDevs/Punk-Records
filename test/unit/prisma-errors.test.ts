import { describe, expect, it } from 'vitest'
import { Prisma } from '../../server/generated/prisma/client'
import { onPrismaError } from '../../server/utils/prisma-errors'

const prismaError = (code: string) =>
  new Prisma.PrismaClientKnownRequestError('failed', {
    code,
    clientVersion: 'test',
  })
const conflict = new Error('conflict')

describe('onPrismaError', () => {
  it('passes the result of a write that succeeds', async () => {
    expect(await onPrismaError(Promise.resolve(1), {})).toBe(1)
  })

  it('turns a listed Prisma code into the error the route chose', async () => {
    await expect(
      onPrismaError(Promise.reject(prismaError('P2002')), {
        P2002: () => conflict,
      }),
    ).rejects.toBe(conflict)
  })

  it('rethrows unlisted codes and other errors untouched', async () => {
    const other = prismaError('P2025')
    await expect(
      onPrismaError(Promise.reject(other), { P2002: () => conflict }),
    ).rejects.toBe(other)
    const plain = new Error('down')
    await expect(
      onPrismaError(Promise.reject(plain), { P2002: () => conflict }),
    ).rejects.toBe(plain)
  })
})
