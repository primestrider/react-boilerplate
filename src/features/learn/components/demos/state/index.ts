import { lazy } from "react"

import type { DemoMap } from "../types"

/** Live demos used by the "state" chapter, keyed by demo id. */
export const stateDemos = {
  "state-shared-cart": lazy(() => import("./SharedCartDemo")),
  "state-persisted-preferences": lazy(() => import("./PersistedPreferencesDemo")),
  "state-preserve-reset": lazy(() => import("./PreserveResetDemo")),
  "state-query-cache": lazy(() => import("./QueryCacheDemo")),
} satisfies DemoMap
