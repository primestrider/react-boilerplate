import type { Chapter } from "../models"

export const routerChapter: Chapter = {
  id: "router",
  title: "React Router",
  description:
    "Pages, URLs, nested layouts, params, navigation guards, loaders and actions, the way this app uses them.",
  lessons: [
    /* ======================================================================
     * 1. CLIENT-SIDE ROUTING
     * ==================================================================== */
    {
      slug: "client-side-routing",
      title: "What is client-side routing?",
      summary:
        "How a single-page app shows different pages without reloading, and the three ways to use React Router.",
      minutes: 6,
      blocks: [
        {
          type: "text",
          text: "On a classic website, clicking a link asks the server for a new HTML page; the screen goes white and everything reloads. In a **single-page application (SPA)** like this app, the browser loads one HTML page once. After that, JavaScript changes the URL and swaps the components on screen, without a full reload. That is **client-side routing**.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: "A classic website is like changing TV channels by buying a new TV each time. An SPA is one TV that switches channels instantly. The URL is the channel number: you can still write it down, share it, and press Back.",
        },
        {
          type: "list",
          items: [
            "**Faster navigation**: only data and components change, not the whole page.",
            "**State survives** between pages (a playing audio track, a half-filled cart).",
            "**The URL is state**: it says which page and which filters, so links can be shared and bookmarked.",
          ],
        },
        { type: "heading", text: "React Router has three modes" },
        {
          type: "table",
          headers: ["Mode", "Setup", "You get"],
          rows: [
            [
              "Declarative",
              "`<BrowserRouter>` + `<Routes>` / `<Route>` in JSX",
              "URL matching and navigation. Simplest.",
            ],
            [
              "Data",
              "`createBrowserRouter([...])` + `<RouterProvider>`",
              "Plus loaders, actions, pending states, route error boundaries, lazy routes.",
            ],
            [
              "Framework",
              "Vite plugin `@react-router/dev`, `app/routes.ts`",
              "Plus server rendering, type generation, file conventions. Covered in the last chapter.",
            ],
          ],
        },
        {
          type: "text",
          text: "**This app uses data mode.** Open `src/router/index.tsx`: it collects every feature's routes and passes them to `createBrowserRouter`. `src/App.tsx` renders `<RouterProvider router={router} />`.",
        },
        {
          type: "code",
          title: "src/router/index.tsx (simplified)",
          code: `import { createBrowserRouter } from "react-router"
import exampleRoutes from "@/features/example/routes"
import learnRoutes from "@/features/learn/routes"
import utilRoutes from "@/shared/routes"
import RootErrorBoundary from "@/shared/views/RootErrorBoundary"

const router = createBrowserRouter([
  {
    ErrorBoundary: RootErrorBoundary, // catches errors from every route below
    children: [...exampleRoutes, ...learnRoutes, ...utilRoutes],
  },
])

export default router`,
        },
        {
          type: "code",
          title: "Installing it in a new project",
          language: "bash",
          code: `npm install react-router`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Since v7 the package is just `react-router`. Older tutorials import from `react-router-dom`; in current versions that package only re-exports `react-router`. Import everything from `react-router` (and `RouterProvider` for the DOM from `react-router/dom`, as this app does).",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Gmail, Trello, Figma, Spotify Web and most admin panels are SPAs: one page load, then instant navigation. Content sites that need search engines to read every page often prefer server rendering, which the last chapter explains.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "React Router is Vue Router's counterpart. `createRouter({ history: createWebHistory(), routes })` is `createBrowserRouter(routes)`, `app.use(router)` is `<RouterProvider router={router} />`, and `<RouterView />` is `<Outlet />`.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "An SPA changes pages with JavaScript, without reloading.",
            "The URL is state: shareable, bookmarkable, and Back works.",
            "React Router has declarative, data and framework modes.",
            "This app uses data mode: `createBrowserRouter` + `RouterProvider`.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 2. DEFINING ROUTES
     * ==================================================================== */
    {
      slug: "router-defining-routes",
      title: "Defining routes and links",
      summary: "Route objects, index routes, the 404 route, and why you use Link instead of a.",
      minutes: 6,
      blocks: [
        {
          type: "text",
          text: "A **route** connects a URL pattern to a component. In data mode, routes are plain objects in an array.",
        },
        {
          type: "code",
          title: "Real life: an online shop",
          code: `import { createBrowserRouter } from "react-router"

const router = createBrowserRouter([
  { path: "/", Component: HomePage },
  { path: "/products", Component: ProductListPage },
  { path: "/products/:productId", Component: ProductDetailPage }, // dynamic segment
  { path: "/cart", Component: CartPage },
  { path: "/account", Component: AccountPage },
  { path: "*", Component: NotFoundPage }, // anything else
])`,
        },
        {
          type: "list",
          items: [
            "`path` is matched against the URL. Segments starting with `:` are **params** (`:productId`).",
            "`*` matches anything that no other route matched: your 404 page. This app's is in `src/shared/routes/index.tsx`.",
            "React Router ranks routes by specificity, so the order in the array does not matter.",
            "`Component` takes the component itself; `element` takes JSX (`element: <HomePage />`). Both work.",
          ],
        },
        { type: "heading", text: "Link, not a" },
        {
          type: "code",
          code: `import { Link, NavLink } from "react-router"

<Link to="/cart">View cart</Link>

// NavLink knows whether it matches the current URL: perfect for menus
<NavLink
  to="/products"
  className={({ isActive }) => (isActive ? "font-bold text-sky-400" : "text-neutral-400")}
>
  Products
</NavLink>`,
        },
        {
          type: "callout",
          tone: "warning",
          text: 'A plain `<a href="/cart">` makes the browser reload the whole app: state is lost and everything downloads again. Use `<Link>` for internal pages. Keep `<a>` for external sites and file downloads.',
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "This app keeps paths in a constant per feature, like `LearnPagePath` in `src/features/learn/models/index.ts`, and builds lesson URLs with a helper `lessonPath(slug)`. A typo then becomes a type error instead of a broken link. The sidebar of this course uses `NavLink` to highlight the lesson you are on.",
        },
        {
          type: "callout",
          tone: "vue",
          text: '`<RouterLink to="/cart">` is `<Link to="/cart">`. Vue\'s `router-link-active` class becomes the `isActive` argument of `NavLink`\'s `className` function. Vue\'s catch-all `/:pathMatch(.*)*` is just `*`.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Routes map URL patterns to components; `:name` segments are params.",
            "`*` is the not-found route.",
            "Use `Link`/`NavLink` for internal navigation, never `<a>`.",
            "Keep paths in constants to avoid typos.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 3. NESTED ROUTES
     * ==================================================================== */
    {
      slug: "router-nested-routes",
      title: "Nested routes and layouts",
      summary: "Share a layout (header, sidebar) across pages with child routes and Outlet.",
      minutes: 7,
      blocks: [
        {
          type: "text",
          text: "Most apps have pages that share a frame: the same header, the same sidebar, and only the main area changes. **Nested routes** model this. A parent route renders the frame and an `<Outlet />` where the matching child route appears.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: "A layout route is a picture frame on the wall. The frame stays; you swap the picture inside it. `<Outlet />` is the empty space in the middle of the frame.",
        },
        {
          type: "demo",
          demo: "router-nested-dashboard",
          title: "A dashboard with nested routes",
          description:
            "Click through the sidebar and the orders. Use the fake Back button and watch the URL.",
        },
        {
          type: "code",
          title: "The routes behind the demo",
          code: `const router = createBrowserRouter([
  {
    path: "/",
    Component: DashboardLayout, // sidebar + <Outlet />
    children: [
      { index: true, Component: OverviewPage }, // shown at exactly "/"
      {
        path: "orders",
        Component: OrdersPage, // list + its own <Outlet />
        children: [{ path: ":orderId", Component: OrderDetailPage }], // /orders/1042
      },
      { path: "settings", Component: SettingsPage },
    ],
  },
])

function DashboardLayout() {
  return (
    <div className="grid grid-cols-[200px_1fr]">
      <Sidebar />
      <main>
        <Outlet />
      </main>
    </div>
  )
}`,
        },
        {
          type: "list",
          items: [
            "Child paths are **relative**: `orders` under `/` becomes `/orders`.",
            "An **index route** (`index: true`) renders when the URL matches the parent exactly.",
            "Routes can nest as deep as you like; each level needs its own `<Outlet />`.",
            "A route with no `path` is a **layout route**: it wraps children without adding to the URL (this app's root route with `RootErrorBoundary` is one).",
          ],
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "This course is a nested route: `/learn` renders `LearnLayout` (header and lesson sidebar), its index child renders the overview, and `/learn/:lessonSlug` renders the lesson inside the same frame. See `src/features/learn/routes/index.tsx`. The example feature's tabs work the same way.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Layout state survives child navigation. Because `DashboardLayout` stays mounted while you move between `/orders` and `/settings`, a search box or an open dropdown in the layout keeps its state.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Identical to Vue Router's nested routes: `children: [...]` in the route config and `<RouterView />` in the parent component, which is `<Outlet />` here. Vue's empty-path child (`path: \"\"`) is React Router's `index: true`.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Parent routes render a layout with `<Outlet />`; children render inside it.",
            "`index: true` is the default child; child paths are relative.",
            "Path-less layout routes wrap without changing the URL.",
            "Layouts stay mounted, so their state survives navigation between children.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 4. PARAMS AND SEARCH PARAMS
     * ==================================================================== */
    {
      slug: "router-params-and-search",
      title: "URL params and search params",
      summary:
        "Read /products/:id with useParams, and keep filters in ?query=strings with useSearchParams.",
      minutes: 8,
      blocks: [
        { type: "heading", text: "Dynamic segments: useParams" },
        {
          type: "code",
          code: `// Route: { path: "/products/:productId", Component: ProductPage }
// URL:   /products/trail-shoes

import { useParams } from "react-router"

function ProductPage() {
  const { productId } = useParams() // "trail-shoes" (always a string, or undefined)
  const { data: product } = useQuery(productQueries.detail(productId!))
  // ...
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: 'Params are always strings. Convert them (`Number(orderId)`) and handle the "not found" case: users can type any URL. This lesson page does it: `useParams()` gives `lessonSlug`, and an unknown slug shows "Lesson not found".',
        },
        { type: "heading", text: "Search params: state that belongs in the link" },
        {
          type: "text",
          text: "Everything after `?` in a URL is the **query string**: `/products?category=shoes&sort=price-asc&page=2`. It is the right home for filters, sorting, pagination, the active tab, and search text.",
        },
        {
          type: "list",
          items: [
            "Users can **share** a link to the exact filtered view.",
            "**Reloading** the page keeps the filters.",
            "The **Back button** undoes a filter change, like users expect.",
          ],
        },
        {
          type: "demo",
          demo: "router-search-params",
          title: "Filters in the real URL",
          description:
            "Change the filters and look at this page's address bar. Then reload: the filters stay.",
        },
        {
          type: "code",
          title: "How the demo reads and writes the URL",
          code: `import { useSearchParams } from "react-router"

function ProductFilters() {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get("category") ?? "all"
  const sort = searchParams.get("sort") ?? "price-asc"

  function updateParam(key: string, value: string) {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current) // keep the other params
        next.set(key, value)
        return next
      },
      { replace: true }, // do not add a history entry per keystroke
    )
  }

  // Derive the visible list from the URL: no useState, no effect
  const visible = products.filter((p) => category === "all" || p.category === category)
  // ...
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not copy search params into `useState` and sync them with an effect. The URL already is the state. Read it during render, write it with `setSearchParams`.",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Tokopedia, Amazon, GitHub issues, Google Analytics: open a filtered view, copy the URL, and send it to a colleague. They see the same thing. Combined with TanStack Query, put the params in the query key: `useQuery(productQueries.list({ category, sort }))`.",
        },
        {
          type: "callout",
          tone: "vue",
          text: '`route.params.productId` is `useParams().productId`. `route.query.category` is `useSearchParams()[0].get("category")`, and `router.replace({ query: {...} })` is `setSearchParams(next, { replace: true })`. Vue makes `route.query` reactive; in React, the hook re-renders the component when the URL changes.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "`useParams` reads `:segments`; values are strings, handle not found.",
            "Filters, sort, page and tabs belong in search params.",
            "Read with `searchParams.get`, write with `setSearchParams`, keep other params.",
            "Never mirror the URL in `useState`.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 5. NAVIGATION AND GUARDS
     * ==================================================================== */
    {
      slug: "router-navigation-and-guards",
      title: "Navigating in code and protecting pages",
      summary:
        "useNavigate after an action, redirects, and login-protected routes that send users back.",
      minutes: 7,
      blocks: [
        { type: "heading", text: "Navigating from code" },
        {
          type: "code",
          title: "After saving a form, go to the new item",
          code: `import { useNavigate } from "react-router"

function NewProductForm() {
  const navigate = useNavigate()

  async function handleSubmit(values: ProductInput) {
    const product = await createProduct(values)
    navigate("/products/" + product.id) // push a new history entry
  }
}

navigate(-1)                         // like the Back button
navigate("/login", { replace: true }) // replace: Back will not return here`,
        },
        {
          type: "list",
          items: [
            "Use `<Link>` when the user clicks something to go somewhere.",
            "Use `navigate()` when navigation is the **result** of logic (after saving, after logging in).",
            "Use `{ replace: true }` when the current page should not stay in history (a login page, a redirect).",
          ],
        },
        { type: "heading", text: "Protected routes" },
        {
          type: "text",
          text: "Some pages need a logged-in user. In data mode, the cleanest guard is a **loader** that runs before the page renders and returns a `redirect` when the user is not allowed. The page component never even renders for guests.",
        },
        {
          type: "demo",
          demo: "router-protected-route",
          title: "Login guard with return URL",
          description: 'Open "My account" while logged out, log in, and see where you land.',
        },
        {
          type: "code",
          title: "Guard in a loader",
          code: `import { redirect } from "react-router"

{
  path: "account",
  loader: async ({ request }) => {
    const user = await getCurrentUser()
    if (!user) {
      const from = new URL(request.url).pathname
      throw redirect("/login?redirectTo=" + encodeURIComponent(from))
    }
    return { user }
  },
  Component: AccountPage,
}`,
        },
        {
          type: "code",
          title: "Guard as a layout component (declarative mode style)",
          code: `function RequireAuth() {
  const user = useAuthStore((state) => state.user)
  const location = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />
  return <Outlet />
}

// Wrap every private route:
{ Component: RequireAuth, children: [accountRoute, ordersRoute, settingsRoute] }`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Two security rules",
          text: "First, a frontend guard is only **user experience**; the API must check permissions on every request, because anyone can call it directly. Second, validate the `redirectTo` value: only follow local paths starting with a single `/`. Redirecting to any URL from the query string is an **open redirect** that attackers use for phishing.",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: 'This app has a hook point for this: `src/main.tsx` registers `onUnauthorized(...)` for when the API answers 401. Once a login page exists, that is where you call `router.navigate("/login")`.',
        },
        {
          type: "callout",
          tone: "vue",
          text: 'Vue Router\'s global `router.beforeEach((to) => ...)` guard becomes a loader on a parent route (it runs for all children) or a guard layout component. `next("/login")` becomes `throw redirect("/login")`. `router.push` is `navigate`, `router.replace` is `navigate(to, { replace: true })`.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "`useNavigate` for navigation after logic; `Link` for clicks.",
            "`replace` keeps login and redirect pages out of history.",
            "Guard routes with a loader `redirect` or a guard layout component.",
            "Frontend guards are UX: always enforce permissions on the server, and validate redirect targets.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 6. LOADERS AND ACTIONS
     * ==================================================================== */
    {
      slug: "router-loaders-and-actions",
      title: "Loaders and actions",
      summary:
        "Load data before a page renders, submit forms to route actions, and show pending UI.",
      minutes: 9,
      blocks: [
        {
          type: "text",
          text: "With fetching inside components, the page renders first, then starts loading, often in a **waterfall**: the parent loads, renders a child, the child starts its own request. Data routers fix this. Each route can declare a `loader` that React Router runs **before** rendering the route, in parallel for all matched routes.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: "Fetching in components is a waiter who walks to the table, takes the order, then walks to the kitchen. Loaders are a restaurant that starts cooking the moment you book: when you sit down, the food is already coming.",
        },
        {
          type: "demo",
          demo: "router-loaders",
          title: "A shop with route loaders",
          description:
            "Click a product: the page stays, fades, then switches once the data is ready. Try the missing product too.",
        },
        { type: "heading", text: "Loaders" },
        {
          type: "code",
          code: `import { data, useLoaderData } from "react-router"

const productRoute = {
  path: "products/:productId",
  loader: async ({ params }) => {
    const product = await api.getProduct(params.productId!)
    if (!product) throw data("Product not found", { status: 404 })
    return product
  },
  Component: ProductPage,
  ErrorBoundary: ProductErrorPage, // receives the 404 above
}

function ProductPage() {
  const product = useLoaderData<Product>() // already loaded: no loading state here
  return <h1>{product.name}</h1>
}`,
        },
        { type: "heading", text: "Pending UI: useNavigation" },
        {
          type: "code",
          code: `function RootLayout() {
  const navigation = useNavigation()
  return (
    <>
      {navigation.state === "loading" && <TopProgressBar />}
      <Outlet />
    </>
  )
}`,
        },
        { type: "heading", text: "Actions and Form" },
        {
          type: "text",
          text: "An **action** handles a form submission for a route. Use React Router's `<Form>`: it submits to the route's action without reloading the page, then **revalidates** (reruns) the loaders, so the screen shows fresh data automatically.",
        },
        {
          type: "code",
          title: "Real life: add a review to a product",
          code: `{
  path: "products/:productId",
  loader: ({ params }) => api.getProductWithReviews(params.productId!),
  action: async ({ request, params }) => {
    const formData = await request.formData()
    const text = formData.get("text")
    if (typeof text !== "string" || text.length < 10) {
      return { error: "Write at least 10 characters." } // read with useActionData()
    }
    await api.addReview(params.productId!, text)
    return null // loaders rerun: the new review appears
  },
  Component: ProductPage,
}

function ReviewForm() {
  const navigation = useNavigation()
  const actionData = useActionData<{ error?: string }>()
  return (
    <Form method="post">
      <textarea name="text" />
      {actionData?.error && <p>{actionData.error}</p>}
      <button disabled={navigation.state === "submitting"}>Post review</button>
    </Form>
  )
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: '`useFetcher()` submits to an action **without navigating**: perfect for a "like" button, a newsletter box in the footer, or toggling a todo inside a list.',
        },
        { type: "heading", text: "Loaders together with TanStack Query" },
        {
          type: "text",
          text: "This app uses TanStack Query for server data. You can combine both: the loader starts the request early and fills the cache, and the component reads from the cache with `useQuery`, keeping caching, background refetching and invalidation.",
        },
        {
          type: "code",
          code: `import { queryClient } from "@/plugins/tanstack/client"

{
  path: "posts/:postId",
  loader: async ({ params }) => {
    await queryClient.ensureQueryData(postQueries.detail(Number(params.postId)))
    return null
  },
  Component: PostPage,
}

function PostPage() {
  const { postId } = useParams()
  const { data: post } = useSuspenseQuery(postQueries.detail(Number(postId))) // instant: cached
}`,
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Remix popularized loaders and actions, and they are now part of React Router. In framework mode (last chapter) the same `loader` and `action` functions run **on the server**, which is how React Router does server-side rendering.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Vue Router has no built-in loaders; the closest is fetching in `beforeRouteEnter`/`beforeResolve`, or the data loaders RFC (`unplugin-vue-router`). Nuxt's `useAsyncData` + server routes are the Vue counterpart of loaders + actions.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Loaders fetch before render and in parallel; read with `useLoaderData`.",
            "Throw `data(..., { status: 404 })` or `redirect()`; route `ErrorBoundary` handles errors.",
            "Actions handle `<Form>` submits, then loaders revalidate.",
            "`useNavigation` and `useFetcher` give pending UI; loaders can prefill TanStack Query.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 7. CODE SPLITTING AND ERRORS
     * ==================================================================== */
    {
      slug: "router-lazy-and-errors",
      title: "Lazy routes, error boundaries and scroll",
      summary:
        "Load each page's code on demand, contain route errors, and restore scroll position.",
      minutes: 6,
      blocks: [
        { type: "heading", text: "Lazy routes: one JavaScript file per page" },
        {
          type: "text",
          text: "Without code splitting, the first visit downloads the code for every page, even pages the user never opens. With `lazy`, each route's code is downloaded the first time the route matches.",
        },
        {
          type: "code",
          title: "Exactly how this app defines routes",
          code: `const learnRoutes: RouteObject[] = [
  {
    path: "/learn",
    lazy: async () => ({
      Component: (await import("../layouts/LearnLayout")).default,
    }),
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import("../views/LearnIndexView")).default }),
      },
      {
        path: "/learn/:lessonSlug",
        lazy: async () => ({ Component: (await import("../views/LessonView")).default }),
      },
    ],
  },
]`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "`lazy` can also return `loader`, `action` and `ErrorBoundary`, so a route's data code is split too. Open your browser's Network tab and navigate between `/example` and `/learn` to watch the chunks load.",
        },
        { type: "heading", text: "Route error boundaries" },
        {
          type: "text",
          text: "Any route can have an `ErrorBoundary`. It catches errors thrown while loading (loader errors, failed lazy imports after a deploy) or rendering that route, and renders in place of the route. Parents and siblings keep working. This app's root boundary is `src/shared/views/RootErrorBoundary.tsx`:",
        },
        {
          type: "code",
          code: `function RootErrorBoundary() {
  const error = useRouteError()

  if (isRouteErrorResponse(error)) {
    // thrown with data("...", { status }) or a 404 from the router
    return <h1>{error.status} {error.statusText}</h1>
  }
  return <h1>Something went wrong</h1>
}`,
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Put a boundary on each major area (dashboard widgets, settings sections) so one broken API does not take down the whole app. Report errors to a monitoring service such as Sentry from the boundary.",
        },
        { type: "heading", text: "Scroll restoration" },
        {
          type: "text",
          text: "SPAs do not reset scroll on navigation by default: open a long page, click a link, and the new page starts halfway down. Render `<ScrollRestoration />` once in a layout: new pages start at the top, and Back restores the previous position. This course's layout does exactly that.",
        },
        {
          type: "callout",
          tone: "vue",
          text: '`component: () => import("./Page.vue")` in Vue Router is `lazy: async () => ({ Component: (await import("./Page")).default })`. Vue Router\'s `scrollBehavior` option is `<ScrollRestoration />`. Route-level error handling in Vue is usually `router.onError` plus a component boundary; React Router makes it a route option.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "`lazy` routes split code per page; this app uses them everywhere.",
            "Each route can have an `ErrorBoundary` that reads `useRouteError()`.",
            "`<ScrollRestoration />` fixes scroll position across navigation.",
          ],
        },
      ],
    },
  ],
}
