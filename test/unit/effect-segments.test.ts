import { describe, expect, it } from 'vitest'
import { effectSegments } from '../../app/utils/effects'

describe('effectSegments', () => {
  it('boxes [Trigger] inside the text', () => {
    expect(
      effectSegments('Characters with a [Trigger] gain +3000 power.'),
    ).toEqual([
      { text: 'Characters with a ' },
      { tag: 'Trigger', keyword: false },
      { text: ' gain +3000 power.' },
    ])
  })

  it('boxes keywords as keywords and leaves card names as text', () => {
    expect(effectSegments('[Uta] gains [Blocker].')).toEqual([
      { text: '[Uta] gains ' },
      { tag: 'Blocker', keyword: true },
      { text: '.' },
    ])
  })

  it('boxes the effect timings and turn tags named in the text', () => {
    expect(effectSegments('Your [On Play] effects are negated.')).toEqual([
      { text: 'Your ' },
      { tag: 'On Play', keyword: false },
      { text: ' effects are negated.' },
    ])
    expect(
      effectSegments("[Counter] [Once Per Turn] on [Opponent's Turn]"),
    ).toEqual([
      { tag: 'Counter', keyword: false },
      { text: ' ' },
      { tag: 'Once Per Turn', keyword: false },
      { text: ' on ' },
      { tag: "Opponent's Turn", keyword: false },
    ])
  })

  it('keeps text without boxed terms whole', () => {
    expect(effectSegments('Draw 1 card.')).toEqual([{ text: 'Draw 1 card.' }])
  })
})
