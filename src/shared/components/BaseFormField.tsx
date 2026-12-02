import { type ReactNode, useId } from "react"

/**
 * Accessibility props for the form control rendered inside {@link BaseFormField}.
 * Spread them onto the `<input>` / `<select>` / `<textarea>` so the label, error and hint
 * are announced by screen readers.
 */
export type FieldControlProps = {
  /** Control id; the label's `htmlFor` points to it. */
  id: string
  /** `true` while an error is shown. */
  "aria-invalid": boolean
  /** Id of the error message, or of the hint when there is no error. */
  "aria-describedby": string | undefined
  /** Mirrors `required` for assistive technology (native validation stays off with `noValidate`). */
  "aria-required": boolean | undefined
  /** Mirrors the field's `disabled` prop. */
  disabled: boolean
}

export type BaseFormFieldProps = {
  /**
   * Field label (text or custom node)
   */
  label?: ReactNode

  /**
   * Control id (used for the label's htmlFor and the message ids). Defaults to a generated id.
   */
  fieldName?: string

  /**
   * Error message from zod validation or backend (`setError`)
   */
  error?: string | null

  /**
   * Mark field as required (UI only)
   */
  required?: boolean

  /**
   * Optional helper / hint text
   */
  hint?: string

  /**
   * Disable field
   */
  disabled?: boolean

  /**
   * Render the control and spread the given props onto it:
   * `{(control) => <input {...control} {...register("name")} />}`
   */
  children: (control: FieldControlProps) => ReactNode
}

/**
 * BaseFormField
 *
 * Headless form field wrapper with:
 * - Reserved space for label & messages (prevents layout shift)
 * - Accessible error & hint handling: the control receives `id`, `aria-invalid`,
 *   `aria-describedby` and `aria-required` through the `children` render function
 *
 * Responsibilities:
 * - Layout & accessibility only
 * - Does NOT manage form state or validation logic (react-hook-form does)
 */
export default function BaseFormField({
  label = "",
  fieldName = "",
  error = null,
  required = false,
  hint = "",
  disabled = false,
  children,
}: BaseFormFieldProps) {
  const uid = useId()
  const controlId = fieldName || uid

  /** Disabled fields do not display errors */
  const hasError = Boolean(error) && !disabled
  const errorId = hasError ? `${controlId}-error` : undefined
  const hintId = hint && !hasError ? `${controlId}-hint` : undefined

  const control: FieldControlProps = {
    id: controlId,
    "aria-invalid": hasError,
    "aria-describedby": errorId || hintId,
    "aria-required": required || undefined,
    disabled,
  }

  return (
    <div className="flex flex-col gap-1">
      {/* Label (reserved height to prevent layout shift) */}
      <label
        htmlFor={controlId}
        className={`ml-2 flex min-h-2 items-end text-sm font-medium transition ${
          disabled ? "text-slate-500" : "text-slate-300"
        }`}
      >
        <span className={label ? "" : "invisible"}>{label || "placeholder"}</span>

        {required && !disabled && label && (
          <span className="ml-0.5 text-red-400" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {/* Input */}
      <div className="flex min-h-12 items-center">{children(control)}</div>

      {/* Message row (reserved height) */}
      <div className="ml-2 min-h-2 text-sm" aria-live="polite">
        {hasError ? (
          <p id={errorId} className="text-red-400">
            {error}
          </p>
        ) : (
          hint && (
            <p id={hintId} className="text-slate-400">
              {hint}
            </p>
          )
        )}
      </div>
    </div>
  )
}
