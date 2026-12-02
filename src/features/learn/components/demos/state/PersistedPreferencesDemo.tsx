import { useShallow } from "zustand/react/shallow"

import { DEMO_PRODUCTS } from "../../../stores/demo-cart.store"
import { type DemoCurrency, useDemoPreferencesStore } from "../../../stores/demo-preferences.store"

const RATES: Record<DemoCurrency, number> = { USD: 1, IDR: 16000, EUR: 0.92 }

/**
 * Format a USD price in the chosen currency.
 *
 * @param usd - Price in US dollars.
 * @param currency - Target currency.
 * @returns The formatted price.
 */
function formatPrice(usd: number, currency: DemoCurrency) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(
    usd * RATES[currency],
  )
}

/**
 * Shop preferences kept in a persisted Zustand store. Change them, then reload the page:
 * they are still there because `persist` saved them to localStorage.
 */
export default function PersistedPreferencesDemo() {
  // useShallow: pick several fields in one subscription without re-rendering for other fields.
  const { currency, compact, recentlyViewed } = useDemoPreferencesStore(
    useShallow((state) => ({
      currency: state.currency,
      compact: state.compact,
      recentlyViewed: state.recentlyViewed,
    })),
  )
  const setCurrency = useDemoPreferencesStore((state) => state.setCurrency)
  const toggleCompact = useDemoPreferencesStore((state) => state.toggleCompact)
  const viewProduct = useDemoPreferencesStore((state) => state.viewProduct)
  const reset = useDemoPreferencesStore((state) => state.reset)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4">
        <label className="flex flex-col gap-1 text-sm text-neutral-400">
          Currency
          <select
            value={currency}
            onChange={(event) => setCurrency(event.target.value as DemoCurrency)}
            className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-neutral-100 focus-visible:border-sky-500 focus-visible:outline-none"
          >
            <option value="USD">USD</option>
            <option value="IDR">IDR</option>
            <option value="EUR">EUR</option>
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-neutral-300">
          <input
            type="checkbox"
            checked={compact}
            onChange={toggleCompact}
            className="size-4 accent-sky-500"
          />
          Compact list
        </label>
        <button
          type="button"
          onClick={reset}
          className="rounded-lg border border-neutral-600 px-3 py-1.5 text-sm hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          Reset preferences
        </button>
      </div>

      <ul className={`divide-y divide-neutral-800 text-sm ${compact ? "" : "space-y-1"}`}>
        {DEMO_PRODUCTS.map((product) => (
          <li
            key={product.id}
            className={`flex items-center justify-between ${compact ? "py-1" : "py-3"}`}
          >
            <span>
              {product.name}{" "}
              <span className="text-neutral-400">{formatPrice(product.price, currency)}</span>
            </span>
            <button
              type="button"
              onClick={() => viewProduct(product.name)}
              className="rounded px-2 py-1 text-sky-300 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
            >
              View {product.name}
            </button>
          </li>
        ))}
      </ul>

      <p className="text-sm text-neutral-400" aria-live="polite">
        Recently viewed: {recentlyViewed.length > 0 ? recentlyViewed.join(", ") : "nothing yet"}
      </p>
      <p className="text-xs text-neutral-500">
        Saved in localStorage under the key &quot;learn-demo-preferences&quot;. Reload the page to
        check.
      </p>
    </div>
  )
}
