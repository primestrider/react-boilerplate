import { QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import type { PropsWithChildren } from "react"

import { queryClient } from "./client"

/**
 * Provide the app-wide TanStack Query client.
 *
 * Also renders the Query Devtools toggle in development; the devtools package replaces it with an
 * empty component in production builds, so it adds nothing to the production bundle.
 *
 * @param props.children - The app tree that uses queries.
 */
export function TanstackProvider({ children }: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-left" />
    </QueryClientProvider>
  )
}
