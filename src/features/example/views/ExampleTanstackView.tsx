import { useTranslation } from "react-i18next"

import CommentsComponent from "../components/tanstack/CommentsComponent"
import PostsComponent from "../components/tanstack/PostsComponent"

export default function ExampleTanstackView() {
  const { t } = useTranslation()

  return (
    <section className="space-y-6 p-4 text-slate-100">
      <header>
        <h2 className="text-xl font-semibold">{t("features.example.tanstack.title")}</h2>
      </header>

      <PostsComponent />
      <CommentsComponent />
    </section>
  )
}
