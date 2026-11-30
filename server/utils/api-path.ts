/** Whether a request path is under /api (the public API and the admin API). */
export function isApiPath(path: string): boolean {
  return /^\/api(\/|\?|$)/.test(path)
}

/** Whether a request path is under /api/admin, which needs the admin token. */
export function isAdminApiPath(path: string): boolean {
  return /^\/api\/admin(\/|\?|$)/.test(path)
}
