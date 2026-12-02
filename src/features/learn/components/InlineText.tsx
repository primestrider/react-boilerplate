import { Fragment } from "react"

type InlineTextProps = {
  /** Text that may contain `` `code` `` and `**bold**` marks. */
  text: string
}

const INLINE_MARK = /(`[^`]+`|\*\*[^*]+\*\*)/g

/**
 * Render lesson text with its two inline marks: `` `code` `` and `**bold**`.
 * Everything else stays plain text, so content can never inject HTML.
 */
export default function InlineText({ text }: InlineTextProps) {
  const parts = text.split(INLINE_MARK)

  return parts.map((part, index) => {
    if (part.length > 2 && part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={index}
          className="rounded bg-neutral-800 px-1.5 py-0.5 font-mono text-[0.9em] text-sky-300"
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    if (part.length > 4 && part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-neutral-50">
          {part.slice(2, -2)}
        </strong>
      )
    }
    // Static text split once per render: the index is a stable key.
    return <Fragment key={index}>{part}</Fragment>
  })
}
