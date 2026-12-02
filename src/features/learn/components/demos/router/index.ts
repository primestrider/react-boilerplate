import { lazy } from "react"

import type { DemoMap } from "../types"

/** Live demos used by the "router" chapter, keyed by demo id. */
export const routerDemos = {
  "router-nested-dashboard": lazy(() => import("./NestedDashboardDemo")),
  "router-search-params": lazy(() => import("./SearchParamsDemo")),
  "router-loaders": lazy(() => import("./LoaderDemo")),
  "router-protected-route": lazy(() => import("./ProtectedRouteDemo")),
} satisfies DemoMap
