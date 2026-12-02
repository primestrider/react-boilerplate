import { useReducer } from "react"

/** A line in the cart. */
type CartLine = { sku: string; name: string; price: number; quantity: number }

/** Every way the cart can change. */
type CartAction =
  | { type: "added"; sku: string; name: string; price: number }
  | { type: "quantityChanged"; sku: string; delta: number }
  | { type: "removed"; sku: string }
  | { type: "cleared" }

const CATALOGUE = [
  { sku: "TEE-01", name: "Basic tee", price: 15 },
  { sku: "CAP-02", name: "Cap", price: 12 },
  { sku: "SOCK-03", name: "Socks", price: 6 },
]

/**
 * Pure function: current cart + action = next cart. No side effects, easy to test.
 *
 * @param cart - The current lines.
 * @param action - What happened.
 * @returns The next lines.
 */
function cartReducer(cart: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case "added": {
      const existing = cart.find((line) => line.sku === action.sku)
      if (existing) {
        return cart.map((line) =>
          line.sku === action.sku ? { ...line, quantity: line.quantity + 1 } : line,
        )
      }
      return [...cart, { sku: action.sku, name: action.name, price: action.price, quantity: 1 }]
    }
    case "quantityChanged":
      return cart
        .map((line) =>
          line.sku === action.sku ? { ...line, quantity: line.quantity + action.delta } : line,
        )
        .filter((line) => line.quantity > 0)
    case "removed":
      return cart.filter((line) => line.sku !== action.sku)
    case "cleared":
      return []
  }
}

/** A mini shop whose cart is managed by `useReducer`. */
export default function CartReducerDemo() {
  const [cart, dispatch] = useReducer(cartReducer, [])
  const total = cart.reduce((sum, line) => sum + line.price * line.quantity, 0)

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-2">
        <p className="text-sm font-semibold text-neutral-100">Products</p>
        {CATALOGUE.map((product) => (
          <div key={product.sku} className="flex items-center justify-between gap-2 text-sm">
            <span>
              {product.name} (${product.price})
            </span>
            <button
              type="button"
              onClick={() => dispatch({ type: "added", ...product })}
              className="rounded-lg border border-neutral-600 px-2 py-1 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
            >
              Add {product.name}
            </button>
          </div>
        ))}
      </div>

      <div className="space-y-2" aria-live="polite">
        <p className="text-sm font-semibold text-neutral-100">Cart</p>
        {cart.length === 0 && <p className="text-sm text-neutral-400">Your cart is empty.</p>}
        {cart.map((line) => (
          <div key={line.sku} className="flex items-center justify-between gap-2 text-sm">
            <span>
              {line.name} x {line.quantity}
            </span>
            <span className="flex gap-1">
              <button
                type="button"
                aria-label={`One less ${line.name}`}
                onClick={() => dispatch({ type: "quantityChanged", sku: line.sku, delta: -1 })}
                className="rounded border border-neutral-600 px-2 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                -
              </button>
              <button
                type="button"
                aria-label={`One more ${line.name}`}
                onClick={() => dispatch({ type: "quantityChanged", sku: line.sku, delta: 1 })}
                className="rounded border border-neutral-600 px-2 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                +
              </button>
            </span>
          </div>
        ))}
        <p className="border-t border-neutral-700 pt-2 text-sm">
          Total: <span className="font-semibold text-emerald-400">${total}</span>
        </p>
        {cart.length > 0 && (
          <button
            type="button"
            onClick={() => dispatch({ type: "cleared" })}
            className="text-sm text-rose-400 hover:underline focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            Clear cart
          </button>
        )}
      </div>
    </div>
  )
}
