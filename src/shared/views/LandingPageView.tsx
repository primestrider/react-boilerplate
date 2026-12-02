import { useTranslation } from "react-i18next"
import { Link } from "react-router"

export default function LandingPageView() {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 px-6 text-gray-100">
      <div className="max-w-2xl animate-fade-in text-center">
        <h1 className="mb-4 text-6xl font-extrabold tracking-tight">
          <span className="text-sky-400">React</span> Boilerplate
        </h1>

        <p className="mb-6 text-lg leading-relaxed text-gray-300">
          {t("utils.landing.description_prefix")}{" "}
          <span className="font-semibold text-sky-400">React 19</span>,{" "}
          <span className="font-semibold text-sky-400">TypeScript</span>, {t("utils.landing.and")}{" "}
          <span className="font-semibold text-sky-400">Tailwind CSS v4</span>.
        </p>

        <div className="mb-10 flex flex-col items-center justify-center gap-2">
          <p className="text-base text-gray-400">{t("utils.landing.generate_hint")}</p>
          <code className="w-fit rounded-md bg-gray-800 px-3 py-1 text-sky-400">
            npm run create-feature my-feature
          </code>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            // shared/ must not import from features/, so the demo link uses a plain path
            to="/example"
            className="inline-block cursor-pointer rounded-xl bg-sky-600 px-8 py-3 font-medium text-white shadow-md transition-all duration-300 hover:bg-sky-700 hover:shadow-lg"
          >
            {t("utils.landing.cta")}
          </Link>
          <Link
            to="/learn"
            className="inline-block cursor-pointer rounded-xl border border-sky-600 px-8 py-3 font-medium text-sky-300 transition-colors duration-300 hover:bg-sky-600/10"
          >
            {t("utils.landing.learn_cta")}
          </Link>
        </div>
      </div>

      <footer className="mt-20 animate-fade-in-slow text-sm text-gray-500">
        <p>
          © {new Date().getFullYear()} {t("utils.landing.footer")}
        </p>
      </footer>
    </div>
  )
}
