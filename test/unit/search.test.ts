import { describe, expect, it } from 'vitest'
import { searchKey } from '../../shared/search'

describe('searchKey', () => {
  it.each([
    ['Roronoa Zoro', 'roronoa zoro'],
    ['Monkey.D.Luffy', 'monkey d luffy'],
    ['Eustass"Captain"Kid', 'eustass captain kid'],
    ["I'm invincible", 'im invincible'],
    ['You Need Me, Don’t You?!!♡', 'you need me dont you'],
    ['Pokémon  Ça', 'pokemon ca'],
    ['!!!', ''],
  ])('%s → %s', (text, key) => {
    expect(searchKey(text)).toBe(key)
  })
})
