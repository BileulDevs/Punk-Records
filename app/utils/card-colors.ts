import type { COLORS } from '#shared/card-values'

/** Background class of each card color, for the color bars of tiles and filters. */
export const COLOR_CLASSES: Record<(typeof COLORS)[number], string> = {
  Red: 'bg-red-500',
  Green: 'bg-emerald-500',
  Blue: 'bg-sky-500',
  Purple: 'bg-violet-500',
  Black: 'bg-slate-400',
  Yellow: 'bg-yellow-400',
}
