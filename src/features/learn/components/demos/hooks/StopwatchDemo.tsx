import { useEffect, useState } from "react"

/** Intervals started while the cleanup is "forgotten", so the demo can still stop them on unmount. */
const leakedIntervals = new Set<ReturnType<typeof setInterval>>()

/**
 * A stopwatch: the effect starts an interval while running and its cleanup stops it.
 * Toggle "Forget the cleanup" to see what a missing cleanup does: pausing no longer stops
 * the old interval, and every start adds another one, so time runs faster and faster.
 */
export default function StopwatchDemo() {
  const [isRunning, setIsRunning] = useState(false)
  const [withCleanup, setWithCleanup] = useState(true)
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    if (!isRunning) return

    const intervalId = setInterval(() => setSeconds((value) => value + 1), 1000)

    // Returning no cleanup is the bug this demo lets you try. The demo tracks the leaked
    // intervals only so it can stop them when it unmounts; real leaks are not tracked.
    if (!withCleanup) {
      leakedIntervals.add(intervalId)
      return
    }
    return () => clearInterval(intervalId)
  }, [isRunning, withCleanup])

  // Stop every leaked interval when the demo unmounts (page change or "Reset demo").
  useEffect(
    () => () => {
      leakedIntervals.forEach((intervalId) => clearInterval(intervalId))
      leakedIntervals.clear()
    },
    [],
  )

  return (
    <div className="space-y-4">
      <p className="text-4xl font-bold text-neutral-50 tabular-nums">{seconds}s</p>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setIsRunning((value) => !value)}
          className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          {isRunning ? "Pause" : "Start"}
        </button>
        <button
          type="button"
          onClick={() => setSeconds(0)}
          className="rounded-lg border border-neutral-600 px-3 py-1.5 text-sm hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          Reset time
        </button>
        <label className="flex items-center gap-2 text-sm text-neutral-300">
          <input
            type="checkbox"
            checked={!withCleanup}
            onChange={(event) => setWithCleanup(!event.target.checked)}
            className="size-4 accent-rose-500"
          />
          Forget the cleanup (bug)
        </label>
      </div>
      <p className="text-sm text-neutral-400">
        With the bug on, press Start and Pause a few times. The clock keeps going and speeds up. Use
        &quot;Reset demo&quot; above to clean up.
      </p>
    </div>
  )
}
