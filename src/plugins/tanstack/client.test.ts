import { describe, expect, it } from "vitest"

import { ApiError } from "@/shared/models/api"

import { shouldRetryQuery } from "./client"

describe("shouldRetryQuery", () => {
  it.each([
    ["network error or timeout (no status)", undefined],
    ["408 Request Timeout", 408],
    ["429 Too Many Requests", 429],
    ["500 Internal Server Error", 500],
    ["503 Service Unavailable", 503],
  ])("retries once after %s", (_case, status) => {
    const error = new ApiError("failed", { status })

    expect(shouldRetryQuery(0, error)).toBe(true)
    expect(shouldRetryQuery(1, error)).toBe(false)
  })

  it.each([400, 401, 403, 404, 422])("does not retry a %i response", (status) => {
    expect(shouldRetryQuery(0, new ApiError("failed", { status }))).toBe(false)
  })

  it.each([
    ["a TypeError from a queryFn", new TypeError("x is undefined")],
    ["null", null],
    ["undefined", undefined],
  ])("does not retry %s", (_case, error) => {
    expect(shouldRetryQuery(0, error)).toBe(false)
  })
})
