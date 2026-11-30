// Closed lists of card values, without Zod so pages can import them cheaply.
// They come from the official card list (scraped 2026-11-28); extend them when a new set
// brings a new value.
/** "DON" is a DON!! card: entered by hand (data/don-cards.json), no stats and no effect. */
export const CARD_TYPES = [
  'Leader',
  'Character',
  'Event',
  'Stage',
  'DON',
] as const

/**
 * Print id: card number ("OP01-001", "P-001", or "OP17-DON01" for a DON!! card) and an
 * optional variant suffix ("_p1", "_r1"). Also the file name of a card image.
 */
export const PRINT_ID = /^[A-Z]+\d*-(\d{3}|DON\d{2})(_[pr]\d+)?$/

/** Versions of a DON!! card, used as its rarity; extend the list for a new version. */
export const DON_RARITIES = [
  'STANDARD',
  'GOLD',
  'FOIL',
  'DIAMOND',
  'PROMO',
] as const

/** Language of a print: the official English list, or a Japanese or Chinese DON!! print. */
export const LANGUAGES = ['EN', 'JP', 'CN'] as const

/** How DON!! cards show their type on the site. */
export const TYPE_LABELS: Record<(typeof CARD_TYPES)[number], string> = {
  Leader: 'Leader',
  Character: 'Character',
  Event: 'Event',
  Stage: 'Stage',
  DON: 'DON!!',
}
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
export const SORT_FIELDS = [
  'id',
  'release',
  'name',
  'cost',
  'power',
  'set',
] as const

/** Default order of a card list: by set release date, then by number. */
export const DEFAULT_SORT = 'release' satisfies (typeof SORT_FIELDS)[number]

/** Most prints per page of a list. */
export const MAX_LIMIT = 100
