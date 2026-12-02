import "@tanstack/react-query"

import type { ApiError } from "@/shared/models/api"

/**
 * Type every query and mutation error as {@link ApiError}, the shape the axios response
 * interceptor rejects with, so `error.status` is typed in `useQuery` / `useMutation` without casts.
 *
 * @see https://tanstack.com/query/latest/docs/framework/react/typescript#registering-a-global-error
 */
declare module "@tanstack/react-query" {
  interface Register {
    defaultError: ApiError
  }
}
