import { useEffect, useEffectEvent, useState } from "react"

/** A log line. */
type LogLine = { id: number; text: string }

/** Theme of the notification shown on connect. */
type Theme = "light" | "dark"

/**
 * A fake chat connection. Like a real socket, it reports "connected" asynchronously.
 *
 * @param roomId - The room to join.
 * @param onConnected - Called once the connection is open.
 * @returns Functions to connect and disconnect.
 */
function createConnection(roomId: string, onConnected: () => void) {
  let timeoutId: ReturnType<typeof setTimeout> | undefined
  return {
    connect: () => {
      timeoutId = setTimeout(onConnected, 300)
    },
    disconnect: () => clearTimeout(timeoutId),
    roomId,
  }
}

type ChatRoomProps = {
  roomId: string
  theme: Theme
  /** Use `useEffectEvent` for the notification, or read `theme` directly in the effect. */
  withEffectEvent: boolean
  onLog: (text: string) => void
}

/**
 * Connects to a room. The connection must follow `roomId` (reactive). The notification
 * reads `theme`, but changing the theme should not reconnect: that is an event, not a reason
 * to re-synchronize.
 */
function ChatRoom({ roomId, theme, withEffectEvent, onLog }: ChatRoomProps) {
  // Always sees the latest theme and onLog, but is not a dependency of the effect.
  const onConnected = useEffectEvent(() => {
    onLog(`connected to #${roomId}, notification shown in ${theme} theme`)
  })

  useEffect(() => {
    if (!withEffectEvent) return
    const connection = createConnection(roomId, onConnected)
    connection.connect()
    return () => {
      connection.disconnect()
      onLog(`disconnected from #${roomId}`)
    }
  }, [roomId, withEffectEvent, onLog])

  // The naive version: theme is a dependency, so every theme change reconnects.
  useEffect(() => {
    if (withEffectEvent) return
    const connection = createConnection(roomId, () =>
      onLog(`connected to #${roomId}, notification shown in ${theme} theme`),
    )
    connection.connect()
    return () => {
      connection.disconnect()
      onLog(`disconnected from #${roomId}`)
    }
  }, [roomId, theme, withEffectEvent, onLog])

  return (
    <p className="text-sm text-neutral-300">
      Welcome to <span className="font-semibold text-sky-300">#{roomId}</span>
    </p>
  )
}

/**
 * Change the room (should reconnect) and the theme (should not). Compare the log with and
 * without `useEffectEvent`.
 */
export default function EffectEventDemo() {
  const [roomId, setRoomId] = useState("general")
  const [theme, setTheme] = useState<Theme>("dark")
  const [withEffectEvent, setWithEffectEvent] = useState(true)
  const [log, setLog] = useState<LogLine[]>([])

  /** Append a line to the log (keeps the last 6). */
  const addLog = (text: string) =>
    setLog((current) => [...current.slice(-5), { id: Date.now() + Math.random(), text }])

  const selectClass =
    "rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-neutral-100 focus-visible:border-sky-500 focus-visible:outline-none"

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4">
        <label className="flex flex-col gap-1 text-sm text-neutral-400">
          Room
          <select
            value={roomId}
            onChange={(event) => setRoomId(event.target.value)}
            className={selectClass}
          >
            <option value="general">general</option>
            <option value="travel">travel</option>
            <option value="music">music</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm text-neutral-400">
          Theme
          <select
            value={theme}
            onChange={(event) => setTheme(event.target.value as Theme)}
            className={selectClass}
          >
            <option value="dark">dark</option>
            <option value="light">light</option>
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-neutral-300">
          <input
            type="checkbox"
            checked={withEffectEvent}
            onChange={(event) => setWithEffectEvent(event.target.checked)}
            className="size-4 accent-sky-500"
          />
          Use <code className="text-sky-300">useEffectEvent</code>
        </label>
      </div>

      <ChatRoom roomId={roomId} theme={theme} withEffectEvent={withEffectEvent} onLog={addLog} />

      <ol className="min-h-24 space-y-1 rounded-lg bg-neutral-950 p-3 font-mono text-xs text-neutral-400">
        {log.map((line) => (
          <li key={line.id}>{line.text}</li>
        ))}
      </ol>
    </div>
  )
}
