import { useLocation, useSearchParams } from "react-router"

/** A product in the filter demo. */
type Product = { id: number; name: string; category: string; price: number }

const PRODUCTS: Product[] = [
  { id: 1, name: "Running shoes", category: "shoes", price: 89 },
  { id: 2, name: "Hiking boots", category: "shoes", price: 140 },
  { id: 3, name: "Rain jacket", category: "jackets", price: 120 },
  { id: 4, name: "Down jacket", category: "jackets", price: 210 },
  { id: 5, name: "Wool socks", category: "accessories", price: 15 },
  { id: 6, name: "Cap", category: "accessories", price: 25 },
]

// Prefixed so the demo never collides with real query params of the app.
const PARAM_QUERY = "demo-q"
const PARAM_CATEGORY = "demo-category"
const PARAM_SORT = "demo-sort"

/**
 * A product filter whose state lives in this page's real URL. Change the filters, then
 * reload the page or copy the address: the filters come back.
 */
export default function SearchParamsDemo() {
  const [searchParams, setSearchParams] = useSearchParams()
  const location = useLocation()

  const query = searchParams.get(PARAM_QUERY) ?? ""
  const category = searchParams.get(PARAM_CATEGORY) ?? "all"
  const sort = searchParams.get(PARAM_SORT) === "price-desc" ? "price-desc" : "price-asc"

  /**
   * Set or remove one search param, keeping all the others.
   *
   * @param key - Param name.
   * @param value - New value; empty or a default removes the param to keep URLs short.
   * @param defaultValue - The value that needs no param.
   */
  const updateParam = (key: string, value: string, defaultValue = "") => {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (value === defaultValue) next.delete(key)
        else next.set(key, value)
        return next
      },
      // Replace: typing should not add one history entry per keystroke.
      { replace: true, preventScrollReset: true },
    )
  }

  const visible = PRODUCTS.filter(
    (product) =>
      (category === "all" || product.category === category) &&
      product.name.toLowerCase().includes(query.toLowerCase()),
  ).toSorted((a, b) => (sort === "price-asc" ? a.price - b.price : b.price - a.price))

  const inputClass =
    "rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-neutral-100 focus-visible:border-sky-500 focus-visible:outline-none"

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <label className="flex min-w-0 flex-1 flex-col gap-1 text-sm text-neutral-400">
          Search
          <input
            type="search"
            value={query}
            onChange={(event) => updateParam(PARAM_QUERY, event.target.value)}
            className={inputClass}
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-neutral-400">
          Category
          <select
            value={category}
            onChange={(event) => updateParam(PARAM_CATEGORY, event.target.value, "all")}
            className={inputClass}
          >
            <option value="all">All</option>
            <option value="shoes">Shoes</option>
            <option value="jackets">Jackets</option>
            <option value="accessories">Accessories</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm text-neutral-400">
          Sort
          <select
            value={sort}
            onChange={(event) => updateParam(PARAM_SORT, event.target.value, "price-asc")}
            className={inputClass}
          >
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </div>

      <p className="rounded-lg bg-neutral-950 px-3 py-2 font-mono text-xs break-all text-sky-300">
        {location.pathname}
        {location.search}
      </p>

      <ul className="divide-y divide-neutral-800 text-sm" aria-live="polite">
        {visible.length === 0 && <li className="py-2 text-neutral-400">No products match.</li>}
        {visible.map((product) => (
          <li key={product.id} className="flex justify-between py-2">
            <span>{product.name}</span>
            <span className="text-neutral-400 tabular-nums">${product.price}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
