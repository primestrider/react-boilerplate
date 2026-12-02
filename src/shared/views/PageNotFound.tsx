import { useTranslation } from "react-i18next"
import { Link } from "react-router"

import { UtilsPagePath } from "../models"

export default function PageNotFound() {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-900 text-gray-100">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-gray-400">{t("utils.not_found.message")}</p>
      <Link to={UtilsPagePath.LANDING_PAGE} className="text-sky-400 hover:underline">
        {t("utils.common.back_home")}
      </Link>
    </div>
  )
}
