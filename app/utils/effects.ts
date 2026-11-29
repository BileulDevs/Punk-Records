import type { Effect, Timing } from '#shared/schemas/card'

/** Tags of an effect as printed on the card (the card data is in English). */
const TIMING_TAGS: Record<Timing, string | null> = {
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
