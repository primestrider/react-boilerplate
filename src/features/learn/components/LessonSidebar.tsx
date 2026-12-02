import { useTranslation } from "react-i18next"
import { NavLink } from "react-router"

import { allLessons, curriculum } from "../content"
import { LearnPagePath, lessonPath } from "../models"
import { selectCompleted, useLearnProgressStore } from "../stores/progress.store"

/** Course navigation: every chapter with its lessons, done marks and overall progress. */
export default function LessonSidebar() {
  const { t } = useTranslation()
  const completed = useLearnProgressStore(selectCompleted)
  const doneCount = allLessons.filter((lesson) => completed.includes(lesson.slug)).length

  return (
    <nav aria-label={t("features.learn.nav.label")} className="space-y-6 text-sm">
      <div>
        <NavLink
          to={LearnPagePath.LEARN}
          end
          className={({ isActive }) =>
            `block rounded-md px-3 py-1.5 font-medium focus-visible:outline-2 focus-visible:outline-sky-400 ${
              isActive ? "bg-neutral-800 text-sky-300" : "text-neutral-200 hover:bg-neutral-800"
            }`
          }
        >
          {t("features.learn.nav.overview")}
        </NavLink>

        <p className="mt-3 px-3 text-xs text-neutral-400">
          {t("features.learn.nav.progress", { done: doneCount, count: allLessons.length })}
        </p>
        <div
          className="mx-3 mt-1.5 h-1 overflow-hidden rounded-full bg-neutral-800"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={allLessons.length}
          aria-valuenow={doneCount}
          aria-label={t("features.learn.nav.progress", {
            done: doneCount,
            count: allLessons.length,
          })}
        >
          <div
            className="h-full origin-left rounded-full bg-sky-500 transition-transform duration-300 motion-reduce:transition-none"
            style={{
              transform: `scaleX(${allLessons.length ? doneCount / allLessons.length : 0})`,
            }}
          />
        </div>
      </div>

      {curriculum.map((chapter, chapterIndex) => (
        <div key={chapter.id}>
          <p className="px-3 pb-1.5 font-semibold text-neutral-50">
            {chapterIndex + 1}. {chapter.title}
          </p>
          <ul className="space-y-0.5">
            {chapter.lessons.map((lesson) => {
              const isDone = completed.includes(lesson.slug)
              return (
                <li key={lesson.slug}>
                  <NavLink
                    to={lessonPath(lesson.slug)}
                    className={({ isActive }) =>
                      `flex items-baseline justify-between gap-2 rounded-md px-3 py-1.5 focus-visible:outline-2 focus-visible:outline-sky-400 ${
                        isActive
                          ? "bg-neutral-800 text-sky-300"
                          : "text-neutral-400 hover:bg-neutral-800 hover:text-neutral-100"
                      }`
                    }
                  >
                    <span>{lesson.title}</span>
                    {isDone && (
                      <span className="shrink-0 text-xs text-emerald-400">
                        {t("features.learn.nav.done_mark")}
                      </span>
                    )}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
