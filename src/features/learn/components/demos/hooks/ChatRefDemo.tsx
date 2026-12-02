import { type FormEvent, useRef, useState } from "react"

/** One chat message. */
type Message = { id: number; text: string }

const INITIAL_MESSAGES: Message[] = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  text: `Earlier message ${index + 1}`,
}))

/**
 * A chat box that uses refs for two DOM jobs: focusing the input and
 * scrolling the newest message into view after sending.
 */
export default function ChatRefDemo() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [draft, setDraft] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)
  const listEndRef = useRef<HTMLLIElement>(null)

  /** Send the draft and scroll to it once React has painted the new message. */
  const handleSend = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    setMessages((current) => [...current, { id: Date.now(), text }])
    setDraft("")
    // The new <li> exists after the next render; wait one frame before scrolling.
    requestAnimationFrame(() => listEndRef.current?.scrollIntoView({ block: "nearest" }))
  }

  return (
    <div className="space-y-3">
      <ul className="h-36 space-y-1 overflow-y-auto rounded-lg border border-neutral-700 p-3 text-sm">
        {messages.map((message) => (
          <li key={message.id} className="rounded bg-neutral-800 px-2 py-1">
            {message.text}
          </li>
        ))}
        <li ref={listEndRef} aria-hidden="true" />
      </ul>
      <form onSubmit={handleSend} className="flex gap-2">
        <label className="sr-only" htmlFor="chat-ref-input">
          Message
        </label>
        <input
          id="chat-ref-input"
          ref={inputRef}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Write a message"
          className="min-w-0 flex-1 rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-1.5 focus-visible:border-sky-500 focus-visible:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          Send
        </button>
      </form>
      <button
        type="button"
        onClick={() => inputRef.current?.focus()}
        className="rounded-lg border border-neutral-600 px-3 py-1.5 text-sm hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
      >
        Focus the message input
      </button>
    </div>
  )
}
