import { useTranslation } from "react-i18next"
import { Link, isRouteErrorResponse, useRouteError } from "react-router"

import { UtilsPagePath } from "../models"

/**
 * Root route error boundary.
 *
 * Catches anything thrown while loading or rendering a route: component errors,
 * failed lazy chunks (e.g. after a new deploy), and `throw data(...)` responses.
 * Add an `ErrorBoundary` to a nested route to contain errors to that area instead.
 *
 * @see https://reactrouter.com/how-to/error-boundary
 */
export default function RootErrorBoundary() {
  const error = useRouteError()
  const { t } = useTranslation()

  let title = t("utils.error_boundary.title")
  let message = t("utils.error_boundary.message")

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`
    message = typeof error.data === "string" ? error.data : message
  } else if (import.meta.env.DEV && error instanceof Error) {
    message = error.message
  }

  if (import.meta.env.DEV) console.error(error)

  return (
    <div
      role="alert"
      className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-900 px-6 text-center text-gray-100"
    >
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="max-w-xl text-gray-400">{message}</p>

      <div className="flex gap-4">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-md bg-sky-600 px-4 py-2 text-sm font-medium hover:bg-sky-700"
        >
          {t("utils.common.reload")}
        </button>
        <Link
          to={UtilsPagePath.LANDING_PAGE}
          reloadDocument
          className="rounded-md border border-gray-700 px-4 py-2 text-sm hover:bg-gray-800"
        >
          {t("utils.common.back_home")}
        </Link>
      </div>
    </div>
  )
}
