import { useState } from "react"

/** The four states every screen that loads data must handle. */
type Status = "loading" | "error" | "empty" | "success"

const STATUSES: Status[] = ["loading", "error", "empty", "success"]

const ORDERS = ["Order #1042, 2 items", "Order #1041, 1 item", "Order #1039, 5 items"]

/**
 * An "My orders" panel that renders a different UI for each request status,
 * using early returns inside a small component.
 */
function OrdersPanel({ status }: { status: Status }) {
  if (status === "loading") {
    return <p className="text-neutral-400">Loading your orders...</p>
  }

  if (status === "error") {
    return (
      <p className="text-rose-400">
        We could not load your orders. Check your connection and try again.
      </p>
    )
  }

  if (status === "empty") {
    return <p className="text-neutral-400">You have no orders yet. Your first order shows here.</p>
  }

  return (
    <ul className="list-disc space-y-1 pl-5">
      {ORDERS.map((order) => (
        <li key={order}>{order}</li>
      ))}
    </ul>
  )
}

/** Pick a status and see how one component renders each one. */
export default function UiStatesDemo() {
  const [status, setStatus] = useState<Status>("loading")

  return (
    <div className="space-y-4">
      <fieldset className="flex flex-wrap gap-2">
        <legend className="mb-2 text-sm text-neutral-400">Pretend the request is:</legend>
        {STATUSES.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={status === item}
            onClick={() => setStatus(item)}
            className={`rounded-lg px-3 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-sky-400 ${
              status === item
                ? "bg-sky-600 font-medium text-white"
                : "border border-neutral-600 hover:bg-neutral-800"
            }`}
          >
            {item}
          </button>
        ))}
      </fieldset>

      <div className="rounded-lg border border-neutral-700 p-4" aria-live="polite">
        <p className="mb-2 font-semibold text-neutral-100">My orders</p>
        <OrdersPanel status={status} />
      </div>
    </div>
  )
}
