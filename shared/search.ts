/**
 * Key for searching card names: lower case, no accents, apostrophes dropped, other
 * punctuation as single spaces. "Eustass\"Captain\"Kid" → "eustass captain kid",
 * "Can't" → "cant", "Pokémon" → "pokemon".
 */
export function searchKey(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}
