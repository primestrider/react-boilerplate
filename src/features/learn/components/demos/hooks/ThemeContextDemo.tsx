import { createContext, use, useState } from "react"

/** The two themes the demo supports. */
type Theme = "dark" | "light"

/** What the theme context provides. */
type ThemeContextValue = { theme: Theme; toggleTheme: () => void }

const ThemeContext = createContext<ThemeContextValue | null>(null)

/**
 * Read the theme context.
 *
 * @returns The current theme and the toggle function.
 * @throws When used outside `<ThemeContext>`, so mistakes fail loudly.
 */
function useTheme() {
  const context = use(ThemeContext)
  if (!context) throw new Error("useTheme must be used inside <ThemeContext>")
  return context
}

/** Deep child: reads the theme without any props passed down. */
function ToggleThemeButton() {
  const { theme, toggleTheme } = useTheme()
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-sky-400"
    >
      Switch to {theme === "dark" ? "light" : "dark"}
    </button>
  )
}

/** Another deep child that only displays the theme. */
function ProfileCard() {
  const { theme } = useTheme()
  const classes =
    theme === "dark"
      ? "bg-neutral-950 text-neutral-100 border-neutral-700"
      : "bg-neutral-100 text-neutral-900 border-neutral-300"

  return (
    <div className={`rounded-lg border p-4 ${classes}`}>
      <p className="font-semibold">Rina Wijaya</p>
      <p className="text-sm opacity-70">Theme from context: {theme}</p>
    </div>
  )
}

/** Middle layer: passes nothing about the theme, proving there is no prop drilling. */
function Dashboard() {
  return (
    <div className="space-y-3">
      <ProfileCard />
      <ToggleThemeButton />
    </div>
  )
}

/** The provider owns the state; every component below can read it. */
export default function ThemeContextDemo() {
  const [theme, setTheme] = useState<Theme>("dark")
  const toggleTheme = () => setTheme((current) => (current === "dark" ? "light" : "dark"))

  return (
    <ThemeContext value={{ theme, toggleTheme }}>
      <Dashboard />
    </ThemeContext>
  )
}
