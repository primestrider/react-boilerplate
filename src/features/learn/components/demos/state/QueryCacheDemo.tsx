import { queryOptions, useQuery } from "@tanstack/react-query"
import { useState } from "react"

/** A user profile returned by the fake API. */
type DemoUser = { id: number; name: string; city: string; fetchedAt: string }

const USERS: Omit<DemoUser, "fetchedAt">[] = [
  { id: 1, name: "Rina Wijaya", city: "Bandung" },
  { id: 2, name: "Budi Santoso", city: "Surabaya" },
  { id: 3, name: "Citra Lestari", city: "Denpasar" },
]

/**
 * Fake API call: answers after 1 s with the time of the "request".
 *
 * @param id - The user id.
 * @returns The user.
 */
async function fetchDemoUser(id: number): Promise<DemoUser> {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  const user = USERS.find((item) => item.id === id)
  if (!user) throw new Error(`User ${id} not found`)
  return { ...user, fetchedAt: new Date().toLocaleTimeString() }
}

/** Query factory, the same pattern as `src/features/example/services/queries.ts`. */
const demoUserQueries = {
  all: () => ["learn-demo", "users"] as const,
  detail: (id: number) =>
    queryOptions({
      queryKey: [...demoUserQueries.all(), id],
      queryFn: () => fetchDemoUser(id),
      staleTime: 30_000,
    }),
}

/**
 * Switch between users. The first visit to each user waits 1 s; going back is instant
 * because TanStack Query serves the cached data (fresh for 30 s, then refetched in the background).
 */
export default function QueryCacheDemo() {
  const [userId, setUserId] = useState(1)
  const { data, isPending, isError, error, isFetching } = useQuery(demoUserQueries.detail(userId))

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {USERS.map((user) => (
          <button
            key={user.id}
            type="button"
            aria-pressed={userId === user.id}
            onClick={() => setUserId(user.id)}
            className={`rounded-lg px-3 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-sky-400 ${
              userId === user.id
                ? "bg-sky-600 font-medium text-white"
                : "border border-neutral-600 hover:bg-neutral-800"
            }`}
          >
            User {user.id}
          </button>
        ))}
      </div>

      <div className="min-h-24 rounded-lg border border-neutral-700 p-4 text-sm" aria-live="polite">
        {isPending && <p className="text-neutral-400">Loading user {userId} from the server...</p>}
        {isError && <p className="text-rose-400">{error.message}</p>}
        {data && (
          <dl className="grid grid-cols-[6rem_minmax(0,1fr)] gap-1">
            <dt className="text-neutral-400">Name</dt>
            <dd>{data.name}</dd>
            <dt className="text-neutral-400">City</dt>
            <dd>{data.city}</dd>
            <dt className="text-neutral-400">Fetched at</dt>
            <dd className="tabular-nums">
              {data.fetchedAt}{" "}
              {isFetching && <span className="text-neutral-500">(refreshing)</span>}
            </dd>
          </dl>
        )}
      </div>
    </div>
  )
}
