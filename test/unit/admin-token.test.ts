import { describe, expect, it } from 'vitest'
import { isAdminToken } from '../../server/utils/admin-token'

describe('isAdminToken', () => {
  it('accepts the exact token as a Bearer header', () => {
    expect(isAdminToken('Bearer s3cret-token', 's3cret-token')).toBe(true)
  })

  it.each([
    ['no header', undefined],
    ['another token', 'Bearer wrong'],
    ['a prefix of the token', 'Bearer s3cret'],
    ['the token without Bearer', 's3cret-token'],
    ['another scheme', 'Basic s3cret-token'],
  ])('rejects %s', (_, header) => {
    expect(isAdminToken(header, 's3cret-token')).toBe(false)
  })

  it('accepts nothing when no token is configured', () => {
    expect(isAdminToken('Bearer ', '')).toBe(false)
    expect(isAdminToken(undefined, '')).toBe(false)
  })
})
