import { type ReactNode, useEffect, useState } from "react"
import { createPortal } from "react-dom"

type ModalProps = {
  title: string
  children: ReactNode
  /** Render into document.body (portal) or in place. */
  usePortal: boolean
  onClose: () => void
}

/** A modal dialog that can render either in place or through a portal. */
function Modal({ title, children, usePortal, onClose }: ModalProps) {
  // Close with Escape, like real dialogs.
  useEffect(() => {
    /** Close the modal when Escape is pressed. */
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [onClose])

  const dialog = (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="portal-demo-title"
        className="w-full max-w-sm space-y-3 rounded-lg border border-neutral-700 bg-neutral-900 p-5 text-neutral-200"
      >
        <h4 id="portal-demo-title" className="font-semibold text-neutral-50">
          {title}
        </h4>
        {children}
        <button
          type="button"
          autoFocus
          onClick={onClose}
          className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          Close
        </button>
      </div>
    </div>
  )

  return usePortal ? createPortal(dialog, document.body) : dialog
}

/**
 * A card with `overflow: hidden` and a transform (common in real UIs). A modal rendered
 * inside it is clipped and trapped; the same modal rendered through a portal escapes.
 */
export default function PortalModalDemo() {
  const [openWith, setOpenWith] = useState<"portal" | "inline" | null>(null)

  return (
    <div className="space-y-3">
      <div className="relative h-36 translate-x-0 overflow-hidden rounded-lg border border-neutral-700 p-4 text-sm">
        <p className="mb-3 text-neutral-400">
          This card has <code>overflow: hidden</code> and a transform.
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setOpenWith("inline")}
            className="rounded-lg border border-neutral-600 px-3 py-1.5 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            Delete order (no portal)
          </button>
          <button
            type="button"
            onClick={() => setOpenWith("portal")}
            className="rounded-lg bg-sky-600 px-3 py-1.5 font-medium text-white hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            Delete order (portal)
          </button>
        </div>

        {openWith && (
          <Modal
            title="Delete order #1042?"
            usePortal={openWith === "portal"}
            onClose={() => setOpenWith(null)}
          >
            <p className="text-sm text-neutral-400">
              {openWith === "portal"
                ? "Rendered into document.body: it covers the whole page."
                : "Rendered inside the card: clipped by overflow, stuck inside the transform."}
            </p>
          </Modal>
        )}
      </div>
    </div>
  )
}
