import { createElement } from "react"

import { ecosystemDemos } from "./ecosystem"
import { fundamentalsDemos } from "./fundamentals"
import { hooksDemos } from "./hooks"
import { renderingDemos } from "./rendering"
import { routerDemos } from "./router"
import { stateDemos } from "./state"
import { testingDemos } from "./testing"
import type { DemoComponent } from "./types"

/**
 * Every live demo, keyed by id. Lesson content refers to demos by these keys, so a typo in
 * content is a type error. Demos are lazy so a lesson page only loads the demos it shows.
 */
export const demoRegistry = {
  ...fundamentalsDemos,
  ...hooksDemos,
  ...stateDemos,
  ...routerDemos,
  ...ecosystemDemos,
  ...testingDemos,
  ...renderingDemos,
}

export type DemoKey = keyof typeof demoRegistry

/**
 * Create the element for a demo.
 *
 * @param key - The demo id used in lesson content.
 * @returns The demo element, or `null` when no demo has that id.
 */
export function createDemoElement(key: string) {
  const demo = (demoRegistry as Record<string, DemoComponent>)[key]
  return demo ? createElement(demo) : null
}
