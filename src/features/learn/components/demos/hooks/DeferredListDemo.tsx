import { memo, useDeferredValue, useState } from "react"

const ITEMS = Array.from({ length: 200 }, (_, index) => `Product ${index + 1}`)

/**
 * Burn CPU on purpose to imitate an expensive row (charts, big tables, rich text).
 *
 * @param milliseconds - How long to block.
 */
function blockFor(milliseconds: number) {
  const end = performance.now() + milliseconds
  while (performance.now() < end) {
    // Intentionally empty: simulate slow rendering.
  }
}

/**
 * A deliberately slow list. `memo` is used on purpose in this teaching demo: it lets React
 * skip the slow list while the deferred text is still the old value.
 */
const SlowList = memo(function SlowList({ query }: { query: string }) {
  blockFor(60)
  const visible = ITEMS.filter((item) => item.toLowerCase().includes(query.toLowerCase()))

  return (
    <ul className="h-32 overflow-y-auto rounded-lg border border-neutral-700 p-2 text-sm">
      {visible.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
})

/**
 * Type fast in each mode. Without deferring, every keystroke waits for the slow list.
 * With `useDeferredValue`, the input updates instantly and the list catches up.
 */
export default function DeferredListDemo() {
  const [query, setQuery] = useState("")
  const [useDeferred, setUseDeferred] = useState(true)
  const deferredQuery = useDeferredValue(query)
  const listQuery = useDeferred ? deferredQuery : query
  const isStale = useDeferred && query !== deferredQuery

  return (
    <div className="space-y-3">
      <label className="flex items-center gap-2 text-sm text-neutral-300">
        <input
          type="checkbox"
          checked={useDeferred}
          onChange={(event) => setUseDeferred(event.target.checked)}
          className="size-4 accent-sky-500"
        />
        Use <code className="text-sky-300">useDeferredValue</code>
      </label>
      <label className="flex flex-col gap-1 text-sm text-neutral-400">
        Filter products (type quickly)
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-neutral-100 focus-visible:border-sky-500 focus-visible:outline-none"
        />
      </label>
      <div className={isStale ? "opacity-50" : ""}>
        <SlowList query={listQuery} />
      </div>
    </div>
  )
}
