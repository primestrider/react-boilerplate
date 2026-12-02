import { create } from "zustand"

/** A product in the demo shop. */
export type DemoProduct = { id: string; name: string; price: number }

/** A cart line: product id plus quantity. */
export type DemoCartLine = { productId: string; quantity: number }

type DemoCartState = {
  /** Lines in the cart, one per product. */
  lines: DemoCartLine[]

  /** Add one unit of a product. */
  addItem: (productId: string) => void
  /** Remove one unit of a product; the line disappears at zero. */
  removeItem: (productId: string) => void
  /** Empty the cart. */
  clear: () => void
}

/** Catalogue shown by the state management demos. */
export const DEMO_PRODUCTS: DemoProduct[] = [
  { id: "hoodie", name: "Hoodie", price: 45 },
  { id: "mug", name: "Mug", price: 12 },
  { id: "sticker", name: "Sticker pack", price: 5 },
]

/** Shared cart used only by the course's Zustand demos. */
export const useDemoCartStore = create<DemoCartState>()((set) => ({
  lines: [],

  addItem: (productId) =>
    set((state) => {
      const existing = state.lines.find((line) => line.productId === productId)
      return {
        lines: existing
          ? state.lines.map((line) =>
              line.productId === productId ? { ...line, quantity: line.quantity + 1 } : line,
            )
          : [...state.lines, { productId, quantity: 1 }],
      }
    }),
  removeItem: (productId) =>
    set((state) => ({
      lines: state.lines
        .map((line) =>
          line.productId === productId ? { ...line, quantity: line.quantity - 1 } : line,
        )
        .filter((line) => line.quantity > 0),
    })),
  clear: () => set({ lines: [] }),
}))

/* =========================================================
 * SELECTORS
 * ======================================================= */

/** Total number of units in the cart. */
export const selectItemCount = (state: DemoCartState) =>
  state.lines.reduce((sum, line) => sum + line.quantity, 0)

/** Total price of the cart. */
export const selectTotalPrice = (state: DemoCartState) =>
  state.lines.reduce((sum, line) => {
    const product = DEMO_PRODUCTS.find((item) => item.id === line.productId)
    return sum + (product ? product.price * line.quantity : 0)
  }, 0)

/**
 * Build a selector for the quantity of one product.
 *
 * @param productId - The product id.
 * @returns A selector returning the quantity (0 when absent).
 */
export const selectQuantity = (productId: string) => (state: DemoCartState) =>
  state.lines.find((line) => line.productId === productId)?.quantity ?? 0
