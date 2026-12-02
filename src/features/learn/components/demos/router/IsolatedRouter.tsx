import { useEffect, useRef } from "react"
import { createRoot } from "react-dom/client"
import { type DataRouter, RouterProvider } from "react-router"

type IsolatedRouterProps = {
  /** A router made with `createMemoryRouter`, created once per demo. */
  router: DataRouter
}

/**
 * Render a router in its own React root.
 *
 * React Router forbids a router inside another router, and this course page already runs
 * inside the app's router. A separate root has no parent context, so each demo can be a small,
 * fully independent app with its own in-memory URL.
 */
export default function IsolatedRouter({ router }: IsolatedRouterProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const root = createRoot(container)
    root.render(<RouterProvider router={router} />)

    return () => {
      // Unmounting a root while React is still committing this one logs a warning; defer it.
      setTimeout(() => root.unmount())
    }
  }, [router])

  return <div ref={containerRef} />
}
