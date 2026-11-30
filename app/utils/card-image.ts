import type { CardItem } from '#shared/schemas/card'

/** Address of a print's image: DON!! images keep their own folder and format. */
export function cardImageUrl(card: Pick<CardItem, 'id' | 'type'>): string {
  return card.type === 'DON'
    ? `/images/don/${card.id}`
    : `/images/cards/${card.id}.png`
}
