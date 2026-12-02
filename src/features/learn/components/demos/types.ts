import type { ComponentType, LazyExoticComponent } from "react"

/** A lazily loaded demo component. Demos take no props and own all of their state. */
export type DemoComponent = LazyExoticComponent<ComponentType>

/** Demo id to component. Ids are kebab-case and unique across all chapters. */
export type DemoMap = Record<string, DemoComponent>
