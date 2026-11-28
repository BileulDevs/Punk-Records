/** Body of every API error: { error: { code, message, details } }. */
export interface ApiErrorBody {
  error: {
    code: ApiErrorCode
    message: string
    /** Invalid parameters for a 400; null otherwise. */
    details: { path: string; message: string }[] | null
  }
}

export type ApiErrorCode =
  | 'BAD_REQUEST'
  | 'NOT_FOUND'
  | 'METHOD_NOT_ALLOWED'
  | 'RATE_LIMITED'
  | 'CLIENT_ERROR'
  | 'INTERNAL_ERROR'
