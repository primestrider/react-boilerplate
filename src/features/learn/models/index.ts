import type { DemoKey } from "../components/demos/registry"

export const LearnPagePath = {
  LEARN: "/learn",
  LESSON: "/learn/:lessonSlug",
} as const

/**
 * Build the URL of one lesson page.
 *
 * @param slug - The lesson's `slug`.
 * @returns The path, e.g. `/learn/jsx`.
 */
export const lessonPath = (slug: string) => `${LearnPagePath.LEARN}/${slug}`

/** Languages a code block can be labelled with. Only used as a label, there is no highlighting. */
export type CodeLanguage = "tsx" | "ts" | "jsx" | "js" | "vue" | "bash" | "json" | "html" | "text"

/**
 * Tone of a callout box:
 * - `tip`: a practical recommendation.
 * - `warning`: a common mistake or trap.
 * - `analogy`: a comparison with everyday life that makes the idea click.
 * - `realWorld`: how the idea is used in real products.
 * - `vue`: how the idea maps to Vue, for readers who come from Vue.
 */
export type CalloutTone = "tip" | "warning" | "analogy" | "realWorld" | "vue"

/**
 * One piece of a lesson. A lesson is a list of blocks rendered top to bottom.
 *
 * Text in `text`, `list` items, `callout` and `table` cells supports two inline marks:
 * `` `code` `` and `**bold**`. Nothing else is parsed (no HTML, no links).
 */
export type LessonBlock =
  | { type: "heading"; text: string }
  | { type: "text"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "code"; code: string; language?: CodeLanguage; title?: string }
  | { type: "callout"; tone: CalloutTone; title?: string; text: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "demo"; demo: DemoKey; title: string; description?: string }

/** One lesson page, reachable at `/learn/<slug>`. */
export type Lesson = {
  /** URL segment; kebab-case and unique across all chapters. */
  slug: string
  title: string
  /** One sentence shown in the overview and under the title. */
  summary: string
  /** Estimated reading time in minutes. */
  minutes: number
  blocks: LessonBlock[]
}

/** A group of lessons, rendered as one section of the curriculum. */
export type Chapter = {
  /** Stable id, kebab-case. */
  id: string
  title: string
  description: string
  lessons: Lesson[]
}
