import { Component, type ReactNode, Suspense, useState } from "react"
import { useTranslation } from "react-i18next"

import { createDemoElement } from "./demos/registry"

type DemoErrorBoundaryProps = {
  children: ReactNode
  /** Rendered instead of the children after they throw. */
  fallback: ReactNode
}

type DemoErrorBoundaryState = { hasError: boolean }

/**
 * Keeps a crashing demo from taking down the whole lesson page.
 * Error boundaries still have to be class components.
 */
class DemoErrorBoundary extends Component<DemoErrorBoundaryProps, DemoErrorBoundaryState> {
  state: DemoErrorBoundaryState = { hasError: false }

  /** Switch to the fallback after a render error. */
  static getDerivedStateFromError(): DemoErrorBoundaryState {
    return { hasError: true }
  }

  /** Render the children, or the fallback after an error. */
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}

type DemoFrameProps = {
  /** Key of the demo in the registry. */
  demo: string
  title: string
  description?: string
}

/** Frame around a live demo: title, description, loading state and crash recovery. */
export default function DemoFrame({ demo, title, description }: DemoFrameProps) {
  const { t } = useTranslation()
  // A new key remounts the demo, which resets its state and its error boundary.
  const [resetCount, setResetCount] = useState(0)
  const demoElement = createDemoElement(demo)

  if (!demoElement) return null

  return (
    <section aria-label={title} className="rounded-lg border border-sky-900 bg-neutral-900">
      <header className="flex items-start justify-between gap-3 border-b border-neutral-800 px-5 py-3">
        <div className="min-w-0">
          <p className="text-xs text-sky-400">{t("features.learn.block.try_it")}</p>
          <h3 className="font-semibold text-neutral-50">{title}</h3>
          {description && <p className="mt-0.5 text-sm text-neutral-400">{description}</p>}
        </div>
        <button
          type="button"
          onClick={() => setResetCount((count) => count + 1)}
          className="shrink-0 rounded px-2 py-1 text-xs text-neutral-400 hover:bg-neutral-800 hover:text-neutral-50 focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          {t("features.learn.block.demo_reset")}
        </button>
      </header>

      <div className="p-5 text-neutral-200">
        <DemoErrorBoundary
          key={resetCount}
          fallback={<p className="text-sm text-rose-400">{t("features.learn.block.demo_error")}</p>}
        >
          <Suspense
            fallback={
              <p className="text-sm text-neutral-400">{t("features.learn.block.demo_loading")}</p>
            }
          >
            {demoElement}
          </Suspense>
        </DemoErrorBoundary>
      </div>
    </section>
  )
}
