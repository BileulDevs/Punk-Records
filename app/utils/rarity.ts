/** Rarity as shown on the site: "R", or "R / Manga" for a print with manga art. */
export function rarityLabel(card: { rarity: string; manga: boolean }): string {
  return card.manga ? `${card.rarity} / Manga` : card.rarity
}
