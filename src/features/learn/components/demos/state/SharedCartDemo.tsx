import {
  DEMO_PRODUCTS,
  selectItemCount,
  selectQuantity,
  selectTotalPrice,
  useDemoCartStore,
} from "../../../stores/demo-cart.store"

/** The header badge: subscribes only to the item count and the total price. */
function HeaderCartBadge() {
  const itemCount = useDemoCartStore(selectItemCount)
  const totalPrice = useDemoCartStore(selectTotalPrice)

  return (
    <div className="flex items-center justify-between rounded-lg border border-neutral-700 px-4 py-2 text-sm">
      <span className="font-semibold text-neutral-100">Header</span>
      <span aria-live="polite">
        Cart: <span className="font-semibold text-sky-300 tabular-nums">{itemCount}</span> items,{" "}
        <span className="tabular-nums">${totalPrice}</span>
      </span>
    </div>
  )
}

/** One product row: subscribes only to its own quantity and to the actions. */
function ProductRow({ id, name, price }: { id: string; name: string; price: number }) {
  const quantity = useDemoCartStore(selectQuantity(id))
  const addItem = useDemoCartStore((state) => state.addItem)
  const removeItem = useDemoCartStore((state) => state.removeItem)

  return (
    <li className="flex items-center justify-between gap-2 py-2 text-sm">
      <span>
        {name} <span className="text-neutral-400">${price}</span>
      </span>
      <span className="flex items-center gap-2">
        <button
          type="button"
          aria-label={`Remove one ${name}`}
          onClick={() => removeItem(id)}
          disabled={quantity === 0}
          className="rounded border border-neutral-600 px-2 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400 disabled:opacity-40"
        >
          -
        </button>
        <span className="w-5 text-center tabular-nums">{quantity}</span>
        <button
          type="button"
          aria-label={`Add one ${name}`}
          onClick={() => addItem(id)}
          className="rounded border border-neutral-600 px-2 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          +
        </button>
      </span>
    </li>
  )
}

/** A different part of the page that can empty the cart. */
function CheckoutPanel() {
  const clear = useDemoCartStore((state) => state.clear)
  const itemCount = useDemoCartStore(selectItemCount)

  return (
    <button
      type="button"
      onClick={clear}
      disabled={itemCount === 0}
      className="rounded-lg border border-neutral-600 px-3 py-1.5 text-sm hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400 disabled:opacity-40"
    >
      Empty cart
    </button>
  )
}

/**
 * Three components that share one Zustand store without props or providers:
 * a header badge, a product list and a checkout panel.
 */
export default function SharedCartDemo() {
  return (
    <div className="space-y-4">
      <HeaderCartBadge />
      <ul className="divide-y divide-neutral-800">
        {DEMO_PRODUCTS.map((product) => (
          <ProductRow key={product.id} {...product} />
        ))}
      </ul>
      <CheckoutPanel />
    </div>
  )
}
