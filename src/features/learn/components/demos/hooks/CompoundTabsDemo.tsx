import { type ReactNode, createContext, use, useState } from "react"

/** Shared state between the Tabs parts. */
type TabsContextValue = { active: string; setActive: (id: string) => void }

const TabsContext = createContext<TabsContextValue | null>(null)

/**
 * Read the surrounding Tabs state.
 *
 * @returns The active tab and its setter.
 */
function useTabs() {
  const context = use(TabsContext)
  if (!context) throw new Error("Tabs parts must be used inside <Tabs>")
  return context
}

/** Root of the compound component: owns which tab is active. */
function Tabs({ defaultTab, children }: { defaultTab: string; children: ReactNode }) {
  const [active, setActive] = useState(defaultTab)
  return (
    <TabsContext value={{ active, setActive }}>
      <div className="space-y-3">{children}</div>
    </TabsContext>
  )
}

/** The row of tab buttons. */
function TabList({ children }: { children: ReactNode }) {
  return (
    <div role="tablist" className="flex gap-1 border-b border-neutral-700">
      {children}
    </div>
  )
}

/** One tab button. */
function Tab({ id, children }: { id: string; children: ReactNode }) {
  const { active, setActive } = useTabs()
  const isActive = active === id
  return (
    <button
      type="button"
      role="tab"
      id={`tab-${id}`}
      aria-selected={isActive}
      aria-controls={`panel-${id}`}
      onClick={() => setActive(id)}
      className={`-mb-px border-b-2 px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-sky-400 ${
        isActive
          ? "border-sky-400 text-sky-300"
          : "border-transparent text-neutral-400 hover:text-neutral-100"
      }`}
    >
      {children}
    </button>
  )
}

/** Content shown only when its tab is active. */
function TabPanel({ id, children }: { id: string; children: ReactNode }) {
  const { active } = useTabs()
  if (active !== id) return null
  return (
    <div role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} className="text-sm">
      {children}
    </div>
  )
}

/** A product page section built from the compound Tabs parts. */
export default function CompoundTabsDemo() {
  return (
    <Tabs defaultTab="description">
      <TabList>
        <Tab id="description">Description</Tab>
        <Tab id="specs">Specifications</Tab>
        <Tab id="reviews">Reviews</Tab>
      </TabList>
      <TabPanel id="description">
        Lightweight trail shoes with a grippy sole for wet rocks and muddy paths.
      </TabPanel>
      <TabPanel id="specs">
        <ul className="list-disc pl-5">
          <li>Weight: 280 g</li>
          <li>Drop: 6 mm</li>
        </ul>
      </TabPanel>
      <TabPanel id="reviews">No reviews yet. Be the first to write one.</TabPanel>
    </Tabs>
  )
}
