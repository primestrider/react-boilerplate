/**
 * Normalized error rejected by the axios response interceptor.
 *
 * Extends `Error`, so it keeps a stack trace and works with `instanceof`, error trackers and
 * TanStack Query. The original `AxiosError` is kept as `cause`.
 */
export class ApiError extends Error {
  /** HTTP status, or `undefined` for network errors, timeouts and request setup errors. */
  readonly status: number | undefined
  /** Response body sent by the server, if any. */
  readonly data: unknown

  /**
   * @param message - Human-readable error message.
   * @param options - HTTP status, response body, and the underlying error.
   */
  constructor(message: string, options: { status?: number; data?: unknown; cause?: unknown } = {}) {
    super(message, { cause: options.cause })
    this.name = "ApiError"
    this.status = options.status
    this.data = options.data
  }
}

export type ApiResponse<ResponseData = null> = {
  status: boolean
  message: string
  data: ResponseData | null
}

export type PaginationRequest = {
  page: number
  limit: number
  search?: string
}

export type PaginationResponse = {
  page: number
  limit: number
  total: number
  total_page: number
}
