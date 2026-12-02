import { useTranslation } from "react-i18next"
import { Link, useParams } from "react-router"

import LessonContent from "../components/LessonContent"
import LessonPager from "../components/LessonPager"
import { allLessons, findLesson } from "../content"
import { LearnPagePath } from "../models"
import { selectIsCompleted, useLearnProgressStore } from "../stores/progress.store"

/** One lesson: title, content, a "mark as done" toggle and links to the neighbours. */
export default function LessonView() {
  const { t } = useTranslation()
  const { lessonSlug } = useParams()
  const location = findLesson(lessonSlug)
  const isDone = useLearnProgressStore(selectIsCompleted(lessonSlug ?? ""))
  const toggleCompleted = useLearnProgressStore((state) => state.toggleCompleted)

  if (!location) {
    return (
      <div className="max-w-3xl space-y-4 py-10">
        <title>{t("features.learn.lesson.not_found_title")}</title>
        <h1 className="text-3xl font-bold text-neutral-50">
          {t("features.learn.lesson.not_found_title")}
        </h1>
        <p className="text-neutral-400">{t("features.learn.lesson.not_found_message")}</p>
        <Link
          to={LearnPagePath.LEARN}
          className="inline-block rounded text-sky-400 hover:underline focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          {t("features.learn.lesson.back_to_overview")}
        </Link>
      </div>
    )
  }

  const { lesson, chapter, number, previous, next } = location

  return (
    <article className="max-w-3xl">
      {/* React 19 hoists <title> into <head>. */}
      <title>{`${lesson.title} | ${t("features.learn.feature_title")}`}</title>

      <header className="mb-8 space-y-3 border-b border-neutral-800 pb-8">
        <p className="text-sm text-sky-400">{chapter.title}</p>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-50 [overflow-wrap:break-word] md:text-4xl">
          {lesson.title}
        </h1>
        <p className="text-lg leading-relaxed text-neutral-300">{lesson.summary}</p>
        <p className="text-sm text-neutral-500">
          {t("features.learn.lesson.position", { number, total: allLessons.length })}
          {", "}
          {t("features.learn.lesson.minutes", { count: lesson.minutes })}
        </p>
      </header>

      <LessonContent blocks={lesson.blocks} />

      <footer className="mt-12 space-y-6 border-t border-neutral-800 pt-8">
        <button
          type="button"
          aria-pressed={isDone}
          onClick={() => toggleCompleted(lesson.slug)}
          className={`rounded-lg px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
            isDone
              ? "border border-emerald-500 text-emerald-300 hover:bg-emerald-500/10"
              : "bg-sky-600 text-white hover:bg-sky-500"
          }`}
        >
          {isDone ? t("features.learn.lesson.done") : t("features.learn.lesson.mark_done")}
        </button>

        <LessonPager previous={previous} next={next} />
      </footer>
    </article>
  )
}
