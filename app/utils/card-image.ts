import type { CardItem } from '#shared/schemas/card'

/** Back of a card, by type: red for Leaders, white for DON!!, blue for the deck. */
export function cardBackUrl(type: CardItem['type']): string {
  if (type === 'Leader') return '/images/backs/leader.webp'
  if (type === 'DON') return '/images/backs/don.webp'
  return '/images/backs/deck.webp'
}

/**
 * Address of a print's image. The type is null for a banlist card missing from the
 * catalogue. DON!! images keep their own folder.
 */
export function cardImageUrl(card: {
  id: string
  type: CardItem['type'] | null
}): string {
  return card.type === 'DON'
    ? `/images/don/${card.id}`
    : `/images/cards/${card.id}.webp`
}
