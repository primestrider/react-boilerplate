import { useActionState } from "react"
import { useFormStatus } from "react-dom"

/** Result of the subscribe action, shown under the form. */
type SubscribeState = { status: "idle" | "success" | "error"; message: string; email: string }

const INITIAL_STATE: SubscribeState = { status: "idle", message: "", email: "" }

/**
 * Fake server action: validates the email and "subscribes" after 1 s.
 *
 * @param _previous - The previous state (unused here, but always passed).
 * @param formData - The submitted form.
 * @returns The next state.
 */
async function subscribe(_previous: SubscribeState, formData: FormData): Promise<SubscribeState> {
  const rawEmail = formData.get("email")
  const email = typeof rawEmail === "string" ? rawEmail.trim() : ""
  await new Promise((resolve) => setTimeout(resolve, 1000))

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return { status: "error", message: "Enter a valid email address.", email }
  }
  if (email.endsWith("@example.com")) {
    return { status: "error", message: "This address is already subscribed.", email }
  }
  return { status: "success", message: `Subscribed ${email}. Check your inbox.`, email: "" }
}

/** Submit button that reads the parent form's pending state with `useFormStatus`. */
function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Subscribing..." : "Subscribe"}
    </button>
  )
}

/** A newsletter form powered by `useActionState`: no manual loading or error state. */
export default function ActionStateDemo() {
  const [state, formAction] = useActionState(subscribe, INITIAL_STATE)

  return (
    <form action={formAction} className="max-w-md space-y-3">
      <label className="flex flex-col gap-1 text-sm text-neutral-400">
        Email
        <input
          name="email"
          defaultValue={state.email}
          // Re-mount the input after each result so defaultValue applies again.
          key={state.message}
          placeholder="you@company.com"
          className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-neutral-100 focus-visible:border-sky-500 focus-visible:outline-none"
        />
      </label>
      <SubmitButton />
      <p
        aria-live="polite"
        className={`text-sm ${state.status === "error" ? "text-rose-400" : "text-emerald-400"}`}
      >
        {state.message}
      </p>
      <p className="text-xs text-neutral-500">
        Try an invalid email, then anything ending in @example.com, then a real-looking one.
      </p>
    </form>
  )
}
