import type { Chapter } from "../models"

export const stateChapter: Chapter = {
  id: "state",
  title: "State Management",
  description:
    "Where each kind of state belongs, Zustand in depth, Redux Toolkit, and server state with TanStack Query.",
  lessons: [
    /* ======================================================================
     * 1. WHERE SHOULD STATE LIVE
     * ==================================================================== */
    {
      slug: "where-state-lives",
      title: "Where should state live?",
      summary:
        "Five kinds of state, where each one belongs, and when you actually need a global store.",
      minutes: 7,
      blocks: [
        {
          type: "text",
          text: 'Beginners often ask "Should I use Redux or Zustand?" before asking the better question: **what kind of state is this?** Most bugs and most over-engineering come from putting state in the wrong place.',
        },
        {
          type: "table",
          headers: ["Kind", "Real-life examples", "Where it belongs"],
          rows: [
            [
              "Local UI state",
              "Is the dropdown open? Which tab is active? Password visible?",
              "`useState` in the component",
            ],
            [
              "Form state",
              "Field values, errors, touched fields",
              "react-hook-form, or local state",
            ],
            [
              "URL state",
              "Search text, filters, sort, page number, selected item",
              "The URL (search params, path)",
            ],
            [
              "Server state",
              "Products, orders, the user profile, notifications",
              "TanStack Query cache (or route loaders)",
            ],
            [
              "Global client state",
              "Cart before checkout, theme, sidebar collapsed, auth token",
              "Context (rare changes) or Zustand",
            ],
          ],
        },
        {
          type: "callout",
          tone: "analogy",
          text: "Think of a house. Local state is what is on your desk. Form state is the letter you are writing. URL state is your home address: anyone with it can come to the same place. Server state is the bank: you keep a copy of your balance, but the bank has the truth. Global client state is the family whiteboard in the kitchen that everyone reads.",
        },
        { type: "heading", text: "Start local, lift when needed" },
        {
          type: "text",
          text: 'Always start with state in the component that uses it. When a second component needs it, **lift it up** to their closest common parent and pass it down as props (you did this in "Thinking in React"). This is enough for most screens.',
        },
        {
          type: "text",
          text: "Lifting stops working well when the common parent is far up the tree (the root `App`) and many layers in between only pass the data along (prop drilling), or when the value changes often and many distant components read it. That is the moment for context or a store.",
        },
        { type: "heading", text: "A quick decision guide" },
        {
          type: "list",
          ordered: true,
          items: [
            "Does it come from the server? Use **TanStack Query** (never copy it into a store).",
            "Should it survive a reload or be shareable as a link? Put it in the **URL**.",
            "Is it only used by one component (or one small subtree)? Use **useState**/**useReducer**.",
            "Is it needed far away, changes rarely (theme, locale, current user)? Use **Context**.",
            "Is it needed far away and changes often, or has complex logic (cart, editor, multi-step wizard)? Use **Zustand** (or Redux Toolkit).",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: 'The most common mistake in real projects: fetching a list of products and storing it in a global store "so every page can use it". Now you own caching, refetching, loading flags and staleness yourself. Server data belongs in a server-state cache; see the last lesson of this chapter.',
        },
        {
          type: "callout",
          tone: "realWorld",
          text: 'A typical e-commerce app: product list and details in TanStack Query, filters and page in the URL, the checkout form in react-hook-form, "is the mini-cart open" in local state, and the cart contents in a small Zustand store (or on the server for logged-in users).',
        },
        {
          type: "callout",
          tone: "vue",
          text: "The same categories apply in Vue. Vue developers often put everything in Pinia; the React community is stricter about separating server state (TanStack Query, also available for Vue) from client state (Zustand ~ Pinia).",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Classify state first: local, form, URL, server, or global client.",
            "Start local; lift up when siblings need it.",
            "Server data goes in a server-state cache, shareable filters go in the URL.",
            "Only true global client state needs Context or a store.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 1b. STRUCTURING STATE
     * ==================================================================== */
    {
      slug: "structuring-state",
      title: "Choosing the state structure",
      summary:
        "Describe the UI as states, then keep state minimal: no contradictions, no duplicates, no deep nesting.",
      minutes: 8,
      blocks: [
        { type: "heading", text: "Start from the visual states" },
        {
          type: "text",
          text: 'Before writing `useState`, list every state the UI can be in, like a designer drawing each screen. For a "send feedback" form: **empty** (submit disabled), **typing** (submit enabled), **submitting** (all disabled, spinner), **success** (thank-you message), **error** (message, form still filled). Each one is a picture of the UI; your state only has to say which picture to show.',
        },
        {
          type: "code",
          title: "Wrong: booleans that can contradict each other",
          code: `const [isSending, setIsSending] = useState(false)
const [isSent, setIsSent] = useState(false)
const [hasError, setHasError] = useState(false)
// What does isSending && isSent mean? Nothing, but the code allows it.`,
        },
        {
          type: "code",
          title: "Right: one status that can only be one thing",
          code: `type Status = "typing" | "submitting" | "success" | "error"
const [status, setStatus] = useState<Status>("typing")
const [text, setText] = useState("")

const isEmpty = text.trim().length === 0 // derived, not stored
const isSubmitting = status === "submitting"`,
        },
        {
          type: "callout",
          tone: "analogy",
          text: "A traffic light has one state: red, yellow or green. If you modeled it as three booleans, you could accidentally turn on red and green together. A single `status` makes impossible states impossible.",
        },
        { type: "heading", text: "Five rules for state structure" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Group related state.** If two values always change together (x and y of a position), keep them in one object.",
            "**Avoid contradictions.** Replace booleans that exclude each other with one `status` union.",
            "**Avoid redundant state.** If it can be computed from props or other state (full name, totals, filtered lists), compute it.",
            "**Avoid duplication.** Do not store the same object twice (in a list and as `selectedItem`). Store the id: `selectedId`.",
            "**Avoid deep nesting.** Deeply nested objects are painful to update immutably. Flatten them (normalize by id).",
          ],
        },
        {
          type: "code",
          title: "Duplication bug: the selected item goes stale",
          code: `// Wrong: editing items[0] does not update selectedItem
const [items, setItems] = useState(initialItems)
const [selectedItem, setSelectedItem] = useState(items[0])

// Right: store the id, derive the item
const [selectedId, setSelectedId] = useState(items[0].id)
const selectedItem = items.find((item) => item.id === selectedId)`,
        },
        {
          type: "code",
          title: "Flattening nested data",
          code: `// Nested: updating one comment means copying every level above it
type Post = { id: string; comments: { id: string; replies: Comment[] }[] }

// Flat (normalized): update any comment with one spread
type State = {
  postsById: Record<string, { id: string; commentIds: string[] }>
  commentsById: Record<string, { id: string; text: string; replyIds: string[] }>
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not initialize state from a prop and expect it to follow the prop: `useState(props.color)` only reads the prop on the first render. If you want the latest prop, use it directly. If you really want an initial value, name the prop `initialColor` to make that clear.",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: 'Order tracking (`"pending" | "paid" | "shipped" | "delivered" | "cancelled"`), file uploads (`"idle" | "uploading" | "done" | "failed"`) and checkout steps are all single status values. TanStack Query uses the same idea: `status` is `"pending" | "error" | "success"`.',
        },
        {
          type: "callout",
          tone: "vue",
          text: "The same rules apply in Vue. The difference: Vue's deep reactivity makes nested objects easy to mutate, so nesting hurts less there. In React, flat state is much easier to update immutably.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "List the visual states first; store which one is active.",
            "One `status` union beats several booleans.",
            "Derive what you can; store ids instead of duplicate objects.",
            "Keep state flat; normalize nested data by id.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 1c. PRESERVING AND RESETTING STATE
     * ==================================================================== */
    {
      slug: "preserving-and-resetting-state",
      title: "Preserving and resetting state",
      summary: "State belongs to a position in the tree; use key to reset it on purpose.",
      minutes: 6,
      blocks: [
        {
          type: "text",
          text: "Where does `useState` keep its value? Not in the component function (it re-runs every render) but in React, attached to the component's **position in the tree**. As long as the same component type renders at the same position, React keeps its state. Change the type or the position, and the state is destroyed.",
        },
        {
          type: "demo",
          demo: "state-preserve-reset",
          title: "Same position, different player",
          description:
            "Give Taylor some points, switch player, then try again with the key enabled.",
        },
        {
          type: "code",
          title: "The surprise: these two branches share state",
          code: `{isPlayerA ? <Scoreboard player="Taylor" /> : <Scoreboard player="Sarah" />}
// Same component type at the same position: React keeps the score.`,
        },
        {
          type: "code",
          title: "Reset on purpose with a key",
          code: `{isPlayerA ? (
  <Scoreboard key="Taylor" player="Taylor" />
) : (
  <Scoreboard key="Sarah" player="Sarah" />
)}
// Different keys = different components: each player has their own score.`,
        },
        {
          type: "callout",
          tone: "analogy",
          text: "State is like a seat number at a concert. React remembers what is on seat 7, not who sits there. A `key` is a name tag: now React remembers the person, and a new person gets a clean seat.",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "A chat app showing one conversation at a time: `<ChatWindow key={contactId} contact={contact} />` makes sure a half-typed message to Alya never shows up in Budi's conversation. The same trick resets an edit form when you select another record.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Never define a component inside another component. Each render creates a **new** component type at that position, so React destroys and recreates it, losing its state and the input focus on every keystroke.",
        },
        {
          type: "callout",
          tone: "vue",
          text: 'Vue behaves the same: elements are reused by position, and changing `:key` forces a fresh component (`<ChatWindow :key="contactId" />`). `<KeepAlive>` has no React equivalent; to keep state of a hidden component, keep it rendered (and hidden) or lift its state up.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "State lives at a position in the tree, not inside the function.",
            "Same type at the same position keeps state; a different type resets it.",
            "Use `key` to reset state when the identity changes.",
            "Never declare components inside components.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 2. ZUSTAND BASICS
     * ==================================================================== */
    {
      slug: "zustand-basics",
      title: "Zustand basics",
      summary:
        "A tiny store library: create a store, read it with selectors, change it with actions.",
      minutes: 8,
      blocks: [
        {
          type: "text",
          text: '**Zustand** (German for "state") is a small library for global client state. It needs no provider, almost no boilerplate, and works with TypeScript out of the box. This project uses it (`zustand` in `package.json`).',
        },
        {
          type: "callout",
          tone: "analogy",
          text: 'A Zustand store is a shared notice board in an office. Anyone can read it, and each person only looks at the section they care about (a **selector**). When someone updates the "lunch orders" section, only the people watching that section look up.',
        },
        { type: "heading", text: "Create a store" },
        {
          type: "code",
          title: "stores/cart.store.ts",
          code: `import { create } from "zustand"

type CartLine = { productId: string; quantity: number }

type CartState = {
  lines: CartLine[]
  addItem: (productId: string) => void
  removeItem: (productId: string) => void
  clear: () => void
}

export const useCartStore = create<CartState>()((set) => ({
  // state
  lines: [],

  // actions: call set() with the changes (Zustand merges them into the state)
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
    set((state) => ({ lines: state.lines.filter((line) => line.productId !== productId) })),
  clear: () => set({ lines: [] }),
}))`,
        },
        {
          type: "text",
          text: "`create` returns a **hook**. The function you pass receives `set` (and `get`). Like React state, updates must be immutable: return new arrays and objects.",
        },
        { type: "heading", text: "Read with selectors" },
        {
          type: "code",
          code: `// Header: only the count
const itemCount = useCartStore((state) =>
  state.lines.reduce((sum, line) => sum + line.quantity, 0),
)

// Product page: only the action (functions never change, so this never re-renders it)
const addItem = useCartStore((state) => state.addItem)

<button onClick={() => addItem(product.id)}>Add to cart</button>`,
        },
        {
          type: "text",
          text: "The function you pass to the hook is a **selector**. The component re-renders only when the value the selector returns changes. That is what makes Zustand fast: updating the cart does not re-render components that only read the theme.",
        },
        {
          type: "demo",
          demo: "state-shared-cart",
          title: "One store, three components",
          description:
            "The header, the product rows and the checkout button share the cart with no props.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Do not grab the whole store",
          text: "`const store = useCartStore()` (no selector) subscribes to **everything**: the component re-renders on every change anywhere in the store. Always select what you use. Also, a selector that builds a new object or array on every call (`state => ({ a: state.a, b: state.b })`) causes re-render loops; wrap it in `useShallow` (next lesson).",
        },
        { type: "heading", text: "Use it outside React" },
        {
          type: "code",
          code: `// In an axios interceptor, a router loader, or a test
const lines = useCartStore.getState().lines
useCartStore.getState().clear()

// React to changes outside components
const unsubscribe = useCartStore.subscribe((state) => console.log(state.lines.length))`,
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Typical Zustand stores in production: a shopping cart, a sidebar or command-palette open state, the current workspace in a SaaS app, an editor's selected elements, a music player's queue, toast notifications.",
        },
        {
          type: "callout",
          tone: "vue",
          text: 'Zustand is the closest thing to **Pinia**. `defineStore("cart", { state, getters, actions })` becomes `create((set, get) => ({ ...state, ...actions }))`. Getters become selectors. The one habit to unlearn: Pinia lets you write `this.lines.push(x)`; Zustand requires `set({ lines: [...lines, x] })`.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "`create` defines state and actions and returns a hook.",
            "Read with selectors so components re-render only for what they use.",
            "Update immutably with `set`.",
            "`getState()` and `subscribe()` work outside React.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 3. ZUSTAND IN PRACTICE
     * ==================================================================== */
    {
      slug: "zustand-in-practice",
      title: "Zustand in practice",
      summary:
        "Derived selectors, useShallow, persist and devtools middleware, slices, and testing stores.",
      minutes: 8,
      blocks: [
        { type: "heading", text: "How this project writes stores" },
        {
          type: "text",
          text: "Open `src/features/example/stores/example.store.ts`. Each feature keeps its stores in `stores/`, types the state, documents every field and action with a comment, and exports **selectors** next to the store for derived values:",
        },
        {
          type: "code",
          code: `export const selectDoubleCount = (state: ExampleState) => state.count * 2
export const selectIsAuthenticated = (state: ExampleState) => state.user.isLogin

// In a component
const isAuthenticated = useExampleStore(selectIsAuthenticated)`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Named selectors are Zustand's version of getters: reusable, testable, and they keep components free of store internals.",
        },
        { type: "heading", text: "Selecting several fields: useShallow" },
        {
          type: "code",
          code: `import { useShallow } from "zustand/react/shallow"

const { currency, compact } = usePreferencesStore(
  useShallow((state) => ({ currency: state.currency, compact: state.compact })),
)`,
        },
        {
          type: "text",
          text: "Without `useShallow`, the selector returns a brand-new object every time, so Zustand always thinks the value changed. `useShallow` compares the object's fields one by one instead.",
        },
        { type: "heading", text: "Middleware: persist and devtools" },
        {
          type: "code",
          title: "Save preferences to localStorage",
          code: `import { create } from "zustand"
import { devtools, persist } from "zustand/middleware"

export const usePreferencesStore = create<PreferencesState>()(
  devtools(
    persist(
      (set) => ({
        currency: "USD",
        compact: false,
        setCurrency: (currency) => set({ currency }),
        toggleCompact: () => set((state) => ({ compact: !state.compact })),
      }),
      { name: "shop-preferences" }, // localStorage key
    ),
  ),
)`,
        },
        {
          type: "demo",
          demo: "state-persisted-preferences",
          title: "Preferences that survive a reload",
          description: "Change the currency, view a product, then reload the browser tab.",
        },
        {
          type: "list",
          items: [
            "`persist` saves the state (not the functions) and restores it on load. Use `partialize` to save only some fields, and `version` + `migrate` when the shape changes.",
            "`devtools` connects the store to the Redux DevTools browser extension, so you can inspect every change.",
            "This course itself uses `persist` to remember which lessons you finished (`stores/progress.store.ts`).",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Never persist secrets such as access tokens in localStorage if you can avoid it: any script running on the page (an XSS bug, a malicious dependency) can read it. Prefer httpOnly cookies set by the server for authentication.",
        },
        { type: "heading", text: "Large stores: slices" },
        {
          type: "code",
          code: `const createCartSlice: StateCreator<AppState, [], [], CartSlice> = (set) => ({
  lines: [],
  addItem: (id) => set((state) => ({ lines: [...state.lines, { productId: id, quantity: 1 }] })),
})

const createUiSlice: StateCreator<AppState, [], [], UiSlice> = (set) => ({
  isCartOpen: false,
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
})

export const useAppStore = create<AppState>()((...args) => ({
  ...createCartSlice(...args),
  ...createUiSlice(...args),
}))`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "In a feature-based project like this one, prefer **several small stores** (one per feature) over one giant store with slices. Slices are useful when parts must update together atomically.",
        },
        { type: "heading", text: "Testing a store" },
        {
          type: "code",
          title: "cart.store.test.ts",
          code: `import { beforeEach, expect, it } from "vitest"
import { useCartStore } from "./cart.store"

beforeEach(() => useCartStore.setState({ lines: [] })) // reset between tests

it("adds the same product twice as quantity 2", () => {
  useCartStore.getState().addItem("mug")
  useCartStore.getState().addItem("mug")
  expect(useCartStore.getState().lines).toEqual([{ productId: "mug", quantity: 2 }])
})`,
        },
        {
          type: "callout",
          tone: "vue",
          text: 'Pinia has `pinia-plugin-persistedstate`; Zustand has `persist` built in. Pinia\'s setup stores and Zustand slices solve the same "big store" problem. Testing is similar too: call actions and assert on state, without rendering components.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Export named selectors next to the store for derived values.",
            "Use `useShallow` when selecting several fields as an object.",
            "`persist` saves to localStorage; `devtools` enables time-travel debugging.",
            "Prefer small feature stores; test them through `getState()`.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 4. REDUX TOOLKIT
     * ==================================================================== */
    {
      slug: "redux-toolkit",
      title: "Redux Toolkit",
      summary:
        "The most widely used state library: store, slices, dispatch, async thunks and RTK Query.",
      minutes: 10,
      blocks: [
        {
          type: "text",
          text: "**Redux** is the oldest and most widely used React state library. You will meet it in many existing codebases and job interviews. Modern Redux is written with **Redux Toolkit (RTK)**, which removes most of the boilerplate old Redux was known for. This project does not install Redux, so this lesson uses code only.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: 'Redux is a bank with one central ledger (the **store**). Nobody edits the ledger directly. You fill in a slip (an **action**: `{ type: "cart/itemAdded", payload: "mug" }`) and hand it to the teller (**dispatch**). The teller follows the bank\'s rules (**reducers**) to write the new balance. Because every change is a slip, you can replay the whole day (time-travel debugging).',
        },
        { type: "heading", text: "The flow" },
        {
          type: "code",
          language: "text",
          code: `Component --dispatch(action)--> Store --runs--> Reducer(state, action) --returns--> new state
    ^                                                                               |
    └──────────────────────── useSelector re-renders subscribers ───────────────────┘`,
        },
        { type: "heading", text: "1. A slice: state + reducers + actions in one place" },
        {
          type: "code",
          title: "features/cart/cartSlice.ts",
          code: `import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

type CartLine = { productId: string; quantity: number }
type CartState = { lines: CartLine[] }

const initialState: CartState = { lines: [] }

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    itemAdded(state, action: PayloadAction<string>) {
      const line = state.lines.find((item) => item.productId === action.payload)
      // RTK uses Immer: this "mutation" is turned into an immutable update for you
      if (line) line.quantity += 1
      else state.lines.push({ productId: action.payload, quantity: 1 })
    },
    itemRemoved(state, action: PayloadAction<string>) {
      state.lines = state.lines.filter((item) => item.productId !== action.payload)
    },
    cleared(state) {
      state.lines = []
    },
  },
})

export const { itemAdded, itemRemoved, cleared } = cartSlice.actions
export default cartSlice.reducer

// Selectors
export const selectItemCount = (state: RootState) =>
  state.cart.lines.reduce((sum, line) => sum + line.quantity, 0)`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Inside `createSlice` reducers you may write mutating code like `state.lines.push(...)` because Redux Toolkit uses **Immer**, which records the changes and produces a new immutable state. This only works inside RTK reducers; everywhere else in React, never mutate.",
        },
        { type: "heading", text: "2. The store and typed hooks" },
        {
          type: "code",
          title: "app/store.ts",
          code: `import { configureStore } from "@reduxjs/toolkit"
import { useDispatch, useSelector } from "react-redux"
import cartReducer from "../features/cart/cartSlice"

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    // user: userReducer, ...
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

// Use these instead of the plain hooks, so state and dispatch are typed
export const useAppSelector = useSelector.withTypes<RootState>()
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()`,
        },
        { type: "heading", text: "3. Provide the store" },
        {
          type: "code",
          title: "main.tsx",
          code: `import { Provider } from "react-redux"
import { store } from "./app/store"

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <App />
  </Provider>,
)`,
        },
        { type: "heading", text: "4. Use it in components" },
        {
          type: "code",
          code: `function AddToCartButton({ productId }: { productId: string }) {
  const dispatch = useAppDispatch()
  return <button onClick={() => dispatch(itemAdded(productId))}>Add to cart</button>
}

function CartBadge() {
  const count = useAppSelector(selectItemCount)
  return <span>{count}</span>
}`,
        },
        { type: "heading", text: "Async logic: createAsyncThunk" },
        {
          type: "code",
          code: `export const checkout = createAsyncThunk("cart/checkout", async (_, { getState }) => {
  const { cart } = getState() as RootState
  const response = await api.post("/orders", { lines: cart.lines })
  return response.data as Order
})

// In the slice:
extraReducers: (builder) => {
  builder
    .addCase(checkout.pending, (state) => { state.status = "submitting" })
    .addCase(checkout.fulfilled, (state) => { state.status = "idle"; state.lines = [] })
    .addCase(checkout.rejected, (state, action) => {
      state.status = "failed"
      state.error = action.error.message
    })
}`,
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "For fetching server data, Redux teams use **RTK Query**, which is included in Redux Toolkit and plays the same role as TanStack Query: caching, loading states, invalidation. Do not write thunks just to load lists.",
        },
        { type: "heading", text: "The same cart in Zustand, for comparison" },
        {
          type: "code",
          code: `export const useCartStore = create<CartState>()((set) => ({
  lines: [],
  itemAdded: (productId) =>
    set((state) => ({ lines: [...state.lines, { productId, quantity: 1 }] })),
}))

// No Provider, no dispatch:
const itemAdded = useCartStore((state) => state.itemAdded)`,
        },
        {
          type: "callout",
          tone: "warning",
          text: 'Do not put everything in Redux "because it is global". The same rules from the first lesson apply: form state stays in forms, server state in RTK Query or TanStack Query, URL state in the URL.',
        },
        {
          type: "callout",
          tone: "vue",
          text: "Redux is the ancestor of Vuex. `mutations` are reducers, `actions` with `commit` are thunks with `dispatch`, `getters` are selectors, and `modules` are slices. If you used Vuex, Redux will feel familiar; if you used Pinia, Zustand will.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Redux keeps one store changed only by dispatched actions handled in reducers.",
            "Redux Toolkit: `createSlice`, `configureStore`, typed hooks, Immer-powered reducers.",
            "Async work with `createAsyncThunk`; server data with RTK Query.",
            "More structure and tooling than Zustand, at the cost of more code.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 5. COMPARISON
     * ==================================================================== */
    {
      slug: "choosing-state-tools",
      title: "Zustand vs Redux vs Context vs TanStack Query",
      summary: "Compare the tools side by side, and learn why server state is a different problem.",
      minutes: 8,
      blocks: [
        { type: "heading", text: "Client state vs server state" },
        {
          type: "text",
          text: "**Client state** is owned by the browser: is the menu open, what is in the cart before checkout, dark mode. **Server state** is owned by a server and only borrowed: the product list, the user's orders. Server state can be changed by someone else at any time, so your copy goes stale. It needs caching, refetching, deduplication and invalidation. Those are different problems with different tools.",
        },
        {
          type: "code",
          title: "Wrong: server data copied into a client store",
          code: `const useProductStore = create((set) => ({
  products: [],
  isLoading: false,
  error: null,
  fetchProducts: async () => {
    set({ isLoading: true })
    try {
      set({ products: await api.getProducts(), isLoading: false })
    } catch (error) {
      set({ error, isLoading: false })
    }
  },
}))
// ...and now you also need: caching per query, refetch on focus, invalidation after edits,
// deduplicating two components that fetch at the same time, retries...`,
        },
        {
          type: "code",
          title: "Right: let TanStack Query own server state",
          code: `export const productQueries = {
  all: () => ["products"] as const,
  list: (filters: ProductFilters) =>
    queryOptions({
      queryKey: [...productQueries.all(), "list", filters],
      queryFn: () => api.getProducts(filters),
      staleTime: 60_000,
    }),
}

const { data, isPending, isError } = useQuery(productQueries.list(filters))

// After creating a product, refresh every product list:
queryClient.invalidateQueries({ queryKey: productQueries.all() })`,
        },
        {
          type: "demo",
          demo: "state-query-cache",
          title: "The query cache in action",
          description: "Open user 1, 2, 3, then go back to user 1: no loading the second time.",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "This project follows that rule: `src/features/example/services/queries.ts` defines a query key factory with `queryOptions`, and `src/plugins/tanstack/client.ts` sets the default `staleTime` and a retry policy. Zustand is used only for client state.",
        },
        { type: "heading", text: "Side by side" },
        {
          type: "table",
          headers: ["", "Context", "Zustand", "Redux Toolkit", "TanStack Query"],
          rows: [
            [
              "Made for",
              "Passing values down the tree",
              "Global client state",
              "Global client state, large teams",
              "Server state",
            ],
            ["Boilerplate", "Low", "Very low", "Medium", "Low"],
            ["Provider needed", "Yes", "No", "Yes", "Yes (one, at the root)"],
            ["Re-render control", "All consumers re-render", "Selectors", "Selectors", "Per query"],
            [
              "DevTools",
              "React DevTools",
              "Redux DevTools (middleware)",
              "Redux DevTools (built in)",
              "Query DevTools",
            ],
            [
              "Bundle size",
              "0 (built in)",
              "About 1 KB",
              "About 15 KB with react-redux",
              "About 13 KB",
            ],
            ["Learning curve", "Easy", "Easy", "Moderate", "Moderate"],
            [
              "Best for",
              "Theme, locale, auth user",
              "Cart, UI state, editors",
              "Big apps with strict conventions",
              "Any data from an API",
            ],
          ],
        },
        { type: "heading", text: "Decision guide" },
        {
          type: "list",
          ordered: true,
          items: [
            "Data comes from an API? **TanStack Query** (or RTK Query if the app already uses Redux).",
            "Value should be in the link (filters, page)? **URL search params**.",
            "Shared by a few nearby components? **Lift state up**.",
            "Rarely changing value needed everywhere? **Context**.",
            "Frequently changing shared client state? **Zustand** for most teams; **Redux Toolkit** if the codebase or team already standardizes on it.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "In practice the winning combination for new React apps is: TanStack Query for server state, the URL for filters, react-hook-form for forms, local state for UI, and one or two small Zustand stores. That is exactly this boilerplate's stack.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Vue equivalents: Context ~ provide/inject, Zustand ~ Pinia, Redux ~ Vuex, TanStack Query ~ TanStack Query for Vue (or Pinia Colada). The architectural advice is identical in both ecosystems.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Server state and client state are different problems.",
            "Never copy API data into a client store; use a query cache.",
            "Context for rare changes, Zustand or Redux for frequent shared client state.",
            "This project: TanStack Query + Zustand + URL + react-hook-form.",
          ],
        },
      ],
    },
  ],
}
