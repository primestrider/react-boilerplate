import { useState } from "react"
import { useTranslation } from "react-i18next"

import type { CodeLanguage } from "../models"

type CodeBlockProps = {
  code: string
  language?: CodeLanguage
  /** Shown above the code, e.g. a file name or "Wrong" / "Right". */
  title?: string
}

type CopyStatus = "idle" | "copied" | "failed"

/** A read-only code sample with a copy button. */
export default function CodeBlock({ code, language = "tsx", title }: CodeBlockProps) {
  const { t } = useTranslation()
  const [status, setStatus] = useState<CopyStatus>("idle")

  /** Copy the code to the clipboard and show the result for two seconds. */
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setStatus("copied")
    } catch {
      setStatus("failed")
    }
    setTimeout(() => setStatus("idle"), 2000)
  }

  const copyLabel = {
    idle: t("features.learn.block.copy"),
    copied: t("features.learn.block.copied"),
    failed: t("features.learn.block.copy_failed"),
  }[status]

  return (
    <figure className="overflow-hidden rounded-lg border border-neutral-700 bg-neutral-950">
      <figcaption className="flex items-center justify-between gap-3 border-b border-neutral-800 px-4 py-2 text-xs text-neutral-400">
        <span className="min-w-0 truncate">{title ?? language}</span>
        <button
          type="button"
          onClick={() => void handleCopy()}
          className="shrink-0 rounded px-2 py-1 text-neutral-300 hover:bg-neutral-800 hover:text-neutral-50 focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          <span aria-live="polite">{copyLabel}</span>
        </button>
      </figcaption>
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed text-neutral-200">
        <code className="font-mono">{code}</code>
      </pre>
    </figure>
  )
}
