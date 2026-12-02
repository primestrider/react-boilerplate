import { useState } from "react"
import { Link, NavLink, Outlet, createMemoryRouter, useParams } from "react-router"

import IsolatedRouter from "./IsolatedRouter"
import UrlBar from "./UrlBar"

const ORDERS = [
  { id: "1042", customer: "Rina", total: 54 },
  { id: "1041", customer: "Budi", total: 12 },
  { id: "1039", customer: "Citra", total: 230 },
]

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `block rounded px-3 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-sky-400 ${
    isActive ? "bg-sky-600 text-white" : "text-neutral-300 hover:bg-neutral-800"
  }`

/** Layout route: sidebar stays, the <Outlet /> swaps the page next to it. */
function DashboardLayout() {
  return (
    <div className="text-neutral-200">
      <UrlBar />
      <div className="grid gap-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
        <nav aria-label="Dashboard" className="space-y-1">
          <NavLink to="/" end className={navLinkClass}>
            Overview
          </NavLink>
          <NavLink to="/orders" className={navLinkClass}>
            Orders
          </NavLink>
          <NavLink to="/settings" className={navLinkClass}>
            Settings
          </NavLink>
        </nav>
        <section className="min-h-32 rounded-lg border border-neutral-700 p-4 text-sm">
          <Outlet />
        </section>
      </div>
    </div>
  )
}

/** Index route of the dashboard. */
function OverviewPage() {
  return <p>Welcome back. You have {ORDERS.length} new orders.</p>
}

/** Orders layout: the list, plus a nested <Outlet /> for the selected order. */
function OrdersPage() {
  return (
    <div className="space-y-3">
      <ul className="space-y-1">
        {ORDERS.map((order) => (
          <li key={order.id}>
            <NavLink
              to={order.id}
              className={({ isActive }) =>
                `rounded focus-visible:outline-2 focus-visible:outline-sky-400 ${isActive ? "text-sky-300" : "hover:underline"}`
              }
            >
              Order #{order.id}
            </NavLink>
          </li>
        ))}
      </ul>
      <Outlet />
    </div>
  )
}

/** Nested detail route: reads the dynamic `:orderId` segment. */
function OrderDetailPage() {
  const { orderId } = useParams()
  const order = ORDERS.find((item) => item.id === orderId)
  if (!order) return <p className="text-rose-400">Order not found.</p>

  return (
    <p className="rounded bg-neutral-800 px-3 py-2">
      Order #{order.id} by {order.customer}, total ${order.total}.{" "}
      <Link to=".." relative="path" className="text-sky-300 hover:underline">
        Close
      </Link>
    </p>
  )
}

/** Simple leaf page. */
function SettingsPage() {
  return <p>Notification and billing settings would live here.</p>
}

/** Catch-all route. */
function NotFoundPage() {
  return <p className="text-rose-400">404: this dashboard page does not exist.</p>
}

/**
 * A mini admin dashboard with nested routes: a layout with a sidebar, an orders list,
 * and an order detail nested inside the orders page.
 */
export default function NestedDashboardDemo() {
  const [router] = useState(() =>
    createMemoryRouter([
      {
        path: "/",
        Component: DashboardLayout,
        children: [
          { index: true, Component: OverviewPage },
          {
            path: "orders",
            Component: OrdersPage,
            children: [{ path: ":orderId", Component: OrderDetailPage }],
          },
          { path: "settings", Component: SettingsPage },
          { path: "*", Component: NotFoundPage },
        ],
      },
    ]),
  )

  return <IsolatedRouter router={router} />
}
