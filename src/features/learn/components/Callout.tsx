import { useTranslation } from "react-i18next"

import type { CalloutTone } from "../models"
import InlineText from "./InlineText"

type CalloutProps = {
  tone: CalloutTone
  title?: string
  text: string
}

const toneClasses: Record<CalloutTone, string> = {
  tip: "border-emerald-400 bg-emerald-400/5",
  warning: "border-amber-400 bg-amber-400/5",
  analogy: "border-violet-300 bg-violet-300/5",
  realWorld: "border-sky-400 bg-sky-400/5",
  vue: "border-emerald-600 bg-emerald-600/5",
}

const toneTitleClasses: Record<CalloutTone, string> = {
  tip: "text-emerald-300",
  warning: "text-amber-300",
  analogy: "text-violet-200",
  realWorld: "text-sky-300",
  vue: "text-emerald-400",
}

/** A highlighted note inside a lesson: a tip, a warning, an analogy, a real-world use or a Vue comparison. */
export default function Callout({ tone, title, text }: CalloutProps) {
  const { t } = useTranslation()

  return (
    <aside className={`rounded-r-lg border-l-4 px-5 py-4 ${toneClasses[tone]}`}>
      <p className={`mb-1 text-sm font-semibold ${toneTitleClasses[tone]}`}>
        {title ?? t(`features.learn.block.callout.${tone}`)}
      </p>
      <p className="leading-relaxed text-neutral-200">
        <InlineText text={text} />
      </p>
    </aside>
  )
}
