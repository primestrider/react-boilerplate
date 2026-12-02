import { useEffect, useState } from "react"

/**
 * Read the window size and keep it up to date while the component is mounted.
 *
 * @returns The current inner width and height.
 */
function useWindowSize() {
  const [size, setSize] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }))

  useEffect(() => {
    /** Copy the new size into state. */
    const handleResize = () => setSize({ width: window.innerWidth, height: window.innerHeight })

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return size
}

/** Shows the live window size and which layout a responsive app would pick. */
export default function WindowSizeDemo() {
  const { width, height } = useWindowSize()
  const layout = width < 640 ? "mobile" : width < 1024 ? "tablet" : "desktop"

  return (
    <div className="space-y-2" aria-live="polite">
      <p className="text-2xl font-bold text-neutral-50 tabular-nums">
        {width} x {height}
      </p>
      <p className="text-sm text-neutral-400">
        Layout: <span className="font-medium text-sky-300">{layout}</span>. Resize the browser
        window and watch it update.
      </p>
    </div>
  )
}
