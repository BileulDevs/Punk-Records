import { Prisma } from '../generated/prisma/client'

/**
 * Awaits a database write and turns the Prisma error codes listed in `errors` into the
 * API error the route chose (P2002: unique key taken, P2025: row missing, P2003: row
 * still referenced). The database then settles concurrent writes that a check made
 * beforehand would miss; any other error is rethrown untouched.
 */
export async function onPrismaError<T>(
  write: PromiseLike<T>,
  errors: Partial<Record<string, () => Error>>,
): Promise<T> {
  try {
    return await write
  } catch (error) {
    const toError =
      error instanceof Prisma.PrismaClientKnownRequestError &&
      errors[error.code]
    throw toError ? toError() : error
  }
}
