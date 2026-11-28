// Split a card's official effect text into keywords and structured effects.
// One effect per ability; ability tags are only read at the start of an ability,
// so a card name in brackets inside the text ("[Monkey.D.Luffy]") stays in the text.

export type Timing =
  | 'passive'
  | 'onPlay'
  | 'whenAttacking'
  | 'activateMain'
  | 'main'
  | 'counter'
  | 'onKO'
  | 'endOfYourTurn'
  | 'onYourOpponentsAttack'
  | 'onBlock'
  | 'trigger'

export interface Effect {
  /** "passive" when the ability has no trigger tag (continuous effect, or a trigger written in prose). */
  timing: Timing
  /** [DON!! xN] */
  don?: number
  /** [Your Turn] / [Opponent's Turn] */
  turn?: 'yours' | 'opponents'
  /** [Once Per Turn] */
  oncePerTurn?: true
  text: string
}

export interface ParsedEffects {
  keywords: string[]
  effects: Effect[]
  /** Bracket tags found at the start of an ability but not known yet (reported in the parse log). */
  unknownTags: string[]
}

const TIMINGS: Record<string, Timing> = {
  'On Play': 'onPlay',
  'When Attacking': 'whenAttacking',
  'Activate: Main': 'activateMain',
  Main: 'main',
  Counter: 'counter',
  'On K.O.': 'onKO',
  'End of Your Turn': 'endOfYourTurn',
  "On Your Opponent's Attack": 'onYourOpponentsAttack',
  'On Block': 'onBlock',
  Trigger: 'trigger',
}

const KEYWORDS = new Set([
  'Blocker',
  'Rush',
  'Rush: Character',
  'Double Attack',
  'Banish',
  'Unblockable',
])

const TURNS: Record<string, 'yours' | 'opponents'> = {
  'Your Turn': 'yours',
  "Opponent's Turn": 'opponents',
}

const DON_TAG = /^DON!! x(\d+)$/

function isAbilityTag(tag: string): boolean {
  return (
    tag in TIMINGS ||
    tag in TURNS ||
    KEYWORDS.has(tag) ||
    tag === 'Once Per Turn' ||
    DON_TAG.test(tag)
  )
}

/**
 * One ability per entry. The official text sometimes glues two abilities on one line
 * ("…your Characters.[On Your Opponent's Attack] …"), so a known tag right after a "."
 * or a ")" also starts a new ability. "•" and "(" lines continue the previous ability.
 */
export function splitAbilities(effectText: string): string[] {
  const unglued = effectText.replace(
    /([.)])\s*(?=\[([^\]]+)\])/g,
    (match, end: string, tag: string) =>
      isAbilityTag(tag) ? `${end}\n` : match,
  )
  const abilities: string[] = []
  for (const line of unglued.split('\n').map((l) => l.trim())) {
    if (!line) continue
    // "•" options and "(reminder text)" of a granted keyword continue the previous ability.
    if (/^[•(]/.test(line) && abilities.length > 0) {
      abilities[abilities.length - 1] += `\n${line}`
    } else {
      abilities.push(line)
    }
  }
  return abilities
}

export function parseEffects(effectText: string | null): ParsedEffects {
  const keywords: string[] = []
  const effects: Effect[] = []
  const unknownTags: string[] = []

  for (const ability of splitAbilities(effectText ?? '')) {
    let rest = ability
    let timing: Timing = 'passive'
    let don: number | undefined
    let turn: Effect['turn']
    let oncePerTurn = false

    for (
      let tag = /^\[([^\]]+)\]\s*/.exec(rest);
      tag;
      tag = /^\[([^\]]+)\]\s*/.exec(rest)
    ) {
      const name = tag[1]!
      if (!isAbilityTag(name)) {
        unknownTags.push(name)
        break
      }
      rest = rest.slice(tag[0].length)
      const donCount = DON_TAG.exec(name)?.[1]
      if (KEYWORDS.has(name)) {
        keywords.push(name)
        // Drop the reminder text: "[Blocker] (After your opponent declares an attack, …)"
        rest = rest.replace(/^\([^)]*\)\s*/, '')
      } else if (name in TIMINGS) timing = TIMINGS[name]!
      else if (name in TURNS) turn = TURNS[name]
      else if (name === 'Once Per Turn') oncePerTurn = true
      else if (donCount) don = Number(donCount)
    }

    const text = rest.trim()
    if (!text) continue
    effects.push({
      timing,
      ...(don !== undefined && { don }),
      ...(turn && { turn }),
      ...(oncePerTurn && { oncePerTurn: true as const }),
      text,
    })
  }

  return { keywords: [...new Set(keywords)], effects, unknownTags }
}
