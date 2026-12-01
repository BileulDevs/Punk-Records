import { describe, expect, it } from 'vitest'
import { apiRoutes, parameterValues } from '../../app/utils/api-routes'
import { translator } from './translate'

const t = translator('fr')

describe('parameterValues', () => {
  it('lists an enum, of the value or of its items', () => {
    expect(parameterValues({ enum: ['asc', 'desc'] }, t)).toBe('asc, desc')
    expect(
      parameterValues({ type: 'array', items: { enum: ['Red'] } }, t),
    ).toBe('Red')
  })

  it('gives the type with its bounds and default', () => {
    expect(
      parameterValues(
        {
          type: 'integer',
          minimum: 1,
          maximum: 100,
          default: 20,
        },
        t,
      ),
    ).toBe('integer 1–100 (défaut 20)')
    expect(parameterValues({ type: 'integer', minimum: 0 }, t)).toBe(
      'integer ≥ 0',
    )
    expect(
      parameterValues({ type: 'array', items: { type: 'string' } }, t),
    ).toBe('liste de string')
    expect(parameterValues(undefined, t)).toBe('')
  })
})

describe('apiRoutes', () => {
  it('turns each path into a displayable route with its example', () => {
    const [route] = apiRoutes(
      {
        servers: [{ url: 'https://example.test' }],
        paths: {
          '/api/cards/{code}': {
            get: {
              summary: 'Get a print',
              parameters: [
                { name: 'code', in: 'path', schema: { type: 'string' } },
              ],
              'x-codeSamples': [
                { source: 'curl "https://example.test/api/cards/OP01-001"' },
              ],
            },
          },
        },
      },
      t,
    )
    expect(route).toEqual({
      path: '/api/cards/{code}',
      anchor: 'api-cards-code',
      summary: 'Get a print',
      description: undefined,
      parameters: [
        { name: 'code', in: 'path', description: '', values: 'string' },
      ],
      example: 'curl "https://example.test/api/cards/OP01-001"',
      exampleUrl: 'https://example.test/api/cards/OP01-001',
    })
  })
})
