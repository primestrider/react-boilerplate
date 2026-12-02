import { Component, type ReactNode, Suspense, lazy, useState } from "react"

type BoundaryProps = { children: ReactNode; onReset: () => void }
type BoundaryState = { error: Error | null }

/** A small error boundary with a "Try again" button. Error boundaries are class components. */
class WidgetErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { error: null }

  /** Store the error so the next render shows the fallback. */
  static getDerivedStateFromError(error: Error): BoundaryState {
    return { error }
  }

  /** Show the fallback after an error, otherwise the children. */
  render() {
    if (this.state.error) {
      return (
        <div role="alert" className="space-y-2 rounded-lg border border-rose-900 p-4 text-sm">
          <p className="text-rose-400">The weather widget crashed: {this.state.error.message}</p>
          <button
            type="button"
            onClick={() => {
              this.setState({ error: null })
              this.props.onReset()
            }}
            className="rounded-lg border border-neutral-600 px-3 py-1.5 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            Try again
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

/** A widget that throws during render when `broken` is true. */
function WeatherWidget({ broken }: { broken: boolean }) {
  if (broken) throw new Error("API returned an unexpected shape")
  return <p className="text-sm">Jakarta: 31 C, scattered clouds.</p>
}

/** Lazily loaded panel with an artificial delay, so the Suspense fallback is visible. */
const LazyStatsPanel = lazy(
  () =>
    new Promise<typeof import("./LazyStatsPanel")>((resolve) => {
      setTimeout(() => resolve(import("./LazyStatsPanel")), 1200)
    }),
)

/**
 * Two parts: a widget you can crash (caught by a local error boundary while the rest of
 * the page keeps working) and a lazily loaded panel shown with a Suspense fallback.
 */
export default function ErrorBoundaryDemo() {
  const [broken, setBroken] = useState(false)
  const [showStats, setShowStats] = useState(false)

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-3">
        <p className="text-sm font-semibold text-neutral-100">Error boundary</p>
        <WidgetErrorBoundary onReset={() => setBroken(false)}>
          <WeatherWidget broken={broken} />
        </WidgetErrorBoundary>
        <button
          type="button"
          onClick={() => setBroken(true)}
          className="rounded-lg border border-rose-800 px-3 py-1.5 text-sm text-rose-300 hover:bg-rose-950 focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          Break the widget
        </button>
      </div>

      <div className="space-y-3">
        <p className="text-sm font-semibold text-neutral-100">lazy + Suspense</p>
        {showStats ? (
          <Suspense fallback={<p className="text-sm text-neutral-400">Loading stats panel...</p>}>
            <LazyStatsPanel />
          </Suspense>
        ) : (
          <button
            type="button"
            onClick={() => setShowStats(true)}
            className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            Load the stats panel
          </button>
        )}
      </div>
    </div>
  )
}
