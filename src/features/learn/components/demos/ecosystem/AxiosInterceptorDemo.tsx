import axios, { type AxiosError, type AxiosResponse, type InternalAxiosRequestConfig } from "axios"
import { useState } from "react"

import { ApiError } from "@/shared/models/api"

/** One line in the request log. */
type LogLine = { id: number; tone: "info" | "ok" | "error"; text: string }

/** Scenarios the fake server can answer with, chosen by the requested URL. */
const SCENARIOS = {
  "/orders": { status: 200, data: [{ id: 1042, total: 54 }] },
  "/orders/9999": { status: 404, data: { message: "Order not found" } },
  "/me": { status: 401, data: { message: "Session expired" } },
  "/reports": { status: 500, data: { message: "Database timeout" } },
} as const

type ScenarioUrl = keyof typeof SCENARIOS

/**
 * Create an axios instance with a fake adapter (no network) and the same kind of
 * interceptors this project uses in `src/plugins/axios/interceptor.ts`.
 *
 * @param log - Called with a message for every step, so the demo can show the flow.
 * @returns The configured instance.
 */
function createDemoClient(log: (tone: LogLine["tone"], text: string) => void) {
  const client = axios.create({
    baseURL: "https://api.shop.example",
    timeout: 5000,
    // The adapter is what actually sends a request. Replacing it fakes the server.
    adapter: async (config: InternalAxiosRequestConfig) => {
      await new Promise((resolve) => setTimeout(resolve, 400))
      const scenario = SCENARIOS[config.url as ScenarioUrl]
      const response: AxiosResponse = {
        data: scenario.data,
        status: scenario.status,
        statusText: String(scenario.status),
        headers: {},
        config,
      }
      if (scenario.status >= 400) {
        throw new axios.AxiosError(
          `Request failed with status code ${scenario.status}`,
          undefined,
          config,
          undefined,
          response,
        )
      }
      return response
    },
  })

  client.interceptors.request.use((config) => {
    config.withCredentials = true
    log(
      "info",
      `request interceptor: ${config.method?.toUpperCase()} ${config.url}, credentials on`,
    )
    return config
  })

  client.interceptors.response.use(
    (response) => {
      log("ok", `response interceptor: ${response.status}, data passed through`)
      return response
    },
    (error: AxiosError<{ message?: string }>) => {
      const status = error.response?.status
      if (status === 401) log("error", "401 detected: notify the app that the session expired")
      const apiError = new ApiError(error.response?.data?.message ?? error.message, {
        status,
        data: error.response?.data,
        cause: error,
      })
      log("error", `response interceptor: rejected as ApiError(status ${status ?? "none"})`)
      return Promise.reject(apiError)
    },
  )

  return client
}

/**
 * Send requests through an axios instance with interceptors and see each step:
 * the request interceptor, the fake server, and the response interceptor normalizing errors.
 */
export default function AxiosInterceptorDemo() {
  const [log, setLog] = useState<LogLine[]>([])
  const [client] = useState(() =>
    createDemoClient((tone, text) =>
      setLog((current) => [...current.slice(-7), { id: Date.now() + Math.random(), tone, text }]),
    ),
  )

  /** Send one request and log how the component sees the result. */
  const send = async (url: ScenarioUrl) => {
    try {
      const { data } = await client.get<unknown>(url)
      setLog((current) => [
        ...current.slice(-7),
        { id: Date.now(), tone: "ok", text: `component got data: ${JSON.stringify(data)}` },
      ])
    } catch (error) {
      const text =
        error instanceof ApiError
          ? `component caught ApiError: "${error.message}" (status ${error.status ?? "none"})`
          : "component caught an unknown error"
      setLog((current) => [...current.slice(-7), { id: Date.now(), tone: "error", text }])
    }
  }

  const toneClass = { info: "text-neutral-400", ok: "text-emerald-400", error: "text-rose-400" }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(SCENARIOS) as ScenarioUrl[]).map((url) => (
          <button
            key={url}
            type="button"
            onClick={() => void send(url)}
            className="rounded-lg border border-neutral-600 px-3 py-1.5 font-mono text-xs hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            GET {url} ({SCENARIOS[url].status})
          </button>
        ))}
      </div>
      <ol
        className="min-h-24 space-y-1 rounded-lg bg-neutral-950 p-3 font-mono text-xs"
        aria-live="polite"
      >
        {log.length === 0 && <li className="text-neutral-500">Send a request to see the flow.</li>}
        {log.map((line) => (
          <li key={line.id} className={toneClass[line.tone]}>
            {line.text}
          </li>
        ))}
      </ol>
    </div>
  )
}
