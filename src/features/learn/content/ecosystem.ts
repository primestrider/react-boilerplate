import type { Chapter } from "../models"

export const ecosystemChapter: Chapter = {
  id: "ecosystem",
  title: "Ecosystem and Patterns",
  description:
    "TypeScript with React, portals, higher-order components, animation, axios, TanStack Query and react-hook-form in depth.",
  lessons: [
    /* ======================================================================
     * 1. TYPESCRIPT WITH REACT
     * ==================================================================== */
    {
      slug: "typescript-with-react",
      title: "TypeScript with React",
      summary:
        "Type props, children, events, state, refs, context and generic components the way this project does.",
      minutes: 9,
      blocks: [
        {
          type: "text",
          text: "Every example in this course is TypeScript. TypeScript catches the mistakes React beginners make most (a missing prop, a typo in an event name, `undefined` where a string was expected) while you type, before the browser ever runs the code. This lesson collects the patterns you need.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: "Props types are the label on an electrical plug. Without them you find out the plug does not fit by trying (a runtime error). With them, the shape tells you before you even reach the socket.",
        },
        { type: "heading", text: "Props and children" },
        {
          type: "code",
          code: `import type { ReactNode } from "react"

type ButtonProps = {
  children: ReactNode               // anything renderable: text, elements, arrays, null
  variant?: "primary" | "secondary" // optional, limited to these two strings
  onClick?: () => void
}

export function Button({ children, variant = "primary", onClick }: ButtonProps) {
  return <button className={variant} onClick={onClick}>{children}</button>
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Prefer a `type` with destructured props over `React.FC`. It is the style used in this project and in the React docs, and it makes optional props and defaults explicit.",
        },
        { type: "heading", text: "Extending native elements" },
        {
          type: "code",
          title: "A Button that accepts every normal <button> attribute",
          code: `import type { ComponentProps } from "react"

type ButtonProps = ComponentProps<"button"> & { variant?: "primary" | "danger" }

export function Button({ variant = "primary", className = "", ...rest }: ButtonProps) {
  return <button className={variant + " " + className} {...rest} />
}

<Button type="submit" disabled aria-label="Save" variant="danger" /> // all type-checked`,
        },
        { type: "heading", text: "Events" },
        {
          type: "code",
          code: `import type { ChangeEvent, FormEvent, KeyboardEvent } from "react"

function handleChange(event: ChangeEvent<HTMLInputElement>) {
  setQuery(event.target.value)
}
function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
}
function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
  if (event.key === "Enter") search()
}

// Inline handlers infer the type for free:
<input onChange={(event) => setQuery(event.target.value)} />`,
        },
        { type: "heading", text: "State, refs and reducers" },
        {
          type: "code",
          code: `const [count, setCount] = useState(0)                      // inferred: number
const [user, setUser] = useState<User | null>(null)       // say it when it starts empty
const [status, setStatus] = useState<"idle" | "loading">("idle")

const inputRef = useRef<HTMLInputElement>(null)           // DOM ref
const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined) // value ref

// Discriminated union actions: each case knows its own fields
type Action = { type: "added"; text: string } | { type: "removed"; id: number }`,
        },
        { type: "heading", text: "Generic components" },
        {
          type: "text",
          text: "A component that works with any kind of item (a select, a table, a list) can be **generic**: TypeScript then checks that `renderItem` and `getKey` match the items you pass.",
        },
        {
          type: "code",
          title: "Real life: a reusable data list",
          code: `type DataListProps<T> = {
  items: T[]
  getKey: (item: T) => string | number
  renderItem: (item: T) => ReactNode
  emptyText?: string
}

export function DataList<T>({ items, getKey, renderItem, emptyText = "Nothing here yet" }: DataListProps<T>) {
  if (items.length === 0) return <p>{emptyText}</p>
  return <ul>{items.map((item) => <li key={getKey(item)}>{renderItem(item)}</li>)}</ul>
}

<DataList
  items={orders}                         // Order[]
  getKey={(order) => order.id}           // order is typed as Order
  renderItem={(order) => <OrderRow order={order} />}
/>`,
        },
        { type: "heading", text: "Types from the source of truth" },
        {
          type: "list",
          items: [
            "Form types from zod: `type LoginForm = z.infer<typeof loginSchema>` (see `src/features/example/models/form.schema.ts`).",
            "API types next to the service: `src/features/example/models/api.model.ts`, used as `axiosInstance.get<Post[]>(...)`.",
            'Typed translation keys: this project\'s i18n setup makes `t("features.learn.lesson.next")` a checked key (`src/plugins/language/i18next.d.ts`).',
            "Typed route paths: constants like `LearnPagePath` instead of loose strings.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: 'Avoid `any` and the non-null `!` as a habit. `any` turns off checking for everything it touches; `!` tells TypeScript "trust me" and crashes at runtime when you are wrong. Narrow instead: `if (!user) return null`. This project\'s lint rules (`recommendedTypeChecked`) flag unsafe `any` flows.',
        },
        {
          type: "callout",
          tone: "realWorld",
          text: 'Run `npm run type-check` (it runs `tsc -b`). CI runs it too, so a type error blocks a merge just like a failing test. The strict options in `tsconfig.app.json` (`strict`, `noUncheckedIndexedAccess`) make array access return `T | undefined`, which catches "index out of range" bugs.',
        },
        {
          type: "callout",
          tone: "vue",
          text: '`defineProps<ButtonProps>()` becomes the function parameter type; `defineEmits<{ (e: "save", id: number): void }>()` becomes a callback prop `onSave: (id: number) => void`. Generic components exist in both: Vue\'s `<script setup generic="T">` is React\'s `function DataList<T>()`.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            'Type props with a `type`; use `ReactNode` for children and `ComponentProps<"button">` to extend elements.',
            "Use React's event types; inline handlers infer them.",
            "Give `useState` a type when it starts empty; use unions for status.",
            "Generic components keep reusable lists and tables type-safe.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 2. PORTALS
     * ==================================================================== */
    {
      slug: "portals",
      title: "Portals: rendering outside the parent",
      summary:
        "Render modals, toasts and tooltips into document.body while keeping them in the React tree.",
      minutes: 6,
      blocks: [
        {
          type: "text",
          text: "A component's HTML normally appears inside its parent's HTML. That is a problem for modals, toasts, dropdown menus and tooltips: if any ancestor has `overflow: hidden`, a `transform`, or a lower `z-index`, your modal is clipped or hidden behind other content. A **portal** renders a component's HTML somewhere else in the page, usually at the end of `document.body`.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: "A portal is a video call. You stay in your room (the component tree: props, context and events still work), but your face appears on a big screen in another room (the DOM node you chose).",
        },
        {
          type: "demo",
          demo: "ecosystem-portal-modal",
          title: "Modal with and without a portal",
          description:
            "Open both versions. The card clips the inline one; the portal one covers the page.",
        },
        {
          type: "code",
          title: "createPortal",
          code: `import { createPortal } from "react-dom"

function Modal({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return createPortal(
    <div className="fixed inset-0 bg-black/60" onClick={onClose}>
      <div role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.body, // where the HTML goes
  )
}`,
        },
        { type: "heading", text: "What stays the same" },
        {
          type: "list",
          items: [
            "**Context** still works: the modal can use `useTranslation()`, the query client and your stores.",
            "**Events bubble through the React tree**, not the DOM tree: a click inside the portal reaches `onClick` handlers on the component's React parents.",
            "**State and props** behave exactly as if it were rendered in place.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "For simple modals, the native `<dialog>` element with `showModal()` also escapes clipping (it renders in the browser's top layer) and handles Escape and focus for you. Libraries like Radix UI and React Aria use portals plus careful focus management; prefer them for complex dialogs, menus and popovers.",
        },
        {
          type: "callout",
          tone: "warning",
          text: 'A portal moves the HTML, not the accessibility work. A modal still needs `role="dialog"`, `aria-modal`, a label, focus moved inside when it opens and returned when it closes, and Escape to close.',
        },
        {
          type: "callout",
          tone: "realWorld",
          text: 'Confirmation dialogs ("Delete this invoice?"), toast notification stacks, dropdowns inside scrollable tables, tooltips on chart points, and cookie banners are all usually rendered through portals.',
        },
        {
          type: "callout",
          tone: "vue",
          text: 'This is Vue\'s `<Teleport to="body">`. `createPortal(children, document.body)` is the same idea written as a function call.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "`createPortal(jsx, domNode)` renders HTML elsewhere in the page.",
            "Use it for modals, toasts, menus and tooltips that must escape clipping.",
            "Context, props and event bubbling still follow the React tree.",
            "Accessibility (role, focus, Escape) is still your job, or a library's.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 3. HIGHER-ORDER COMPONENTS
     * ==================================================================== */
    {
      slug: "higher-order-components",
      title: "Higher-order components",
      summary:
        "Functions that wrap a component to add behavior, why older code uses them, and what replaced them.",
      minutes: 6,
      blocks: [
        {
          type: "text",
          text: "A **higher-order component (HOC)** is a function that takes a component and returns a new component with extra behavior. It is a pattern, not an API. You will see HOCs in older codebases and in some libraries, so you need to read them, even though new code usually uses hooks.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: "A HOC is a phone case. The phone (your component) stays the same; the case adds something around it: a stand, a card holder, extra protection. You can put the same case design on many phones.",
        },
        {
          type: "code",
          title: "A HOC that checks permissions",
          code: `function withPermission<P extends object>(Wrapped: ComponentType<P>, minimumRole: Role) {
  function WithPermission(props: P & { role: Role }) {
    if (ROLE_LEVEL[props.role] < ROLE_LEVEL[minimumRole]) {
      return <p>Requires the {minimumRole} role.</p>
    }
    return <Wrapped {...props} />
  }
  WithPermission.displayName = "withPermission(" + (Wrapped.displayName ?? Wrapped.name) + ")"
  return WithPermission
}

const DeleteProductForAdmins = withPermission(DeleteProductButton, "admin")`,
        },
        {
          type: "demo",
          demo: "ecosystem-hoc",
          title: "Permission HOC",
          description: "Change the role and see which wrapped buttons appear.",
        },
        { type: "heading", text: "The same thing with a hook and a component" },
        {
          type: "code",
          code: `// A hook for the logic
function useHasRole(minimumRole: Role) {
  const role = useAuthStore((state) => state.role)
  return ROLE_LEVEL[role] >= ROLE_LEVEL[minimumRole]
}

// A wrapper component for the UI
function RequireRole({ role, children }: { role: Role; children: ReactNode }) {
  return useHasRole(role) ? children : <p>Requires the {role} role.</p>
}

<RequireRole role="admin">
  <DeleteProductButton />
</RequireRole>`,
        },
        {
          type: "table",
          headers: ["", "HOC", "Hook / wrapper component"],
          rows: [
            ["Where the logic is visible", "Hidden inside the wrapper", "Right where it is used"],
            [
              "Prop name collisions",
              "Possible (two HOCs inject `data`)",
              "None, you name the variables",
            ],
            ["Stacking", "`withA(withB(withC(Component)))`", "Several hook calls, flat"],
            ["TypeScript", "Generic types get complex", "Simple"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: 'Never call a HOC inside a component body (`const Safe = withPermission(Button, "admin")` inside `render`). That creates a new component type on every render, so React unmounts and remounts it each time and its state is lost. Create HOC results once, at module level.',
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "You will meet HOCs in older Redux code (`connect(mapState)(Component)`), React Router v5 (`withRouter`), and some analytics, i18n and feature-flag libraries. `memo(Component)` is itself a built-in HOC.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Vue 2 used mixins for the same purpose and had the same problems (hidden logic, name collisions). Vue 3 replaced them with composables; React replaced HOCs with hooks. Same evolution, same reasons.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "A HOC is `(Component) => NewComponent` that adds behavior.",
            "Create HOC results at module level, never during render.",
            "Prefer hooks and wrapper components in new code.",
            "Recognize HOCs in older code: `connect`, `withRouter`, `memo`.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 4. ANIMATION
     * ==================================================================== */
    {
      slug: "animation",
      title: "Animation in React",
      summary:
        "CSS transitions, the Web Animations API and animation libraries, with reduced-motion support.",
      minutes: 7,
      blocks: [
        {
          type: "text",
          text: "Good animation explains what happened: a toast slides in so you notice it, a deleted row fades out so you see where it went, a wrong password shakes. Bad animation slows users down. Start with CSS; reach for a library when you need enter/exit, layout or gesture animations.",
        },
        {
          type: "demo",
          demo: "ecosystem-animation",
          title: "Toasts and a shake, no library",
          description: "Enter a wrong code to shake the input, then REACT19 to show a toast.",
        },
        { type: "heading", text: "Level 1: CSS transitions driven by state" },
        {
          type: "code",
          code: `<div
  className={
    "transition-[opacity,translate] duration-300 motion-reduce:transition-none " +
    (isOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0")
  }
>
  <DropdownMenu />
</div>`,
        },
        {
          type: "text",
          text: "React changes a class; the browser animates between the two styles. Animate only `transform`/`translate`/`scale` and `opacity`: they run on the GPU without recalculating layout. Animating `width`, `height`, `top` or `left` causes jank.",
        },
        { type: "heading", text: "Level 2: the Web Animations API" },
        {
          type: "code",
          title: "Imperative one-off animations, from an event handler",
          code: `const inputRef = useRef<HTMLInputElement>(null)

function shake() {
  inputRef.current?.animate(
    [{ transform: "translateX(0)" }, { transform: "translateX(-8px)" }, { transform: "translateX(8px)" }, { transform: "translateX(0)" }],
    { duration: 300, easing: "ease-out" },
  )
}`,
        },
        { type: "heading", text: "Level 3: an animation library" },
        {
          type: "text",
          text: "CSS cannot animate an element that is being **removed** (React deletes it immediately) or smoothly move items when a list reorders. Libraries solve this. **Motion** (formerly Framer Motion) is the most popular; React Spring and GSAP are alternatives. They are not installed in this project; this is what the code looks like:",
        },
        {
          type: "code",
          title: "Motion: enter, exit and layout animations",
          code: `import { AnimatePresence, motion } from "motion/react"

<AnimatePresence>
  {toasts.map((toast) => (
    <motion.li
      key={toast.id}
      layout                                   // smoothly move when siblings change
      initial={{ opacity: 0, y: 8 }}           // enter from
      animate={{ opacity: 1, y: 0 }}           // to
      exit={{ opacity: 0, x: 16 }}             // leave before removal
    >
      {toast.text}
    </motion.li>
  ))}
</AnimatePresence>`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Respect reduced motion",
          text: 'Some users get dizzy or nauseous from motion and turn on "reduce motion" in their OS. Always provide a fallback: Tailwind\'s `motion-safe:` / `motion-reduce:` variants, `window.matchMedia("(prefers-reduced-motion: reduce)")` before calling `animate()`, or Motion\'s `useReducedMotion()`. The demo above does both.',
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Typical product animations: toast notifications, dropdown and modal open/close, skeleton shimmer while loading, list items being added or removed, drag-and-drop in kanban boards, and page transitions. Keep them short (150-300 ms).",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Vue has `<Transition>` and `<TransitionGroup>` built in, with enter/leave classes. React has none built in: CSS classes cover enter states, and `AnimatePresence` from Motion is the closest equivalent to `<Transition>` for leave animations.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Start with CSS transitions toggled by state; animate transform and opacity only.",
            "Use `element.animate()` for one-off imperative effects.",
            "Use a library (Motion) for exit, layout and gesture animations.",
            "Always honor `prefers-reduced-motion`.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 5. AXIOS
     * ==================================================================== */
    {
      slug: "axios",
      title: "Calling APIs with axios",
      summary:
        "One configured client, typed service functions, interceptors for auth and errors, the way this project is built.",
      minutes: 9,
      blocks: [
        {
          type: "text",
          text: "**axios** is an HTTP client: a nicer `fetch`. It parses JSON automatically, rejects on HTTP errors (fetch does not), supports timeouts and request cancellation, and has **interceptors**: functions that run on every request and response. This project builds its whole API layer on it.",
        },
        { type: "heading", text: "Layer 1: one configured instance" },
        {
          type: "code",
          title: "src/plugins/axios/index.ts",
          code: `import axios from "axios"
import { env } from "@/plugins/env"
import { setupInterceptors } from "./interceptor"

const axiosInstance = axios.create({
  baseURL: env.VITE_API_BASE_URL, // e.g. https://api.myshop.com
  headers: { "Content-Type": "application/json" },
  timeout: 30 * 1000,
})

setupInterceptors(axiosInstance)

export default axiosInstance`,
        },
        { type: "heading", text: "Layer 2: typed service functions per feature" },
        {
          type: "code",
          title: "features/orders/services/api.ts",
          code: `import axiosInstance from "@/plugins/axios"
import type { Order, OrderInput } from "../models"

export const fetchOrders = async (page: number): Promise<Order[]> => {
  const { data } = await axiosInstance.get<Order[]>("/orders", { params: { page } })
  return data
}

export const createOrder = async (input: OrderInput): Promise<Order> => {
  const { data } = await axiosInstance.post<Order>("/orders", input)
  return data
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Components never call axios directly. They call TanStack Query hooks, which call service functions, which call the axios instance. Each layer does one job, and tests can mock the service module (see the Testing chapter).",
        },
        { type: "heading", text: "Layer 3: interceptors" },
        {
          type: "demo",
          demo: "ecosystem-axios-interceptors",
          title: "Follow a request through the interceptors",
          description:
            "A fake server answers each URL with a different status. Watch where each step happens.",
        },
        {
          type: "code",
          title: "The shape of this project's interceptors (simplified)",
          code: `axiosInstance.interceptors.request.use((config) => {
  // Auth uses an HttpOnly cookie set by the backend; JavaScript never reads it.
  // Send credentials and the CSRF header only to our own API, never to third parties.
  const ownApi = isOwnApiRequest(axiosInstance, config)
  config.withCredentials = ownApi
  config.withXSRFToken = ownApi
  return config
})

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) notifyUnauthorized() // session expired
    // Normalize every failure into one error type the whole app understands
    return Promise.reject(new ApiError(error.message, {
      status: error.response?.status,
      data: error.response?.data,
      cause: error,
    }))
  },
)`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Security choices in this project",
          text: "The session lives in an **HttpOnly cookie**, not in localStorage, so a malicious script cannot steal it. Credentials and the CSRF header are only sent when the request's origin equals the API origin, so calling a third-party API never leaks them. Copy these rules when you add your own interceptors.",
        },
        { type: "heading", text: "Cancelling requests" },
        {
          type: "code",
          code: `// TanStack Query passes an AbortSignal; forward it to axios
export const searchProducts = async (query: string, signal?: AbortSignal) => {
  const { data } = await axiosInstance.get<Product[]>("/products", { params: { q: query }, signal })
  return data
}

useQuery({
  queryKey: ["products", query],
  queryFn: ({ signal }) => searchProducts(query, signal), // aborted when the query changes
})`,
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Real APIs add more interceptors: attaching a language header (`Accept-Language`), adding a request id for tracing, refreshing an expired session once and retrying, and logging errors to Sentry. Keep each one small and documented.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Identical in Vue: axios is framework-agnostic. A Vue project's `plugins/axios` with interceptors moves to React unchanged; only the layer above it changes (TanStack Query for React instead of Vue Query or Pinia actions).",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "One axios instance with `baseURL`, headers and timeout.",
            "Typed service functions per feature; components never call axios directly.",
            "Interceptors handle credentials, 401s and error normalization in one place.",
            "Forward `AbortSignal` to cancel stale requests.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 6. TANSTACK QUERY IN DEPTH
     * ==================================================================== */
    {
      slug: "tanstack-query-in-depth",
      title: "TanStack Query in depth",
      summary:
        "Query keys, staleTime, mutations, invalidation, optimistic updates and dependent queries.",
      minutes: 10,
      blocks: [
        {
          type: "text",
          text: "You met TanStack Query in the state chapter as the home for server state. This lesson goes deeper into how you use it day to day: reading with `useQuery`, writing with `useMutation`, and keeping the cache in sync.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: "TanStack Query is a smart fridge. Each shelf has a label (the **query key**). When you open a shelf, you get what is there immediately, even if it is a bit old, and the fridge quietly orders fresh food if the label says it is **stale**. When you cook something new (a **mutation**), you tell the fridge which shelves are now outdated (**invalidation**).",
        },
        { type: "heading", text: "Query keys and the key factory" },
        {
          type: "code",
          title: "This project's pattern (src/features/example/services/queries.ts)",
          code: `export const postQueries = {
  all: () => ["jsonplaceholder", "posts"] as const,
  list: () => queryOptions({ queryKey: [...postQueries.all(), "list"], queryFn: fetchPosts }),
  detail: (id: number) =>
    queryOptions({
      queryKey: [...postQueries.all(), "detail", id],
      queryFn: () => fetchPostById(id),
    }),
}

const { data } = useQuery(postQueries.detail(1))
queryClient.invalidateQueries({ queryKey: postQueries.all() }) // every post query at once`,
        },
        {
          type: "list",
          items: [
            "The key **identifies** the data: same key, same cache entry, shared by every component that asks for it.",
            "Put every variable the fetch depends on into the key (`id`, `filters`, `page`). A new key means a new request.",
            "Keys go from general to specific, so you can invalidate a whole group.",
          ],
        },
        { type: "heading", text: "Fresh, stale and refetching" },
        {
          type: "table",
          headers: ["Option", "Meaning", "This project"],
          rows: [
            [
              "`staleTime`",
              "How long data counts as fresh (no refetch)",
              "1 minute (`src/plugins/tanstack/client.ts`)",
            ],
            ["`gcTime`", "How long unused data stays in memory", "Default: 5 minutes"],
            ["`refetchOnWindowFocus`", "Refetch stale data when the tab regains focus", "Off"],
            ["`retry`", "Retry failed requests", "Only network errors, 408, 429 and 5xx, once"],
          ],
        },
        { type: "heading", text: "Mutations and invalidation" },
        {
          type: "demo",
          demo: "ecosystem-query-mutation",
          title: "Tasks with mutations",
          description:
            'Add a task, toggle one, then tick "Make the next request fail" and toggle again to see the rollback.',
        },
        {
          type: "code",
          title: "Create, then invalidate",
          code: `const queryClient = useQueryClient()

const createTask = useMutation({
  mutationFn: taskApi.create,
  onSuccess: () => queryClient.invalidateQueries({ queryKey: taskQueries.all() }),
})

<button disabled={createTask.isPending} onClick={() => createTask.mutate(title)}>Add</button>
{createTask.isError && <p>{createTask.error.message}</p>}`,
        },
        {
          type: "code",
          title: "Optimistic update with rollback",
          code: `const toggleTask = useMutation({
  mutationFn: taskApi.toggle,
  onMutate: async (id) => {
    await queryClient.cancelQueries({ queryKey: taskQueries.list().queryKey }) // avoid overwrites
    const previous = queryClient.getQueryData(taskQueries.list().queryKey)
    queryClient.setQueryData(taskQueries.list().queryKey, (tasks = []) =>
      tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    )
    return { previous } // becomes "context" below
  },
  onError: (_error, _id, context) =>
    queryClient.setQueryData(taskQueries.list().queryKey, context?.previous), // roll back
  onSettled: () => queryClient.invalidateQueries({ queryKey: taskQueries.all() }), // sync
})`,
        },
        { type: "heading", text: "More patterns you will need" },
        {
          type: "code",
          code: `// Dependent query: wait until we know the user
const { data: user } = useQuery(userQueries.me())
const { data: orders } = useQuery({
  ...orderQueries.byUser(user?.id ?? 0),
  enabled: Boolean(user), // does not run until user exists
})

// Pagination without flashing a spinner between pages
const { data, isPlaceholderData } = useQuery({
  ...productQueries.list({ page }),
  placeholderData: keepPreviousData,
})

// Prefetch on hover so the next page opens instantly
<Link to={"/products/" + id} onMouseEnter={() => queryClient.prefetchQuery(productQueries.detail(id))}>`,
        },
        {
          type: "callout",
          tone: "warning",
          text: 'Do not copy query data into `useState` or a store to "edit it". Read it from the query; write through a mutation; let invalidation or `setQueryData` update the cache. Two copies always drift apart.',
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Open the TanStack Query Devtools (installed in this project, shown in development by `src/plugins/tanstack/index.tsx`) while using the demo on the example page: you can see every key, its status, when it goes stale, and trigger refetches by hand.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "TanStack Query for Vue has the same API: `useQuery`, `useMutation`, `queryClient.invalidateQueries`. The only difference is that options can be refs in Vue. Concepts and key factories transfer directly.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Keys identify data; build them with a factory; include every input.",
            "`staleTime` controls refetching; this project sets it to one minute.",
            "Mutations write; invalidation or `setQueryData` keeps the cache in sync.",
            "Optimistic updates: snapshot, update, roll back on error, invalidate on settle.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 7. REACT HOOK FORM IN DEPTH
     * ==================================================================== */
    {
      slug: "react-hook-form-in-depth",
      title: "react-hook-form in depth",
      summary:
        "Schemas with zod, dynamic field arrays, watching values, server errors and reusable fields.",
      minutes: 9,
      blocks: [
        {
          type: "text",
          text: "The Forms lesson showed the basics. Real forms have lists of items, fields that depend on each other, and errors coming back from the server. react-hook-form handles all of them while keeping re-renders low: inputs are uncontrolled and registered, so typing in one field does not re-render the whole form.",
        },
        { type: "heading", text: "The setup used in this project" },
        {
          type: "code",
          code: `const invoiceSchema = z.object({
  customer: z.string().trim().min(2, "Enter the customer name"),
  email: z.email("Enter a valid email"),
  items: z
    .array(z.object({
      description: z.string().trim().min(1, "Describe the item"),
      quantity: z.number().int().min(1, "At least 1"),
      price: z.number().min(0, "Cannot be negative"),
    }))
    .min(1, "Add at least one item"),
})
type InvoiceValues = z.infer<typeof invoiceSchema>

const { register, control, handleSubmit, formState: { errors, isSubmitting } } =
  useForm<InvoiceValues>({
    resolver: zodResolver(invoiceSchema),
    mode: "onTouched", // validate a field after the user leaves it
    defaultValues: { customer: "", email: "", items: [{ description: "", quantity: 1, price: 0 }] },
  })`,
        },
        { type: "heading", text: "Dynamic lists: useFieldArray" },
        {
          type: "demo",
          demo: "ecosystem-invoice-form",
          title: "An invoice with line items",
          description:
            "Add and remove items, watch the total, and submit with empty fields to see errors.",
        },
        {
          type: "code",
          code: `const { fields, append, remove } = useFieldArray({ control, name: "items" })

{fields.map((field, index) => (
  <div key={field.id}> {/* field.id, never the index */}
    <input {...register(\`items.\${index}.description\`)} />
    <input type="number" {...register(\`items.\${index}.quantity\`, { valueAsNumber: true })} />
    <button type="button" onClick={() => remove(index)}>Remove</button>
  </div>
))}
<button type="button" onClick={() => append({ description: "", quantity: 1, price: 0 })}>Add item</button>`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Number inputs give strings. Use `{ valueAsNumber: true }` in `register`, or `z.coerce.number()` in the schema, so your values match the schema type.",
        },
        { type: "heading", text: "Watching values without re-rendering everything" },
        {
          type: "code",
          code: `// Only this small component re-renders when items change
function InvoiceTotal({ control }: { control: Control<InvoiceValues> }) {
  const items = useWatch({ control, name: "items" })
  const total = items.reduce((sum, item) => sum + item.quantity * item.price, 0)
  return <p>Total: {total.toFixed(2)}</p>
}`,
        },
        { type: "heading", text: "Errors from the server" },
        {
          type: "code",
          code: `const onSubmit = async (values: SignupValues) => {
  try {
    await signup(values)
  } catch (error) {
    if (error instanceof ApiError && error.status === 409) {
      setError("email", { type: "server", message: "This email is already registered" })
      return
    }
    setError("root", { message: "Something went wrong. Please try again." })
  }
}

{errors.root && <p role="alert">{errors.root.message}</p>}`,
        },
        { type: "heading", text: "Reusable fields" },
        {
          type: "text",
          text: "Repeating label + input + error markup in every form gets old. This project has `src/shared/components/BaseFormField.tsx`, a shared field that wires the label, `aria-invalid`, `aria-describedby` and the error message for you. For non-native inputs (date pickers, comboboxes), use `Controller` or `useController` to connect them to the form.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not mix `value`/`onChange` from `useState` with `register` on the same input: one of them wins and the other silently goes stale. Either let react-hook-form own the field, or use `Controller` for a controlled component.",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Invoices, order forms with line items, job applications with several work experiences, survey builders and admin forms with nested addresses all use `useFieldArray`, schemas and server-side error mapping.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "The closest Vue equivalent is VeeValidate: `useForm({ validationSchema: toTypedSchema(schema) })`, `useFieldArray` and `setFieldError` map almost one to one. The zod schemas themselves can be shared between a Vue and a React app unchanged.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "zod schema + `zodResolver` + `z.infer` gives validation and types from one source.",
            "`useFieldArray` for dynamic lists, keyed by `field.id`.",
            "`useWatch` in a small child for live derived values.",
            "Map server errors with `setError`, including a form-level `root` error.",
          ],
        },
      ],
    },
  ],
}
