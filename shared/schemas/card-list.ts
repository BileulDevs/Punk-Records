// Query and response of GET /api/cards: pagination, filters and sort.
import { z } from 'zod'
import {
  ArtVariantSchema,
  ATTRIBUTES,
  CARD_TYPES,
  type CardItem,
  COLORS,
  RARITIES,
} from './card'
import { searchKey } from '../search'

export const MAX_LIMIT = 100

/** Query of a paginated list: ?page=1&limit=20, at most MAX_LIMIT per page. */
export const PaginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(MAX_LIMIT).default(20),
})

export const SORT_FIELDS = ['id', 'name', 'cost', 'power', 'set'] as const

/** "a,b" or a repeated parameter (?a=1&a=2) as a non-empty list. */
const list = <T extends z.ZodType>(item: T) =>
  z.preprocess(
    (value) =>
      value === undefined
        ? undefined
        : [value]
            .flat()
            .flatMap((v) => String(v).split(','))
            .map((v) => v.trim())
            .filter(Boolean),
    z.array(item).min(1).optional(),
  )

const bound = z.coerce.number().int().min(0).optional()

export const CardListQuerySchema = PaginationSchema.extend({
  /** Search in the name, ignoring case, accents and punctuation. */
  q: z
    .string()
    .max(100)
    .transform(searchKey)
    .pipe(z.string().min(1, 'expected letters or digits to search for'))
    .optional(),
  set: list(
    z
      .string()
      .regex(/^([A-Z]+-\d{2}|P)$/, 'expected a set code like OP-01 or P'),
  ),
  type: list(z.enum(CARD_TYPES)),
  rarity: list(z.enum(RARITIES)),
  color: list(z.enum(COLORS)),
  attribute: list(z.enum(ATTRIBUTES)),
  trait: list(z.string().min(1)),
  costMin: bound,
  costMax: bound,
  powerMin: bound,
  powerMax: bound,
  /** "none": base prints only; "p1", "r1"…: that variant only. */
  variant: z.union([z.literal('none'), ArtVariantSchema]).optional(),
  sort: z.enum(SORT_FIELDS).default('id'),
  order: z.enum(['asc', 'desc']).default('asc'),
}).superRefine((query, ctx) => {
  for (const field of ['cost', 'power'] as const) {
    const min = query[`${field}Min`]
    const max = query[`${field}Max`]
    if (min !== undefined && max !== undefined && min > max) {
      ctx.addIssue({
        code: 'custom',
        path: [`${field}Min`],
        message: `${field}Min must not exceed ${field}Max`,
      })
    }
  }
})

export type CardListQuery = z.infer<typeof CardListQuerySchema>

/** GET /api/cards: one page of prints. */
export interface CardListResponse {
  data: CardItem[]
  meta: { page: number; limit: number; total: number }
}
