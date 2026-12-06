import { describe, expect, it } from 'vitest'
import { productSetCodes, releasedIn } from '../../shared/released-in'

describe('productSetCodes', () => {
  it.each([
    ['-ROMANCE DAWN- [OP01]', ['OP-01']],
    ['-Uta-[ST-11]', ['ST-11']],
    ['-ONE PIECE CARD THE BEST- [PRB-01]', ['PRB-01']],
    ['EXTRA BOOSTER -ONE PIECE HEROINES EDITION vol.2- [EB-05]', ['EB-05']],
    ['-THE AZURE SEA’S SEVEN- [OP14-EB04]', ['OP-14', 'EB-04']],
    ['Included in Promotion Pack 2022', []],
  ])('%s', (product, codes) => {
    expect(productSetCodes(product)).toEqual(codes)
  })
})

describe('releasedIn', () => {
  it('keeps every set named, its own included, once each', () => {
    expect(
      releasedIn([
        'BOOSTER PACK -THE WORLD’S STRONGEST WARRIORS- [OP-17]',
        'EXTRA BOOSTER -ONE PIECE HEROINES EDITION vol.2- [EB-05]',
        'EXTRA BOOSTER -ONE PIECE HEROINES EDITION vol.2- [EB-05]',
        'Tournament Pack Vol.2',
      ]),
    ).toEqual(['OP-17', 'EB-05'])
  })

  it('is empty for a print given outside any set, like a tournament prize', () => {
    expect(releasedIn(['Championship 25-26 Finals Season 1'])).toEqual([])
  })
})
