import { useState } from "react"

/** One moment in a page load. */
type Step = {
  /** Time label, illustrative only. */
  at: string
  /** What happens technically. */
  event: string
  /** What the user sees at this moment. */
  sees: "blank" | "shell" | "content" | "interactive"
}

/** The two strategies compared. */
type Strategy = "csr" | "ssr"

const STEPS: Record<Strategy, Step[]> = {
  csr: [
    { at: "0 ms", event: "Browser requests the page", sees: "blank" },
    { at: "100 ms", event: "Server sends an almost empty index.html", sees: "blank" },
    { at: "400 ms", event: "Browser downloads and runs the JavaScript bundle", sees: "blank" },
    { at: "500 ms", event: "React renders the app shell and starts fetching data", sees: "shell" },
    { at: "900 ms", event: "Data arrives, React renders the products", sees: "interactive" },
  ],
  ssr: [
    { at: "0 ms", event: "Browser requests the page", sees: "blank" },
    { at: "300 ms", event: "Server fetches data and renders React to full HTML", sees: "blank" },
    { at: "350 ms", event: "Browser paints the HTML: content is visible", sees: "content" },
    { at: "650 ms", event: "JavaScript downloads in the background", sees: "content" },
    { at: "750 ms", event: "React hydrates: buttons start working", sees: "interactive" },
  ],
}

const PRODUCTS = ["Trail shoes $89", "Rain jacket $120", "Wool socks $15"]

/** Render what the user sees at a given step. */
function Screen({ sees }: { sees: Step["sees"] }) {
  if (sees === "blank") {
    return <p className="text-neutral-500">Nothing yet. The screen is empty.</p>
  }
  if (sees === "shell") {
    return (
      <div className="space-y-2">
        <p className="font-semibold text-neutral-100">Shop</p>
        <p className="text-neutral-400">Loading products...</p>
      </div>
    )
  }
  return (
    <div className="space-y-2">
      <p className="font-semibold text-neutral-100">Shop</p>
      <ul className="space-y-1">
        {PRODUCTS.map((product) => (
          <li key={product} className="flex items-center justify-between gap-2">
            <span>{product}</span>
            <span
              className={`rounded px-2 py-0.5 text-xs ${
                sees === "interactive" ? "bg-sky-600 text-white" : "bg-neutral-700 text-neutral-400"
              }`}
            >
              {sees === "interactive" ? "Add (works)" : "Add (not yet)"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Step through a page load for client-side rendering and for server-side rendering,
 * and compare what the user sees at each moment. Timings are illustrative, not measured.
 */
export default function LoadTimelineDemo() {
  const [strategy, setStrategy] = useState<Strategy>("csr")
  const [stepIndex, setStepIndex] = useState(0)
  const steps = STEPS[strategy]
  const step = steps[Math.min(stepIndex, steps.length - 1)]

  /** Switch strategy and start from the first step. */
  const chooseStrategy = (next: Strategy) => {
    setStrategy(next)
    setStepIndex(0)
  }

  if (!step) return null

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(["csr", "ssr"] as const).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={strategy === item}
            onClick={() => chooseStrategy(item)}
            className={`rounded-lg px-3 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-sky-400 ${
              strategy === item
                ? "bg-sky-600 font-medium text-white"
                : "border border-neutral-600 hover:bg-neutral-800"
            }`}
          >
            {item === "csr" ? "Client-side rendering" : "Server-side rendering"}
          </button>
        ))}
      </div>

      <ol className="space-y-1 text-sm">
        {steps.map((item, index) => (
          <li
            key={item.event}
            className={index <= stepIndex ? "text-neutral-100" : "text-neutral-500"}
            aria-current={index === stepIndex ? "step" : undefined}
          >
            <span className="inline-block w-16 tabular-nums text-neutral-400">{item.at}</span>
            {item.event}
          </li>
        ))}
      </ol>

      <div className="rounded-lg border border-neutral-700 p-4 text-sm" aria-live="polite">
        <p className="mb-2 text-xs text-neutral-400">What the user sees at {step.at}</p>
        <Screen sees={step.sees} />
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setStepIndex((index) => Math.max(0, index - 1))}
          disabled={stepIndex === 0}
          className="rounded-lg border border-neutral-600 px-3 py-1.5 text-sm hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400 disabled:opacity-40"
        >
          Previous step
        </button>
        <button
          type="button"
          onClick={() => setStepIndex((index) => Math.min(steps.length - 1, index + 1))}
          disabled={stepIndex === steps.length - 1}
          className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-sky-400 disabled:opacity-40"
        >
          Next step
        </button>
      </div>
      <p className="text-xs text-neutral-500">Timings are made up to show the order of events.</p>
    </div>
  )
}
