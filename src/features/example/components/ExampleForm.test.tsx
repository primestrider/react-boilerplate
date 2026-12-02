import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeAll, describe, expect, it } from "vitest"

import { i18n } from "@/plugins/language"
import { setupZod } from "@/plugins/zod"

import ExampleForm from "./ExampleForm"

describe("ExampleForm", () => {
  beforeAll(async () => {
    setupZod()
    await i18n.changeLanguage("en")
  })

  afterEach(async () => {
    await i18n.changeLanguage("en")
  })

  it("shows a validation error on the name field and announces it", async () => {
    const user = userEvent.setup()
    render(<ExampleForm />)

    await user.click(screen.getByRole("button", { name: "Login" }))

    const name = await screen.findByRole("textbox", { name: /Name/ })
    expect(name).toBeInvalid()
    expect(name).toHaveAccessibleDescription("Name must be at least 3 characters")
  })

  it("logs the user in with a valid name", async () => {
    const user = userEvent.setup()
    render(<ExampleForm />)

    await user.type(screen.getByRole("textbox", { name: /Name/ }), "Ricky")
    await user.click(screen.getByRole("button", { name: "Login" }))

    expect(await screen.findByText("(logged in)")).toBeInTheDocument()
  })

  it("adds a todo through the translated todo form", async () => {
    const user = userEvent.setup()
    render(<ExampleForm />)

    await user.type(screen.getByRole("textbox", { name: /Todo Title/ }), "Write tests")
    await user.click(screen.getByRole("button", { name: "Add Todo" }))

    expect(await screen.findByText("Write tests")).toBeInTheDocument()
  })

  it("shows validation errors in the active language", async () => {
    await i18n.changeLanguage("id")
    const user = userEvent.setup()
    render(<ExampleForm />)

    await user.click(screen.getByRole("button", { name: "Masuk" }))

    expect(await screen.findByRole("textbox", { name: /Nama/ })).toHaveAccessibleDescription(
      "Nama minimal 3 karakter",
    )
  })

  it("names each todo action after its todo and exposes the done state", () => {
    render(<ExampleForm />)

    expect(screen.getByRole("button", { name: "toggle Learning React" })).toHaveAttribute(
      "aria-pressed",
      "false",
    )
    expect(screen.getByRole("button", { name: "toggle Learning Typescript" })).toHaveAttribute(
      "aria-pressed",
      "true",
    )
    expect(screen.getByRole("button", { name: "remove Learning React" })).toBeInTheDocument()
  })
})
