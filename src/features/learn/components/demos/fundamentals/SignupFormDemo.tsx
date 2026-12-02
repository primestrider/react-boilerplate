import { type FormEvent, useState } from "react"

/** Values of the signup form. */
type SignupValues = { email: string; password: string; plan: string; acceptTerms: boolean }

const INITIAL_VALUES: SignupValues = { email: "", password: "", plan: "free", acceptTerms: false }

/**
 * Validate the form values.
 *
 * @param values - Current form values.
 * @returns A message per invalid field.
 */
function validate(values: SignupValues) {
  const errors: Partial<Record<keyof SignupValues, string>> = {}
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = "Enter an email like name@example.com."
  if (values.password.length < 8) errors.password = "Use at least 8 characters."
  if (!values.acceptTerms) errors.acceptTerms = "Accept the terms to continue."
  return errors
}

/**
 * A controlled signup form: every input reads from state and writes to state,
 * errors are derived from the values during render, and submit is handled in one place.
 */
export default function SignupFormDemo() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [submitted, setSubmitted] = useState(false)
  const [createdFor, setCreatedFor] = useState<string | null>(null)

  // Derived during render: no extra state, no effect.
  const errors = validate(values)
  const isValid = Object.keys(errors).length === 0

  /** Update one field, keeping the others. */
  const setField = <K extends keyof SignupValues>(field: K, value: SignupValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }))
  }

  /** Show all errors on the first submit; "create" the account when valid. */
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    if (!isValid) return
    setCreatedFor(values.email)
    setValues(INITIAL_VALUES)
    setSubmitted(false)
  }

  const inputClass =
    "w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-neutral-100 focus-visible:border-sky-500 focus-visible:outline-none"

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-md space-y-4">
      <div className="space-y-1">
        <label htmlFor="signup-email" className="text-sm text-neutral-300">
          Email
        </label>
        <input
          id="signup-email"
          type="email"
          value={values.email}
          onChange={(event) => setField("email", event.target.value)}
          aria-invalid={submitted && Boolean(errors.email)}
          aria-describedby="signup-email-error"
          className={inputClass}
        />
        <p id="signup-email-error" className="min-h-5 text-xs text-rose-400">
          {submitted && errors.email}
        </p>
      </div>

      <div className="space-y-1">
        <label htmlFor="signup-password" className="text-sm text-neutral-300">
          Password
        </label>
        <input
          id="signup-password"
          type="password"
          value={values.password}
          onChange={(event) => setField("password", event.target.value)}
          aria-invalid={submitted && Boolean(errors.password)}
          aria-describedby="signup-password-error"
          className={inputClass}
        />
        <p id="signup-password-error" className="min-h-5 text-xs text-neutral-400">
          {submitted && errors.password ? (
            <span className="text-rose-400">{errors.password}</span>
          ) : (
            `${values.password.length} / 8 characters`
          )}
        </p>
      </div>

      <div className="space-y-1">
        <label htmlFor="signup-plan" className="text-sm text-neutral-300">
          Plan
        </label>
        <select
          id="signup-plan"
          value={values.plan}
          onChange={(event) => setField("plan", event.target.value)}
          className={inputClass}
        >
          <option value="free">Free</option>
          <option value="pro">Pro</option>
          <option value="team">Team</option>
        </select>
      </div>

      <div className="space-y-1">
        <label className="flex items-center gap-2 text-sm text-neutral-300">
          <input
            type="checkbox"
            checked={values.acceptTerms}
            onChange={(event) => setField("acceptTerms", event.target.checked)}
            className="size-4 accent-sky-500"
          />
          I accept the terms
        </label>
        <p className="min-h-5 text-xs text-rose-400">{submitted && errors.acceptTerms}</p>
      </div>

      <button
        type="submit"
        className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-sky-400"
      >
        Create account
      </button>

      <p aria-live="polite" className="text-sm text-emerald-400">
        {createdFor && `Account created for ${createdFor} (pretend).`}
      </p>
    </form>
  )
}
