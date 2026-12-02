import { type ComponentType, useState } from "react"

/** Roles in the demo app. */
type Role = "viewer" | "editor" | "admin"

const ROLE_LEVEL: Record<Role, number> = { viewer: 0, editor: 1, admin: 2 }

/** Props every component wrapped by `withPermission` receives. */
type WithRoleProps = { role: Role }

/**
 * Higher-order component: takes a component and returns a new one that only renders it
 * when the user's role is high enough, and shows a message otherwise.
 *
 * @param Wrapped - The component to protect.
 * @param minimumRole - The lowest role allowed to see it.
 * @returns The protected component.
 */
function withPermission<P extends object>(Wrapped: ComponentType<P>, minimumRole: Role) {
  /** The component returned by the HOC. */
  function WithPermission(props: P & WithRoleProps) {
    if (ROLE_LEVEL[props.role] < ROLE_LEVEL[minimumRole]) {
      return (
        <p className="rounded-lg border border-neutral-800 px-3 py-2 text-sm text-neutral-500">
          Requires the {minimumRole} role.
        </p>
      )
    }
    return <Wrapped {...props} />
  }
  WithPermission.displayName = `withPermission(${Wrapped.displayName ?? Wrapped.name})`
  return WithPermission
}

/** Plain component: knows nothing about permissions. */
function EditPriceButton() {
  return (
    <button
      type="button"
      className="rounded-lg border border-neutral-600 px-3 py-1.5 text-sm hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
    >
      Edit price
    </button>
  )
}

/** Plain component: knows nothing about permissions. */
function DeleteProductButton() {
  return (
    <button
      type="button"
      className="rounded-lg border border-rose-800 px-3 py-1.5 text-sm text-rose-300 hover:bg-rose-950 focus-visible:outline-2 focus-visible:outline-sky-400"
    >
      Delete product
    </button>
  )
}

// Created once, at module level: never call a HOC inside a component body.
const EditPriceForEditors = withPermission(EditPriceButton, "editor")
const DeleteProductForAdmins = withPermission(DeleteProductButton, "admin")

/** Switch the role and see which wrapped buttons appear. */
export default function HocDemo() {
  const [role, setRole] = useState<Role>("viewer")

  return (
    <div className="space-y-4">
      <label className="flex max-w-xs flex-col gap-1 text-sm text-neutral-400">
        Logged in as
        <select
          value={role}
          onChange={(event) => setRole(event.target.value as Role)}
          className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-neutral-100 focus-visible:border-sky-500 focus-visible:outline-none"
        >
          <option value="viewer">viewer</option>
          <option value="editor">editor</option>
          <option value="admin">admin</option>
        </select>
      </label>
      <div className="flex flex-wrap items-start gap-3" aria-live="polite">
        <EditPriceForEditors role={role} />
        <DeleteProductForAdmins role={role} />
      </div>
    </div>
  )
}
