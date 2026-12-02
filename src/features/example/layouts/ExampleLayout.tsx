import { useTranslation } from "react-i18next"
import { NavLink, Outlet } from "react-router"

import { ExamplePagePath } from "../models"

type TabItem = { labelKey: "example" | "form" | "tanstack"; path: string }

const tabs: TabItem[] = [
  { labelKey: "example", path: ExamplePagePath.EXAMPLE },
  { labelKey: "form", path: ExamplePagePath.EXAMPLE_FORM },
  { labelKey: "tanstack", path: ExamplePagePath.EXAMPLE_TANSTACK },
]

export default function ExampleLayout() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-neutral-900 px-2 py-5 text-neutral-100 md:px-4 md:py-10">
      <div className="mx-auto max-w-4xl rounded-2xl bg-neutral-800 p-2 md:p-4">
        {/* Tabs (stacked vertically on small screens) */}
        <nav className="flex flex-col gap-3 rounded-xl border border-neutral-700 bg-neutral-800 p-2 sm:flex-row md:p-4">
          {tabs.map((tab) => (
            <NavLink
              key={tab.path}
              to={tab.path}
              end
              className={({ isActive }) =>
                `w-full rounded-full py-2.5 text-center text-sm leading-5 font-medium transition-colors duration-150 focus:outline-none ${
                  isActive
                    ? "bg-black text-neutral-50 shadow-lg"
                    : "bg-neutral-700 text-neutral-300 hover:bg-neutral-600 hover:text-neutral-50"
                }`
              }
            >
              {t(`features.example.tabs.${tab.labelKey}`)}
            </NavLink>
          ))}
        </nav>

        {/* Content area */}
        <div className="mt-2 rounded-xl border border-neutral-700 p-2 md:p-5">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
