import type { COLORS } from '#shared/card-values'

/** Background class of each card color, for color dots, bars and filters. */
export const COLOR_CLASSES: Record<(typeof COLORS)[number], string> = {
  Red: 'bg-op-red',
  Green: 'bg-op-green',
  Blue: 'bg-op-blue',
  Purple: 'bg-op-purple',
  Black: 'bg-op-black',
  Yellow: 'bg-op-yellow',
}

/** French name of each card color. */
export const COLOR_LABELS: Record<(typeof COLORS)[number], string> = {
  Red: 'Rouge',
  Green: 'Vert',
  Blue: 'Bleu',
  Purple: 'Violet',
  Black: 'Noir',
  Yellow: 'Jaune',
}

/** CSS color of each card color, for glows drawn from a card's own colors. */
export const COLOR_VALUES: Record<(typeof COLORS)[number], string> = {
  Red: 'var(--color-op-red)',
  Green: 'var(--color-op-green)',
  Blue: 'var(--color-op-blue)',
  Purple: 'var(--color-op-purple)',
  Black: 'var(--color-op-black)',
  Yellow: 'var(--color-op-yellow)',
}
