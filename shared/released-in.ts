// The sets a print came out in, read from the products of its "obtainedFrom": a print
// belongs to the set of its number (OP17-109_p1 is in OP-17), but it does not always come out
// in it: an alternate art or a reprint can come out in another set (that one is in EB-05), a
// tournament prize in no set at all (ST21-015_p2).

/** Promotion cards: a set of card numbers, not a product, so every print of it is in it. */
export const PROMO_SET = 'P'

/** "[OP01]", "[ST-11]", "[PRB-01]", "[OP14-EB04]" at the end of a product name. */
const SET_CODES = /\[([A-Z]+)-?(\d+)(?:-([A-Z]+)-?(\d+))?\]\s*$/

const setCode = (letters: string, digits: string) =>
  `${letters}-${digits.padStart(2, '0')}`

/**
 * Set codes named at the end of a product: one, or two for a combined booster
 * ("-THE AZURE SEA’S SEVEN- [OP14-EB04]" is OP-14 and EB-04); none for a product that is
 * not a set ("Included in Promotion Pack 2022").
 */
export function productSetCodes(product: string): string[] {
  const match = product.match(SET_CODES)
  if (!match) return []
  const [, letters, digits, letters2, digits2] = match
  return letters2 && digits2
    ? [setCode(letters!, digits!), setCode(letters2, digits2)]
    : [setCode(letters!, digits!)]
}

/** Sets a print came out in, its own set included when named, without duplicates. */
export function releasedIn(obtainedFrom: string[]): string[] {
  return [...new Set(obtainedFrom.flatMap(productSetCodes))]
}
