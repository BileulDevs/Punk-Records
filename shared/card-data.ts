// Database row of a card, shared by the import script and the admin API.
import type { CardInput } from './schemas/card.ts'
import { releasedIn } from './released-in.ts'
import { searchKey } from './search.ts'

export type CardData = Omit<CardInput, 'set' | 'events'> & {
  id: string
  setId: number
  searchName: string
  releasedIn: string[]
}

/** Official print id: "OP01-001" for the base print, "OP01-001_p1" for a variant. */
export function cardId(card: Pick<CardInput, 'code' | 'artVariant'>): string {
  return card.artVariant ? `${card.code}_${card.artVariant}` : card.code
}

/**
 * Database row for a card: the set code becomes a relation to the set row, plus the search
 * key and the other sets it came out in (sorted, as the migration backfill writes them).
 */
export function toCardData(card: CardInput, setId: number): CardData {
  // The events are a relation, linked once every card is in (scripts/import.ts).
  const { set: _set, events: _events, ...fields } = card
  return {
    id: cardId(card),
    ...fields,
    setId,
    searchName: searchKey(card.name),
    releasedIn: releasedIn(card.obtainedFrom, card.set).sort(),
  }
}
