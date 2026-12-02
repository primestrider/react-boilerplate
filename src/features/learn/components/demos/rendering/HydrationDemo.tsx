import { useState } from "react"

/**
 * Simulates hydration: the server HTML is visible but inert; after "hydrating",
 * the same markup gets its event handlers and state.
 */
export default function HydrationDemo() {
  const [isHydrated, setIsHydrated] = useState(false)
  const [likes, setLikes] = useState(12)
  const [deadClicks, setDeadClicks] = useState(0)

  /** Before hydration a click goes nowhere; we only count it to make that visible. */
  const handleClick = () => {
    if (!isHydrated) {
      setDeadClicks((count) => count + 1)
      return
    }
    setLikes((count) => count + 1)
  }

  return (
    <div className="space-y-4">
      <div className="space-y-3 rounded-lg border border-neutral-700 p-4">
        <p className="text-xs text-neutral-400">
          {isHydrated ? "Hydrated: React is in control" : "Server HTML: looks ready, is not"}
        </p>
        <p className="font-semibold text-neutral-100">How we cut our build time in half</p>
        <button
          type="button"
          onClick={handleClick}
          className="rounded-lg border border-neutral-600 px-3 py-1.5 text-sm hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          Like ({likes})
        </button>
      </div>

      <p className="text-sm text-neutral-400" aria-live="polite">
        {isHydrated
          ? "Clicks now update state, because React attached the event handlers."
          : `Clicks that did nothing: ${deadClicks}. The JavaScript has not arrived yet.`}
      </p>

      <button
        type="button"
        onClick={() => setIsHydrated((value) => !value)}
        className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-sky-400"
      >
        {isHydrated ? "Back to server HTML" : "Hydrate"}
      </button>
    </div>
  )
}
