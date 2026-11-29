// Closed lists of card values, without Zod so pages can import them cheaply.
// They come from the official card list (scraped 2026-11-28); extend them when a new set
// brings a new value.
export const CARD_TYPES = ['Leader', 'Character', 'Event', 'Stage'] as const
export const COLORS = [
  'Red',
  'Green',
  'Blue',
  'Purple',
  'Black',
  'Yellow',
] as const
export const RARITIES = [
  'L',
  'C',
  'UC',
  'R',
  'SR',
  'SEC',
  'P',
  'SP CARD',
  'TR',
] as const
/** "?" is printed on a few cards (Imu, Saint Gunko). */
export const ATTRIBUTES = [
  'Slash',
  'Strike',
  'Special',
  'Wisdom',
  'Ranged',
  '?',
] as const
export const KEYWORDS = [
  'Blocker',
  'Rush',
  'Rush: Character',
  'Double Attack',
  'Banish',
  'Unblockable',
] as const
export const TIMINGS = [
  'passive',
  'onPlay',
  'whenAttacking',
  'activateMain',
  'main',
  'counter',
  'onKO',
  'endOfYourTurn',
  'onYourOpponentsAttack',
  'onBlock',
  'trigger',
] as const
export const SOURCES = ['SCRAPED', 'MANUAL'] as const

/** Fields GET /api/cards can sort on. */
export const SORT_FIELDS = ['id', 'name', 'cost', 'power', 'set'] as const

/** Most prints per page of a list. */
export const MAX_LIMIT = 100
