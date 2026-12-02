import { useState } from "react"

/** A score counter with its own local state. */
function Scoreboard({ player }: { player: string }) {
  const [score, setScore] = useState(0)

  return (
    <div className="space-y-2 rounded-lg border border-neutral-700 p-4">
      <p className="text-sm text-neutral-400">{player}&apos;s score</p>
      <p className="text-3xl font-bold text-neutral-50 tabular-nums">{score}</p>
      <button
        type="button"
        onClick={() => setScore((value) => value + 1)}
        className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-sky-400"
      >
        Add a point
      </button>
    </div>
  )
}

/**
 * Two players share one spot in the tree. Without a key, React sees "the same Scoreboard at
 * the same position" and keeps the score when the player changes. With `key={player}`,
 * each player gets a fresh component and their own score.
 */
export default function PreserveResetDemo() {
  const [isPlayerA, setIsPlayerA] = useState(true)
  const [useKey, setUseKey] = useState(false)
  const player = isPlayerA ? "Taylor" : "Sarah"

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => setIsPlayerA((value) => !value)}
          className="rounded-lg border border-neutral-600 px-3 py-1.5 text-sm hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          Next player
        </button>
        <label className="flex items-center gap-2 text-sm text-neutral-300">
          <input
            type="checkbox"
            checked={useKey}
            onChange={(event) => setUseKey(event.target.checked)}
            className="size-4 accent-sky-500"
          />
          Use <code className="text-sky-300">key=&#123;player&#125;</code>
        </label>
      </div>

      {useKey ? <Scoreboard key={player} player={player} /> : <Scoreboard player={player} />}

      <p className="text-sm text-neutral-400">
        Add points, then switch player. Without the key the score follows the position, not the
        person.
      </p>
    </div>
  )
}
