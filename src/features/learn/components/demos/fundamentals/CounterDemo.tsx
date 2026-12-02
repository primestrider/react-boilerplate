import { useState } from "react"

/**
 * A value React does not know about. Changing it never re-renders anything.
 * (Module scope on purpose: React's lint rules forbid reassigning a component's local
 * variables after render, which is exactly the mistake this demo shows.)
 */
const plainValue = { count: 0 }

/**
 * Two counters side by side: one stored in a plain variable and one stored in state.
 * Click the plain one: nothing changes. Then click the state one: the screen re-renders
 * and suddenly shows the plain value too.
 */
export default function CounterDemo() {
  const [stateCount, setStateCount] = useState(0)

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-3 rounded-lg border border-neutral-700 p-4">
          <p className="text-sm text-neutral-400">
            Plain variable: <code className="text-rose-400">count = count + 1</code>
          </p>
          <p className="text-3xl font-bold text-neutral-100 tabular-nums">{plainValue.count}</p>
          <button
            type="button"
            onClick={() => {
              plainValue.count += 1
            }}
            className="rounded-lg border border-neutral-600 px-3 py-1.5 text-sm hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            Add one (plain)
          </button>
        </div>

        <div className="space-y-3 rounded-lg border border-neutral-700 p-4">
          <p className="text-sm text-neutral-400">
            State: <code className="text-emerald-400">setCount(c =&gt; c + 1)</code>
          </p>
          <p className="text-3xl font-bold text-emerald-400 tabular-nums" aria-live="polite">
            {stateCount}
          </p>
          <button
            type="button"
            onClick={() => setStateCount((count) => count + 1)}
            className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            Add one (state)
          </button>
        </div>
      </div>
      <p className="text-sm text-neutral-400">
        Click &quot;Add one (plain)&quot; three times. Nothing happens on screen. Now click
        &quot;Add one (state)&quot; once: React re-renders and the plain number jumps to the value
        it secretly had.
      </p>
    </div>
  )
}
