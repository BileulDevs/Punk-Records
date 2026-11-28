import { describe, expect, it } from 'vitest'
import { parseEffects, splitAbilities } from '../../scripts/effects'

// Effect texts below come from real cards of the official card list.
describe('parseEffects', () => {
  it('returns nothing for a card without effect text', () => {
    expect(parseEffects(null)).toEqual({
      keywords: [],
      effects: [],
      unknownTags: [],
    })
  })

  it('marks an ability without trigger tag as passive, with its own oncePerTurn (OP18-060)', () => {
    const { effects } = parseEffects(
      '[Once Per Turn] When a Character is played from your trash, draw 2 cards and trash 1 card from your hand.\n' +
        '[Activate: Main] [Once Per Turn] You may trash 1 card from your hand: Draw 1 card.',
    )
    expect(effects).toEqual([
      {
        timing: 'passive',
        oncePerTurn: true,
        text: 'When a Character is played from your trash, draw 2 cards and trash 1 card from your hand.',
      },
      {
        timing: 'activateMain',
        oncePerTurn: true,
        text: 'You may trash 1 card from your hand: Draw 1 card.',
      },
    ])
  })

  it('reads DON!!, turn and timing tags of one ability, and omits absent ones', () => {
    const { effects } = parseEffects(
      "[DON!! x2] [Opponent's Turn] This Character gains +2000 power.\n" +
        '[DON!! x1] [When Attacking] [Once Per Turn] Draw 1 card.\n' +
        '[On Play] Draw 1 card.',
    )
    expect(effects).toEqual([
      {
        timing: 'passive',
        don: 2,
        turn: 'opponents',
        text: 'This Character gains +2000 power.',
      },
      {
        timing: 'whenAttacking',
        don: 1,
        oncePerTurn: true,
        text: 'Draw 1 card.',
      },
      { timing: 'onPlay', text: 'Draw 1 card.' },
    ])
  })

  it('moves permanent keywords to keywords and drops their reminder text', () => {
    const result = parseEffects(
      '[Blocker] (After your opponent declares an attack, you may rest this card to make it the new target of the attack.)\n' +
        '[Rush] (This card can attack on the turn in which it is played.)[When Attacking] Draw 1 card.',
    )
    expect(result.keywords).toEqual(['Blocker', 'Rush'])
    expect(result.effects).toEqual([
      { timing: 'whenAttacking', text: 'Draw 1 card.' },
    ])
  })

  it('keeps a granted keyword and its reminder in the effect text (ST32-004)', () => {
    const { keywords, effects } = parseEffects(
      'If your Leader has the <Slash> attribute, this Character gains [Rush: Character].\n' +
        '(This card can attack Characters on the turn in which it is played.)\n' +
        "[On Play] Rest up to 2 of your opponent's Characters with a cost of 2 or less.",
    )
    expect(keywords).toEqual([])
    expect(effects).toEqual([
      {
        timing: 'passive',
        text:
          'If your Leader has the <Slash> attribute, this Character gains [Rush: Character].\n' +
          '(This card can attack Characters on the turn in which it is played.)',
      },
      {
        timing: 'onPlay',
        text: "Rest up to 2 of your opponent's Characters with a cost of 2 or less.",
      },
    ])
  })

  it('keeps "Choose one" options with their ability (EB01-052)', () => {
    const { effects } = parseEffects(
      "[On Play] Choose one:\n• Look at all of your opponent's Life cards.\n• Turn all of your Life cards face-down.",
    )
    expect(effects).toEqual([
      {
        timing: 'onPlay',
        text: "Choose one:\n• Look at all of your opponent's Life cards.\n• Turn all of your Life cards face-down.",
      },
    ])
  })

  it('leaves a card name in brackets inside the text and reports unknown leading tags', () => {
    const result = parseEffects(
      '[On Play] If your Leader is [Monkey.D.Luffy], draw 1 card.\n[Mystery Tag] Do something.',
    )
    expect(result.effects).toEqual([
      {
        timing: 'onPlay',
        text: 'If your Leader is [Monkey.D.Luffy], draw 1 card.',
      },
      { timing: 'passive', text: '[Mystery Tag] Do something.' },
    ])
    expect(result.unknownTags).toEqual(['Mystery Tag'])
  })
})

describe('splitAbilities', () => {
  it('splits two abilities glued on one line (EB01-002)', () => {
    expect(
      splitAbilities(
        "[On Play] Give up to 1 rested DON!! card to your Leader.[On Your Opponent's Attack] [Once Per Turn] Draw 1 card.",
      ),
    ).toEqual([
      '[On Play] Give up to 1 rested DON!! card to your Leader.',
      "[On Your Opponent's Attack] [Once Per Turn] Draw 1 card.",
    ])
  })

  it('does not split on a card name after a period', () => {
    expect(splitAbilities('Draw 1 card.[Upper Yard] stays here.')).toEqual([
      'Draw 1 card.[Upper Yard] stays here.',
    ])
  })
})
