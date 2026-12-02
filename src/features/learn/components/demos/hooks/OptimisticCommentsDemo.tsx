import { useOptimistic, useRef, useState } from "react"

/** A comment, possibly not yet confirmed by the server. */
type Comment = { id: number; text: string; pending?: boolean }

/**
 * Pretend to save a comment: waits 1.2 s and fails when the text contains "fail".
 *
 * @param text - The comment text.
 * @returns The saved comment.
 */
async function saveComment(text: string): Promise<Comment> {
  await new Promise((resolve) => setTimeout(resolve, 1200))
  if (text.toLowerCase().includes("fail")) throw new Error("Server rejected the comment")
  return { id: Date.now(), text }
}

/**
 * Comments appear instantly (optimistic) and are confirmed or rolled back
 * when the fake server answers. Type a comment containing "fail" to see a rollback.
 */
export default function OptimisticCommentsDemo() {
  const [comments, setComments] = useState<Comment[]>([{ id: 1, text: "Great article, thanks!" }])
  const [error, setError] = useState<string | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [optimisticComments, addOptimisticComment] = useOptimistic(
    comments,
    (current, text: string) => [...current, { id: -Date.now(), text, pending: true }],
  )

  /** Form action: runs inside a transition, so the optimistic state lives until it ends. */
  const postComment = async (formData: FormData) => {
    const rawText = formData.get("comment")
    const text = typeof rawText === "string" ? rawText.trim() : ""
    if (!text) return
    setError(null)
    formRef.current?.reset()
    addOptimisticComment(text)
    try {
      const saved = await saveComment(text)
      setComments((current) => [...current, saved])
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong")
    }
  }

  return (
    <div className="space-y-3">
      <ul className="space-y-1 text-sm" aria-live="polite">
        {optimisticComments.map((comment) => (
          <li
            key={comment.id}
            className={`rounded bg-neutral-800 px-3 py-1.5 ${comment.pending ? "opacity-60" : ""}`}
          >
            {comment.text}
            {comment.pending && <span className="ml-2 text-xs text-neutral-400">sending...</span>}
          </li>
        ))}
      </ul>
      <form ref={formRef} action={postComment} className="flex gap-2">
        <label htmlFor="optimistic-comment" className="sr-only">
          Comment
        </label>
        <input
          id="optimistic-comment"
          name="comment"
          placeholder="Write a comment (include 'fail' to fail)"
          className="min-w-0 flex-1 rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-sm focus-visible:border-sky-500 focus-visible:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          Post
        </button>
      </form>
      {error && (
        <p role="alert" className="text-sm text-rose-400">
          {error}. Your comment was removed; try again.
        </p>
      )}
    </div>
  )
}
