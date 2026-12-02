import type { RouteObject } from "react-router"

import { LearnPagePath } from "../models"

const learnRoutes: RouteObject[] = [
  {
    path: LearnPagePath.LEARN,
    lazy: async () => ({
      Component: (await import("../layouts/LearnLayout")).default,
    }),
    children: [
      {
        index: true,
        lazy: async () => ({
          Component: (await import("../views/LearnIndexView")).default,
        }),
      },
      {
        path: LearnPagePath.LESSON,
        lazy: async () => ({
          Component: (await import("../views/LessonView")).default,
        }),
      },
    ],
  },
]

export default learnRoutes
