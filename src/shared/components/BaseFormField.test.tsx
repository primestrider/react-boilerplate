import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import BaseFormField from "./BaseFormField"

describe("BaseFormField", () => {
  it("links the label to the control, with or without fieldName", () => {
    render(
      <>
        <BaseFormField label="Name" fieldName="name">
          {(control) => <input {...control} />}
        </BaseFormField>
        <BaseFormField label="Email">{(control) => <input {...control} />}</BaseFormField>
      </>,
    )

    expect(screen.getByLabelText("Name")).toHaveAttribute("id", "name")
    expect(screen.getByLabelText("Email")).toBeInstanceOf(HTMLInputElement)
  })

  it("marks the control invalid and describes it with the error, not the hint", () => {
    render(
      <BaseFormField label="Name" fieldName="name" hint="Your full name" error="Name is required">
        {(control) => <input {...control} />}
      </BaseFormField>,
    )

    const input = screen.getByLabelText("Name")
    expect(input).toBeInvalid()
    expect(input).toHaveAccessibleDescription("Name is required")
    expect(screen.queryByText("Your full name")).not.toBeInTheDocument()
  })

  it("describes a valid control with the hint", () => {
    render(
      <BaseFormField label="Name" fieldName="name" hint="Your full name" required>
        {(control) => <input {...control} />}
      </BaseFormField>,
    )

    const input = screen.getByLabelText(/Name/)
    expect(input).toBeValid()
    expect(input).toBeRequired()
    expect(input).toHaveAccessibleDescription("Your full name")
  })

  it("disables the control and hides the error and required marker", () => {
    render(
      <BaseFormField label="Name" fieldName="name" required disabled error="Name is required">
        {(control) => <input {...control} />}
      </BaseFormField>,
    )

    expect(screen.getByLabelText("Name")).toBeDisabled()
    expect(screen.queryByText("Name is required")).not.toBeInTheDocument()
    expect(screen.queryByText("*")).not.toBeInTheDocument()
  })
})
