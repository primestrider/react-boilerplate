import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import InlineText from "./InlineText"

describe("InlineText", () => {
  it("renders `code` and **bold** marks as elements", () => {
    const { container } = render(<InlineText text="Call `useState` and **never** mutate." />)

    expect(screen.getByText("useState").tagName).toBe("CODE")
    expect(screen.getByText("never").tagName).toBe("STRONG")
    expect(container.textContent).toBe("Call useState and never mutate.")
  })

  it("keeps HTML-looking text as plain text", () => {
    const { container } = render(<InlineText text="<img src=x onerror=alert(1)>" />)

    expect(container.querySelector("img")).toBeNull()
    expect(container.textContent).toBe("<img src=x onerror=alert(1)>")
  })
})
