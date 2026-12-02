/** Callback run when our own API answers 401 to an authenticated request. */
export type UnauthorizedListener = () => void

const listeners = new Set<UnauthorizedListener>()

/**
 * Subscribe to "session expired" events: an authenticated request to our own API returned 401.
 *
 * Register app-level reactions here (clear cached data, redirect to the login page) instead of
 * handling 401 in every component. Requests sent with `meta: { requiresAuth: false }`, such as
 * a login form that answers 401 for a wrong password, do not trigger it.
 *
 * @param listener - Called once per 401 response.
 * @returns A function that removes the listener.
 */
export function onUnauthorized(listener: UnauthorizedListener): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/**
 * Run every registered {@link UnauthorizedListener}. Called by the axios response interceptor.
 */
export function notifyUnauthorized(): void {
  listeners.forEach((listener) => listener())
}
