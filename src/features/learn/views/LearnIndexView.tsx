import { useTranslation } from "react-i18next"
import { Link } from "react-router"

import { allLessons, curriculum } from "../content"
import { lessonPath } from "../models"
import { selectCompleted, useLearnProgressStore } from "../stores/progress.store"

/** Course overview: what the course is, where to continue, and every chapter's lessons. */
export default function LearnIndexView() {
  const { t } = useTranslation()
  const completed = useLearnProgressStore(selectCompleted)
  const reset = useLearnProgressStore((state) => state.reset)

  const nextLesson = allLessons.find((lesson) => !completed.includes(lesson.slug))
  const hasStarted = allLessons.some((lesson) => completed.includes(lesson.slug))

  return (
    <div className="max-w-3xl">
      <title>{t("features.learn.feature_title")}</title>

      <section className="space-y-5 pb-10">
        <h1 className="text-4xl font-bold tracking-tight text-neutral-50 [overflow-wrap:break-word] md:text-5xl">
          {t("features.learn.overview.title")}
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-neutral-300">
          {t("features.learn.overview.intro")}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          {nextLesson ? (
            <Link
              to={lessonPath(nextLesson.slug)}
              className="rounded-lg bg-sky-600 px-5 py-2.5 font-medium text-white hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              {hasStarted
                ? t("features.learn.overview.continue", { title: nextLesson.title })
                : t("features.learn.overview.start")}
            </Link>
          ) : (
            <p className="text-emerald-300">{t("features.learn.overview.finished")}</p>
          )}
          {hasStarted && (
            <button
              type="button"
              onClick={reset}
              className="rounded-lg px-3 py-2 text-sm text-neutral-400 hover:text-neutral-100 focus-visible:outline-2 focus-visible:outline-sky-400"
            >
              {t("features.learn.overview.reset")}
            </button>
          )}
        </div>
      </section>

      <ol className="space-y-10 border-t border-neutral-800 pt-10">
        {curriculum.map((chapter, chapterIndex) => (
          <li key={chapter.id} className="grid gap-4 md:grid-cols-[3rem_minmax(0,1fr)]">
            <span className="text-3xl font-bold text-neutral-600 tabular-nums" aria-hidden="true">
              {chapterIndex + 1}
            </span>
            <div className="min-w-0 space-y-3">
              <div>
                <h2 className="text-2xl font-semibold text-neutral-50">{chapter.title}</h2>
                <p className="mt-1 text-neutral-400">{chapter.description}</p>
                <p className="mt-1 text-sm text-neutral-500">
                  {t("features.learn.overview.lessons", { count: chapter.lessons.length })}
                </p>
              </div>
              <ul className="divide-y divide-neutral-800 rounded-lg border border-neutral-800">
                {chapter.lessons.map((lesson) => (
                  <li key={lesson.slug}>
                    <Link
                      to={lessonPath(lesson.slug)}
                      className="flex items-baseline justify-between gap-4 px-4 py-3 hover:bg-neutral-800/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky-400"
                    >
                      <span className="min-w-0">
                        <span className="block font-medium text-neutral-100">{lesson.title}</span>
                        <span className="block text-sm text-neutral-400">{lesson.summary}</span>
                      </span>
                      <span className="shrink-0 text-xs text-neutral-500">
                        {completed.includes(lesson.slug)
                          ? t("features.learn.nav.done_mark")
                          : t("features.learn.lesson.minutes", { count: lesson.minutes })}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
