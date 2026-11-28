import { describe, expect, it } from 'vitest'

describe('unit setup', () => {
  it('runs a unit test', () => {
    expect([1, 2, 3].map((n) => n * 2)).toEqual([2, 4, 6])
  })
})
