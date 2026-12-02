import { useState } from "react"
import { useTranslation } from "react-i18next"

type ExampleComponentProps = {
  className?: string
}

export default function ExampleComponent({ className = "" }: ExampleComponentProps) {
  const { t } = useTranslation()

  /* =========================================================
   * BASIC INTERACTIVE STATES
   * ======================================================= */

  const [counter, setCounter] = useState(0)
  const [name, setName] = useState("")
  const [isEnabled, setIsEnabled] = useState(false)
  const [progress, setProgress] = useState(40)

  /** Derived label from toggle state */
  const statusLabel = isEnabled
    ? t("features.example.ui.toggle.on")
    : t("features.example.ui.toggle.off")

  return (
    <div className={`space-y-6 ${className}`}>
      {/* ================= HEADER ================= */}
      <section className="rounded-2xl border border-neutral-700 bg-neutral-800 p-5">
        <h2 className="text-xl font-semibold text-white">{t("features.example.ui.title")}</h2>
        <p className="mt-1 text-sm text-neutral-300">{t("features.example.ui.description")}</p>
      </section>

      {/* ================= GRID SECTION ================= */}
      <section className="grid gap-4 md:grid-cols-2">
        {/* ========= COUNTER ========= */}
        <div className="rounded-2xl border border-neutral-700 bg-neutral-800 p-5">
          <h3 className="font-semibold text-white">{t("features.example.ui.counter.title")}</h3>
          <p className="text-sm text-neutral-400">{t("features.example.ui.counter.description")}</p>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCounter((c) => c - 1)}
              className="rounded-full border border-neutral-600 px-3 py-1 text-sm hover:bg-neutral-700"
            >
              -1
            </button>

            <div className="min-w-[70px] rounded-xl bg-black px-4 py-2 text-center text-xl font-bold text-emerald-400">
              {counter}
            </div>

            <button
              type="button"
              onClick={() => setCounter((c) => c + 1)}
              className="rounded-full bg-emerald-500 px-3 py-1 text-sm font-medium text-black hover:bg-emerald-400"
            >
              +1
            </button>
          </div>
        </div>

        {/* ========= INPUT PREVIEW ========= */}
        <div className="rounded-2xl border border-neutral-700 bg-neutral-800 p-5">
          <h3 className="font-semibold text-white">{t("features.example.ui.input.title")}</h3>
          <p className="text-sm text-neutral-400">{t("features.example.ui.input.description")}</p>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder={t("features.example.ui.input.placeholder")}
            aria-label={t("features.example.ui.input.label")}
            className="mt-3 w-full rounded-xl border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />

          <div className="mt-3 rounded-xl bg-neutral-900 p-3 text-sm">
            {t("features.example.ui.input.preview")}{" "}
            <span className="font-semibold text-emerald-400">
              {name || t("features.example.ui.input.empty")}
            </span>
          </div>
        </div>
      </section>

      {/* ================= BUTTON VARIANTS ================= */}
      <section className="rounded-2xl border border-neutral-700 bg-neutral-800 p-5">
        <h3 className="font-semibold text-white">{t("features.example.ui.buttons.title")}</h3>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-xl bg-blue-600 px-4 py-2 text-sm hover:bg-blue-500"
          >
            {t("features.example.ui.buttons.primary")}
          </button>
          <button
            type="button"
            className="rounded-xl bg-neutral-700 px-4 py-2 text-sm hover:bg-neutral-600"
          >
            {t("features.example.ui.buttons.secondary")}
          </button>
          <button
            type="button"
            className="rounded-xl bg-emerald-600 px-4 py-2 text-sm hover:bg-emerald-500"
          >
            {t("features.example.ui.buttons.success")}
          </button>
          <button
            type="button"
            className="rounded-xl bg-red-600 px-4 py-2 text-sm hover:bg-red-500"
          >
            {t("features.example.ui.buttons.danger")}
          </button>
        </div>
      </section>

      {/* ================= TOGGLE & BADGE ================= */}
      <section className="grid gap-4 md:grid-cols-2">
        {/* Toggle */}
        <div className="rounded-2xl border border-neutral-700 bg-neutral-800 p-5">
          <h3 className="font-semibold text-white">{t("features.example.ui.toggle.title")}</h3>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm text-neutral-300">
              {t("features.example.ui.toggle.status")}{" "}
              <span className={`font-semibold ${isEnabled ? "text-emerald-400" : "text-red-400"}`}>
                {statusLabel}
              </span>
            </span>

            <button
              type="button"
              role="switch"
              aria-checked={isEnabled}
              aria-label={t("features.example.ui.toggle.label")}
              onClick={() => setIsEnabled((v) => !v)}
              className="relative inline-flex h-6 w-11 items-center rounded-full border border-neutral-700 bg-neutral-900"
            >
              <span
                className={`h-4 w-4 rounded-full bg-white transition ${
                  isEnabled ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Badges */}
        <div className="rounded-2xl border border-neutral-700 bg-neutral-800 p-5">
          <h3 className="font-semibold text-white">{t("features.example.ui.badges.title")}</h3>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-blue-500 px-3 py-1 text-xs">
              {t("features.example.ui.badges.info")}
            </span>
            <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs">
              {t("features.example.ui.badges.success")}
            </span>
            <span className="rounded-full bg-yellow-500 px-3 py-1 text-xs text-black">
              {t("features.example.ui.badges.warning")}
            </span>
            <span className="rounded-full bg-red-500 px-3 py-1 text-xs">
              {t("features.example.ui.badges.error")}
            </span>
          </div>
        </div>
      </section>

      {/* ================= PROGRESS ================= */}
      <section className="rounded-2xl border border-neutral-700 bg-neutral-800 p-5">
        <h3 className="font-semibold text-white">{t("features.example.ui.progress.title")}</h3>

        <div
          role="progressbar"
          aria-label={t("features.example.ui.progress.title")}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="mt-4 h-3 w-full overflow-hidden rounded-full bg-neutral-700"
        >
          <div className="h-full bg-emerald-500 transition-all" style={{ width: `${progress}%` }} />
        </div>

        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={() => setProgress((p) => Math.max(0, p - 10))}
            className="rounded-xl bg-neutral-700 px-3 py-1 text-sm"
          >
            -10
          </button>
          <button
            type="button"
            onClick={() => setProgress((p) => Math.min(100, p + 10))}
            className="rounded-xl bg-emerald-600 px-3 py-1 text-sm"
          >
            +10
          </button>

          <span className="ml-auto text-sm text-neutral-300">{progress}%</span>
        </div>
      </section>

      {/* ================= ALERTS ================= */}
      <section className="grid gap-3 md:grid-cols-3">
        <div className="rounded-xl border border-blue-700 bg-blue-900/40 p-4 text-sm">
          {t("features.example.ui.alerts.info")}
        </div>
        <div className="rounded-xl border border-emerald-700 bg-emerald-900/40 p-4 text-sm">
          {t("features.example.ui.alerts.success")}
        </div>
        <div className="rounded-xl border border-red-700 bg-red-900/40 p-4 text-sm">
          {t("features.example.ui.alerts.error")}
        </div>
      </section>
    </div>
  )
}
