import { type FormEvent, useState } from "react"

/** One item in the shopping list. */
type ShoppingItem = { id: number; name: string; quantity: number }

const INITIAL_ITEMS: ShoppingItem[] = [
  { id: 1, name: "Coffee beans", quantity: 1 },
  { id: 2, name: "Oat milk", quantity: 2 },
]

/**
 * A shopping list that updates an array in state without mutating it:
 * add with spread, change with map, remove with filter.
 */
export default function ShoppingListDemo() {
  const [items, setItems] = useState(INITIAL_ITEMS)
  const [name, setName] = useState("")

  /** Add a new item to the end of the list (spread creates a new array). */
  const handleAdd = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    setItems((current) => [...current, { id: Date.now(), name: trimmed, quantity: 1 }])
    setName("")
  }

  /** Change one item's quantity (map returns a new array with one new object). */
  const changeQuantity = (id: number, delta: number) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item,
      ),
    )
  }

  /** Remove one item (filter returns a new array without it). */
  const removeItem = (id: number) => {
    setItems((current) => current.filter((item) => item.id !== id))
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleAdd} className="flex flex-wrap items-end gap-2">
        <label className="flex min-w-0 flex-1 flex-col gap-1 text-sm text-neutral-400">
          Item name
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Bananas"
            className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-neutral-100 focus-visible:border-sky-500 focus-visible:outline-none"
          />
        </label>
        <button
          type="submit"
          className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          Add item
        </button>
      </form>

      {items.length === 0 ? (
        <p className="text-sm text-neutral-400">The list is empty. Add something above.</p>
      ) : (
        <ul className="divide-y divide-neutral-800 rounded-lg border border-neutral-700">
          {items.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3 px-3 py-2">
              <span className="min-w-0 truncate">{item.name}</span>
              <span className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={`Decrease ${item.name}`}
                  onClick={() => changeQuantity(item.id, -1)}
                  className="rounded border border-neutral-600 px-2 text-sm hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  -
                </button>
                <span className="w-6 text-center tabular-nums">{item.quantity}</span>
                <button
                  type="button"
                  aria-label={`Increase ${item.name}`}
                  onClick={() => changeQuantity(item.id, 1)}
                  className="rounded border border-neutral-600 px-2 text-sm hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="rounded px-2 text-sm text-rose-400 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  Remove
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}

      <pre className="overflow-x-auto rounded-lg bg-neutral-950 p-3 text-xs text-neutral-400">
        {JSON.stringify(items, null, 2)}
      </pre>
    </div>
  )
}
