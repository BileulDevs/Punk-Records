import { readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { attributeIcon, attributesIcon } from '../../app/utils/attribute-icons'

describe('attribute icons', () => {
  it('names the file of one attribute, "?" included', () => {
    expect(attributeIcon('Slash')).toBe('/images/attributes/slash.webp')
    expect(attributeIcon('?')).toBe('/images/attributes/unknown.webp')
  })

  it('gives a pair its split icon, whatever the order', () => {
    expect(attributesIcon(['Strike', 'Ranged'])).toBe(
      '/images/attributes/strike_ranged.webp',
    )
    expect(attributesIcon(['Ranged', 'Strike'])).toBe(
      '/images/attributes/strike_ranged.webp',
    )
    expect(attributesIcon(['Wisdom'])).toBe('/images/attributes/wisdom.webp')
  })

  it('gives no icon to a pair without one, nor to no attribute', () => {
    expect(attributesIcon(['Special', 'Ranged'])).toBeNull()
    expect(attributesIcon([])).toBeNull()
  })

  it('knows every split icon file of public/images/attributes', () => {
    const dir = new URL('../../public/images/attributes/', import.meta.url)
    const pairs = readdirSync(dir)
      .filter((file) => file.includes('_'))
      .map((file) => file.replace('.webp', ''))
    expect(pairs.length).toBeGreaterThan(0)
    for (const pair of pairs) {
      const names = pair.split('_').map((n) => n[0]!.toUpperCase() + n.slice(1))
      expect(attributesIcon(names), pair).toBe(
        `/images/attributes/${pair}.webp`,
      )
    }
  })
})
