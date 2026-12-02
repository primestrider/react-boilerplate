import "axios"

/**
 * Extra per-request options read by the interceptors.
 * Augmenting axios keeps `axiosInstance.get(url, { meta })` fully typed without casts.
 */
declare module "axios" {
  interface AxiosRequestConfig {
    meta?: {
      /**
       * Send the auth cookie (`withCredentials`) and the CSRF header (default: true).
       * Only applies to requests sent to our own API; third-party requests never get them.
       */
      requiresAuth?: boolean
    }
  }
}
