import { useState } from "react"

/** A product in the shop catalogue. */
type Product = { id: number; category: string; name: string; price: number; stocked: boolean }

const PRODUCTS: Product[] = [
  { id: 1, category: "Fruits", name: "Apple", price: 1, stocked: true },
  { id: 2, category: "Fruits", name: "Dragonfruit", price: 3, stocked: true },
  { id: 3, category: "Fruits", name: "Passionfruit", price: 2, stocked: false },
  { id: 4, category: "Vegetables", name: "Spinach", price: 2, stocked: true },
  { id: 5, category: "Vegetables", name: "Pumpkin", price: 4, stocked: false },
  { id: 6, category: "Vegetables", name: "Peas", price: 1, stocked: true },
]

type SearchBarProps = {
  query: string
  inStockOnly: boolean
  onQueryChange: (query: string) => void
  onInStockOnlyChange: (value: boolean) => void
}

/** Search input and checkbox. Owns no state: it shows props and reports changes up. */
function SearchBar({ query, inStockOnly, onQueryChange, onInStockOnlyChange }: SearchBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <label className="flex min-w-0 flex-1 flex-col gap-1 text-sm text-neutral-400">
        Search products
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="e.g. fruit"
          className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-neutral-100 focus-visible:border-sky-500 focus-visible:outline-none"
        />
      </label>
      <label className="flex items-center gap-2 text-sm text-neutral-300">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(event) => onInStockOnlyChange(event.target.checked)}
          className="size-4 accent-sky-500"
        />
        In stock only
      </label>
    </div>
  )
}

/** Renders whatever products it receives, grouped by category. */
function ProductTable({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return <p className="text-sm text-neutral-400">No product matches. Try another word.</p>
  }

  const categories = [...new Set(products.map((product) => product.category))]

  return (
    <table className="w-full text-left text-sm">
      <thead className="text-neutral-400">
        <tr>
          <th scope="col" className="py-1.5 font-medium">
            Name
          </th>
          <th scope="col" className="py-1.5 font-medium">
            Price
          </th>
        </tr>
      </thead>
      {categories.map((category) => (
        <tbody key={category}>
          <tr>
            <th colSpan={2} scope="colgroup" className="pt-3 pb-1 font-semibold text-sky-300">
              {category}
            </th>
          </tr>
          {products
            .filter((product) => product.category === category)
            .map((product) => (
              <tr key={product.id} className="border-t border-neutral-800">
                <td className={`py-1.5 ${product.stocked ? "" : "text-rose-400"}`}>
                  {product.name}
                  {!product.stocked && " (sold out)"}
                </td>
                <td className="py-1.5 tabular-nums">${product.price}</td>
              </tr>
            ))}
        </tbody>
      ))}
    </table>
  )
}

/**
 * The classic "Thinking in React" example. The parent owns the minimal state
 * (`query`, `inStockOnly`); the filtered list is derived, not stored.
 */
export default function ProductTableDemo() {
  const [query, setQuery] = useState("")
  const [inStockOnly, setInStockOnly] = useState(false)

  const visibleProducts = PRODUCTS.filter((product) => {
    const matchesQuery = `${product.name} ${product.category}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
    return matchesQuery && (!inStockOnly || product.stocked)
  })

  return (
    <div className="space-y-4">
      <SearchBar
        query={query}
        inStockOnly={inStockOnly}
        onQueryChange={setQuery}
        onInStockOnlyChange={setInStockOnly}
      />
      <div aria-live="polite">
        <ProductTable products={visibleProducts} />
      </div>
    </div>
  )
}
