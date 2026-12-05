import { describe, expect, it } from 'vitest'
import { queryValues, withoutEmptyParams } from '../../app/utils/query'

describe('queryValues', () => {
  it('splits a list on commas or repetition', () => {
    expect(queryValues({ color: 'Red,Green' }, 'color')).toEqual([
      'Red',
      'Green',
    ])
    expect(queryValues({ color: ['Red', 'Green'] }, 'color')).toEqual([
      'Red',
      'Green',
    ])
  })

  it('keeps the commas of free text: only repetition makes a list', () => {
    expect(queryValues({ artist: 'Aidle Co., Ltd.' }, 'artist')).toEqual([
      'Aidle Co., Ltd.',
    ])
    expect(
      queryValues({ trait: ['Straw Hat Crew', 'Land of Wano'] }, 'trait'),
    ).toEqual(['Straw Hat Crew', 'Land of Wano'])
    expect(queryValues({ q: 'monkey, d' }, 'q')).toEqual(['monkey, d'])
  })
})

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
