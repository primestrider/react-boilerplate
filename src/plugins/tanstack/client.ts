import { QueryClient } from "@tanstack/react-query"

import type { ApiError } from "@/shared/models/api"

/** How many times a failed query is retried at most. */
const MAX_QUERY_RETRIES = 1

/**
 * Retry policy for queries: retry only failures that may succeed on a second try.
 *
 * Retried: no HTTP status (network error, timeout, or a non-HTTP error), 408, 429, and 5xx.
 * Not retried: other 4xx (401, 403, 404, 422, ...), because the same request fails again.
 *
 * @param failureCount - Failures so far for this query, starting at 0.
 * @param error - The rejected error, normalized by the axios interceptor.
 * @returns `true` to retry the query.
 */
export function shouldRetryQuery(failureCount: number, error: ApiError): boolean {
  if (failureCount >= MAX_QUERY_RETRIES) return false

  const { status } = error
  return status === undefined || status === 408 || status === 429 || status >= 500
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60, // 1 min
      retry: shouldRetryQuery,
      refetchOnWindowFocus: false,
    },
  },
})
