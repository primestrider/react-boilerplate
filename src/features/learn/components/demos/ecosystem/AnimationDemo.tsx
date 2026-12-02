import { type FormEvent, useRef, useState } from "react"

/** A toast notification. */
type Toast = { id: number; text: string; leaving: boolean }

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * Two animation techniques without any library:
 * 1. CSS transitions on transform and opacity for toasts entering and leaving.
 * 2. The Web Animations API (`element.animate`) to shake an invalid input.
 * Both respect the user's "reduce motion" setting.
 */
export default function AnimationDemo() {
  const [toasts, setToasts] = useState<Toast[]>([])
  const [code, setCode] = useState("")
  const [error, setError] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  /** Add a toast, then mark it as leaving after 2.5 s and remove it once its exit has played. */
  const showToast = (text: string) => {
    const id = Date.now()
    setToasts((current) => [...current, { id, text, leaving: false }])
    setTimeout(() => {
      setToasts((current) =>
        current.map((toast) => (toast.id === id ? { ...toast, leaving: true } : toast)),
      )
    }, 2500)
    setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 2800)
  }

  /** Validate the promo code; shake the input when it is wrong. */
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (code.trim().toUpperCase() === "REACT19") {
      setError("")
      showToast("Promo applied: 19% off")
      return
    }
    setError("That code does not exist. Try REACT19.")
    if (!prefersReducedMotion()) {
      inputRef.current?.animate(
        [
          { transform: "translateX(0)" },
          { transform: "translateX(-8px)" },
          { transform: "translateX(8px)" },
          { transform: "translateX(-4px)" },
          { transform: "translateX(0)" },
        ],
        { duration: 300, easing: "ease-out" },
      )
    }
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-2">
        <label className="flex flex-col gap-1 text-sm text-neutral-400">
          Promo code
          <input
            ref={inputRef}
            value={code}
            onChange={(event) => setCode(event.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby="animation-demo-error"
            className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-neutral-100 focus-visible:border-sky-500 focus-visible:outline-none"
          />
        </label>
        <button
          type="submit"
          className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          Apply
        </button>
      </form>
      <p id="animation-demo-error" className="min-h-5 text-sm text-rose-400">
        {error}
      </p>

      <ul className="min-h-12 space-y-2" aria-live="polite">
        {toasts.map((toast) => (
          <li
            key={toast.id}
            className={`w-fit rounded-lg bg-emerald-700 px-3 py-2 text-sm text-white motion-safe:animate-toast-in motion-safe:transition-[opacity,translate] motion-safe:duration-300 ${
              toast.leaving ? "translate-x-4 opacity-0" : "translate-x-0 opacity-100"
            }`}
          >
            {toast.text}
          </li>
        ))}
      </ul>
    </div>
  )
}
