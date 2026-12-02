import { useTranslation } from "react-i18next"
import { Link, Outlet, ScrollRestoration, useLocation } from "react-router"

import LessonSidebar from "../components/LessonSidebar"
import { LearnPagePath } from "../models"

/**
 * Course shell: a header, the lesson list (a sidebar on large screens, a collapsible
 * menu on small ones) and the current page.
 */
export default function LearnLayout() {
  const { t } = useTranslation()
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100">
      {/* New lesson starts at the top; back/forward restores the previous position. */}
      <ScrollRestoration />

      <header className="border-b border-neutral-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8">
          <Link
            to={LearnPagePath.LEARN}
            className="rounded font-semibold text-neutral-50 focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            <span className="text-sky-400">React</span> {t("features.learn.feature_title")}
          </Link>
          <Link
            // shared/ owns the landing page; a plain path avoids importing across layers.
            to="/"
            className="rounded px-2 py-1 text-sm text-neutral-400 hover:text-neutral-100 focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            {t("features.learn.nav.home")}
          </Link>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-10 px-4 md:px-8">
        <aside className="sticky top-0 hidden max-h-screen w-72 shrink-0 overflow-y-auto py-8 lg:block">
          <LessonSidebar />
        </aside>

        <main className="min-w-0 flex-1 py-6 lg:py-10">
          {/* Keyed by path so the menu closes after picking a lesson. */}
          <details key={pathname} className="mb-6 rounded-lg border border-neutral-800 lg:hidden">
            <summary className="cursor-pointer rounded-lg px-4 py-3 text-sm font-medium text-neutral-200 focus-visible:outline-2 focus-visible:outline-sky-400">
              {t("features.learn.nav.open_lessons")}
            </summary>
            <div className="border-t border-neutral-800 px-1 py-4">
              <LessonSidebar />
            </div>
          </details>

          <Outlet />
        </main>
      </div>
    </div>
  )
}
