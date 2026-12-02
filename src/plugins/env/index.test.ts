import { describe, expect, it } from "vitest"

import { parseEnv } from "."

describe("parseEnv", () => {
  it.each([
    ["an absolute https URL", "https://api.example.com/v1"],
    ["an absolute http URL", "http://localhost:8000"],
    ["a same-origin path", "/api"],
    ["an empty value", ""],
  ])("accepts %s as VITE_API_BASE_URL", (_case, value) => {
    expect(parseEnv({ VITE_API_BASE_URL: value })).toEqual({ VITE_API_BASE_URL: value })
  })

  it("defaults VITE_API_BASE_URL to the page origin when it is missing", () => {
    expect(parseEnv({})).toEqual({ VITE_API_BASE_URL: "" })
  })

  it.each([
    ["a relative path without a leading slash", "api/v1"],
    ["a non-http protocol", "ftp://api.example.com"],
    ["a protocol-relative URL", "//api.example.com"],
    ["a protocol-relative URL written with a backslash", "/\\api.example.com"],
  ])("rejects %s", (_case, value) => {
    expect(() => parseEnv({ VITE_API_BASE_URL: value })).toThrow(/VITE_API_BASE_URL/)
  })
})
