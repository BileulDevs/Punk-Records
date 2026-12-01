import type { CardItem } from '#shared/schemas/card'

/** Back of a card, by type: red for Leaders, white for DON!!, blue for the deck. */
export function cardBackUrl(type: CardItem['type']): string {
  if (type === 'Leader') return '/images/backs/leader.webp'
  if (type === 'DON') return '/images/backs/don.webp'
  return '/images/backs/deck.webp'
}

/** Address of a print's image: DON!! images keep their own folder and format. */
export function cardImageUrl(card: Pick<CardItem, 'id' | 'type'>): string {
  return card.type === 'DON'
    ? `/images/don/${card.id}`
    : `/images/cards/${card.id}.png`
}
