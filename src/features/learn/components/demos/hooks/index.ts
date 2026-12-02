import { lazy } from "react"

import type { DemoMap } from "../types"

/** Live demos used by the "hooks" chapter, keyed by demo id. */
export const hooksDemos = {
  "hooks-stopwatch": lazy(() => import("./StopwatchDemo")),
  "hooks-effect-event": lazy(() => import("./EffectEventDemo")),
  "hooks-window-size": lazy(() => import("./WindowSizeDemo")),
  "hooks-chat-ref": lazy(() => import("./ChatRefDemo")),
  "hooks-deferred-list": lazy(() => import("./DeferredListDemo")),
  "hooks-theme-context": lazy(() => import("./ThemeContextDemo")),
  "hooks-cart-reducer": lazy(() => import("./CartReducerDemo")),
  "hooks-debounced-search": lazy(() => import("./DebouncedSearchDemo")),
  "hooks-compound-tabs": lazy(() => import("./CompoundTabsDemo")),
  "hooks-error-boundary": lazy(() => import("./ErrorBoundaryDemo")),
  "hooks-optimistic-comments": lazy(() => import("./OptimisticCommentsDemo")),
  "hooks-action-state": lazy(() => import("./ActionStateDemo")),
} satisfies DemoMap
