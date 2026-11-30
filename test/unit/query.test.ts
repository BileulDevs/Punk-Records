import { describe, expect, it } from 'vitest'
import { withoutEmptyParams } from '../../app/utils/query'

describe('withoutEmptyParams', () => {
  it('drops the empty parameters and keeps the others in order', () => {
    expect(
      withoutEmptyParams(
        'http://localhost:3000/api/cards?page=1&rarity=&color=Red&sort=id',
      ),
    ).toBe('http://localhost:3000/api/cards?page=1&color=Red&sort=id')
  })

  it('keeps a list value and a relative URL as they are', () => {
    expect(withoutEmptyParams('/api/cards?rarity=SEC%2CSP+CARD&q=')).toBe(
      '/api/cards?rarity=SEC%2CSP+CARD',
    )
    expect(withoutEmptyParams('/api/sets')).toBe('/api/sets')
  })
})
