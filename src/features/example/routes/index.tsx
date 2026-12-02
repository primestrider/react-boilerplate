import type { RouteObject } from "react-router"

import { ExamplePagePath } from "../models"

const exampleRoutes: RouteObject[] = [
  {
    path: ExamplePagePath.EXAMPLE,
    lazy: async () => ({
      Component: (await import("../layouts/ExampleLayout")).default,
    }),
    children: [
      {
        index: true,
        lazy: async () => ({
          Component: (await import("../views/ExampleView")).default,
        }),
      },
      {
        path: ExamplePagePath.EXAMPLE_FORM,
        lazy: async () => ({
          Component: (await import("../views/ExampleFormView")).default,
        }),
      },
      {
        path: ExamplePagePath.EXAMPLE_TANSTACK,
        lazy: async () => ({
          Component: (await import("../views/ExampleTanstackView")).default,
        }),
      },
    ],
  },
]

export default exampleRoutes
