import { KEYWORDS } from '#shared/card-values'
import type { Effect, Timing } from '#shared/schemas/card'

/** A piece of effect text: plain words, or a bracketed term printed as a colored box. */
export type EffectSegment = { text: string } | { tag: string; keyword: boolean }

// Bracketed terms boxed inside the text, as on the cards: [Trigger] and the keywords
// ([Blocker], [Rush]…). Other brackets are card names ("[Uta]") and stay text.
const BOXED = ['Trigger', ...KEYWORDS]
const BOXED_PATTERN = new RegExp(
  `\\[(${BOXED.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\]`,
  'g',
)

/** Effect text split around its boxed terms: "with a [Trigger] gain" → text, tag, text. */
export function effectSegments(text: string): EffectSegment[] {
  const segments: EffectSegment[] = []
  let last = 0
  for (const match of text.matchAll(BOXED_PATTERN)) {
    if (match.index > last)
      segments.push({ text: text.slice(last, match.index) })
    const tag = match[1]!
    segments.push({ tag, keyword: tag !== 'Trigger' })
    last = match.index + match[0].length
  }
  if (last < text.length) segments.push({ text: text.slice(last) })
  return segments
}

/** Tags of an effect as printed on the card (the card data is in English). */
export const TIMING_TAGS: Record<Timing, string | null> = {
  passive: null,
  onPlay: 'On Play',
  whenAttacking: 'When Attacking',
  activateMain: 'Activate: Main',
  main: 'Main',
  counter: 'Counter',
  onKO: 'On K.O.',
  endOfYourTurn: 'End of Your Turn',
  onYourOpponentsAttack: "On Your Opponent's Attack",
  onBlock: 'On Block',
  trigger: 'Trigger',
}

export function effectTags(effect: Effect): string[] {
  return [
    effect.don ? `DON!! x${effect.don}` : null,
    effect.turn === 'yours' ? 'Your Turn' : null,
    effect.turn === 'opponents' ? "Opponent's Turn" : null,
    TIMING_TAGS[effect.timing],
    effect.oncePerTurn ? 'Once Per Turn' : null,
  ].filter((tag): tag is string => tag !== null)
}
