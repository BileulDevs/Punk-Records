/** Rarity as shown on the site: "R", or "R / Manga" for a print with manga art. */
export function rarityLabel(card: { rarity: string; manga: boolean }): string {
  return card.manga ? `${card.rarity} / Manga` : card.rarity
}

/**
 * Whether the language of a print is shown: when not English, and on every TR, which come
 * out in several languages (data/foreign-prints.json), so the English ones read "EN" too.
 */
export function showsLanguage(card: {
  language: string
  rarity: string
}): boolean {
  return card.language !== 'EN' || card.rarity === 'TR'
}
