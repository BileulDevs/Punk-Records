import type { ATTRIBUTES } from '#shared/card-values'

/** Icon of a card attribute as printed on the cards (public/images/attributes/). */
export function attributeIcon(attribute: (typeof ATTRIBUTES)[number]): string {
  // "?" is printed on a few cards (Imu, Saint Gunko): not a file name.
  const name = attribute === '?' ? 'unknown' : attribute.toLowerCase()
  return `/images/attributes/${name}.webp`
}
