import { createError } from 'h3'
import { describe, expect, it } from 'vitest'
import { z } from 'zod'
import { toApiError } from '../../server/utils/api-error'

describe('toApiError', () => {
  it('lists the invalid parameters of a validation error', () => {
    const zodError = z
      .object({ limit: z.number().max(100), color: z.array(z.enum(['Red'])) })
      .safeParse({ limit: 101, color: ['Pink'] }).error
    const error = createError({ statusCode: 400, data: zodError })
    expect(toApiError(error)).toEqual({
      status: 400,
      body: {
        error: {
          code: 'BAD_REQUEST',
          message: 'Invalid request parameters',
          details: [
            { path: 'limit', message: expect.stringContaining('100') },
            { path: 'color.0', message: expect.stringContaining('Red') },
          ],
        },
      },
    })
  })

  it('keeps the message of a 404, 405 or 429', () => {
    for (const [statusCode, code] of [
      [404, 'NOT_FOUND'],
      [405, 'METHOD_NOT_ALLOWED'],
      [429, 'RATE_LIMITED'],
      [418, 'CLIENT_ERROR'],
    ] as const) {
      expect(
        toApiError(createError({ statusCode, message: 'Some reason' })),
      ).toEqual({
        status: statusCode,
        body: { error: { code, message: 'Some reason', details: null } },
      })
    }
  })

  it('hides the cause of a 500', () => {
    const error = createError(new Error('connect ECONNREFUSED 10.0.0.1:5432'))
    expect(toApiError(error)).toEqual({
      status: 500,
      body: {
        error: {
          code: 'INTERNAL_ERROR',
          message: 'Internal server error',
          details: null,
        },
      },
    })
  })
})
