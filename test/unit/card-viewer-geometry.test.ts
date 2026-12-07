import { describe, expect, it } from 'vitest'
import {
  CARD_INSET,
  CARD_THICKNESS,
  RIM_STRIPS,
  SLEEVE_RIM,
  SLEEVE_Z,
  cardEdgeSlices,
} from '../../app/utils/card-viewer-geometry'

const depth = (style: { transform: string }) =>
  Number(/translateZ\((-?[\d.e-]+)px\)/.exec(style.transform)?.[1])

describe('cardEdgeSlices', () => {
  it('fills the bare card between its two faces, darker toward the middle', () => {
    const slices = cardEdgeSlices(false)
    const zs = slices.map((s) => depth(s.style))
    expect(zs.every((z) => Math.abs(z) < CARD_THICKNESS / 2)).toBe(true)
    expect(zs).toEqual([...zs].sort((a, b) => a - b))
    const shade = (i: number) =>
      Number(/rgb\((\d+)/.exec(slices[i]!.style.backgroundColor)?.[1])
    expect(shade(Math.floor(slices.length / 2))).toBeLessThan(shade(0))
    expect(slices[0]!.style).not.toHaveProperty('inset')
  })

  it('in a sleeve, sits the card between its own faces, inset in the sleeve', () => {
    const slices = cardEdgeSlices(true)
    for (const s of slices) {
      expect(depth(s.style)).toBeGreaterThan(SLEEVE_Z.cardBack)
      expect(depth(s.style)).toBeLessThan(SLEEVE_Z.cardFront)
      expect(s.style).toHaveProperty('inset', CARD_INSET)
    }
  })
})

describe('sleeve rim', () => {
  it('curls from the back sheet up to the front sheet, steep at the weld and flat at the top', () => {
    const first = RIM_STRIPS[0]!
    const last = RIM_STRIPS.at(-1)!
    expect(first.rise).toBe(0)
    const top = last.rise + last.length * Math.sin((last.angle * Math.PI) / 180)
    expect(top).toBeCloseTo(SLEEVE_Z.front - SLEEVE_Z.back)
    const angles = RIM_STRIPS.map((s) => s.angle)
    expect(angles).toEqual([...angles].sort((a, b) => b - a))
  })

  it('draws every strip on the four sides, with unique keys', () => {
    expect(SLEEVE_RIM).toHaveLength(RIM_STRIPS.length * 4)
    expect(new Set(SLEEVE_RIM.map((s) => s.key)).size).toBe(SLEEVE_RIM.length)
  })
})
