import { create } from "zustand"
import { persist } from "zustand/middleware"

/** Currencies the demo can display prices in. */
export type DemoCurrency = "USD" | "IDR" | "EUR"

type DemoPreferencesState = {
  /** Currency used to show prices. */
  currency: DemoCurrency
  /** Compact list layout instead of comfortable spacing. */
  compact: boolean
  /** Names of recently viewed products, newest first, at most 3. */
  recentlyViewed: string[]

  /** Change the display currency. */
  setCurrency: (currency: DemoCurrency) => void
  /** Switch between compact and comfortable layout. */
  toggleCompact: () => void
  /** Record that a product was viewed. */
  viewProduct: (name: string) => void
  /** Restore the defaults. */
  reset: () => void
}

const DEFAULTS = { currency: "USD" as DemoCurrency, compact: false, recentlyViewed: [] }

/** Preferences saved to localStorage by the `persist` middleware (course demo only). */
export const useDemoPreferencesStore = create<DemoPreferencesState>()(
  persist(
    (set) => ({
      ...DEFAULTS,

      setCurrency: (currency) => set({ currency }),
      toggleCompact: () => set((state) => ({ compact: !state.compact })),
      viewProduct: (name) =>
        set((state) => ({
          recentlyViewed: [name, ...state.recentlyViewed.filter((item) => item !== name)].slice(
            0,
            3,
          ),
        })),
      reset: () => set(DEFAULTS),
    }),
    { name: "learn-demo-preferences" },
  ),
)
