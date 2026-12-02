import { useState } from "react"

/** A guest on an invitation list. */
type Guest = { id: number; name: string }

const INITIAL_GUESTS: Guest[] = [
  { id: 1, name: "Alya" },
  { id: 2, name: "Budi" },
  { id: 3, name: "Citra" },
]

type GuestListProps = {
  guests: Guest[]
  /** Which key each row uses. */
  keyMode: "index" | "id"
  onRemove: (id: number) => void
}

/** Rows with an uncontrolled note input, so the bug of index keys becomes visible. */
function GuestList({ guests, keyMode, onRemove }: GuestListProps) {
  return (
    <ul className="space-y-2">
      {guests.map((guest, index) => (
        <li
          key={keyMode === "index" ? index : guest.id}
          className="flex items-center gap-2 text-sm"
        >
          <span className="w-12 shrink-0">{guest.name}</span>
          <input
            aria-label={`Note for ${guest.name} (${keyMode} key)`}
            placeholder="note"
            className="min-w-0 flex-1 rounded border border-neutral-700 bg-neutral-950 px-2 py-1 focus-visible:border-sky-500 focus-visible:outline-none"
          />
          <button
            type="button"
            onClick={() => onRemove(guest.id)}
            aria-label={`Remove ${guest.name} (${keyMode} key)`}
            className="rounded px-2 py-1 text-rose-400 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            Remove
          </button>
        </li>
      ))}
    </ul>
  )
}

/**
 * The same guest list twice: one keyed by array index, one keyed by id.
 * Type a note next to Alya, then remove Alya, and compare.
 */
export default function ListKeysDemo() {
  const [guests, setGuests] = useState(INITIAL_GUESTS)

  /** Remove a guest from both lists. */
  const removeGuest = (id: number) => {
    setGuests((current) => current.filter((guest) => guest.id !== id))
  }

  return (
    <div className="space-y-4">
      <ol className="list-decimal space-y-1 pl-5 text-sm text-neutral-400">
        <li>Type &quot;vegetarian&quot; in the note next to Alya in both lists.</li>
        <li>Remove Alya in either list.</li>
        <li>Look where the note ends up.</li>
      </ol>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 rounded-lg border border-rose-900 p-4">
          <p className="text-sm font-semibold text-rose-400">key=&#123;index&#125;</p>
          <GuestList guests={guests} keyMode="index" onRemove={removeGuest} />
        </div>
        <div className="space-y-2 rounded-lg border border-emerald-900 p-4">
          <p className="text-sm font-semibold text-emerald-400">key=&#123;guest.id&#125;</p>
          <GuestList guests={guests} keyMode="id" onRemove={removeGuest} />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setGuests(INITIAL_GUESTS)}
        className="rounded-lg border border-neutral-600 px-3 py-1.5 text-sm hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
      >
        Bring everyone back
      </button>
    </div>
  )
}
