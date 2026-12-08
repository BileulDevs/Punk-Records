import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { z } from 'zod'
import { eventState } from '#shared/event-state'
import { EventCodeSchema, type EventResponse } from '#shared/schemas/card'
import type { H3Event } from 'h3'

const EVENT_SELECT = {
  code: true,
  name: true,
  startDate: true,
  endDate: true,
  location: true,
  _count: { select: { cards: true } },
} as const

const day = (date: Date | null): string | null =>
  date?.toISOString().slice(0, 10) ?? null

/** Address of the poster of an event (npm run set-images), or null when not on disk. */
function eventImage(code: string): string | null {
  const dir = resolve(useRuntimeConfig().eventImagesDir)
  return existsSync(join(dir, `${code}.webp`))
    ? `/images/events/${code}.webp`
    : null
}

function toEventResponse(row: {
  code: string
  name: string
  startDate: Date | null
  endDate: Date | null
  location: string | null
  _count: { cards: number }
}): EventResponse {
  const startDate = day(row.startDate)
  const endDate = day(row.endDate)
  return {
    code: row.code,
    name: row.name,
    startDate,
    endDate,
    state: eventState(startDate, endDate, day(new Date())!),
    location: row.location,
    cardCount: row._count.cards,
    image: eventImage(row.code),
  }
}

/** Every event, by code: oldest season first. */
export async function listEvents(): Promise<EventResponse[]> {
  const rows = await prisma.event.findMany({
    select: EVENT_SELECT,
    orderBy: { code: 'asc' },
  })
  return rows.map(toEventResponse)
}

/** The event named by the :code route parameter (400 if malformed), or a 404. */
export async function getEventOr404(event: H3Event): Promise<EventResponse> {
  const { code } = await getValidatedRouterParams(
    event,
    z.object({ code: EventCodeSchema }).parse,
  )
  const row = await prisma.event.findUnique({
    where: { code },
    select: EVENT_SELECT,
  })
  if (!row) {
    throw createError({ statusCode: 404, message: `Event ${code} not found` })
  }
  return toEventResponse(row)
}
