import type { Chapter } from "../models"

export const fundamentalsChapter: Chapter = {
  id: "fundamentals",
  title: "React Fundamentals",
  description:
    "Start from zero: what React is, JSX, components, props, state, events, lists and forms.",
  lessons: [
    /* ======================================================================
     * 1. WHAT IS REACT
     * ==================================================================== */
    {
      slug: "what-is-react",
      title: "What is React?",
      summary: "The problem React solves, the one idea behind it, and how this very app starts.",
      minutes: 7,
      blocks: [
        { type: "heading", text: "The problem: keeping the screen in sync" },
        {
          type: "text",
          text: "Every app shows **data** on the screen: a cart with 3 items, a list of messages, a username in the header. When the data changes, the screen must change too. Doing this by hand is where most bugs in old-school JavaScript come from.",
        },
        {
          type: "text",
          text: "Here is a tiny cart counter written with plain JavaScript. Look how much code is about **updating the page**, not about the cart itself:",
        },
        {
          type: "code",
          language: "js",
          title: "Plain JavaScript (imperative)",
          code: `let count = 0

const badge = document.querySelector("#cart-badge")
const button = document.querySelector("#add-to-cart")

button.addEventListener("click", () => {
  count = count + 1
  badge.textContent = count            // remember to update the badge
  badge.hidden = count === 0           // remember to show it
  document.title = "Cart (" + count + ")" // remember the tab title too
})`,
        },
        {
          type: "text",
          text: "Now imagine 20 places that show the cart. Every time you add a feature you must remember every place to update. Forget one, and the page lies to the user.",
        },
        { type: "heading", text: "React's one big idea: UI = f(state)" },
        {
          type: "text",
          text: "React flips the approach. You do not tell the page **how** to change. You describe **what** the page should look like for the current data, and React figures out the changes. This is called **declarative** code; the plain JavaScript above is **imperative** (step-by-step instructions).",
        },
        {
          type: "code",
          title: "The same counter in React (declarative)",
          code: `import { useState } from "react"

export default function CartButton() {
  const [count, setCount] = useState(0)

  return (
    <div>
      {count > 0 && <span className="badge">{count}</span>}
      <button onClick={() => setCount(count + 1)}>Add to cart</button>
    </div>
  )
}`,
        },
        {
          type: "text",
          text: "You only change the data (`setCount`). React re-runs the function, gets the new description of the screen, compares it with the old one, and updates only the parts of the real page that differ. That comparison step is called **reconciliation**, and the lightweight description React compares is often called the **virtual DOM**.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: "Think of a restaurant. Imperative code is cooking yourself: chop, heat, stir, plate, in the right order. Declarative code is ordering from the menu: you say **what** you want (a medium steak with fries) and the kitchen decides **how**. React is the kitchen for your UI.",
        },
        { type: "heading", text: "Three words you will hear all the time" },
        {
          type: "list",
          items: [
            "**Component**: a reusable piece of UI, written as a JavaScript function that returns markup. A button, a product card, a whole page.",
            "**Props**: the inputs a component receives from its parent, like arguments to a function.",
            "**State**: data a component remembers between renders, like the number in the cart. Changing state makes React re-render.",
          ],
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Facebook, Instagram, WhatsApp Web, Netflix, Airbnb, Discord and Notion all use React. Almost every modern admin dashboard, e-commerce frontend and SaaS app you will work on uses React or a similar library such as Vue.",
        },
        { type: "heading", text: "How this app starts" },
        {
          type: "text",
          text: "This boilerplate is built with **Vite**, a fast build tool and dev server. Run `npm run dev` and Vite serves the app at `http://localhost:7600`. The startup path is short:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            '`index.html` contains one empty element: `<div id="root"></div>`, plus a script tag that loads `src/main.tsx`.',
            "`src/main.tsx` calls `createRoot(...)` on that element and renders `<App />` inside `<StrictMode>`.",
            "`src/App.tsx` wraps the app in providers (TanStack Query) and renders the router.",
            "The router (`src/router/index.tsx`) picks the page component that matches the URL, for example this lesson.",
          ],
        },
        {
          type: "code",
          title: "src/main.tsx (simplified)",
          code: `import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "`<StrictMode>` only runs in development. It renders components twice and runs effects twice on purpose, to surface bugs early. If you see a `console.log` printed twice in dev, that is why; production runs once.",
        },
        {
          type: "callout",
          tone: "vue",
          text: 'Same core idea as Vue: the UI is derived from reactive data. The difference is **how** change is detected. Vue tracks which reactive properties you read and updates exactly those. React re-runs the whole component function when its state changes and diffs the result. `createRoot(el).render(<App />)` is React\'s `createApp(App).mount("#app")`.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "React lets you describe the UI for the current data; it updates the real page for you.",
            "Apps are built from **components** that receive **props** and keep **state**.",
            "Changing state re-renders the component; React applies only the differences.",
            "This app boots from `index.html` to `main.tsx` to `App.tsx` to the router.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 2. REACT FOR VUE DEVELOPERS
     * ==================================================================== */
    {
      slug: "react-for-vue-developers",
      title: "React for Vue developers",
      summary:
        "A map from every Vue concept you know to its React equivalent, plus the mindset shifts.",
      minutes: 8,
      blocks: [
        {
          type: "text",
          text: 'If you already know Vue, you know 70% of React. Both use components, props, one-way data flow, a virtual DOM, and a router. This lesson is a cheat sheet you can come back to. If you have never used Vue, feel free to skip it: every lesson also has a short "Coming from Vue" note.',
        },
        { type: "heading", text: "The biggest mindset shift" },
        {
          type: "text",
          text: "In Vue, `setup()` (or `<script setup>`) runs **once** per component. Reactive values (`ref`, `reactive`) are long-lived objects, and Vue tracks reads to update exactly what changed.",
        },
        {
          type: "text",
          text: "In React, the component function runs **on every render**. Every local variable is recreated each time. State is not a reactive object; it is a **snapshot** value plus a setter. When you call the setter, React calls your function again and gets fresh values.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: "Vue is like a spreadsheet: cells know which other cells depend on them and update themselves. React is like a photographer: every time something changes, it takes a new photo of the whole scene and only reprints the parts of the photo that differ.",
        },
        { type: "heading", text: "Side by side: a counter" },
        {
          type: "code",
          language: "vue",
          title: "Counter.vue",
          code: `<script setup lang="ts">
import { computed, ref } from "vue"

const count = ref(0)
const double = computed(() => count.value * 2)
</script>

<template>
  <button @click="count++">Clicked {{ count }} times</button>
  <p v-if="count > 5">Double: {{ double }}</p>
</template>`,
        },
        {
          type: "code",
          title: "Counter.tsx",
          code: `import { useState } from "react"

export default function Counter() {
  const [count, setCount] = useState(0)
  const double = count * 2 // just a variable: recomputed on every render

  return (
    <>
      <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
      {count > 5 && <p>Double: {double}</p>}
    </>
  )
}`,
        },
        { type: "heading", text: "Cheat sheet" },
        {
          type: "table",
          headers: ["Vue", "React", "Notes"],
          rows: [
            [
              "`.vue` SFC with `<template>`",
              "`.tsx` file, JSX returned from a function",
              "Markup is JavaScript in React.",
            ],
            [
              "`ref(0)` / `reactive({})`",
              "`const [x, setX] = useState(0)`",
              "Never mutate; call the setter with a new value.",
            ],
            [
              "`computed(() => ...)`",
              "A plain variable in the component body",
              "The React Compiler (on in this app) caches it for you.",
            ],
            [
              "`watch` / `watchEffect`",
              "`useEffect`",
              "Only for syncing with outside systems, not for derived data.",
            ],
            [
              "`onMounted` / `onUnmounted`",
              "`useEffect(() => { ...; return cleanup }, [])`",
              "Cleanup function = unmount hook.",
            ],
            [
              "`defineProps<T>()`",
              "Function parameter: `function Card(props: T)`",
              "Props are read-only in both.",
            ],
            [
              '`defineEmits` + `emit("save")`',
              "Callback prop: `onSave()`",
              "React has no events between components; pass functions.",
            ],
            ["`v-model`", "`value` + `onChange`", "Two props instead of one directive."],
            [
              "`v-if` / `v-else`",
              "`cond ? <A /> : <B />` or `&&`",
              "Plain JavaScript expressions.",
            ],
            ["`v-for` + `:key`", "`items.map(item => <Row key={item.id} />)`", "Same key rules."],
            ["`v-show`", "`className` / `hidden` attribute", "No directive; toggle a class."],
            [
              "`:class` / `:style`",
              "`className` string / `style` object",
              "`class` is a reserved word in JS.",
            ],
            ["Default `<slot />`", "`children` prop", "Named slots are regular props holding JSX."],
            ["`provide` / `inject`", "`createContext` + `useContext`", ""],
            ["Composables (`useX`)", "Custom hooks (`useX`)", "Same idea, same naming."],
            ["Pinia", "Zustand (or Redux Toolkit)", "Zustand feels the closest to Pinia."],
            [
              "Vue Router",
              "React Router",
              "`<RouterView>` = `<Outlet />`, `<RouterLink>` = `<Link>`.",
            ],
            [
              "`<Transition>` / `<KeepAlive>`",
              "No built-in equivalent",
              "Use CSS or a library; keep state up the tree.",
            ],
            ["Nuxt", "Next.js or React Router framework mode", "Covered in the last chapter."],
          ],
        },
        { type: "heading", text: "Gotchas Vue developers hit in week one" },
        {
          type: "list",
          items: [
            "**Mutating state does nothing.** `todos.push(x)` works in Vue; in React you must call `setTodos([...todos, x])`.",
            "**State updates are not instant.** After `setCount(count + 1)`, the variable `count` still holds the old value until the next render.",
            "**There is no `computed`.** Write a normal variable. Do not copy derived data into state.",
            '**Effects are not watchers.** Reaching for `useEffect` every time you would write `watch` leads to extra renders and bugs. See the lesson "You might not need an effect".',
            "**Props down, callbacks up.** Instead of `emit`, the parent passes a function like `onChange` and the child calls it.",
          ],
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "This boilerplate mirrors a Vue boilerplate on purpose: `features/<name>/` with `components`, `views`, `layouts`, `routes`, `stores`, `services`, `languages`. A Vue view is a React view, a Pinia store is a Zustand store, a composable is a hook. The folder you are reading is `src/features/learn`.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "React component functions re-run on every render; Vue `setup` runs once.",
            "State is an immutable snapshot: replace it, never mutate it.",
            "`computed` becomes a plain variable; `emit` becomes a callback prop; slots become `children`.",
            "Pinia maps to Zustand, Vue Router to React Router, Nuxt to Next.js or React Router framework mode.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 3. JSX
     * ==================================================================== */
    {
      slug: "jsx",
      title: "JSX: HTML inside JavaScript",
      summary:
        "The syntax React components return, and the handful of rules that differ from HTML.",
      minutes: 6,
      blocks: [
        {
          type: "text",
          text: "**JSX** is a syntax extension that lets you write HTML-like markup inside JavaScript. It is not a string and not real HTML: a build step (Vite here) turns it into plain JavaScript function calls.",
        },
        {
          type: "code",
          title: "What you write, and roughly what it becomes",
          code: `// You write:
const title = <h1 className="title">Hello, Sari</h1>

// The build turns it into (simplified):
const title = jsx("h1", { className: "title", children: "Hello, Sari" })`,
        },
        {
          type: "callout",
          tone: "analogy",
          text: "JSX is like a form you fill in with a pen that can do math. It looks like a printed HTML form, but in any field you can write `{ }` and put a live JavaScript expression inside.",
        },
        { type: "heading", text: "Curly braces: JavaScript inside markup" },
        {
          type: "text",
          text: "Inside `{ }` you can put any **expression**: a variable, a function call, math, a ternary. You cannot put statements like `if` or `for` there (use them before the `return` instead).",
        },
        {
          type: "code",
          title: "Real life: an order summary",
          code: `type OrderSummaryProps = { customer: string; items: number; total: number }

export default function OrderSummary({ customer, items, total }: OrderSummaryProps) {
  const formattedTotal = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
  }).format(total)

  return (
    <section>
      <h2>Thanks, {customer}!</h2>
      <p>
        You ordered {items} {items === 1 ? "item" : "items"} for {formattedTotal}.
      </p>
      <p>Estimated delivery: {new Date(Date.now() + 2 * 86_400_000).toLocaleDateString()}</p>
    </section>
  )
}`,
        },
        { type: "heading", text: "The rules that differ from HTML" },
        {
          type: "list",
          items: [
            "`class` becomes `className`, and `for` (on labels) becomes `htmlFor`, because both are reserved words in JavaScript.",
            "Attributes are camelCase: `onclick` becomes `onClick`, `tabindex` becomes `tabIndex`. `aria-*` and `data-*` stay as they are.",
            "Every tag must close: `<img />`, `<input />`, `<br />`.",
            "A component returns **one** root element. Wrap siblings in a `<div>` or in an empty **fragment** `<>...</>` that adds nothing to the page.",
            "`style` takes an object, not a string: `style={{ marginTop: 8 }}`.",
            "Comments inside JSX are written as `{/* comment */}`.",
          ],
        },
        {
          type: "code",
          title: "Wrong",
          code: `function Profile() {
  return (
    <img src="/avatar.png" class="avatar">
    <label for="bio">Bio</label>
  )
}`,
        },
        {
          type: "code",
          title: "Right",
          code: `function Profile() {
  return (
    <>
      <img src="/avatar.png" className="avatar" alt="Your avatar" />
      <label htmlFor="bio">Bio</label>
    </>
  )
}`,
        },
        {
          type: "callout",
          tone: "tip",
          title: "JSX is safe by default",
          text: "Text you put in `{ }` is **escaped**. If a user types `<script>alert(1)</script>` as their name, React shows those characters as text; it never runs them. This protects you from XSS attacks. The only way around it is `dangerouslySetInnerHTML`, and the name is a warning: never pass user input to it without sanitizing.",
        },
        {
          type: "callout",
          tone: "vue",
          text: 'Vue templates use directives (`v-if`, `v-for`, `:prop`, `@event`). JSX has none: `:title="x"` becomes `title={x}`, `@click="fn"` becomes `onClick={fn}`, `{{ name }}` becomes `{name}`, and `v-if`/`v-for` become plain JavaScript (`&&`, ternaries, `.map`). Vue can also use JSX, so the syntax may already look familiar.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "JSX is JavaScript that looks like HTML; the build turns it into function calls.",
            "Use `{ }` for any JavaScript expression.",
            "`className`, `htmlFor`, camelCase events, self-closing tags, one root (or a fragment).",
            "Text in JSX is escaped, which protects against XSS.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 4. COMPONENTS AND PROPS
     * ==================================================================== */
    {
      slug: "components-and-props",
      title: "Components and props",
      summary: "Split the UI into reusable pieces and pass data into them.",
      minutes: 8,
      blocks: [
        {
          type: "text",
          text: "A **component** is a JavaScript function whose name starts with a capital letter and which returns JSX. Once defined, you use it like an HTML tag: `<ProductCard />`.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: "Components are LEGO bricks. A small brick (a Button) is used inside bigger bricks (a ProductCard), which are used inside even bigger ones (a ProductGrid, a Page). You build each brick once and snap it in wherever you need it.",
        },
        { type: "heading", text: "Props: the inputs of a component" },
        {
          type: "text",
          text: "**Props** (short for properties) are how a parent gives data to a child. They arrive as **one object**, the first argument of the function. With TypeScript you describe that object with a type, so the editor tells you when you forget a prop or pass the wrong kind.",
        },
        {
          type: "code",
          title: "Real life: a product card used in a shop grid",
          code: `type ProductCardProps = {
  name: string
  price: number
  imageUrl: string
  /** Optional: shows a red "Sale" label */
  onSale?: boolean
}

export function ProductCard({ name, price, imageUrl, onSale = false }: ProductCardProps) {
  return (
    <article className="rounded-lg border p-4">
      <img src={imageUrl} alt={name} className="aspect-square w-full object-cover" />
      <h3 className="mt-2 font-semibold">{name}</h3>
      <p>$ {price.toFixed(2)}</p>
      {onSale && <span className="text-red-500">Sale</span>}
    </article>
  )
}

// The parent decides the data, the card decides the look:
export function ProductGrid() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <ProductCard name="Trail shoes" price={89} imageUrl="/shoes.jpg" onSale />
      <ProductCard name="Rain jacket" price={120} imageUrl="/jacket.jpg" />
    </div>
  )
}`,
        },
        {
          type: "list",
          items: [
            'Strings can be passed with quotes: `name="Trail shoes"`. Anything else needs braces: `price={89}`.',
            "A prop with no value means `true`: `onSale` is the same as `onSale={true}`.",
            "Default values come from JavaScript destructuring: `onSale = false`.",
          ],
        },
        { type: "heading", text: "Importing and exporting components" },
        {
          type: "text",
          text: "Each component usually lives in its own file and is shared with `export`. There are two kinds of export, and a file can use both:",
        },
        {
          type: "code",
          title: "ProductCard.tsx",
          code: `// Default export: one per file, imported with any name
export default function ProductCard() { /* ... */ }

// Named exports: many per file, imported with the exact name in braces
export function ProductPrice() { /* ... */ }
export function ProductBadge() { /* ... */ }`,
        },
        {
          type: "code",
          title: "ProductGrid.tsx",
          code: `import ProductCard, { ProductBadge, ProductPrice } from "./ProductCard"`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "This project's convention: views, layouts and components use a **default export** (one component per file, required by the `lazy` routes), while models, services, stores and helpers use **named exports**. Imports inside a feature are relative (`../models`); shared code uses the `@/` alias (`@/shared/components/BaseFormField`).",
        },
        { type: "heading", text: "children: putting content inside a component" },
        {
          type: "text",
          text: "Whatever you put between the opening and closing tag arrives as a special prop named `children`. This is how you build wrappers like cards, modals and layouts that do not care what is inside.",
        },
        {
          type: "code",
          title: "A reusable Card wrapper",
          code: `import type { ReactNode } from "react"

type CardProps = { title: string; children: ReactNode }

export function Card({ title, children }: CardProps) {
  return (
    <section className="rounded-xl border p-5">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  )
}

// Usage: anything can go inside
<Card title="Shipping address">
  <p>Jl. Sudirman No. 1, Jakarta</p>
  <button>Change</button>
</Card>`,
        },
        { type: "heading", text: "Props are read-only" },
        {
          type: "text",
          text: "A component must never change its own props. Data flows **one way**: from parent to child. If a child needs to change something, the parent passes a function as a prop and the child calls it (you will see this in the events lesson).",
        },
        {
          type: "code",
          title: "Wrong: changing a prop",
          code: `function PriceTag({ price }: { price: number }) {
  price = price * 0.9 // mutating the input: confusing and breaks React's assumptions
  return <p>{price}</p>
}`,
        },
        {
          type: "code",
          title: "Right: derive a new value",
          code: `function PriceTag({ price }: { price: number }) {
  const discounted = price * 0.9
  return <p>{discounted}</p>
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Component names **must** start with a capital letter. `<productCard />` is treated as an unknown HTML tag and renders nothing useful. Also, never define a component inside another component: it is recreated on every render, which resets its state. Keep each component at the top level of a file.",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Design systems (Material UI, shadcn/ui, Chakra) are just big collections of components with well-designed props. In this project, `src/shared/components/BaseFormField.tsx` is a shared component used by forms across features.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "`defineProps<{ name: string }>()` becomes the function parameter `({ name }: { name: string })`. Default values use destructuring instead of `withDefaults`. The default `<slot />` becomes `{children}`; a named slot like `<template #footer>` becomes a prop such as `footer={<Buttons />}`.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "A component is a capitalized function that returns JSX.",
            "Props are its inputs: one typed object, read-only.",
            "`children` is the content between the tags; use it for wrappers.",
            "Data flows down through props; changes flow up through callback props.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 5. STATE WITH useState
     * ==================================================================== */
    {
      slug: "state-with-usestate",
      title: "State with useState",
      summary:
        "Give a component memory, and learn why you must replace state instead of changing it.",
      minutes: 9,
      blocks: [
        { type: "heading", text: "Why a normal variable is not enough" },
        {
          type: "text",
          text: "Props come from outside. But some data belongs to the component itself and changes over time: the text in a search box, whether a menu is open, how many items are in a cart. If you store it in a normal variable, two things go wrong: React does not know it changed, so the screen does not update, and the next render starts the function again from the top, so the value is lost.",
        },
        {
          type: "demo",
          demo: "fundamentals-counter",
          title: "Plain variable vs state",
          description: "Click the plain button a few times, then the state button.",
        },
        { type: "heading", text: "useState in three lines" },
        {
          type: "code",
          code: `import { useState } from "react"

const [count, setCount] = useState(0)
//     ^ current value  ^ function to change it   ^ initial value (first render only)`,
        },
        {
          type: "text",
          text: "`useState` is a **hook**: a special function, starting with `use`, that lets a component plug into React features. It returns a pair. You read the current value, and you call the setter to ask React for a new value. React then **re-renders**: it calls your component again, and this time `useState` returns the new value.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: "State is like a whiteboard in a meeting room. Each render is a photo of the whiteboard. You cannot change the photo; you change the whiteboard (call the setter), and React takes a new photo.",
        },
        { type: "heading", text: "State is a snapshot" },
        {
          type: "text",
          text: "Inside one render, `count` never changes. Calling `setCount` schedules the **next** render. This surprises everyone once:",
        },
        {
          type: "code",
          title: "Surprise: this adds 1, not 3",
          code: `function handleClick() {
  setCount(count + 1) // count is 0 here -> asks for 1
  setCount(count + 1) // count is STILL 0 -> asks for 1
  setCount(count + 1) // still 0 -> asks for 1
  console.log(count) // 0, the snapshot of this render
}`,
        },
        {
          type: "code",
          title: "Fix: use an updater function when the new value depends on the old one",
          code: `function handleClick() {
  setCount((c) => c + 1) // 0 -> 1
  setCount((c) => c + 1) // 1 -> 2
  setCount((c) => c + 1) // 2 -> 3
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Rule of thumb: when the next state is calculated from the previous state (counters, toggles, adding to a list), pass a function `setX(prev => ...)`. When you just set a fresh value (`setName(event.target.value)`), pass the value.",
        },
        { type: "heading", text: "Objects and arrays: replace, never mutate" },
        {
          type: "text",
          text: "React decides whether to re-render by checking if the new state is a **different object** from the old one (`Object.is`). If you change an array in place with `push`, it is still the same array, so React thinks nothing happened. Always create a new object or array.",
        },
        {
          type: "table",
          headers: ["Goal", "Avoid (mutates)", "Use (returns new)"],
          rows: [
            ["Add item", "`items.push(x)`", "`[...items, x]`"],
            ["Remove item", "`items.splice(i, 1)`", "`items.filter(item => item.id !== id)`"],
            [
              "Change item",
              "`items[i].done = true`",
              "`items.map(item => item.id === id ? { ...item, done: true } : item)`",
            ],
            ["Change a field", '`user.name = "Rina"`', '`{ ...user, name: "Rina" }`'],
            ["Sort", "`items.sort()`", "`items.toSorted()` or `[...items].sort()`"],
          ],
        },
        {
          type: "demo",
          demo: "fundamentals-shopping-list",
          title: "A shopping list with immutable updates",
          description:
            "Add, change quantity and remove; the JSON below is the state after each update.",
        },
        {
          type: "code",
          title: "Real life: profile settings form state",
          code: `type Profile = { name: string; email: string; newsletter: boolean }

export function ProfileSettings() {
  const [profile, setProfile] = useState<Profile>({
    name: "Rina",
    email: "rina@example.com",
    newsletter: false,
  })

  return (
    <label>
      <input
        type="checkbox"
        checked={profile.newsletter}
        onChange={(e) => setProfile({ ...profile, newsletter: e.target.checked })}
      />
      Send me the weekly newsletter
    </label>
  )
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not put everything in state. If a value can be **calculated** from props or other state (a total price, a filtered list, a full name), calculate it during render. Duplicating it in state means two sources of truth that can disagree.",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: 'Local state is what powers open/closed dropdowns, the active tab, a password "show/hide" toggle, the current step of a wizard, and controlled form inputs. Data shared by many pages (cart, logged-in user) moves to a store later in the course.',
        },
        {
          type: "callout",
          tone: "vue",
          text: "`const count = ref(0)` + `count.value++` becomes `const [count, setCount] = useState(0)` + `setCount(c => c + 1)`. There is no `.value` and no deep reactivity: `state.items.push(x)` updates a Vue `reactive` array, but in React it silently does nothing. Think of every React state value as `readonly`.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "`useState(initial)` returns `[value, setValue]`; calling the setter re-renders.",
            "Each render sees a snapshot; use `setX(prev => ...)` when the next value depends on the previous one.",
            "Replace objects and arrays with new ones (spread, `map`, `filter`); never mutate.",
            "Calculate derived values during render instead of storing them.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 5b. HOW REACT RENDERS
     * ==================================================================== */
    {
      slug: "how-react-renders",
      title: "How React renders: pure components, render and commit",
      summary:
        "What happens between setState and the pixels changing, why components must be pure, and the UI tree.",
      minutes: 8,
      blocks: [
        {
          type: "text",
          text: 'You now know that changing state makes React "re-render". This lesson opens the box. Knowing the three steps explains most of React\'s rules, including why the lint rules in this project are strict.',
        },
        {
          type: "callout",
          tone: "analogy",
          text: "React is a restaurant kitchen. **Trigger**: a customer places an order (state changed). **Render**: the cook prepares the dish (React calls your components to see what the UI should be). **Commit**: the waiter puts the plate on the table (React changes the real DOM). Then the browser **paints** the screen.",
        },
        { type: "heading", text: "Step 1: trigger" },
        {
          type: "list",
          items: [
            "The **initial render**, when `createRoot(...).render(<App />)` runs.",
            "A **state update** in the component or one of its ancestors (`setCount`, a store, a context value).",
          ],
        },
        { type: "heading", text: "Step 2: render" },
        {
          type: "text",
          text: "**Rendering means React calls your component functions.** On the first render it calls the root component. On later renders it calls the component whose state changed, and then, recursively, every component it returns. Nothing is shown yet: React only computes what the UI should look like.",
        },
        { type: "heading", text: "Step 3: commit" },
        {
          type: "text",
          text: "React compares the new result with the previous one and applies **only the differences** to the DOM. If a component re-rendered but produced the same output, the DOM is not touched. That is why an input keeps its text and focus while its parent re-renders.",
        },
        { type: "heading", text: "Keeping components pure" },
        {
          type: "text",
          text: "Because React may call your component many times (twice in StrictMode, again on every update, sometimes in the background with transitions), the render step must be **pure**: same inputs (props, state, context) give the same JSX, and nothing outside the component is changed during render.",
        },
        {
          type: "code",
          title: "Wrong: render changes something outside",
          code: `let guestCount = 0

function GuestTicket() {
  guestCount = guestCount + 1 // side effect during render: changes on every render
  return <p>Ticket #{guestCount}</p>
}`,
        },
        {
          type: "code",
          title: "Right: everything comes from props",
          code: `function GuestTicket({ number }: { number: number }) {
  return <p>Ticket #{number}</p>
}

<GuestTicket number={1} />
<GuestTicket number={2} />`,
        },
        {
          type: "list",
          items: [
            "**Allowed during render**: creating and changing **local** variables and objects created in this render (building an array with `push` is fine).",
            "**Not allowed during render**: changing props, state, global variables, the DOM, or starting timers and requests.",
            "**Side effects belong** in event handlers (preferred) or, for synchronizing with outside systems, in `useEffect`.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: 'Purity is what lets the React Compiler (enabled in this project) safely skip work, and what lets StrictMode catch bugs by rendering twice. When a lint rule says "Cannot modify local variables after render", it is protecting purity.',
        },
        { type: "heading", text: "Your UI as a tree" },
        {
          type: "text",
          text: "React models your app as a **render tree**: the root component at the top, the components it renders below it, and so on. The tree explains three things you will meet often:",
        },
        {
          type: "list",
          items: [
            "**Data flows down** the tree through props; events flow up through callbacks.",
            "**Re-renders flow down**: when a component re-renders, its children re-render too (unless memoized, which the compiler does for you).",
            '**State is attached to a position** in the tree. Move a component elsewhere, or give it a different `key`, and it gets fresh state. The "Preserving and resetting state" lesson shows this live.',
          ],
        },
        {
          type: "code",
          language: "text",
          title: "This lesson page as a render tree",
          code: `App
└── RouterProvider
    └── LearnLayout
        ├── LessonSidebar
        └── LessonView
            ├── LessonContent
            │   ├── CodeBlock
            │   ├── Callout
            │   └── DemoFrame
            └── LessonPager`,
        },
        {
          type: "callout",
          tone: "realWorld",
          text: 'Install React DevTools (covered in the Testing chapter) and open the Components tab on this page: you will see exactly this tree, and you can turn on "Highlight updates when components render" to watch renders happen.',
        },
        {
          type: "callout",
          tone: "vue",
          text: "Vue also has render (computing the virtual DOM) and patch (the commit). The difference is **what** gets re-run: Vue re-runs only components whose reactive dependencies changed, React re-runs the updated component and its subtree. Vue templates are pure by design; in React the component function is the template, so purity is your responsibility.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Trigger, render (call components), commit (update the DOM), paint.",
            "Rendering is calculating; only the differences reach the DOM.",
            "Components must be pure: no side effects during render.",
            "The UI is a tree: data and re-renders flow down, state belongs to a position.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 6. EVENTS
     * ==================================================================== */
    {
      slug: "handling-events",
      title: "Handling events",
      summary: "React to clicks, typing and form submits, and let children talk to parents.",
      minutes: 6,
      blocks: [
        {
          type: "text",
          text: "To respond to the user you pass a function to an event prop such as `onClick`, `onChange` or `onSubmit`. React calls that function when the event happens.",
        },
        {
          type: "code",
          code: `export function NewsletterButton() {
  function handleClick() {
    alert("Subscribed!")
  }

  return <button onClick={handleClick}>Subscribe</button>
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Pass the function, do not call it. `onClick={handleClick}` is right. `onClick={handleClick()}` calls it **during render** (and on every render), not on click. When you need arguments, wrap it: `onClick={() => removeItem(item.id)}`.",
        },
        { type: "heading", text: "The event object" },
        {
          type: "text",
          text: "Handlers receive an event object. For inputs you usually read `event.target.value`. For forms you call `event.preventDefault()` so the browser does not reload the page. TypeScript has types for each event, such as `ChangeEvent<HTMLInputElement>` and `FormEvent<HTMLFormElement>`.",
        },
        {
          type: "code",
          title: "Real life: a search box that submits",
          code: `import { type FormEvent, useState } from "react"

export function SearchBox({ onSearch }: { onSearch: (query: string) => void }) {
  const [query, setQuery] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault() // stop the full page reload
    if (query.trim()) onSearch(query.trim())
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={query} onChange={(event) => setQuery(event.target.value)} />
      <button type="submit">Search</button>
    </form>
  )
}`,
        },
        { type: "heading", text: "Children talk to parents through callback props" },
        {
          type: "text",
          text: "A child cannot change the parent's state directly. Instead, the parent passes a function as a prop, and the child calls it. By convention, the prop is named `onSomething` and the function that implements it is named `handleSomething`.",
        },
        {
          type: "code",
          title: 'Real life: "Add to cart" in a product card updates the page\'s cart',
          code: `function ProductCard({ name, onAddToCart }: { name: string; onAddToCart: () => void }) {
  return (
    <div>
      <h3>{name}</h3>
      <button onClick={onAddToCart}>Add to cart</button>
    </div>
  )
}

export function ShopPage() {
  const [cartCount, setCartCount] = useState(0)

  function handleAddToCart() {
    setCartCount((count) => count + 1)
  }

  return (
    <>
      <p>Cart: {cartCount}</p>
      <ProductCard name="Trail shoes" onAddToCart={handleAddToCart} />
      <ProductCard name="Rain jacket" onAddToCart={handleAddToCart} />
    </>
  )
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: 'Always set `type` on buttons. A `<button>` inside a form defaults to `type="submit"`, so a "Cancel" button would submit the form. Use `type="button"` for everything that is not a submit.',
        },
        {
          type: "callout",
          tone: "vue",
          text: '`@click="save"` becomes `onClick={save}`. `@submit.prevent` becomes `event.preventDefault()` inside the handler; React has no modifiers. `emit("add-to-cart")` becomes calling a prop: `onAddToCart()`. You declare it in the props type instead of `defineEmits`.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Pass a function to `onClick`, `onChange`, `onSubmit`; do not call it.",
            "Use `event.preventDefault()` in form submit handlers.",
            "Parents pass `onX` callbacks; children call them to report what happened.",
            "Give every button an explicit `type`.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 7. CONDITIONAL RENDERING
     * ==================================================================== */
    {
      slug: "conditional-rendering",
      title: "Conditional rendering",
      summary:
        "Show different UI for different situations: logged in or not, loading, empty, error.",
      minutes: 6,
      blocks: [
        {
          type: "text",
          text: "React has no special syntax for conditions. You use plain JavaScript. There are three tools, and each fits a different situation.",
        },
        {
          type: "table",
          headers: ["Tool", "Use when", "Example"],
          rows: [
            [
              "`if` + early `return`",
              "Whole component looks different",
              "`if (!user) return <LoginPrompt />`",
            ],
            [
              "Ternary `a ? b : c`",
              "Choose between two pieces inline",
              "`{isOpen ? <Close /> : <Menu />}`",
            ],
            ["`&&`", "Show something or nothing", "`{hasError && <ErrorBanner />}`"],
          ],
        },
        {
          type: "code",
          title: "Real life: header that changes when logged in",
          code: `type User = { name: string; avatarUrl: string }

export function Header({ user }: { user: User | null }) {
  return (
    <header>
      <Logo />
      {user ? (
        <div>
          <img src={user.avatarUrl} alt="" />
          <span>Hi, {user.name}</span>
        </div>
      ) : (
        <a href="/login">Log in</a>
      )}
    </header>
  )
}`,
        },
        { type: "heading", text: "Every screen that loads data has four states" },
        {
          type: "text",
          text: "Real apps wait for servers. A screen that shows data must handle **loading**, **error**, **empty** and **success**. Beginners often only build the success case; users then see a blank page while loading or when the request fails. Early returns keep this readable:",
        },
        {
          type: "demo",
          demo: "fundamentals-ui-states",
          title: "One component, four states",
          description: "Switch the pretend request status and watch the panel.",
        },
        {
          type: "code",
          code: `function OrdersPanel({ status, orders }: OrdersPanelProps) {
  if (status === "loading") return <Spinner />
  if (status === "error") return <ErrorMessage onRetry={retry} />
  if (orders.length === 0) return <EmptyState text="No orders yet" />

  return <OrderList orders={orders} />
}`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "The 0 && trap",
          text: "`{items.length && <List />}` renders a literal **0** on the page when the list is empty, because `0 && x` evaluates to `0` and React renders numbers. Use a real boolean: `{items.length > 0 && <List />}`.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Return `null` from a component to render nothing. This is handy for things like `<Toast />` that only appear sometimes.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "`v-if` / `v-else-if` / `v-else` become a ternary, `&&`, or early returns. `v-show` (keep in DOM, toggle `display`) has no direct equivalent; toggle a `hidden` class instead. Just like with `v-if`, a branch that stops rendering loses its state.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Use `if` + early return for whole-component switches.",
            "Use ternaries for either/or, `&&` for show/hide.",
            "Design loading, error, empty and success for every data screen.",
            "Never use a number on the left of `&&`.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 8. LISTS AND KEYS
     * ==================================================================== */
    {
      slug: "lists-and-keys",
      title: "Rendering lists and keys",
      summary: "Turn arrays into UI with map, and give every item a stable identity.",
      minutes: 7,
      blocks: [
        {
          type: "text",
          text: "Most UIs are lists: products, messages, notifications, table rows. In React you turn an array of data into an array of JSX with the normal JavaScript `map` method.",
        },
        {
          type: "code",
          title: "Real life: a notification list",
          code: `type Notification = { id: string; text: string; read: boolean }

export function NotificationList({ notifications }: { notifications: Notification[] }) {
  return (
    <ul>
      {notifications.map((notification) => (
        <li key={notification.id} className={notification.read ? "opacity-60" : ""}>
          {notification.text}
        </li>
      ))}
    </ul>
  )
}`,
        },
        { type: "heading", text: "What is key for?" },
        {
          type: "text",
          text: "When the list changes, React must know which old item matches which new item, so it can keep each item's state (an input's text, a checkbox, an animation) attached to the right row. The `key` prop is that identity. It must be **unique among siblings** and **stable**: the same item always gets the same key.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: "Keys are like name tags at a conference. If people are identified by their seat number (the array index) and someone in row 1 leaves, everyone shifts and the person in seat 1 is suddenly someone else, but you still give them the first person's coffee order.",
        },
        {
          type: "demo",
          demo: "fundamentals-list-keys",
          title: "Why index keys break",
          description: "Follow the three steps and compare the two lists.",
        },
        {
          type: "list",
          items: [
            "Good keys: database ids, UUIDs, slugs, SKU codes.",
            "Index keys are fine **only** for static lists that never reorder, filter, insert or delete.",
            "Never generate keys during render (`key={Math.random()}`): every render creates new keys and React rebuilds every row.",
          ],
        },
        { type: "heading", text: "Filter and sort before mapping" },
        {
          type: "text",
          text: "Need only unread notifications, or products sorted by price? Derive a new array during render, then map it. Do not store the filtered list in state.",
        },
        {
          type: "code",
          code: `const unread = notifications.filter((n) => !n.read)
const cheapestFirst = products.toSorted((a, b) => a.price - b.price)

return (
  <ul>
    {cheapestFirst.map((product) => (
      <ProductRow key={product.sku} product={product} />
    ))}
  </ul>
)`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "The key goes on the outermost element returned by `map`, not inside the child component. If you map to a fragment with several elements, use `<Fragment key={id}>` because the short `<>` syntax cannot take a key.",
        },
        {
          type: "callout",
          tone: "vue",
          text: '`<li v-for="item in items" :key="item.id">` becomes `items.map(item => <li key={item.id}>)`. The rules for keys are exactly the same as in Vue. Note `key` is not readable as a prop inside the child; pass `id` separately if the child needs it.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Use `array.map` to turn data into elements.",
            "Every item needs a unique, stable `key`, usually its id.",
            "Avoid index keys when the list can change; never use random keys.",
            "Filter and sort into a new array during render.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 9. FORMS
     * ==================================================================== */
    {
      slug: "forms",
      title: "Forms",
      summary:
        "Controlled inputs, validation, and how this project builds forms with react-hook-form and zod.",
      minutes: 9,
      blocks: [
        {
          type: "text",
          text: "Forms are where users give your app data: sign up, checkout, settings, search. React offers two ways to read inputs: **controlled** and **uncontrolled**.",
        },
        { type: "heading", text: "Controlled inputs: state is the source of truth" },
        {
          type: "text",
          text: "A controlled input gets its `value` from state and reports every keystroke with `onChange`. React always knows the current value, so you can validate as the user types, disable the submit button, or format input.",
        },
        {
          type: "code",
          code: `const [email, setEmail] = useState("")

<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />`,
        },
        {
          type: "table",
          headers: ["Input", "Value prop", "Read in onChange"],
          rows: [
            ["text, email, password, textarea", "`value`", "`event.target.value`"],
            ["checkbox", "`checked`", "`event.target.checked`"],
            ["select", "`value` on `<select>`", "`event.target.value`"],
            ["number", "`value`", "`event.target.valueAsNumber`"],
          ],
        },
        {
          type: "demo",
          demo: "fundamentals-signup-form",
          title: "A controlled signup form",
          description: "Submit it empty, then fix the fields. Errors are derived from the values.",
        },
        { type: "heading", text: "Uncontrolled inputs: let the browser keep the value" },
        {
          type: "text",
          text: "If you only need the values on submit, skip state and read them with `FormData`. Less code, fewer re-renders.",
        },
        {
          type: "code",
          title: "Real life: a simple contact form",
          code: `function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const message = String(data.get("message"))
    sendMessage({ email: String(data.get("email")), message })
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" type="email" required />
      <textarea name="message" required />
      <button type="submit">Send</button>
    </form>
  )
}`,
        },
        { type: "heading", text: "Real projects: react-hook-form + zod" },
        {
          type: "text",
          text: "Hand-written validation grows quickly: touched fields, error messages, async checks, nested fields. This project uses **react-hook-form** (fast form state with few re-renders) and **zod** (a schema that validates and gives you the TypeScript type for free). See `src/features/example/components/ExampleForm.tsx` and `models/form.schema.ts`.",
        },
        {
          type: "code",
          title: "The pattern used in this boilerplate",
          code: `import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

const loginSchema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(8, "At least 8 characters"),
})
type LoginForm = z.infer<typeof loginSchema> // { email: string; password: string }

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) })

  const onSubmit = async (values: LoginForm) => {
    await login(values) // only called when the schema passes
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("email")} />
      {errors.email && <p>{errors.email.message}</p>}
      <input type="password" {...register("password")} />
      {errors.password && <p>{errors.password.message}</p>}
      <button disabled={isSubmitting}>Log in</button>
    </form>
  )
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: 'Switching an input from uncontrolled to controlled causes a warning and bugs. It happens when `value` starts as `undefined` (for example `useState<string>()`) and later becomes a string. Always start controlled inputs with a defined value such as `""`.',
        },
        {
          type: "callout",
          tone: "tip",
          text: "Client validation is for user experience; the server must validate again. Anyone can send a request without your form.",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Checkout pages, onboarding wizards and admin CRUD screens are mostly forms. React 19 also adds **form actions** (`<form action={fn}>`, `useActionState`) for submitting with built-in pending states; they are covered in the React 19 lesson.",
        },
        {
          type: "callout",
          tone: "vue",
          text: '`v-model="email"` becomes `value={email}` + `onChange={e => setEmail(e.target.value)}`. For checkboxes it is `checked`. Libraries replace VeeValidate: react-hook-form plays the role of `useForm`, and zod schemas work the same way in both ecosystems.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Controlled: `value` + `onChange`, state is the source of truth.",
            "Uncontrolled: read everything on submit with `FormData`.",
            "Derive errors from values; validate again on the server.",
            "For real forms, use react-hook-form + zod like this project does.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 10. STYLING
     * ==================================================================== */
    {
      slug: "styling",
      title: "Styling components",
      summary: "Tailwind classes, conditional classes, inline styles and CSS modules.",
      minutes: 5,
      blocks: [
        {
          type: "text",
          text: "React does not care how you style. It only gives you two props: `className` (a string of CSS classes) and `style` (an object of inline styles). Everything else is a tool you choose.",
        },
        { type: "heading", text: "Tailwind CSS (used in this project)" },
        {
          type: "text",
          text: 'Tailwind gives you small utility classes (`p-4`, `text-sm`, `bg-sky-600`) that you combine directly in `className`. No separate CSS file, no naming things. The setup is one line in `src/assets/main.css`: `@import "tailwindcss"`.',
        },
        {
          type: "code",
          title: "Real life: a status badge with conditional classes",
          code: `type OrderStatus = "paid" | "shipped" | "cancelled"

const statusClasses: Record<OrderStatus, string> = {
  paid: "bg-sky-100 text-sky-800",
  shipped: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-rose-100 text-rose-800",
}

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={"rounded-full px-2 py-0.5 text-xs font-medium " + statusClasses[status]}>
      {status}
    </span>
  )
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: 'Map variants to complete class strings (like the object above) instead of building class names from pieces such as `"bg-" + color + "-100"`. Tailwind finds classes by scanning your source; it cannot see a class that only exists after string concatenation.',
        },
        { type: "heading", text: "Inline styles for truly dynamic values" },
        {
          type: "code",
          title: "A progress bar whose width comes from data",
          code: `<div className="h-2 rounded bg-neutral-200">
  <div className="h-full rounded bg-sky-500" style={{ width: progress + "%" }} />
</div>`,
        },
        { type: "heading", text: "CSS Modules: scoped plain CSS" },
        {
          type: "text",
          text: "Prefer writing real CSS? Name a file `Button.module.css` and import it. Vite makes every class name unique, so styles never leak to other components.",
        },
        {
          type: "code",
          code: `import styles from "./Button.module.css"

export function Button() {
  return <button className={styles.primary}>Save</button>
}`,
        },
        {
          type: "callout",
          tone: "vue",
          text: 'There is no `<style scoped>` in React. CSS Modules are the closest equivalent. `:class="{ active: isActive }"` becomes a conditional string: `className={isActive ? "active" : ""}` (many projects use the tiny `clsx` helper for this).',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "React styling is just `className` and `style`.",
            "This app uses Tailwind utility classes.",
            "Map variants to full class strings; use `style` only for computed values.",
            "CSS Modules give scoped CSS when you want plain stylesheets.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 11. THINKING IN REACT
     * ==================================================================== */
    {
      slug: "thinking-in-react",
      title: "Thinking in React",
      summary:
        "The five-step method to turn a design into components and decide where state lives.",
      minutes: 8,
      blocks: [
        {
          type: "text",
          text: "You now know all the building blocks. This lesson is about using them together. When you get a design (from Figma, or a sketch), follow these five steps. We will build a searchable product table, the same example the official React docs use.",
        },
        {
          type: "demo",
          demo: "fundamentals-product-table",
          title: "The finished product table",
          description: 'Type "fruit" or tick "In stock only".',
        },
        { type: "heading", text: "Step 1: break the UI into components" },
        {
          type: "text",
          text: "Draw boxes around every part of the design and give each a name. One component should do one job.",
        },
        {
          type: "code",
          language: "text",
          code: `FilterableProductTable   the whole thing
├── SearchBar            the input and the checkbox
└── ProductTable         the table
    ├── CategoryRow      "Fruits", "Vegetables"
    └── ProductRow       one product`,
        },
        { type: "heading", text: "Step 2: build a static version first" },
        {
          type: "text",
          text: "Render the data with props only, no state, no interactivity. This is the easy part, and it shows you what data each component needs.",
        },
        { type: "heading", text: "Step 3: find the minimal state" },
        {
          type: "text",
          text: "For each piece of data, ask three questions. If the answer to any is yes, it is **not** state:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Does it stay the same over time? (The product list from the server is fixed here.)",
            "Is it passed in from a parent via props?",
            "Can you compute it from other state or props? (The filtered list can be computed.)",
          ],
        },
        {
          type: "text",
          text: "What is left is the real state: the **search text** and the **in stock only** checkbox. Two values. Everything else is derived.",
        },
        { type: "heading", text: "Step 4: decide where state lives" },
        {
          type: "text",
          text: "Find every component that uses the state, then find their **closest common parent**. `SearchBar` shows the search text; `ProductTable` filters by it. Their common parent is `FilterableProductTable`, so the state lives there. This is called **lifting state up**.",
        },
        { type: "heading", text: "Step 5: add inverse data flow" },
        {
          type: "text",
          text: "The state lives in the parent, but the user types in `SearchBar`. So the parent passes setter callbacks down (`onQueryChange`), and `SearchBar` calls them. Data flows down, events flow up.",
        },
        {
          type: "code",
          code: `export function FilterableProductTable({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("")
  const [inStockOnly, setInStockOnly] = useState(false)

  const visible = products.filter(
    (p) => p.name.toLowerCase().includes(query.toLowerCase()) && (!inStockOnly || p.stocked),
  )

  return (
    <>
      <SearchBar
        query={query}
        inStockOnly={inStockOnly}
        onQueryChange={setQuery}
        onInStockOnlyChange={setInStockOnly}
      />
      <ProductTable products={visible} />
    </>
  )
}`,
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "This exact pattern is every admin table you will ever build: users with a role filter, orders with a status filter, invoices with a date range. Later you will move the filter state into the URL (React Router lesson) so users can share and bookmark a filtered view.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "A common mistake is storing `filteredProducts` in state and syncing it in an effect whenever `query` changes. That is two sources of truth and an extra render. Compute it during render.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "In Vue you would write `const visible = computed(() => ...)`. In React the same line is just a `const` in the function body. The steps (split, static, minimal state, lift, events up) are identical in Vue: props down, emits up.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          ordered: true,
          items: [
            "Split the design into a component tree.",
            "Build a static version with props.",
            "Find the minimal state; derive everything else.",
            "Put state in the closest common parent.",
            "Pass callbacks down so children can request changes.",
          ],
        },
      ],
    },
  ],
}
