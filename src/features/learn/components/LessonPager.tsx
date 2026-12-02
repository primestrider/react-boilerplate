import { useTranslation } from "react-i18next"
import { Link } from "react-router"

import { type Lesson, lessonPath } from "../models"

type LessonPagerProps = {
  previous?: Lesson
  next?: Lesson
}

/** Links to the previous and next lesson at the bottom of a lesson. */
export default function LessonPager({ previous, next }: LessonPagerProps) {
  const { t } = useTranslation()

  const linkClass =
    "group flex min-w-0 flex-1 flex-col rounded-lg border border-neutral-700 px-4 py-3 hover:border-sky-600 focus-visible:outline-2 focus-visible:outline-sky-400"

  return (
    <nav aria-label={t("features.learn.nav.label")} className="flex flex-col gap-3 sm:flex-row">
      {previous ? (
        <Link to={lessonPath(previous.slug)} className={linkClass} rel="prev">
          <span className="text-xs text-neutral-400">{t("features.learn.lesson.previous")}</span>
          <span className="truncate font-medium text-neutral-100 group-hover:text-sky-300">
            {previous.title}
          </span>
        </Link>
      ) : (
        <span className="hidden flex-1 sm:block" />
      )}
      {next && (
        <Link to={lessonPath(next.slug)} className={`${linkClass} sm:items-end`} rel="next">
          <span className="text-xs text-neutral-400">{t("features.learn.lesson.next")}</span>
          <span className="truncate font-medium text-neutral-100 group-hover:text-sky-300">
            {next.title}
          </span>
        </Link>
      )}
    </nav>
  )
}
