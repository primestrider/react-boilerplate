import { useTranslation } from "react-i18next"

import ExampleComponent from "../components/ExampleComponent"

export default function ExampleView() {
  const { t } = useTranslation()

  return (
    <div className="max-w-4xl bg-neutral-800">
      <h1 className="text-3xl text-white">{t("features.example.view.title")}</h1>

      <ExampleComponent className="mt-5" />
    </div>
  )
}
