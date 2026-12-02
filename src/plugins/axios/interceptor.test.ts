import axios, { type AxiosAdapter, type InternalAxiosRequestConfig } from "axios"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ApiError } from "@/shared/models/api"

import { setupInterceptors } from "./interceptor"
import { onUnauthorized } from "./unauthorized"

const API = "https://api.example.com/v1"

/**
 * Build an axios instance with the real interceptors and a fake adapter.
 *
 * @param baseURL - The instance `baseURL`.
 * @param status - HTTP status the fake server answers with.
 * @returns The instance and the request configs the adapter received.
 */
function createClient(baseURL: string | undefined, status = 200) {
  const sent: InternalAxiosRequestConfig[] = []
  const adapter: AxiosAdapter = (config) => {
    sent.push(config)
    const response = { data: null, status, statusText: "", headers: {}, config }
    if (status >= 400) {
      return Promise.reject(new axios.AxiosError("Request failed", undefined, config, {}, response))
    }
    return Promise.resolve(response)
  }

  const instance = axios.create({ baseURL, adapter })
  setupInterceptors(instance)
  return { instance, sent }
}

describe("request interceptor: auth cookie and CSRF header", () => {
  it.each([
    [API, "/users"],
    [API, "users"],
    [API, "https://api.example.com/v1/users"],
    [API, "https://api.example.com/other"],
    ["/api", "/users"],
    [undefined, "/users"],
  ])("sends credentials to our own API (baseURL %s, url %s)", async (baseURL, url) => {
    const { instance, sent } = createClient(baseURL)

    await instance.get(url)

    expect(sent[0]?.withCredentials).toBe(true)
    expect(sent[0]?.withXSRFToken).toBe(true)
  })

  it.each([
    [API, "https://jsonplaceholder.typicode.com/posts"],
    [API, "//evil.com/x"],
    [API, "https://api.example.com.evil.com/x"],
    [API, "https://api.example.com@evil.com/x"],
    [undefined, "//evil.com/x"],
    [undefined, "https://jsonplaceholder.typicode.com/posts"],
  ])("never sends credentials to other hosts (baseURL %s, url %s)", async (baseURL, url) => {
    const { instance, sent } = createClient(baseURL)

    await instance.get(url)

    expect(sent[0]?.withCredentials).toBe(false)
    expect(sent[0]?.withXSRFToken).toBe(false)
  })

  it("skips credentials when the request opts out with requiresAuth: false", async () => {
    const { instance, sent } = createClient(API)

    await instance.get("/users", { meta: { requiresAuth: false } })

    expect(sent[0]?.withCredentials).toBe(false)
    expect(sent[0]?.withXSRFToken).toBe(false)
  })

  it("never sets an Authorization header", async () => {
    const { instance, sent } = createClient(API)

    await instance.get("/users")

    expect(sent[0]?.headers.get("Authorization")).toBeUndefined()
  })
})

describe("response interceptor", () => {
  let unsubscribe: (() => void) | undefined

  afterEach(() => {
    unsubscribe?.()
  })

  /**
   * Subscribe a spy to session-expired events for the current test.
   *
   * @returns The spy.
   */
  function listenUnauthorized() {
    const listener = vi.fn()
    unsubscribe = onUnauthorized(listener)
    return listener
  }

  it("rejects with a normalized ApiError that keeps the AxiosError as cause", async () => {
    const { instance } = createClient(API, 422)

    const error: unknown = await instance.get("/users").catch((reason: unknown) => reason)

    expect(error).toBeInstanceOf(ApiError)
    expect(error).toMatchObject({ message: "Request failed", status: 422, data: null })
    expect((error as ApiError).cause).toBeInstanceOf(axios.AxiosError)
  })

  it("notifies onUnauthorized when our own API answers 401", async () => {
    const listener = listenUnauthorized()
    const { instance } = createClient(API, 401)

    await expect(instance.get("/me")).rejects.toMatchObject({ status: 401 })

    expect(listener).toHaveBeenCalledOnce()
  })

  it.each([
    ["a third-party host", "https://jsonplaceholder.typicode.com/posts", undefined],
    ["a request with requiresAuth: false", "/login", { requiresAuth: false }],
  ])("does not notify onUnauthorized for a 401 from %s", async (_case, url, meta) => {
    const listener = listenUnauthorized()
    const { instance } = createClient(API, 401)

    await expect(instance.get(url, { meta })).rejects.toMatchObject({ status: 401 })

    expect(listener).not.toHaveBeenCalled()
  })

  it("does not notify onUnauthorized for other errors", async () => {
    const listener = listenUnauthorized()
    const { instance } = createClient(API, 403)

    await expect(instance.get("/admin")).rejects.toMatchObject({ status: 403 })

    expect(listener).not.toHaveBeenCalled()
  })
})
