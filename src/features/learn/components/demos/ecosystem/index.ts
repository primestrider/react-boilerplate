import { lazy } from "react"

import type { DemoMap } from "../types"

/** Live demos used by the "ecosystem" chapter, keyed by demo id. */
export const ecosystemDemos = {
  "ecosystem-portal-modal": lazy(() => import("./PortalModalDemo")),
  "ecosystem-hoc": lazy(() => import("./HocDemo")),
  "ecosystem-animation": lazy(() => import("./AnimationDemo")),
  "ecosystem-axios-interceptors": lazy(() => import("./AxiosInterceptorDemo")),
  "ecosystem-query-mutation": lazy(() => import("./QueryMutationDemo")),
  "ecosystem-invoice-form": lazy(() => import("./InvoiceFormDemo")),
} satisfies DemoMap
