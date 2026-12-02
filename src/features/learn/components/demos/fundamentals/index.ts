import { lazy } from "react"

import type { DemoMap } from "../types"

/** Live demos used by the "fundamentals" chapter, keyed by demo id. */
export const fundamentalsDemos = {
  "fundamentals-counter": lazy(() => import("./CounterDemo")),
  "fundamentals-shopping-list": lazy(() => import("./ShoppingListDemo")),
  "fundamentals-ui-states": lazy(() => import("./UiStatesDemo")),
  "fundamentals-list-keys": lazy(() => import("./ListKeysDemo")),
  "fundamentals-signup-form": lazy(() => import("./SignupFormDemo")),
  "fundamentals-product-table": lazy(() => import("./ProductTableDemo")),
} satisfies DemoMap
