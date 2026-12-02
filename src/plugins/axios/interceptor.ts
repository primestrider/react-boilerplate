import type { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from "axios"

import { ApiError } from "@/shared/models/api"

import { notifyUnauthorized } from "./unauthorized"

/**
 * Check whether a request goes to our own API, so the auth token is never sent to third-party hosts.
 *
 * The final URL is resolved the way axios resolves it (so protocol-relative URLs such as
 * `//host/path` count as absolute), and origins are compared rather than string prefixes
 * (so `https://api.example.com.evil.com` does not match `https://api.example.com`).
 *
 * @param axiosInstance - The instance sending the request, used to resolve the full URL.
 * @param config - The outgoing request config.
 * @returns `true` when the request origin equals the API origin: the origin of `baseURL`, or of
 *   the current page when `baseURL` is empty or relative. `false` when a URL cannot be parsed.
 */
const isOwnApiRequest = (
  axiosInstance: AxiosInstance,
  config: InternalAxiosRequestConfig,
): boolean => {
  const pageOrigin = window.location.origin

  try {
    const apiOrigin = new URL(config.baseURL || "/", pageOrigin).origin
    const requestOrigin = new URL(axiosInstance.getUri(config), pageOrigin).origin
    return requestOrigin === apiOrigin
  } catch {
    // Unparseable URL: fail closed and send the request without the token.
    return false
  }
}

/**
 * Decide whether a request is authenticated: sent to our own API and not opted out with
 * `meta: { requiresAuth: false }`.
 *
 * @param axiosInstance - The instance sending the request.
 * @param config - The request config.
 * @returns `true` when the auth cookie and CSRF header should be sent.
 */
const isAuthenticatedRequest = (
  axiosInstance: AxiosInstance,
  config: InternalAxiosRequestConfig,
): boolean => config.meta?.requiresAuth !== false && isOwnApiRequest(axiosInstance, config)

/**
 * Register the request and response interceptors on an axios instance.
 *
 * - Request: auth uses an `HttpOnly` cookie set by the backend, which JavaScript never reads.
 *   Requests to our own API are sent with credentials (so the browser attaches the cookie) and
 *   with the CSRF header (`X-XSRF-TOKEN`, copied by axios from the `XSRF-TOKEN` cookie).
 *   Third-party requests, and requests with `meta: { requiresAuth: false }`, get neither.
 * - Response: a 401 to an authenticated request notifies `onUnauthorized` listeners (session
 *   expired). Every failure is rejected as a normalized {@link ApiError}, and logged to the
 *   console in development only (production consoles are visible to every user).
 *
 * @param axiosInstance - The instance to configure; it is mutated in place.
 */
export function setupInterceptors(axiosInstance: AxiosInstance) {
  axiosInstance.interceptors.request.use(
    (config) => {
      const sendCredentials = isAuthenticatedRequest(axiosInstance, config)

      // Always set explicit booleans: left undefined, axios falls back to its own same-origin
      // check for the CSRF header and to the instance default for credentials.
      config.withCredentials = sendCredentials
      config.withXSRFToken = sendCredentials

      return config
    },
    (error) => {
      if (import.meta.env.DEV) console.error("Request error:", error)
      return Promise.reject(error instanceof Error ? error : new Error(String(error)))
    },
  )

  axiosInstance.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      if (error.response) {
        // Server returned an error response (401, 500, ...)
        if (import.meta.env.DEV) {
          console.error("Response error:", {
            status: error.response.status,
            data: error.response.data,
          })
        }

        if (
          error.response.status === 401 &&
          error.config &&
          isAuthenticatedRequest(axiosInstance, error.config)
        ) {
          notifyUnauthorized()
        }
      } else if (error.request) {
        // Request was sent but no response received
        if (import.meta.env.DEV) console.error("No response from server:", error.request)
      } else {
        // Error while setting up the request
        if (import.meta.env.DEV) console.error("Axios config error:", error.message)
      }

      return Promise.reject(
        new ApiError(error.message, {
          status: error.response?.status,
          data: error.response?.data,
          cause: error,
        }),
      )
    },
  )
}
