import { useEffect, useState } from "react"

const CITIES = [
  "Jakarta",
  "Bandung",
  "Surabaya",
  "Yogyakarta",
  "Semarang",
  "Medan",
  "Makassar",
  "Denpasar",
  "Malang",
  "Bogor",
]

/**
 * Return `value`, but only after it stopped changing for `delay` milliseconds.
 *
 * @param value - The fast-changing value (e.g. input text).
 * @param delay - Quiet time in milliseconds.
 * @returns The debounced value.
 */
function useDebounce<T>(value: T, delay: number) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timeoutId = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timeoutId)
  }, [value, delay])

  return debounced
}

/**
 * A city search that "calls the server" only when the user pauses typing.
 * The counter shows how many requests a non-debounced search would have sent.
 */
export default function DebouncedSearchDemo() {
  const [query, setQuery] = useState("")
  const [keystrokes, setKeystrokes] = useState(0)
  const [requests, setRequests] = useState(0)
  const debouncedQuery = useDebounce(query, 500)

  const [lastSearched, setLastSearched] = useState("")

  // Pretend each new debounced value is one request to the server. Adjusting state while
  // rendering (guarded by a comparison) avoids an extra effect and an extra render.
  if (debouncedQuery !== lastSearched) {
    setLastSearched(debouncedQuery)
    if (debouncedQuery) setRequests((count) => count + 1)
  }

  const results = debouncedQuery
    ? CITIES.filter((city) => city.toLowerCase().includes(debouncedQuery.toLowerCase()))
    : []

  return (
    <div className="space-y-3">
      <label className="flex flex-col gap-1 text-sm text-neutral-400">
        Search a city
        <input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setKeystrokes((count) => count + 1)
          }}
          placeholder="e.g. ban"
          className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-neutral-100 focus-visible:border-sky-500 focus-visible:outline-none"
        />
      </label>
      <p className="text-sm text-neutral-400" aria-live="polite">
        Keystrokes: <span className="text-rose-400 tabular-nums">{keystrokes}</span>, requests sent:{" "}
        <span className="text-emerald-400 tabular-nums">{requests}</span>
      </p>
      <ul className="list-disc pl-5 text-sm">
        {results.map((city) => (
          <li key={city}>{city}</li>
        ))}
      </ul>
    </div>
  )
}
