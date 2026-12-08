import { describe, expect, it } from 'vitest'
import { eventLabel } from '../../app/utils/event-label'

describe('eventLabel', () => {
  it('reads the years and season of a championship code', () => {
    expect(eventLabel('CS-2023')).toEqual({ years: '2023', season: null })
    expect(eventLabel('CS-25-26-S1')).toEqual({
      years: '2025-2026',
      season: 1,
    })
    expect(eventLabel('CS-26-27-S2')).toEqual({
      years: '2026-2027',
      season: 2,
    })
  })

  it('shows another code as is', () => {
    expect(eventLabel('WF-2024')).toEqual({ years: 'WF-2024', season: null })
  })
})
