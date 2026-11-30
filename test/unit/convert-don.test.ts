import { describe, expect, it } from 'vitest'
import {
  convertDons,
  imageExtension,
  parseEntry,
  projectSet,
  type RawDon,
} from '../../scripts/convert-don'
import { CardInputSchema } from '../../shared/schemas/card'

/** An entry as the extraction writes it, name padding included. */
const raw = (
  set: string,
  name: string,
  image: string | null = 'x.jpg',
): RawDon => ({
  id: name,
  name: `${set}\n                                     ${name}`,
  set,
  image,
})

describe('projectSet', () => {
  it.each([
    ['OP17', 'OP-17'],
    ['PRB01-JP', 'PRB-01'],
    ['ST-10', 'ST-10'],
    ['OPPR', 'P'],
    ['STP', 'P'],
  ])('%s -> %s', (from, to) => {
    expect(projectSet(from)).toBe(to)
  })
})

describe('parseEntry', () => {
  it('reads subject, set, language and version', () => {
    expect(
      parseEntry(raw('PRB01-JP', 'Don!! (PRB Lucci) (V.3)')),
    ).toMatchObject({
      subject: 'Lucci',
      set: 'PRB-01',
      language: 'JP',
      version: 3,
    })
    expect(
      parseEntry(raw('OP17', 'Don!! (OP17 Luffy & Loki) (V.2)')),
    ).toMatchObject({
      subject: 'Luffy & Loki',
      set: 'OP-17',
      language: 'EN',
      version: 2,
    })
  })

  it('takes the set a name cites, and Chinese or Japan names as languages', () => {
    expect(
      parseEntry(raw('OP14', 'Don!! (EB04 - Egghead) (V.1)')),
    ).toMatchObject({
      subject: 'Egghead',
      set: 'EB-04',
    })
    expect(
      parseEntry(
        raw('OPPR', 'Don!! (Chinese 3rd Anniversary - Kuma & Bonney)'),
      ),
    ).toMatchObject({ set: 'P', language: 'CN', version: 1 })
    expect(
      parseEntry(raw('OPPR', 'DON!! (3rd Anniversary Set Japan)')),
    ).toMatchObject({
      language: 'JP',
    })
  })
})

describe('convertDons', () => {
  const converted = convertDons(
    [
      raw('PRB01-JP', 'Don!! (PRB Lucci) (V.3)', 'lucci-jp.jpg'),
      raw('PRB01', 'Don!! (PRB Lucci) (V.2)', 'lucci-foil.jpg'),
      raw('PRB01', 'Don!! (PRB Lucci) (V.1)', 'lucci.jpg'),
      raw('PRB01', 'Don!! (PRB Ace) (V.1)', 'ace.jpg'),
      raw('EB02-JP', 'DON!! (EB02)', 'eb02-jp.jpg'),
      raw('OP18', 'Don!! (OP18) (V.2)', null),
      raw('OP18', 'Don!! (OP18) (V.1)', null),
      raw('OPPR', 'DON!! (V.1)', 'promo.jpg'),
    ],
    new Map([['PRB-01', 'PREMIUM BOOSTER [PRB-01]']]),
  )
  const prints = converted.map(
    ({ card }) =>
      `${card.code}${card.artVariant ? `_${card.artVariant}` : ''} ${card.rarity} ${card.language} ${card.name}`,
  )

  it('groups the versions and languages of a visual, English first', () => {
    expect(prints).toEqual(
      expect.arrayContaining([
        'PRB01-DON01 STANDARD EN DON!! (Ace)',
        'PRB01-DON02 STANDARD EN DON!! (Lucci)',
        'PRB01-DON02_p1 FOIL EN DON!! (Lucci)',
        'PRB01-DON02_p2 STANDARD JP DON!! (Lucci)',
      ]),
    )
  })

  it('keeps a Japanese-only visual, leaves out entries without image, promos as PROMO', () => {
    expect(prints).toEqual(
      expect.arrayContaining([
        'EB02-DON01 STANDARD JP DON!! (EB-02)',
        'P-DON01 PROMO EN DON!! (Promo)',
      ]),
    )
    expect(prints.some((p) => p.startsWith('OP18'))).toBe(false)
  })

  it('fills every field and passes the card schema, images kept per print', () => {
    for (const { card } of converted) {
      expect(CardInputSchema.safeParse(card).success, card.code).toBe(true)
    }
    const lucci = converted.find((c) => c.card.code === 'PRB01-DON02')!
    expect(lucci.card.obtainedFrom).toEqual(['PREMIUM BOOSTER [PRB-01]'])
    expect(lucci.image).toBe('lucci.jpg')
    expect(lucci.card).toMatchObject({
      effectText: 'Your Turn +1000',
      effects: [{ timing: 'passive', turn: 'yours', text: '+1000' }],
    })
  })
})

describe('imageExtension', () => {
  it('reads the format from the first bytes, not the file name', () => {
    expect(imageExtension(Uint8Array.from([0x89, 0x50, 0x4e, 0x47]))).toBe(
      'png',
    )
    expect(imageExtension(Uint8Array.from([0xff, 0xd8, 0xff]))).toBe('jpg')
    expect(imageExtension(Uint8Array.from([1, 2, 3]))).toBeNull()
  })
})
