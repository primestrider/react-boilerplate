import { lazy } from "react"

import type { DemoMap } from "../types"

/** Live demos used by the "rendering" chapter, keyed by demo id. */
export const renderingDemos = {
  "rendering-load-timeline": lazy(() => import("./LoadTimelineDemo")),
  "rendering-hydration": lazy(() => import("./HydrationDemo")),
  "rendering-server-client-tree": lazy(() => import("./ServerClientTreeDemo")),
} satisfies DemoMap
