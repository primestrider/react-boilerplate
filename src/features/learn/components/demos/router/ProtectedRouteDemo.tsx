import { useState } from "react"
import {
  Form,
  Link,
  Outlet,
  type RouteObject,
  createMemoryRouter,
  redirect,
  useActionData,
  useLoaderData,
  useNavigation,
} from "react-router"

import IsolatedRouter from "./IsolatedRouter"
import UrlBar from "./UrlBar"

/**
 * Create the routes with their own fake session, so every demo instance starts logged out.
 *
 * @returns The route objects.
 */
function createRoutes(): RouteObject[] {
  const session = { user: null as string | null }

  return [
    {
      path: "/",
      Component: AppLayout,
      loader: () => ({ user: session.user }),
      children: [
        { index: true, Component: HomePage },
        { path: "login", Component: LoginPage, action: loginAction },
        {
          path: "account",
          // The guard: runs before the page renders, on every navigation to it.
          loader: ({ request }) => {
            if (!session.user) {
              const from = new URL(request.url).pathname
              return redirect(`/login?redirectTo=${encodeURIComponent(from)}`)
            }
            return { user: session.user }
          },
          Component: AccountPage,
        },
        {
          path: "logout",
          action: () => {
            session.user = null
            return redirect("/")
          },
        },
      ],
    },
  ]

  /** Handle the login form: validate, "log in", and go back where the user came from. */
  async function loginAction({ request }: { request: Request }) {
    const formData = await request.formData()
    const name = formData.get("name")
    if (typeof name !== "string" || name.trim().length < 2) {
      return { error: "Enter at least 2 characters." }
    }
    await new Promise((resolve) => setTimeout(resolve, 500))
    session.user = name.trim()

    const redirectTo = new URL(request.url).searchParams.get("redirectTo") ?? "/"
    // Only allow local paths, never another site (open redirect protection).
    return redirect(redirectTo.startsWith("/") && !redirectTo.startsWith("//") ? redirectTo : "/")
  }
}

/** Layout with a header that shows the session. */
function AppLayout() {
  const { user } = useLoaderData<{ user: string | null }>()
  return (
    <div className="text-sm text-neutral-200">
      <UrlBar />
      <div className="mb-3 flex items-center justify-between gap-2">
        <nav className="flex gap-3">
          <Link to="/" className="text-sky-300 hover:underline">
            Home
          </Link>
          <Link to="/account" className="text-sky-300 hover:underline">
            My account
          </Link>
        </nav>
        {user ? (
          <Form method="post" action="/logout">
            <button type="submit" className="text-neutral-400 hover:text-neutral-100">
              Log out {user}
            </button>
          </Form>
        ) : (
          <span className="text-neutral-500">Not logged in</span>
        )}
      </div>
      <div className="min-h-28 rounded-lg border border-neutral-700 p-4">
        <Outlet />
      </div>
    </div>
  )
}

/** Public page. */
function HomePage() {
  return <p>Public home page. Try opening &quot;My account&quot;.</p>
}

/** Login page with a router <Form>; the action handles the submit. */
function LoginPage() {
  const actionData = useActionData<{ error?: string }>()
  const navigation = useNavigation()
  const isSubmitting = navigation.state === "submitting"

  return (
    <Form method="post" className="space-y-2">
      <p>You need to log in to see that page.</p>
      <label className="flex flex-col gap-1 text-neutral-400">
        Your name
        <input
          name="name"
          className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-neutral-100 focus-visible:border-sky-500 focus-visible:outline-none"
        />
      </label>
      {actionData?.error && <p className="text-rose-400">{actionData.error}</p>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-lg bg-sky-600 px-3 py-1.5 font-medium text-white hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-sky-400 disabled:opacity-60"
      >
        {isSubmitting ? "Logging in..." : "Log in"}
      </button>
    </Form>
  )
}

/** Protected page: only reachable through the guard loader. */
function AccountPage() {
  const { user } = useLoaderData<{ user: string }>()
  return <p className="text-emerald-400">Welcome to your account, {user}.</p>
}

/**
 * Auth guard with a loader redirect: open "My account" while logged out, log in,
 * and land back on the page you originally asked for.
 */
export default function ProtectedRouteDemo() {
  const [router] = useState(() => createMemoryRouter(createRoutes()))
  return <IsolatedRouter router={router} />
}
