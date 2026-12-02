import type { Chapter } from "../models"

export const renderingChapter: Chapter = {
  id: "rendering",
  title: "Rendering Models: Client vs Server",
  description:
    "Plain React in the browser, server rendering, React Server Components, React Router framework mode and Next.js, compared.",
  lessons: [
    /* ======================================================================
     * 1. HOW A PAGE GETS TO THE SCREEN
     * ==================================================================== */
    {
      slug: "how-pages-render",
      title: "How a page gets to the screen",
      summary: "CSR, SSR, static generation, hydration and streaming, explained with one timeline.",
      minutes: 8,
      blocks: [
        {
          type: "text",
          text: "Everything so far ran in the browser. But React can also run on a server. Where and when React turns components into HTML changes how fast a page appears, what search engines see, and what infrastructure you need. This chapter gives you the vocabulary, then compares the main options.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: "Ordering dinner. **Client-side rendering** delivers raw ingredients and a recipe: you cook at your table (the browser), so you wait before eating. **Server-side rendering** delivers a cooked meal: you can eat immediately, and the cutlery (JavaScript) arrives a moment later. **Static generation** is a meal cooked this morning and kept warm: instant, but the same for everyone.",
        },
        { type: "heading", text: "The terms" },
        {
          type: "table",
          headers: ["Term", "Meaning in one sentence"],
          rows: [
            [
              "**CSR** (client-side rendering)",
              "The server sends an empty HTML page and JavaScript; the browser builds the page.",
            ],
            [
              "**SSR** (server-side rendering)",
              "The server runs React for each request and sends finished HTML.",
            ],
            [
              "**SSG** / prerendering",
              "React runs at build time and the HTML files are served as they are.",
            ],
            [
              "**Hydration**",
              "React in the browser attaches event handlers and state to HTML that came from the server.",
            ],
            [
              "**Streaming**",
              "The server sends HTML in pieces as each part is ready, instead of waiting for the slowest part.",
            ],
            [
              "**RSC** (React Server Components)",
              "Components that run only on the server and send no JavaScript to the browser.",
            ],
          ],
        },
        {
          type: "demo",
          demo: "rendering-load-timeline",
          title: "The same page, two strategies",
          description:
            "Step through both and compare when content appears and when it becomes usable.",
        },
        { type: "heading", text: "Words from performance reports" },
        {
          type: "list",
          items: [
            "**TTFB** (time to first byte): how long until the server starts answering. SSR is slower here because the server works first.",
            "**FCP** (first contentful paint): when anything useful appears. SSR and SSG are faster here.",
            "**LCP** (largest contentful paint): when the main content (hero image, product title) appears. Google uses it for ranking.",
            "**INP** (interaction to next paint): how quickly the page responds to clicks. Too much JavaScript hurts it, whatever the strategy.",
          ],
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "An internal admin dashboard behind a login does not care about search engines, so CSR is fine. An online shop's product page must appear fast on slow phones and be indexed by Google, so it uses SSR or SSG. Many real apps mix both: static marketing pages, server-rendered product pages, client-rendered account area.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "These terms are framework-neutral. Vue with Vite is CSR, Nuxt does SSR and SSG, Vue also hydrates server HTML. If you know Nuxt's rendering modes, you already understand this chapter's ideas; only the React tools differ.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "CSR builds pages in the browser; SSR builds them per request on a server; SSG builds them at deploy time.",
            "Hydration makes server HTML interactive; streaming sends it in chunks.",
            "Server rendering shows content sooner; client rendering needs only static hosting.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 2. PLAIN REACT (CSR)
     * ==================================================================== */
    {
      slug: "plain-react-csr",
      title: "Plain React: client-side rendering",
      summary: "What this app is, how it is deployed, and when CSR is the right choice.",
      minutes: 6,
      blocks: [
        {
          type: "text",
          text: "This boilerplate is a plain React **single-page application**. Run `npm run build` and Vite produces a `dist/` folder: one `index.html`, JavaScript and CSS files. That is the whole app. No Node.js server is needed in production.",
        },
        {
          type: "code",
          title: "What the browser first receives (dist/index.html, simplified)",
          language: "html",
          code: `<!doctype html>
<html lang="en">
  <head>
    <title>React Boilerplate</title>
    <script type="module" src="/assets/index-a1b2c3.js"></script>
  </head>
  <body>
    <div id="root"></div> <!-- empty: JavaScript fills it -->
  </body>
</html>`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            "The browser downloads the HTML: the page is blank.",
            "It downloads and runs the JavaScript bundle. React renders the layout.",
            "Components request data from the API (TanStack Query here). Loading states show.",
            "Data arrives; the real content renders.",
          ],
        },
        {
          type: "table",
          headers: ["Strengths", "Weaknesses"],
          rows: [
            [
              "Simple mental model: everything runs in one place",
              "Blank screen until JavaScript loads",
            ],
            [
              "Static hosting: S3, Netlify, Vercel, Nginx, any CDN",
              "Slow phones and networks wait longer",
            ],
            [
              "Fast navigation after the first load",
              "Search engines and link previews see little content",
            ],
            [
              "Your API can be any backend in any language",
              "All data fetching starts late, after JavaScript runs",
            ],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: 'Deploying an SPA has one classic trap: refreshing `/learn/jsx` asks the server for that file, which does not exist. Configure the host to serve `index.html` for every unknown path (a "SPA fallback" or rewrite rule), and let React Router handle it.',
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "CSR is the right default for apps behind a login (dashboards, CRMs, internal tools, admin panels, SaaS workspaces), for embedded widgets, and when a separate team owns the backend API. That is exactly what this boilerplate targets.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Same as a Vue + Vite SPA: `npm run build`, upload `dist/`, add a history fallback. Everything you know about deploying Vue SPAs applies.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "This app is CSR: static files, the browser does all rendering.",
            "Cheap and simple hosting; weaker first load and SEO.",
            "Ideal for logged-in apps; add an SPA fallback when deploying.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 3. SSR AND HYDRATION
     * ==================================================================== */
    {
      slug: "ssr-and-hydration",
      title: "Server-side rendering and hydration",
      summary:
        "React renders HTML on the server, the browser shows it instantly, and hydration makes it interactive.",
      minutes: 8,
      blocks: [
        {
          type: "text",
          text: "With **SSR**, React runs on a server (Node.js, Bun, Deno, or an edge runtime) for each request. It renders your components to an HTML string and sends it. The browser shows the content immediately. Then the same JavaScript as in CSR downloads, and React **hydrates** the page.",
        },
        {
          type: "code",
          title: "The idea, without any framework",
          code: `// server.ts
import { renderToString } from "react-dom/server"

app.get("*", async (request, response) => {
  const products = await db.products.findMany() // data is fetched before HTML is sent
  const html = renderToString(<App url={request.url} products={products} />)
  response.send(
    "<!doctype html><div id='root'>" + html + "</div>" +
    "<script>window.__DATA__=" + serialize(products) + "</script>" +
    "<script type='module' src='/client.js'></script>",
  )
})

// client.tsx
import { hydrateRoot } from "react-dom/client"
hydrateRoot(document.getElementById("root")!, <App products={window.__DATA__} />)`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "You will almost never write this yourself. Frameworks (React Router framework mode, Next.js) do it, plus streaming, routing and data loading. The point is to know what they do for you.",
        },
        { type: "heading", text: "Hydration" },
        {
          type: "text",
          text: "Server HTML looks finished but is **dead**: no click handlers, no state. Hydration is React walking the existing HTML, matching it to your components, and attaching handlers, without re-creating the DOM.",
        },
        {
          type: "demo",
          demo: "rendering-hydration",
          title: "Before and after hydration",
          description: "Click Like before hydrating, then hydrate and click again.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Hydration mismatches",
          text: "The HTML rendered in the browser during hydration must be **identical** to the server's. Values that differ between server and browser cause the classic \"hydration failed\" error: `Date.now()`, `Math.random()`, `window` or `localStorage` checks, the user's time zone or locale.",
        },
        {
          type: "code",
          title: "Wrong: the server and the browser render different text",
          code: `function Greeting() {
  const hour = new Date().getHours() // server time zone != user time zone
  return <p>{hour < 12 ? "Good morning" : "Good afternoon"}</p>
}`,
        },
        {
          type: "code",
          title: "Right: render a neutral value first, then update in the browser",
          code: `function Greeting() {
  const [greeting, setGreeting] = useState("Hello")
  useEffect(() => {
    setGreeting(new Date().getHours() < 12 ? "Good morning" : "Good afternoon")
  }, [])
  return <p>{greeting}</p>
}`,
        },
        { type: "heading", text: "Streaming with Suspense" },
        {
          type: "text",
          text: "Without streaming, the server waits for the slowest data before sending anything. With `renderToPipeableStream` (or `renderToReadableStream`) and `<Suspense>` boundaries, the server sends the page shell and fast parts first, then streams each slow part (reviews, recommendations) when it is ready, in the same response.",
        },
        {
          type: "code",
          code: `<ProductPage>
  <ProductInfo />                    {/* fast: sent immediately */}
  <Suspense fallback={<ReviewsSkeleton />}>
    <Reviews />                      {/* slow API: streamed in later */}
  </Suspense>
</ProductPage>`,
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "News sites, e-commerce product pages, travel booking and public profiles use SSR: content shows fast on any device and search engines index real text. The cost: you run and scale servers, and every request does rendering work.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Vue has the same pieces: `renderToString` from `vue/server-renderer`, `createSSRApp` on the client for hydration, and the same hydration mismatch rules. Nuxt is to Vue SSR what Next.js and React Router framework mode are to React SSR.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "SSR renders HTML per request on a server; content appears before JavaScript.",
            "Hydration attaches React to that HTML; until then it is not interactive.",
            "Server and browser output must match: avoid time, random and browser-only values during render.",
            "Streaming with Suspense sends fast parts first.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 4. REACT SERVER COMPONENTS
     * ==================================================================== */
    {
      slug: "react-server-components",
      title: "React Server Components",
      summary:
        "Components that run only on the server, ship zero JavaScript, and can read data directly.",
      minutes: 10,
      blocks: [
        {
          type: "text",
          text: "SSR still sends the JavaScript for **every** component to the browser, so it can hydrate. But many components never change after they render: a product description, a blog post, a footer. Why download their code at all? **React Server Components (RSC)** answer this: some components run only on the server, and the browser receives their **result**, never their code.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: "A furniture store. Server Components are pieces delivered already assembled: you just place them. Client Components come flat-packed with instructions (JavaScript) because you need to adjust them yourself, like an office chair. Assemble at the store whatever you can; ship flat-packed only what must move.",
        },
        { type: "heading", text: "Two kinds of components" },
        {
          type: "table",
          headers: ["", "Server Component (default)", 'Client Component (`"use client"`)'],
          rows: [
            [
              "Runs",
              "Only on the server (at request or build time)",
              "On the server for SSR, then in the browser",
            ],
            ["JavaScript sent to browser", "None", "Its code and its imports"],
            ["Can be `async` and `await` data", "Yes", "No (use a data library or `use()`)"],
            ["Can read the database, files, secrets", "Yes", "Never"],
            ["`useState`, `useEffect`, event handlers", "No", "Yes"],
            ["Browser APIs (`window`, `localStorage`)", "No", "Yes"],
          ],
        },
        {
          type: "code",
          title: "A product page split into server and client parts",
          code: `// app/products/[id]/page.tsx  (Server Component: the default, no directive)
import { db } from "@/server/db"
import { AddToCartButton } from "./AddToCartButton"
import { ImageGallery } from "./ImageGallery"

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await db.product.findUnique({ where: { id } }) // direct DB access
  const reviews = await db.review.findMany({ where: { productId: id }, take: 5 })

  return (
    <article>
      <ImageGallery images={product.images} />      {/* client: swipe state */}
      <h1>{product.name}</h1>
      <Markdown source={product.description} />    {/* server: parser never shipped */}
      <AddToCartButton productId={product.id} />    {/* client: onClick */}
      <ReviewList reviews={reviews} />              {/* server: static list */}
    </article>
  )
}`,
        },
        {
          type: "code",
          title: "AddToCartButton.tsx",
          code: `"use client" // this file and everything it imports becomes client code

import { useState } from "react"

export function AddToCartButton({ productId }: { productId: string }) {
  const [added, setAdded] = useState(false)
  return (
    <button onClick={() => { addToCart(productId); setAdded(true) }}>
      {added ? "Added" : "Add to cart"}
    </button>
  )
}`,
        },
        {
          type: "demo",
          demo: "rendering-server-client-tree",
          title: "Split the product page",
          description:
            "Move each part to the server or the client and watch the JavaScript size and the errors.",
        },
        { type: "heading", text: "The rules of the boundary" },
        {
          type: "list",
          items: [
            '`"use client"` marks a **boundary**, not a single component: the file and all its imports become client code. Put it on small leaf components.',
            "Props passed from a Server to a Client Component must be **serializable**: strings, numbers, plain objects, arrays, Dates, promises, JSX. Not functions (except Server Functions) and not class instances.",
            "A Client Component cannot import a Server Component, but it can **receive** one as `children`, which is how you nest server content inside client wrappers.",
            'Add `import "server-only"` to modules with secrets or database clients, so importing them into client code fails the build.',
          ],
        },
        { type: "heading", text: "Server Functions: calling the server from a form" },
        {
          type: "code",
          code: `// actions.ts
"use server"

import { z } from "zod"

const reviewSchema = z.object({ productId: z.string(), text: z.string().min(10).max(2000) })

export async function addReview(formData: FormData) {
  const user = await getSessionUser()
  if (!user) throw new Error("Not logged in") // check auth in EVERY server function
  const input = reviewSchema.parse(Object.fromEntries(formData)) // validate EVERY input
  await db.review.create({ data: { ...input, userId: user.id } })
}

// In any component:
<form action={addReview}>...</form>`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Server Functions are public endpoints",
          text: 'A function marked `"use server"` becomes an HTTP endpoint that anyone can call with any data, not only your form. Always validate the input with a schema and check authentication and authorization inside each one, exactly like a REST endpoint.',
        },
        { type: "heading", text: "RSC is not SSR" },
        {
          type: "text",
          text: 'They are complementary. SSR answers "how do we show HTML before JavaScript loads?" RSC answers "which components never need JavaScript at all?" A typical RSC framework uses both: Server Components produce a description of the UI, SSR turns it plus the Client Components into HTML for the first load, and Client Components hydrate.',
        },
        {
          type: "callout",
          tone: "tip",
          text: "RSC needs deep bundler and router integration, so you use it through a framework: Next.js App Router (the most mature), React Router (which has added RSC support; check its docs for the current status), or others built on React's RSC APIs. Plain Vite + React, like this app, does not use Server Components.",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Content-heavy pages gain the most: documentation sites, blogs, e-commerce catalogues, dashboards with large static tables. Interactive tools (editors, design apps) are mostly Client Components anyway and gain little.",
        },
        {
          type: "callout",
          tone: "vue",
          text: 'Vue has no direct equivalent in core. The closest are Nuxt\'s server components (`.server.vue`, islands) which also render on the server and ship no JavaScript. The mental model of "server by default, opt into client" is the main shift for Vue developers.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Server Components run only on the server, can be async, read data directly and ship no JS.",
            '`"use client"` creates a boundary; keep client components small and at the leaves.',
            'Server Functions (`"use server"`) are public endpoints: validate and authorize.',
            "RSC and SSR are different and work together; you use RSC via a framework.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 5. REACT ROUTER FRAMEWORK MODE
     * ==================================================================== */
    {
      slug: "react-router-framework-mode",
      title: "React Router framework mode (server-side)",
      summary:
        "The same loaders and actions you know, now running on the server with SSR, prerendering and type safety.",
      minutes: 9,
      blocks: [
        {
          type: "text",
          text: "In the router chapter you used **data mode**: loaders and actions run in the browser. **Framework mode** is React Router as a full-stack framework (the successor of Remix). The same `loader` and `action` functions now run **on the server**, pages are server-rendered, and a Vite plugin adds file conventions and generated types.",
        },
        {
          type: "code",
          title: "Start a project",
          language: "bash",
          code: `npx create-react-router@latest my-shop
cd my-shop
npm run dev`,
        },
        {
          type: "code",
          title: "react-router.config.ts: choose how pages are rendered",
          language: "ts",
          code: `import type { Config } from "@react-router/dev/config"

export default {
  ssr: true, // render on the server per request (false = SPA mode, like this app)
  // Prerender selected URLs to static HTML at build time (SSG):
  async prerender() {
    return ["/", "/about", "/pricing"]
  },
} satisfies Config`,
        },
        {
          type: "code",
          title: "app/routes.ts: the route config",
          language: "ts",
          code: `import { type RouteConfig, index, layout, route } from "@react-router/dev/routes"

export default [
  index("routes/home.tsx"),
  layout("routes/shop-layout.tsx", [
    route("products/:productId", "routes/product.tsx"),
    route("cart", "routes/cart.tsx"),
  ]),
] satisfies RouteConfig`,
        },
        {
          type: "code",
          title: "app/routes/product.tsx: a route module",
          code: `import type { Route } from "./+types/product" // generated: params and data are typed
import { db } from "~/server/db.server"

// Runs on the server: can use the database and secrets
export async function loader({ params }: Route.LoaderArgs) {
  const product = await db.product.findUnique({ where: { id: params.productId } })
  if (!product) throw new Response("Not found", { status: 404 })
  return { product }
}

// Runs on the server when a <Form method="post"> submits here
export async function action({ request, params }: Route.ActionArgs) {
  const formData = await request.formData()
  await addToCart(request, params.productId, Number(formData.get("quantity")))
  return { added: true }
}

export function meta({ data }: Route.MetaArgs) {
  return [{ title: data?.product.name }, { name: "description", content: data?.product.summary }]
}

export default function Product({ loaderData }: Route.ComponentProps) {
  const { product } = loaderData // fully typed, no useLoaderData generic needed
  return (
    <>
      <h1>{product.name}</h1>
      <Form method="post">
        <input type="number" name="quantity" defaultValue={1} />
        <button>Add to cart</button>
      </Form>
    </>
  )
}`,
        },
        {
          type: "list",
          items: [
            "`loader` / `action`: server only. Their code never reaches the browser.",
            "`clientLoader` / `clientAction`: run in the browser instead (or in addition), for client-only data like localStorage.",
            "`meta`, `links`, `headers`: per-route SEO tags, stylesheets and HTTP headers.",
            "`ErrorBoundary` and `HydrateFallback`: per-route error and loading UI.",
          ],
        },
        { type: "heading", text: "Same page: this app vs framework mode" },
        {
          type: "table",
          headers: ["", "This app (data mode, SPA)", "Framework mode with `ssr: true`"],
          rows: [
            [
              "Loader runs",
              "In the browser, calls the API over HTTP",
              "On the server, can query the database directly",
            ],
            ["First HTML", 'Empty `<div id="root">`', "Full product HTML"],
            ["Types for loader data", "Manual generics", "Generated `Route.*` types"],
            ["Routes", "`RouteObject[]` in code", "`app/routes.ts` + route modules"],
            [
              "Hosting",
              "Static files",
              "A Node (or edge) server, or static for prerendered/SPA mode",
            ],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "Migrating from this app",
          text: "Because this app already uses data mode with lazy route objects, the path is incremental: install the Vite plugin, start in SPA mode (`ssr: false`) so nothing changes, move routes into `app/routes.ts` one by one, then turn on `ssr: true` and move data fetching into server loaders page by page.",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Framework mode fits teams that like web standards (`Request`, `Response`, `FormData`, plain HTML forms that work before JavaScript loads) and want server rendering without adopting Next.js conventions. It deploys to Node servers and to edge platforms through adapters.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "React Router also offers React Server Components support, newer than the rest of framework mode. Check the official docs for its current status before building on it. Everything else in this lesson is stable.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Framework mode is React Router's Nuxt: file-based or config routes, server loaders (like Nuxt's `useFetch` hitting server routes), `meta` (like `useHead`/`definePageMeta`), and `ssr: true|false` (like `ssr` in `nuxt.config`).",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Framework mode runs loaders and actions on the server and renders HTML.",
            "Configure `ssr`, `prerender` and routes in `react-router.config.ts` and `app/routes.ts`.",
            "Route modules export `loader`, `action`, `meta`, `default` with generated types.",
            "An existing data-mode app can migrate incrementally.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 6. NEXT.JS
     * ==================================================================== */
    {
      slug: "nextjs-app-router",
      title: "Next.js App Router",
      summary:
        "File-based routing, Server Components by default, Server Actions, and how a page is built.",
      minutes: 9,
      blocks: [
        {
          type: "text",
          text: '**Next.js** is the most popular React framework. Its **App Router** (the `app/` directory) is built around React Server Components: every component is a Server Component unless you write `"use client"`. Routing comes from folders and special file names.',
        },
        {
          type: "code",
          title: "Folders become URLs",
          language: "text",
          code: `app/
├── layout.tsx              wraps every page (html, body, header)
├── page.tsx                /
├── products/
│   ├── page.tsx            /products
│   └── [id]/
│       ├── page.tsx        /products/123
│       ├── loading.tsx     shown while page.tsx loads (Suspense)
│       └── error.tsx       shown if it throws (error boundary)
├── cart/page.tsx           /cart
└── api/orders/route.ts     a Route Handler: GET/POST /api/orders`,
        },
        {
          type: "code",
          title: "app/products/[id]/page.tsx",
          code: `import { notFound } from "next/navigation"
import { db } from "@/server/db"
import { AddToCartButton } from "./AddToCartButton" // a "use client" component

type PageProps = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params
  const product = await db.product.findUnique({ where: { id } })
  return { title: product?.name ?? "Product not found" }
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params
  const product = await db.product.findUnique({ where: { id } })
  if (!product) notFound() // renders not-found.tsx

  return (
    <main>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <AddToCartButton productId={product.id} />
    </main>
  )
}`,
        },
        {
          type: "code",
          title: "A Server Action with a form",
          code: `// app/products/[id]/actions.ts
"use server"

import { revalidatePath } from "next/cache"

export async function addReview(productId: string, formData: FormData) {
  const user = await auth()
  if (!user) throw new Error("Unauthorized")
  const text = reviewSchema.parse(formData.get("text"))
  await db.review.create({ data: { productId, text, userId: user.id } })
  revalidatePath("/products/" + productId) // refresh the page's server data
}

// In the page (Server Component):
<form action={addReview.bind(null, product.id)}>
  <textarea name="text" />
  <button>Post review</button>
</form>`,
        },
        {
          type: "list",
          items: [
            "**Layouts** (`layout.tsx`) stay mounted across child pages, like React Router layout routes.",
            "**`loading.tsx`** and **`error.tsx`** are Suspense and error boundaries generated from files.",
            "**Route Handlers** (`route.ts`) are API endpoints for webhooks, mobile apps or third parties.",
            "**`next/image`**, **`next/font`**, **`next/link`** and the **Metadata API** handle image optimization, fonts, prefetching links and SEO.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Caching: check your version",
          text: "Next.js caches fetched data and rendered pages, and the defaults have changed between major versions. Never rely on remembered defaults. Read the caching docs for the exact version you use, and make caching explicit (`revalidatePath`, `revalidateTag`, the `cache` options, or the `use cache` directive where available).",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Next.js is common for marketing sites with a logged-in app behind them, e-commerce storefronts, content platforms and SaaS products that want one framework for frontend and backend. It runs on Vercel, on any Node.js server, in Docker, or as a static export (without server features).",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Next.js is React's Nuxt. `pages/products/[id].vue` maps to `app/products/[id]/page.tsx`, `layouts/default.vue` to `app/layout.tsx`, `server/api/orders.ts` to `app/api/orders/route.ts`, and `useHead` to `generateMetadata`. The big difference is Server Components by default, which Nuxt does not do.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Folders in `app/` are routes; `page`, `layout`, `loading`, `error` are special files.",
            'Components are Server Components by default; add `"use client"` for interactivity.',
            "Async Server Components fetch data directly; Server Actions handle mutations.",
            "Validate and authorize every Server Action; make caching explicit for your version.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 7. COMPARISON
     * ==================================================================== */
    {
      slug: "choosing-a-rendering-model",
      title: "Plain React vs RSC vs React Router vs Next.js",
      summary:
        "One table to compare them all, real scenarios with a recommendation, and where to go next.",
      minutes: 9,
      blocks: [
        {
          type: "text",
          text: "All four options are React. Your components, hooks, state and most libraries work in each. What changes is **where code runs**, **who fetches data**, and **what you deploy**.",
        },
        {
          type: "table",
          headers: [
            "",
            "Plain React (Vite SPA)",
            "React + Server Components",
            "React Router framework mode",
            "Next.js App Router",
          ],
          rows: [
            [
              "Where rendering happens",
              "Browser only",
              "Server components on the server, client components in both",
              "Server (SSR) + browser, or SPA / prerender per config",
              "Server (RSC + SSR) + browser",
            ],
            [
              "Routing",
              "React Router data mode (this app)",
              "Provided by the framework you use",
              "`app/routes.ts` + route modules",
              "Folders in `app/`",
            ],
            [
              "Data loading",
              "Browser: TanStack Query, client loaders",
              "`async` server components",
              "Server `loader`, optional `clientLoader`",
              "Async server components, Route Handlers",
            ],
            [
              "Mutations",
              "API calls from the browser",
              'Server Functions (`"use server"`)',
              "Route `action` + `<Form>`",
              "Server Actions + `<form action>`",
            ],
            [
              "First paint",
              "After JS loads",
              "Fast (server HTML)",
              "Fast with SSR or prerender",
              "Fast (server HTML, streaming)",
            ],
            ["SEO", "Weak by default", "Strong", "Strong with SSR or prerender", "Strong"],
            [
              "JavaScript shipped",
              "Everything",
              "Only client components",
              "All route components (RSC support is newer)",
              "Only client components",
            ],
            [
              "Server needed",
              "No: static hosting",
              "Yes (or build-time only)",
              "Yes for SSR; no for SPA/prerender",
              "Yes, unless static export",
            ],
            ["Backend in the same project", "No, separate API", "Yes", "Yes", "Yes"],
            ["Complexity", "Lowest", "Highest", "Medium", "Medium to high"],
            [
              "Best for",
              "Apps behind login, dashboards, widgets",
              "Content-heavy pages inside a framework",
              "Web-standards full-stack apps, gradual SSR adoption",
              "Public sites + apps, SEO-critical products",
            ],
          ],
        },
        { type: "heading", text: "Real scenarios" },
        {
          type: "table",
          headers: ["You are building", "Recommended", "Why"],
          rows: [
            [
              "An internal admin dashboard or CRM",
              "Plain React (this boilerplate)",
              "Everything is behind login; no SEO; simplest hosting; the backend already exists.",
            ],
            [
              "A company blog or documentation site",
              "Next.js or React Router with `prerender`",
              "Pages are mostly static; prerendered HTML is the fastest and cheapest.",
            ],
            [
              "An e-commerce storefront",
              "Next.js, or React Router framework mode",
              "Product pages need fast first paint and SEO; cart and checkout need interactivity.",
            ],
            [
              "A SaaS app with a public marketing site",
              "Next.js for both, or a static site + a Vite SPA for the app",
              "Marketing needs SEO; the app behind login does not.",
            ],
            [
              "An existing SPA that now needs SEO on some pages",
              "React Router framework mode",
              "Migrate route by route from data mode; turn on SSR or prerender where needed.",
            ],
            [
              "A highly interactive tool (editor, design tool)",
              "Plain React",
              "Almost everything is client state; server rendering adds little.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "analogy",
          text: "Choosing is like choosing a vehicle. A bicycle (Vite SPA) is simple and cheap and perfect for short trips you know well. A car (React Router framework mode) takes you further with a bit more maintenance. A truck (Next.js with RSC) carries the most and needs the most care. Nobody buys a truck to ride to the corner shop.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Everything you learned in this course transfers. Components, props, state, hooks, Zustand, TanStack Query and React Router concepts are the same in all four. Frameworks add **where** code runs, not a new way of writing React.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "The map for Vue developers: Vite SPA = Vue + Vite, React Router framework mode and Next.js = Nuxt, Server Components = Nuxt islands taken much further. If your team chose Nuxt for a Vue project, the React equivalent decision is usually Next.js or React Router framework mode.",
        },
        { type: "heading", text: "Where to go next" },
        {
          type: "list",
          ordered: true,
          items: [
            "Build a feature in this app: `npm run create-feature my-feature` scaffolds the same structure this course uses.",
            'Read the official docs at react.dev, especially "You Might Not Need an Effect" and the React Compiler guide.',
            "Practice data fetching with TanStack Query in `src/features/example`.",
            "Try React Router framework mode or Next.js with one small public page to feel the server side.",
          ],
        },
        { type: "heading", text: "Course recap" },
        {
          type: "list",
          items: [
            "UI is a function of state; components, props and state are the core.",
            "Hooks add memory, effects, refs, context and reducers; keep effects for outside systems.",
            "Classify state; use TanStack Query for server data and small stores for client data.",
            "The URL is state; React Router handles pages, params, loaders and actions.",
            "Pick a rendering model by audience: SPA behind login, server rendering for public, SEO-critical pages.",
          ],
        },
      ],
    },
  ],
}
