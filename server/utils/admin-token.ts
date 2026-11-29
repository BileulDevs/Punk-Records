import { createHash, timingSafeEqual } from 'node:crypto'

const digest = (text: string) => createHash('sha256').update(text).digest()

/**
 * Whether an Authorization header carries the admin token ("Bearer <token>"). Compared in
 * constant time on SHA-256 digests, so neither the content nor the length of the token
 * leaks through the response time. An empty expected token accepts nothing.
 */
export function isAdminToken(
  authorization: string | undefined,
  expected: string,
): boolean {
  const token = /^Bearer (.+)$/.exec(authorization ?? '')?.[1] ?? ''
  const match = timingSafeEqual(digest(token), digest(expected))
  return expected !== '' && match
}
