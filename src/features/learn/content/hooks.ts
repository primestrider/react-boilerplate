import type { Chapter } from "../models"

export const hooksChapter: Chapter = {
  id: "hooks",
  title: "Hooks and Patterns",
  description:
    "Effects, refs, context, reducers, custom hooks, composition, error handling and what is new in React 19.",
  lessons: [
    /* ======================================================================
     * 1. RULES OF HOOKS AND LIFECYCLE
     * ==================================================================== */
    {
      slug: "rules-of-hooks",
      title: "Hooks and the component lifecycle",
      summary:
        "What hooks are, the two rules you must never break, and how a component lives and dies.",
      minutes: 6,
      blocks: [
        {
          type: "text",
          text: "A **hook** is a function whose name starts with `use` and which gives a component access to a React feature: `useState` for memory, `useEffect` for side effects, `useRef` for references, `useContext` for shared data, and more. You already used one.",
        },
        { type: "heading", text: "The life of a component" },
        {
          type: "list",
          items: [
            "**Mount**: the component appears on screen for the first time. React calls the function, creates its state, and inserts its DOM.",
            "**Update (re-render)**: its state, its props, or a context it reads changed. React calls the function again and patches the DOM differences.",
            "**Unmount**: it disappears (you navigated away, a condition became false). React removes its DOM and throws its state away.",
          ],
        },
        {
          type: "callout",
          tone: "analogy",
          text: "A component is like an employee's shift. Mount is clocking in (set up the desk), updates are the tasks during the day, unmount is clocking out (clean the desk, turn off the lights). Effects are how you set up the desk and clean it again.",
        },
        { type: "heading", text: "The two rules of hooks" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Only call hooks at the top level** of a component or custom hook. Never inside `if`, loops, nested functions, or after an early `return`.",
            "**Only call hooks from React functions**: components and custom hooks. Not from regular helpers or event handlers.",
          ],
        },
        {
          type: "text",
          text: "Why? React does not know hooks by name. It remembers them **by call order**: the first `useState` call gets slot 1, the second gets slot 2. If a hook is skipped on one render because of an `if`, every slot after it shifts and components read the wrong state.",
        },
        {
          type: "code",
          title: "Wrong: a hook inside a condition",
          code: `function Profile({ user }: { user: User | null }) {
  if (!user) return <LoginPrompt />          // early return...
  const [tab, setTab] = useState("posts")   // ...so this hook is skipped sometimes
  return <Tabs value={tab} onChange={setTab} />
}`,
        },
        {
          type: "code",
          title: "Right: hooks first, conditions after",
          code: `function Profile({ user }: { user: User | null }) {
  const [tab, setTab] = useState("posts")
  if (!user) return <LoginPrompt />
  return <Tabs value={tab} onChange={setTab} />
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "You do not need to memorize this. `eslint-plugin-react-hooks` is enabled in this project (`eslint.config.js`) and flags every violation. Run `npm run lint` and treat its hook errors as real bugs, not style.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Why do I see everything twice in development?",
          text: "`<StrictMode>` in `src/main.tsx` mounts every component, unmounts it, and mounts it again in development. It does this to prove your effects clean up properly. If something breaks under this double mount (two subscriptions, two timers), it would break in production too, for example when a user navigates back and forth.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Vue composables have no call-order rule because `setup` runs once. React hooks run on every render, so the order must be stable. Vue lifecycle hooks map like this: `onMounted` and `onUnmounted` become one `useEffect` with a cleanup; `onUpdated` is rarely needed because the component body itself re-runs on update.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Hooks are `use*` functions that plug a component into React features.",
            "Components mount, update (re-render) and unmount.",
            "Call hooks unconditionally, at the top level, in the same order every render.",
            "StrictMode double-mounts in development to catch missing cleanups.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 2. useEffect
     * ==================================================================== */
    {
      slug: "use-effect",
      title: "useEffect: syncing with the outside world",
      summary:
        "Run code after render to connect to timers, browser APIs, sockets and other systems.",
      minutes: 9,
      blocks: [
        {
          type: "text",
          text: "Rendering must be **pure**: given the same props and state, a component returns the same JSX and touches nothing else. But apps must also talk to things outside React: start a timer, listen to window resize, open a WebSocket, update the tab title, use a map widget. Those are **side effects**, and `useEffect` is where they go.",
        },
        {
          type: "code",
          title: "Anatomy of an effect",
          code: `useEffect(() => {
  // 1. Setup: runs after React has updated the screen
  const connection = createConnection(roomId)
  connection.connect()

  // 2. Cleanup: runs before the next setup, and when the component unmounts
  return () => connection.disconnect()
}, [roomId]) // 3. Dependencies: re-run only when roomId changes`,
        },
        {
          type: "table",
          headers: ["Dependency array", "When the effect runs"],
          rows: [
            ["`[roomId]`", "After the first render, then whenever `roomId` changes"],
            ["`[]`", "Once after mount (and cleanup on unmount)"],
            ["omitted", "After **every** render (rarely what you want)"],
          ],
        },
        {
          type: "callout",
          tone: "analogy",
          text: "An effect is like a hotel check-in and check-out. The setup checks you in (open the connection). The cleanup checks you out (close it). If your room number changes (`roomId`), you check out of the old room before checking into the new one. Forget to check out and you pay for rooms you no longer use: that is a memory leak.",
        },
        {
          type: "demo",
          demo: "hooks-stopwatch",
          title: "Stopwatch with and without cleanup",
          description:
            "First use it normally. Then turn on the bug and press Start and Pause a few times.",
        },
        {
          type: "code",
          title: "The stopwatch effect",
          code: `useEffect(() => {
  if (!isRunning) return
  const intervalId = setInterval(() => setSeconds((s) => s + 1), 1000)
  return () => clearInterval(intervalId) // without this, every Start adds another interval
}, [isRunning])`,
        },
        { type: "heading", text: "Real-life effects" },
        {
          type: "demo",
          demo: "hooks-window-size",
          title: "Listening to a browser event",
          description: "A responsive layout that reads the window width.",
        },
        {
          type: "code",
          title: "Common effects you will write",
          code: `// Keep the browser tab title in sync (unread messages)
useEffect(() => {
  document.title = unread > 0 ? "(" + unread + ") Inbox" : "Inbox"
}, [unread])

// Subscribe to a WebSocket for live prices
useEffect(() => {
  const socket = new WebSocket("wss://example.com/prices/" + symbol)
  socket.onmessage = (event) => setPrice(JSON.parse(event.data).price)
  return () => socket.close()
}, [symbol])

// Close a dropdown with the Escape key
useEffect(() => {
  if (!isOpen) return
  const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setIsOpen(false)
  window.addEventListener("keydown", onKeyDown)
  return () => window.removeEventListener("keydown", onKeyDown)
}, [isOpen])`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Never lie about dependencies",
          text: 'Every value from the component that the effect reads (props, state, functions defined in the component) must be in the dependency array. Leaving one out to "run it only once" makes the effect use stale values. The lint rule `react-hooks/exhaustive-deps` lists what is missing. If an effect runs too often, change the code (move the function inside the effect, use an updater function), not the array.',
        },
        {
          type: "callout",
          tone: "realWorld",
          text: 'Chat apps connect to a room in an effect; analytics libraries log a page view in an effect; maps (Leaflet, Mapbox) and charts are created in an effect and destroyed in its cleanup; "you are offline" banners subscribe to the `online`/`offline` events.',
        },
        {
          type: "callout",
          tone: "vue",
          text: "`onMounted(() => { ... })` plus `onUnmounted(() => { ... })` becomes one `useEffect(() => { ...; return () => ... }, [])`. `watch(roomId, (id, _, onCleanup) => { ... })` becomes an effect with `[roomId]` dependencies. The big difference: you must list dependencies yourself, Vue tracks them for you.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Effects run after render to sync with systems outside React.",
            "Return a cleanup for anything you start: timers, listeners, sockets, subscriptions.",
            "List every value the effect uses in its dependency array.",
            "In development, StrictMode runs setup, cleanup, setup to test your cleanup.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 3. YOU MIGHT NOT NEED AN EFFECT
     * ==================================================================== */
    {
      slug: "you-might-not-need-an-effect",
      title: "You might not need an effect",
      summary:
        "The five most common misuses of useEffect, and the simpler code that replaces each.",
      minutes: 8,
      blocks: [
        {
          type: "text",
          text: "`useEffect` is the most overused hook. Effects are an **escape hatch** for talking to the outside world. If there is no outside system involved, you almost certainly do not need one. Unneeded effects make code slower (an extra render each time) and buggier (state is briefly wrong).",
        },
        {
          type: "callout",
          tone: "tip",
          text: 'Ask: "Is this code running **because the component was displayed**, or **because the user did something**?" Displayed: maybe an effect. User did something: put it in the event handler.',
        },
        { type: "heading", text: "1. Derived data: calculate during render" },
        {
          type: "code",
          title: "Wrong",
          code: `const [firstName, setFirstName] = useState("Rina")
const [lastName, setLastName] = useState("Wijaya")
const [fullName, setFullName] = useState("")

useEffect(() => {
  setFullName(firstName + " " + lastName) // extra render, and one render with "" first
}, [firstName, lastName])`,
        },
        {
          type: "code",
          title: "Right",
          code: `const fullName = firstName + " " + lastName // always correct, no extra render`,
        },
        { type: "heading", text: "2. Responding to an event: use the handler" },
        {
          type: "code",
          title: "Wrong: a flag in state + an effect that watches it",
          code: `const [submitted, setSubmitted] = useState(false)

useEffect(() => {
  if (submitted) {
    sendOrder(cart)
    showToast("Order placed!")
  }
}, [submitted])`,
        },
        {
          type: "code",
          title: "Right: do the work where it happens",
          code: `async function handlePlaceOrder() {
  await sendOrder(cart)
  showToast("Order placed!")
}`,
        },
        { type: "heading", text: "3. Resetting state when a prop changes: use key" },
        {
          type: "code",
          title: "Wrong",
          code: `function CommentBox({ postId }: { postId: string }) {
  const [draft, setDraft] = useState("")
  useEffect(() => setDraft(""), [postId]) // shows the old draft for one render
}`,
        },
        {
          type: "code",
          title: "Right: a new key gives a fresh component with fresh state",
          code: `<CommentBox key={postId} postId={postId} />`,
        },
        { type: "heading", text: "4. Notifying the parent: call it in the handler" },
        {
          type: "code",
          title: "Wrong vs right",
          code: `// Wrong: effect fires after render, parent re-renders again
useEffect(() => onChange(isOn), [isOn])

// Right: tell the parent in the same event
function handleToggle() {
  const next = !isOn
  setIsOn(next)
  onChange(next)
}`,
        },
        { type: "heading", text: "5. Fetching data: use a data library or a loader" },
        {
          type: "text",
          text: "Fetching inside `useEffect` works for a toy, but real apps then need loading states, error states, caching, deduplication, retries, refetch on focus, and protection against race conditions (an old slow response overwriting a newer one). That is a lot of code to get right.",
        },
        {
          type: "code",
          title: "Fragile: effect-based fetching",
          code: `const [products, setProducts] = useState<Product[]>([])
useEffect(() => {
  let ignore = false // needed to avoid race conditions
  fetch("/api/products?q=" + query)
    .then((response) => response.json())
    .then((data) => { if (!ignore) setProducts(data) })
  return () => { ignore = true }
}, [query]) // and still no loading, error, caching or retry`,
        },
        {
          type: "code",
          title: "What this project does: TanStack Query",
          code: `import { useQuery } from "@tanstack/react-query"

const { data: products, isPending, isError } = useQuery({
  queryKey: ["products", query],
  queryFn: () => fetchProducts(query),
})`,
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "See `src/features/example/services/queries.ts` for the query key factory and hooks used in this boilerplate, and the React Router chapter for route loaders that fetch before a page renders.",
        },
        {
          type: "callout",
          tone: "vue",
          text: 'The same advice exists in Vue: prefer `computed` over a `watch` that copies values into another `ref`. In React, "`computed`" is simply a variable in the component body.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Derived values: compute during render.",
            "User actions: handle them in event handlers.",
            "Reset state on identity change: use `key`.",
            "Server data: TanStack Query or route loaders, not raw effects.",
            "Keep effects for synchronizing with systems outside React.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 3b. EFFECTS IN DEPTH
     * ==================================================================== */
    {
      slug: "effects-in-depth",
      title: "Effects in depth: lifecycle, effect events and dependencies",
      summary:
        "Think of effects as start/stop synchronization, separate events from effects with useEffectEvent, and remove dependencies the right way.",
      minutes: 10,
      blocks: [
        { type: "heading", text: "Think in synchronization, not in lifecycle" },
        {
          type: "text",
          text: "A component mounts, updates and unmounts. An **effect** has a simpler life: it **starts synchronizing** and later **stops synchronizing**, maybe many times. When `roomId` changes from `general` to `travel`, the effect stops (disconnect from general) and starts again (connect to travel). Write every effect so it can start and stop any number of times.",
        },
        {
          type: "code",
          code: `useEffect(() => {
  const connection = createConnection(roomId) // start syncing with this room
  connection.connect()
  return () => connection.disconnect()        // stop syncing with this room
}, [roomId])

// roomId: "general" -> connect(general)
// roomId: "travel"  -> disconnect(general), connect(travel)
// unmount           -> disconnect(travel)`,
        },
        {
          type: "callout",
          tone: "analogy",
          text: "An effect is a radio tuned to a station. Change the station (`roomId`) and it stops the old one and tunes the new one. Turning the volume (the theme) should not retune the radio. That difference is the whole point of this lesson.",
        },
        { type: "heading", text: "Reactive values" },
        {
          type: "text",
          text: "Props, state, context, and everything calculated from them inside the component are **reactive**: they can change between renders. If an effect reads a reactive value, it must list it as a dependency, because the effect needs to re-synchronize when it changes. Values defined outside the component (constants, imported functions) are not reactive and never need to be listed.",
        },
        { type: "heading", text: "Separating events from effects: useEffectEvent" },
        {
          type: "text",
          text: 'Sometimes an effect needs to **read** a value without **reacting** to it. A chat room shows a "connected" notification in the current theme. The connection should restart when `roomId` changes, but not when `theme` changes. If `theme` is a dependency, switching the theme reconnects the chat. `useEffectEvent` (React 19.2+, available here) solves this: it creates a function that always sees the latest values but is not reactive.',
        },
        {
          type: "code",
          code: `import { useEffect, useEffectEvent } from "react"

function ChatRoom({ roomId, theme }: { roomId: string; theme: Theme }) {
  const onConnected = useEffectEvent(() => {
    showNotification("Connected!", theme) // reads the latest theme
  })

  useEffect(() => {
    const connection = createConnection(roomId)
    connection.on("connected", () => onConnected())
    connection.connect()
    return () => connection.disconnect()
  }, [roomId]) // theme is not a dependency anymore, and the linter agrees
}`,
        },
        {
          type: "demo",
          demo: "hooks-effect-event",
          title: "Reconnecting only when it matters",
          description:
            "Change the theme with and without useEffectEvent, then change the room. Read the log.",
        },
        {
          type: "callout",
          tone: "warning",
          text: 'Only call an effect event from inside effects. Do not pass it to other components or call it during render, and do not use it to hide a dependency that the effect really should react to. It is for code that is logically an **event** ("show a notification when connected"), fired from an effect.',
        },
        { type: "heading", text: "Removing dependencies the right way" },
        {
          type: "text",
          text: "When an effect re-runs too often, the fix is never to delete a dependency and silence the linter. Change the code so the dependency is not needed:",
        },
        {
          type: "table",
          headers: ["Problem", "Fix"],
          rows: [
            [
              "Code should run because of a click, not because a value changed",
              "Move it into the event handler; it does not belong in an effect",
            ],
            [
              "Effect updates state based on previous state: `setMessages([...messages, m])`",
              "Use an updater: `setMessages(current => [...current, m])` and drop `messages`",
            ],
            [
              "Effect reads a value but should not react to it",
              "Wrap that part in `useEffectEvent`",
            ],
            [
              "An object or function created during render is a dependency",
              "Create it **inside** the effect, or pass primitive values (`roomId`) instead of objects",
            ],
            [
              "One effect does two unrelated things",
              "Split it into two effects, each with its own dependencies",
            ],
          ],
        },
        {
          type: "code",
          title: "Wrong: an object dependency that is new on every render",
          code: `const options = { serverUrl, roomId } // new object each render
useEffect(() => {
  const connection = createConnection(options)
  connection.connect()
  return () => connection.disconnect()
}, [options]) // reconnects on every render`,
        },
        {
          type: "code",
          title: "Right: depend on the primitive values",
          code: `useEffect(() => {
  const connection = createConnection({ serverUrl, roomId })
  connection.connect()
  return () => connection.disconnect()
}, [serverUrl, roomId])`,
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Analytics is the classic case: log a page visit when the URL changes, including the number of items in the cart. The URL is reactive (a new visit), the cart count is not (changing the cart is not a new visit), so the cart count is read inside an effect event.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Vue's `watch` tracks dependencies automatically, and you control what is tracked by what you read. React makes you declare them, and `useEffectEvent` is how you read a value inside an effect without tracking it, similar to reading a value with `untracked` or outside the `watch` source in Vue.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "An effect starts and stops synchronizing; write it to restart any number of times.",
            "Every reactive value an effect reads is a dependency.",
            "`useEffectEvent` reads the latest values without making the effect re-run.",
            "Remove dependencies by changing code (updaters, moving objects inside, splitting effects), never by lying to the linter.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 4. useRef
     * ==================================================================== */
    {
      slug: "use-ref",
      title: "useRef: DOM access and values that do not re-render",
      summary: "Focus inputs, scroll to elements, and keep mutable values like timer ids.",
      minutes: 6,
      blocks: [
        {
          type: "text",
          text: "`useRef` gives you a box `{ current: value }` that survives re-renders. Unlike state, changing `ref.current` does **not** trigger a render. It is used for two jobs.",
        },
        { type: "heading", text: "Job 1: reach a DOM element" },
        {
          type: "text",
          text: "Sometimes you need the real DOM node: focus an input, scroll to an element, measure its size, play a video. Create a ref and pass it to the element's `ref` prop. After mount, `ref.current` is the DOM node.",
        },
        {
          type: "demo",
          demo: "hooks-chat-ref",
          title: "A chat box using refs",
          description:
            "Send a few messages: the list scrolls to the newest. Use the button to focus the input.",
        },
        {
          type: "code",
          code: `const inputRef = useRef<HTMLInputElement>(null)

<input ref={inputRef} />
<button onClick={() => inputRef.current?.focus()}>Write a reply</button>`,
        },
        { type: "heading", text: "Job 2: remember a value without re-rendering" },
        {
          type: "code",
          title: "Real life: an auto-save timer id",
          code: `const saveTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

function handleChange(text: string) {
  setDraft(text)
  clearTimeout(saveTimer.current) // the id does not need to be on screen
  saveTimer.current = setTimeout(() => saveDraft(text), 1000)
}`,
        },
        {
          type: "table",
          headers: ["", "useState", "useRef"],
          rows: [
            ["Changing it re-renders?", "Yes", "No"],
            ["Read during render?", "Yes", "Avoid (value may be stale)"],
            ["Typical use", "Anything shown on screen", "DOM nodes, timer ids, previous values"],
          ],
        },
        { type: "heading", text: "Passing a ref to your own component (React 19)" },
        {
          type: "text",
          text: "In React 19, `ref` is a normal prop for function components. Older code used `forwardRef`; you no longer need it.",
        },
        {
          type: "code",
          code: `function TextField({ ref, label }: { ref?: React.Ref<HTMLInputElement>; label: string }) {
  return (
    <label>
      {label}
      <input ref={ref} />
    </label>
  )
}

// Parent
const emailRef = useRef<HTMLInputElement>(null)
<TextField ref={emailRef} label="Email" />`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not read or write `ref.current` during rendering (in the JSX or the component body). Do it in event handlers and effects. Reading it while rendering makes the output depend on something React does not track, and the lint rules in this project flag it.",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: 'Refs power: autofocus on the first invalid form field, "scroll to top" buttons, infinite scroll sentinels with `IntersectionObserver`, video and audio players, and integrations with non-React libraries (charts, editors, maps).',
        },
        {
          type: "callout",
          tone: "vue",
          text: "Template refs are almost identical: Vue's `const input = ref<HTMLInputElement>()` with `<input ref=\"input\">` becomes `const input = useRef<HTMLInputElement>(null)` with `<input ref={input} />`. Careful: a Vue `ref()` is reactive state, a React `useRef` is **not**; React's version of Vue `ref()` is `useState`.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "`useRef` returns a persistent `{ current }` box; changing it does not re-render.",
            "Use it for DOM nodes and for values not shown on screen.",
            "In React 19, `ref` is a regular prop; no `forwardRef` needed.",
            "Touch `ref.current` in handlers and effects, not during render.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 5. PERFORMANCE
     * ==================================================================== */
    {
      slug: "performance-and-react-compiler",
      title: "Performance: memo, the React Compiler and transitions",
      summary:
        "What a re-render costs, what useMemo and useCallback do, and why this project rarely needs them.",
      minutes: 8,
      blocks: [
        {
          type: "text",
          text: "When a component re-renders, React also re-renders all of its children by default. Usually that is fast and fine: React only touches the DOM where something changed. It becomes a problem when a child is **expensive** (a big table, a chart) and re-renders for no reason.",
        },
        { type: "heading", text: "The manual tools" },
        {
          type: "list",
          items: [
            "`memo(Component)`: skip re-rendering a component when its props are the same as last time.",
            "`useMemo(() => compute(a, b), [a, b])`: cache the result of an expensive calculation between renders.",
            '`useCallback(fn, [deps])`: keep the same function identity between renders, so a `memo` child does not see a "new" prop each time.',
          ],
        },
        {
          type: "code",
          title: "The old way (before the compiler)",
          code: `const sortedOrders = useMemo(
  () => orders.toSorted((a, b) => b.total - a.total),
  [orders],
)
const handleSelect = useCallback((id: string) => setSelectedId(id), [])

return <OrdersTable orders={sortedOrders} onSelect={handleSelect} />
// ...and OrdersTable wrapped in memo()`,
        },
        { type: "heading", text: "The React Compiler does this for you" },
        {
          type: "text",
          text: "This project has the **React Compiler** enabled (`reactCompilerPreset()` in `vite.config.ts`). At build time it analyzes your components and adds the memoization automatically, more precisely than most humans would. So in this codebase you write plain code:",
        },
        {
          type: "code",
          title: "With the React Compiler",
          code: `const sortedOrders = orders.toSorted((a, b) => b.total - a.total)
const handleSelect = (id: string) => setSelectedId(id)

return <OrdersTable orders={sortedOrders} onSelect={handleSelect} />`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "The compiler only works if your components follow the rules: pure render, no mutation of props or state, hooks at the top level. That is why the lint rules in this project are strict. Code that breaks the rules is skipped by the compiler and loses the optimization.",
        },
        { type: "heading", text: "Keeping the UI responsive: transitions" },
        {
          type: "text",
          text: "Memoization avoids unnecessary work. But sometimes the work is necessary and slow, such as filtering a huge list while the user types. React can treat some updates as **non-urgent**: it updates the input immediately and renders the slow part in the background, abandoning it if a newer keystroke arrives.",
        },
        {
          type: "demo",
          demo: "hooks-deferred-list",
          title: "useDeferredValue keeps typing smooth",
          description: "Type quickly with the checkbox on, then off. Feel the difference.",
        },
        {
          type: "code",
          code: `const [query, setQuery] = useState("")
const deferredQuery = useDeferredValue(query) // lags behind while React is busy

<input value={query} onChange={(e) => setQuery(e.target.value)} /> {/* always instant */}
<SlowList query={deferredQuery} />                               {/* catches up */}

// Or mark a specific update as non-urgent:
const [isPending, startTransition] = useTransition()
startTransition(() => setTab("analytics")) // heavy tab renders without freezing clicks`,
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Use transitions for tab switches to heavy screens, filtering large tables, and search-as-you-type over thousands of rows. Measure first with the React DevTools Profiler; do not optimize what is not slow.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Vue's fine-grained reactivity skips unaffected components automatically, so Vue developers rarely think about this. `computed` is cached by Vue; in React the compiler now gives you the same \"it just caches\" experience. Without the compiler, `useMemo` is React's manual `computed`.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Re-rendering is usually cheap; optimize only what you measured as slow.",
            "`memo`, `useMemo`, `useCallback` skip work manually.",
            "This project's React Compiler adds them automatically: write plain code.",
            "`useDeferredValue` and `useTransition` keep input responsive during heavy renders.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 6. CONTEXT
     * ==================================================================== */
    {
      slug: "context",
      title: "Context: sharing data without prop drilling",
      summary:
        "Provide a value once and read it in any component below, like theme, locale or the current user.",
      minutes: 7,
      blocks: [
        { type: "heading", text: "The problem: prop drilling" },
        {
          type: "text",
          text: "The current user is needed by the header avatar, the comment form and the settings page. Passing it as a prop through every layer, even layers that do not use it, is called **prop drilling**. It is noisy and fragile.",
        },
        {
          type: "code",
          language: "text",
          code: `App (has user)
└── Layout (does not use user, just passes it)
    └── Sidebar (does not use user, just passes it)
        └── UserMenu (finally uses user)`,
        },
        {
          type: "callout",
          tone: "analogy",
          text: "Context is like Wi-Fi in a building. Without it, you run a cable (props) through every room to reach the one laptop that needs internet. With it, the router (Provider) broadcasts, and any device inside the building (any component below) connects directly.",
        },
        { type: "heading", text: "Three steps" },
        {
          type: "code",
          title: "auth-context.tsx",
          code: `import { createContext, use, useState, type ReactNode } from "react"

type AuthContextValue = { user: User | null; logout: () => void }

// 1. Create the context
const AuthContext = createContext<AuthContextValue | null>(null)

// 2. Provide a value (React 19: render the context itself as the provider)
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  return <AuthContext value={{ user, logout: () => setUser(null) }}>{children}</AuthContext>
}

// 3. Read it anywhere below, through a small custom hook
export function useAuth() {
  const context = use(AuthContext) // or useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used inside <AuthProvider>")
  return context
}`,
        },
        {
          type: "code",
          title: "Any component, any depth",
          code: `function UserMenu() {
  const { user, logout } = useAuth()
  if (!user) return <a href="/login">Log in</a>
  return <button onClick={logout}>Log out {user.name}</button>
}`,
        },
        {
          type: "demo",
          demo: "hooks-theme-context",
          title: "Theme through context",
          description:
            "The middle component passes no props, yet the deep children read and change the theme.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Wrapping `use(Context)` in a custom hook that throws when the provider is missing turns a silent `undefined` bug into a clear error message. Do this for every context you create.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Every component that reads a context re-renders when its value changes. Context is great for values that change rarely (theme, locale, current user, feature flags). For values that change often and are read by many components (a cart, live form state, a cursor position), use a store like Zustand with selectors, covered in the next chapter.",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Libraries are built on context: `react-i18next` (`useTranslation` in this app), TanStack Query's `QueryClientProvider` (in `src/plugins/tanstack`), React Router's router state, and form libraries. When you see a Provider at the top of `App.tsx`, it is context.",
        },
        {
          type: "callout",
          tone: "vue",
          text: 'This is `provide`/`inject`. `provide("auth", value)` becomes `<AuthContext value={value}>`, and `inject("auth")` becomes `use(AuthContext)`. Use typed contexts (like Vue\'s `InjectionKey`) instead of string keys.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Context avoids prop drilling for data many components need.",
            "`createContext`, render `<Context value>`, read with `use` or `useContext`.",
            "Wrap reading in a custom hook that throws outside the provider.",
            "Best for rarely changing values; use a store for frequently changing shared state.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 7. useReducer
     * ==================================================================== */
    {
      slug: "use-reducer",
      title: "useReducer: state with many moving parts",
      summary: "Move complex update logic into one pure function driven by named actions.",
      minutes: 7,
      blocks: [
        {
          type: "text",
          text: "When a component has several related pieces of state and many ways to change them (add, remove, change quantity, apply coupon, clear), the update logic spreads across many handlers. `useReducer` collects it in one place: a **reducer**.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: 'A reducer is a bank teller. You do not change your account balance yourself. You hand the teller a slip (an **action**: "deposit 50"). The teller follows fixed rules and gives you the new balance. Every change goes through the same window and leaves a record.',
        },
        {
          type: "code",
          title: "A typed reducer",
          code: `type CartLine = { sku: string; name: string; price: number; quantity: number }

type CartAction =
  | { type: "added"; sku: string; name: string; price: number }
  | { type: "quantityChanged"; sku: string; delta: number }
  | { type: "removed"; sku: string }
  | { type: "cleared" }

function cartReducer(cart: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case "added": {
      const existing = cart.find((line) => line.sku === action.sku)
      if (existing) {
        return cart.map((line) =>
          line.sku === action.sku ? { ...line, quantity: line.quantity + 1 } : line,
        )
      }
      return [...cart, { ...action, quantity: 1 }]
    }
    case "quantityChanged":
      return cart
        .map((line) => (line.sku === action.sku ? { ...line, quantity: line.quantity + action.delta } : line))
        .filter((line) => line.quantity > 0)
    case "removed":
      return cart.filter((line) => line.sku !== action.sku)
    case "cleared":
      return []
  }
}`,
        },
        {
          type: "code",
          title: "Using it",
          code: `const [cart, dispatch] = useReducer(cartReducer, [])

<button onClick={() => dispatch({ type: "added", sku: "TEE-01", name: "Basic tee", price: 15 })}>
  Add to cart
</button>`,
        },
        {
          type: "demo",
          demo: "hooks-cart-reducer",
          title: "A cart driven by actions",
          description: "Every button dispatches an action; the reducer decides the next cart.",
        },
        {
          type: "list",
          items: [
            '**Actions describe what happened** (`"added"`), not how to change state.',
            "**Reducers must be pure**: no API calls, no random ids, no mutation. Return a new value.",
            '**Easy to test**: `expect(cartReducer([], { type: "cleared" })).toEqual([])` needs no React at all.',
            "TypeScript's discriminated union makes each `case` know exactly which fields its action has.",
          ],
        },
        {
          type: "table",
          headers: ["Use useState when", "Use useReducer when"],
          rows: [
            ["State is a few independent values", "Several values change together"],
            ["Updates are simple (`setOpen(true)`)", "There are many kinds of updates"],
            ["Logic is short", "You want to test the logic without rendering"],
          ],
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Multi-step checkout wizards, editors with undo/redo, booking forms with dependent fields, and game state are classic reducer cases. Redux (next chapter) is the same idea applied to the whole app.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Vue has no built-in reducer because you mutate reactive state directly. The closest idea is a Pinia store with actions. A reducer is like a set of Pinia actions written as one pure function that returns the next state instead of mutating it.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "`useReducer(reducer, initialState)` returns `[state, dispatch]`.",
            "Dispatch actions that describe what happened; the reducer computes the next state.",
            "Reducers are pure and easy to unit test.",
            "Pick it when many related updates make `useState` messy.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 7b. REDUCER + CONTEXT
     * ==================================================================== */
    {
      slug: "reducer-and-context",
      title: "Scaling up with a reducer and context",
      summary:
        "Combine useReducer and context to manage a screen's state without prop drilling or a library.",
      minutes: 7,
      blocks: [
        {
          type: "text",
          text: "A reducer organizes **how** state changes. Context solves **who** can reach it. Together they give a whole screen a small, well-structured state system without a library: the provider owns the state, any component below can read it or dispatch actions.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: "A reducer is the bank teller, context is the bank's branch network. Instead of walking to the head office (passing props through every layer), every branch (component) can hand a slip to the same teller.",
        },
        { type: "heading", text: "Two contexts: one for state, one for dispatch" },
        {
          type: "code",
          title: "tasks-context.tsx",
          code: `import { createContext, type Dispatch, type ReactNode, use, useReducer } from "react"

type Task = { id: number; text: string; done: boolean }
type TaskAction =
  | { type: "added"; text: string }
  | { type: "toggled"; id: number }
  | { type: "deleted"; id: number }

function tasksReducer(tasks: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case "added":
      return [...tasks, { id: Date.now(), text: action.text, done: false }]
    case "toggled":
      return tasks.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t))
    case "deleted":
      return tasks.filter((t) => t.id !== action.id)
  }
}

const TasksContext = createContext<Task[] | null>(null)
const TasksDispatchContext = createContext<Dispatch<TaskAction> | null>(null)

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, dispatch] = useReducer(tasksReducer, [])
  return (
    <TasksContext value={tasks}>
      <TasksDispatchContext value={dispatch}>{children}</TasksDispatchContext>
    </TasksContext>
  )
}

export function useTasks() {
  const tasks = use(TasksContext)
  if (!tasks) throw new Error("useTasks must be used inside <TasksProvider>")
  return tasks
}

export function useTasksDispatch() {
  const dispatch = use(TasksDispatchContext)
  if (!dispatch) throw new Error("useTasksDispatch must be used inside <TasksProvider>")
  return dispatch
}`,
        },
        {
          type: "code",
          title: "Any component, any depth",
          code: `function AddTask() {
  const dispatch = useTasksDispatch() // never re-renders when tasks change
  const [text, setText] = useState("")
  return (
    <form onSubmit={(e) => { e.preventDefault(); dispatch({ type: "added", text }); setText("") }}>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button>Add</button>
    </form>
  )
}

function TaskList() {
  const tasks = useTasks()
  return tasks.map((task) => <TaskRow key={task.id} task={task} />)
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Splitting state and dispatch into two contexts means components that only dispatch (buttons, forms) do not re-render when the state changes, because `dispatch` never changes identity.",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Good fits: a multi-step checkout wizard, a document editor's toolbar and canvas, a kanban board with drag and drop. When the state is needed by several unrelated screens, or changes very often, move to a Zustand store; the reducer logic can often be reused as-is.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "This pattern is a local, scoped Pinia store: `provide` a store from a parent component and `inject` it in children. It is useful when you want the state to live and die with one screen instead of the whole app.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "`useReducer` in a provider owns the state; context shares it.",
            "Use separate contexts for state and dispatch.",
            "Expose them through custom hooks that throw outside the provider.",
            "Graduate to a store when many screens need it or it changes very often.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 8. CUSTOM HOOKS
     * ==================================================================== */
    {
      slug: "custom-hooks",
      title: "Custom hooks: reusing logic",
      summary:
        "Extract stateful logic into your own use* functions and share it across components.",
      minutes: 7,
      blocks: [
        {
          type: "text",
          text: "Components let you reuse **UI**. Custom hooks let you reuse **logic**. A custom hook is just a function whose name starts with `use` and which calls other hooks. Each component that calls it gets its **own** copy of the state.",
        },
        {
          type: "code",
          title: "useToggle: the smallest useful hook",
          code: `function useToggle(initial = false) {
  const [isOn, setIsOn] = useState(initial)
  const toggle = () => setIsOn((value) => !value)
  return [isOn, toggle] as const
}

// Used by a modal, a dropdown, a "show password" button...
const [isMenuOpen, toggleMenu] = useToggle()`,
        },
        { type: "heading", text: "Real life: debounced search" },
        {
          type: "text",
          text: "A search box should not call the server on every keystroke. **Debouncing** waits until the user pauses typing. Wrap that idea in a hook and every search box in the app can use it.",
        },
        {
          type: "code",
          title: "useDebounce",
          code: `function useDebounce<T>(value: T, delay = 500) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timeoutId = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timeoutId) // a new keystroke cancels the previous timer
  }, [value, delay])

  return debounced
}

// In any component
const debouncedQuery = useDebounce(query, 500)
const { data } = useQuery({
  queryKey: ["cities", debouncedQuery],
  queryFn: () => searchCities(debouncedQuery),
})`,
        },
        {
          type: "demo",
          demo: "hooks-debounced-search",
          title: "Debounced city search",
          description: 'Type "bandung" quickly and compare keystrokes with requests sent.',
        },
        { type: "heading", text: "More hooks you will write in real apps" },
        {
          type: "code",
          code: `// Persist a value in localStorage
function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    const stored = localStorage.getItem(key)
    return stored ? (JSON.parse(stored) as T) : initial
  })
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value])
  return [value, setValue] as const
}

// Subscribe to the browser's online status (useSyncExternalStore is made for this)
function subscribe(callback: () => void) {
  window.addEventListener("online", callback)
  window.addEventListener("offline", callback)
  return () => {
    window.removeEventListener("online", callback)
    window.removeEventListener("offline", callback)
  }
}
function useOnlineStatus() {
  return useSyncExternalStore(subscribe, () => navigator.onLine)
}`,
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "This project has one in `src/shared/hooks/useDateFormatter.ts`: it reads the current language from i18next and returns date formatting functions that follow it. Libraries are mostly custom hooks too: `useQuery`, `useForm`, `useTranslation`, `useNavigate`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Custom hooks share **logic**, not **state**. Two components calling `useToggle()` get two independent toggles. If you want them to share the same value, lift the state up, use context, or use a store.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Custom hooks are composables. `useMouse()` from VueUse becomes a React hook with the same name and shape. Two differences: a hook re-runs on every render (keep the order of inner hooks stable), and it returns plain values plus setters instead of `ref`s.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "A custom hook is a `use*` function that calls other hooks.",
            "Extract it when two components repeat the same stateful logic.",
            "Each caller gets independent state.",
            "Name hooks after what they do: `useDebounce`, `useOnlineStatus`, `useCart`.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 9. COMPOSITION
     * ==================================================================== */
    {
      slug: "composition-patterns",
      title: "Composition patterns",
      summary:
        "Build flexible components with children, slot props and compound components instead of boolean props.",
      minutes: 7,
      blocks: [
        {
          type: "text",
          text: "As apps grow, a component like `<Modal>` tends to collect props: `showHeader`, `showFooter`, `footerAlign`, `danger`, `hideClose`... Ten booleans later nobody understands it. **Composition** solves this: let the parent pass the pieces in.",
        },
        { type: "heading", text: "Pattern 1: children" },
        {
          type: "code",
          code: `function Modal({ title, children }: { title: string; children: ReactNode }) {
  return (
    <dialog open>
      <h2>{title}</h2>
      {children}
    </dialog>
  )
}`,
        },
        { type: "heading", text: "Pattern 2: slot props" },
        {
          type: "text",
          text: "When a component has several areas, accept each one as a prop holding JSX.",
        },
        {
          type: "code",
          title: "Real life: a page header with actions",
          code: `type PageHeaderProps = { title: string; actions?: ReactNode; breadcrumb?: ReactNode }

function PageHeader({ title, actions, breadcrumb }: PageHeaderProps) {
  return (
    <header className="flex items-end justify-between">
      <div>
        {breadcrumb}
        <h1>{title}</h1>
      </div>
      <div className="flex gap-2">{actions}</div>
    </header>
  )
}

<PageHeader
  title="Invoices"
  breadcrumb={<Breadcrumb items={["Finance", "Invoices"]} />}
  actions={
    <>
      <Button variant="secondary">Export</Button>
      <Button>New invoice</Button>
    </>
  }
/>`,
        },
        { type: "heading", text: "Pattern 3: compound components" },
        {
          type: "text",
          text: "A set of components that work together and share state through a private context, like `<select>` and `<option>` in HTML. The user arranges the parts freely.",
        },
        {
          type: "demo",
          demo: "hooks-compound-tabs",
          title: "Compound Tabs",
          description: "Tabs, TabList, Tab and TabPanel share state through context.",
        },
        {
          type: "code",
          code: `<Tabs defaultTab="description">
  <TabList>
    <Tab id="description">Description</Tab>
    <Tab id="reviews">Reviews</Tab>
  </TabList>
  <TabPanel id="description">...</TabPanel>
  <TabPanel id="reviews">...</TabPanel>
</Tabs>`,
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Headless UI libraries (Radix UI, React Aria, Headless UI) are built on compound components: `<Dialog.Root>`, `<Dialog.Trigger>`, `<Dialog.Content>`. shadcn/ui copies Radix components into your project with Tailwind styles.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "You may also see **render props** (`<DataTable renderRow={(row) => <Row {...row} />} />`) in older code. A function prop that returns JSX is fine when the parent needs data from the child; custom hooks replaced most other uses.",
        },
        {
          type: "callout",
          tone: "vue",
          text: 'These are Vue slots. Default slot becomes `children`, named slots (`<template #actions>`) become props like `actions={...}`, and scoped slots (`<template #row="{ item }">`) become render props: `renderRow={(item) => ...}`.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Prefer passing JSX in (children, slot props) over adding boolean props.",
            "Compound components share state through a private context.",
            "Render props are React's scoped slots.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 10. ERROR BOUNDARIES, SUSPENSE, LAZY
     * ==================================================================== */
    {
      slug: "error-boundaries-and-suspense",
      title: "Error boundaries, Suspense and lazy loading",
      summary:
        "Contain crashes to one part of the page, show fallbacks while loading, and split code.",
      minutes: 8,
      blocks: [
        { type: "heading", text: "Error boundaries: a crash should not blank the whole app" },
        {
          type: "text",
          text: "If a component throws while rendering, React unmounts the whole tree by default: the user sees a white page. An **error boundary** catches errors from its children and shows a fallback instead, so the rest of the page keeps working.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: "Error boundaries are circuit breakers in a house. A short circuit in the kitchen trips the kitchen breaker; the lights in the bedroom stay on.",
        },
        {
          type: "demo",
          demo: "hooks-error-boundary",
          title: "Error boundary and lazy loading",
          description: "Break the widget: only it shows an error. Then load the stats panel.",
        },
        {
          type: "code",
          title: "An error boundary is still a class component",
          code: `class ErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error) {
    reportToMonitoring(error) // e.g. Sentry
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}`,
        },
        {
          type: "text",
          text: "This is the one place where you still write a class. Many teams use the small `react-error-boundary` package instead. With React Router, every route can have an `ErrorBoundary`; this app has one at the root in `src/shared/views/RootErrorBoundary.tsx`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Error boundaries catch errors **during rendering**. They do not catch errors in event handlers or in async code (a failed `fetch` in a click handler). Handle those with `try/catch` and show an error state.",
        },
        { type: "heading", text: "Suspense: a fallback while something loads" },
        {
          type: "text",
          text: "`<Suspense fallback={...}>` shows the fallback while any child is waiting for something: lazily loaded code, or data read with `use(promise)` or a Suspense-enabled library.",
        },
        { type: "heading", text: "lazy: download code only when needed" },
        {
          type: "code",
          title: "Code splitting a heavy component",
          code: `import { lazy, Suspense } from "react"

const ReportsChart = lazy(() => import("./ReportsChart")) // separate JS file

function Dashboard() {
  return (
    <Suspense fallback={<ChartSkeleton />}>
      <ReportsChart />
    </Suspense>
  )
}`,
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "This app splits code per route: every route in `src/features/*/routes/index.tsx` uses `lazy: async () => ({ Component: (await import(...)).default })`. Opening `/learn` downloads only the course code, not the example pages. Even the demos in this course are lazy.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "`onErrorCaptured` and Nuxt's `<NuxtErrorBoundary>` play the role of error boundaries. `defineAsyncComponent(() => import(...))` is `lazy(() => import(...))`, and Vue's `<Suspense>` matches React's `<Suspense>`.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Error boundaries catch render errors in their subtree and show a fallback.",
            "They do not catch event handler or async errors.",
            "`lazy` + `Suspense` split code and show a fallback while it downloads.",
            "This app already lazy-loads every route.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 11. REACT 19
     * ==================================================================== */
    {
      slug: "react-19-features",
      title: "What is new in React 19",
      summary:
        "Actions, useActionState, useFormStatus, useOptimistic, use(), ref as a prop and metadata tags.",
      minutes: 10,
      blocks: [
        {
          type: "text",
          text: "React 19 added features that remove a lot of boilerplate around forms and async updates. This app runs React 19, so you can use all of them.",
        },
        { type: "heading", text: "Actions: async functions that update state" },
        {
          type: "text",
          text: "An **action** is an async function you hand to React, for example via `<form action={fn}>` or `startTransition(async () => ...)`. React tracks it: you get a pending state automatically, errors can reach error boundaries, and the form resets after success.",
        },
        { type: "heading", text: "useActionState + useFormStatus" },
        {
          type: "code",
          title: "A newsletter form without manual loading state",
          code: `import { useActionState } from "react"
import { useFormStatus } from "react-dom"

type State = { error?: string; success?: string }

async function subscribe(previous: State, formData: FormData): Promise<State> {
  const email = formData.get("email")
  if (typeof email !== "string" || !email.includes("@")) return { error: "Enter a valid email" }
  await api.subscribe(email)
  return { success: "Check your inbox" }
}

function SubmitButton() {
  const { pending } = useFormStatus() // reads the closest parent <form>
  return <button disabled={pending}>{pending ? "Subscribing..." : "Subscribe"}</button>
}

export function NewsletterForm() {
  const [state, formAction] = useActionState(subscribe, {})
  return (
    <form action={formAction}>
      <input name="email" />
      <SubmitButton />
      {state.error && <p role="alert">{state.error}</p>}
      {state.success && <p>{state.success}</p>}
    </form>
  )
}`,
        },
        {
          type: "demo",
          demo: "hooks-action-state",
          title: "useActionState in action",
          description: "Pending, error and success states with no useState for loading.",
        },
        { type: "heading", text: "useOptimistic: show the result before the server answers" },
        {
          type: "text",
          text: "Users expect likes, comments and checkmarks to appear instantly. `useOptimistic` shows a temporary value while an action runs. When the action finishes, the real state takes over; if it failed, the temporary value disappears (rollback) automatically.",
        },
        {
          type: "demo",
          demo: "hooks-optimistic-comments",
          title: "Optimistic comments",
          description:
            'Post a comment: it appears at once. Include the word "fail" to see a rollback.',
        },
        {
          type: "code",
          code: `const [optimisticComments, addOptimistic] = useOptimistic(
  comments,
  (current, text: string) => [...current, { id: "temp", text, pending: true }],
)

async function postComment(formData: FormData) {
  addOptimistic(String(formData.get("comment")))
  const saved = await api.createComment(formData) // if this throws, the temp comment vanishes
  setComments((current) => [...current, saved])
}

<form action={postComment}>...</form>`,
        },
        { type: "heading", text: "use(): read a promise or a context" },
        {
          type: "code",
          code: `import { use, Suspense } from "react"

function Reviews({ reviewsPromise }: { reviewsPromise: Promise<Review[]> }) {
  const reviews = use(reviewsPromise) // suspends until resolved
  return reviews.map((review) => <ReviewCard key={review.id} review={review} />)
}

// The promise must be created outside render (in a loader, a parent, or a cache)
<Suspense fallback={<p>Loading reviews...</p>}>
  <Reviews reviewsPromise={reviewsPromise} />
</Suspense>`,
        },
        {
          type: "text",
          text: "Unlike other hooks, `use` may be called inside `if` statements. It also reads context: `use(ThemeContext)`.",
        },
        { type: "heading", text: "Smaller quality-of-life changes" },
        {
          type: "list",
          items: [
            "`ref` is a normal prop for function components; `forwardRef` is no longer needed.",
            "Render `<Context value={...}>` directly instead of `<Context.Provider>`.",
            "`<title>`, `<meta>` and `<link>` rendered anywhere are hoisted into `<head>`. This lesson page sets the browser tab title that way.",
            "Ref callbacks can return a cleanup function.",
            "Better hydration error messages and support for custom elements.",
          ],
        },
        {
          type: "callout",
          tone: "realWorld",
          text: 'Like buttons, "add to cart", chat messages, task checkboxes in project tools: all use optimistic updates. Forms built with actions work with server functions in frameworks like Next.js and React Router (last chapter), where the action runs on the server.',
        },
        {
          type: "callout",
          tone: "tip",
          text: "TanStack Query also supports optimistic updates through `useMutation` with `onMutate`. In an app that already uses TanStack Query for server data (like this one), that is often the more consistent choice; `useOptimistic` shines with form actions and server functions.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Vue has no built-in equivalent of actions or `useOptimistic`; you write the pending flag and rollback yourself, or use a library like Pinia Colada or TanStack Query for Vue. `use(promise)` with `Suspense` is similar to an `async setup()` inside Vue's `<Suspense>`.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Actions are async functions React tracks for pending and error states.",
            "`useActionState` gives a form's result and pending state; `useFormStatus` reads it from a child.",
            "`useOptimistic` shows instant results and rolls back on failure.",
            "`use` reads promises (with Suspense) and context.",
          ],
        },
      ],
    },
  ],
}
