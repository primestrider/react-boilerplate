import { useState } from "react"
import {
  Link,
  Outlet,
  type RouteObject,
  createMemoryRouter,
  data,
  isRouteErrorResponse,
  useLoaderData,
  useNavigation,
  useRouteError,
} from "react-router"

import IsolatedRouter from "./IsolatedRouter"
import UrlBar from "./UrlBar"

/** A product returned by the fake API. */
type Product = { id: string; name: string; price: number; description: string }

const PRODUCTS: Product[] = [
  { id: "kettle", name: "Electric kettle", price: 35, description: "1.7 L, boils in 3 minutes." },
  { id: "grinder", name: "Coffee grinder", price: 60, description: "Burr grinder, 15 settings." },
  { id: "scale", name: "Kitchen scale", price: 20, description: "Accurate to 1 g, up to 5 kg." },
]

/**
 * Wait like a slow network would.
 *
 * @param milliseconds - How long to wait.
 */
const wait = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds))

/** Root layout: URL bar, global pending indicator, and the page. */
function ShopLayout() {
  const navigation = useNavigation()
  return (
    <div className="text-sm text-neutral-200">
      <UrlBar />
      <div
        className={`min-h-36 rounded-lg border border-neutral-700 p-4 ${
          navigation.state === "loading" ? "opacity-50" : ""
        }`}
      >
        <Outlet />
      </div>
    </div>
  )
}

/** Product list page: its data arrives from the route loader before it renders. */
function ProductListPage() {
  const products = useLoaderData<Product[]>()
  return (
    <ul className="space-y-1">
      {products.map((product) => (
        <li key={product.id}>
          <Link to={`/products/${product.id}`} className="text-sky-300 hover:underline">
            {product.name}
          </Link>
        </li>
      ))}
      <li>
        <Link to="/products/toaster" className="text-rose-300 hover:underline">
          A product that does not exist
        </Link>
      </li>
    </ul>
  )
}

/** Product detail page. */
function ProductPage() {
  const product = useLoaderData<Product>()
  return (
    <div className="space-y-2">
      <p className="text-base font-semibold text-neutral-50">{product.name}</p>
      <p>{product.description}</p>
      <p className="text-emerald-400">${product.price}</p>
      <Link to="/" className="text-sky-300 hover:underline">
        Back to all products
      </Link>
    </div>
  )
}

/** Route error boundary: shows 404s thrown by the loader. */
function ProductErrorPage() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status}: ${String(error.data)}`
    : "Something went wrong."
  return (
    <div className="space-y-2">
      <p className="text-rose-400">{message}</p>
      <Link to="/" className="text-sky-300 hover:underline">
        Back to all products
      </Link>
    </div>
  )
}

const routes: RouteObject[] = [
  {
    path: "/",
    Component: ShopLayout,
    HydrateFallback: () => <p className="text-sm text-neutral-400">Loading the shop...</p>,
    children: [
      {
        index: true,
        loader: async () => {
          await wait(600)
          return PRODUCTS
        },
        Component: ProductListPage,
      },
      {
        path: "products/:productId",
        loader: async ({ params }) => {
          await wait(900)
          const product = PRODUCTS.find((item) => item.id === params.productId)
          // React Router turns a thrown data() response into a 404 for the route ErrorBoundary.
          // eslint-disable-next-line @typescript-eslint/only-throw-error
          if (!product) throw data("Product not found", { status: 404 })
          return product
        },
        Component: ProductPage,
        ErrorBoundary: ProductErrorPage,
      },
    ],
  },
]

/**
 * A mini shop whose pages load data in route loaders. Watch the address bar: the URL only
 * changes after the next page's data has arrived, and the old page fades while loading.
 */
export default function LoaderDemo() {
  const [router] = useState(() => createMemoryRouter(routes))
  return <IsolatedRouter router={router} />
}
