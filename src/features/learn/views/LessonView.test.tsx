import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { RouterProvider, createMemoryRouter } from "react-router"
import { beforeAll, beforeEach, describe, expect, it } from "vitest"

import { i18n } from "@/plugins/language"

import learnRoutes from "../routes"
import { useLearnProgressStore } from "../stores/progress.store"

/**
 * Render the learn routes in a memory router.
 *
 * @param path - The URL to start at.
 */
function renderAt(path: string) {
  const router = createMemoryRouter(learnRoutes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
  return router
}

describe("learn views", () => {
  beforeAll(async () => {
    await i18n.changeLanguage("en")
  })

  beforeEach(() => {
    useLearnProgressStore.setState({ completed: [] })
  })

  it("shows the course overview with a start button", async () => {
    renderAt("/learn")

    expect(
      await screen.findByRole("heading", { level: 1, name: "Learn React from zero" }),
    ).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Start the first lesson" })).toHaveAttribute(
      "href",
      "/learn/what-is-react",
    )
  })

  it("renders a lesson with its position and links to its neighbours", async () => {
    renderAt("/learn/jsx")

    expect(
      await screen.findByRole("heading", { level: 1, name: "JSX: HTML inside JavaScript" }),
    ).toBeInTheDocument()
    expect(screen.getByText(/Lesson 3 of/)).toBeInTheDocument()

    const next = screen.getByRole("link", { name: /Next.*Components and props/ })
    expect(next).toHaveAttribute("href", "/learn/components-and-props")
  })

  it("navigates to the next lesson", async () => {
    const user = userEvent.setup()
    const router = renderAt("/learn/jsx")

    await user.click(await screen.findByRole("link", { name: /Next.*Components and props/ }))

    expect(
      await screen.findByRole("heading", { level: 1, name: "Components and props" }),
    ).toBeInTheDocument()
    expect(router.state.location.pathname).toBe("/learn/components-and-props")
  })

  it("marks a lesson as done and shows it in progress", async () => {
    const user = userEvent.setup()
    renderAt("/learn/jsx")

    await user.click(await screen.findByRole("button", { name: "Mark as done" }))

    expect(screen.getByRole("button", { name: "Done, nice work" })).toHaveAttribute(
      "aria-pressed",
      "true",
    )
    expect(useLearnProgressStore.getState().completed).toEqual(["jsx"])
  })

  it("shows a not-found message for an unknown lesson", async () => {
    renderAt("/learn/not-a-lesson")

    expect(
      await screen.findByRole("heading", { level: 1, name: "Lesson not found" }),
    ).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Back to the course overview" })).toHaveAttribute(
      "href",
      "/learn",
    )
  })

  it("continues with the first unfinished lesson on the overview", async () => {
    useLearnProgressStore.setState({ completed: ["what-is-react"] })
    renderAt("/learn")

    expect(
      await screen.findByRole("link", { name: "Continue with React for Vue developers" }),
    ).toHaveAttribute("href", "/learn/react-for-vue-developers")
  })
})
