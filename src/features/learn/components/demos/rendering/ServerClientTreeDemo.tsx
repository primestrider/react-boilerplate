import { useState } from "react"

/** Where a component runs. */
type Environment = "server" | "client"

/** A component on the product page and what it needs. */
type PagePart = {
  id: string
  name: string
  /** Why it is in the page. */
  job: string
  /** Uses state, effects, event handlers or browser APIs: must be a client component. */
  needsClient: boolean
  /** Reads the database or secrets: must stay on the server. */
  needsServer: boolean
  /** Illustrative size of its JavaScript in KB. */
  sizeKb: number
}

const PARTS: PagePart[] = [
  {
    id: "layout",
    name: "ProductLayout",
    job: "Page frame and breadcrumbs",
    needsClient: false,
    needsServer: false,
    sizeKb: 4,
  },
  {
    id: "details",
    name: "ProductDetails",
    job: "Reads the product from the database",
    needsClient: false,
    needsServer: true,
    sizeKb: 6,
  },
  {
    id: "markdown",
    name: "Description",
    job: "Renders markdown with a 40 KB parser",
    needsClient: false,
    needsServer: false,
    sizeKb: 40,
  },
  {
    id: "reviews",
    name: "ReviewList",
    job: "Shows the latest reviews",
    needsClient: false,
    needsServer: false,
    sizeKb: 8,
  },
  {
    id: "gallery",
    name: "ImageGallery",
    job: "Swipe between photos (useState)",
    needsClient: true,
    needsServer: false,
    sizeKb: 12,
  },
  {
    id: "cart",
    name: "AddToCartButton",
    job: "onClick, optimistic update",
    needsClient: true,
    needsServer: false,
    sizeKb: 5,
  },
]

/**
 * Decide where each part of a product page runs and see which code is shipped to the
 * browser. Parts that need state or events cannot be server components; parts that read
 * the database cannot be client components.
 */
export default function ServerClientTreeDemo() {
  const [environments, setEnvironments] = useState<Record<string, Environment>>(() =>
    Object.fromEntries(PARTS.map((part) => [part.id, "client"])),
  )

  /** Move one part to the server or the client. */
  const setEnvironment = (id: string, environment: Environment) => {
    setEnvironments((current) => ({ ...current, [id]: environment }))
  }

  const problems = PARTS.flatMap((part) => {
    const environment = environments[part.id]
    if (environment === "server" && part.needsClient) {
      return [`${part.name} uses state or events, so it must be a client component.`]
    }
    if (environment === "client" && part.needsServer) {
      return [`${part.name} reads the database: as a client component it would leak secrets.`]
    }
    return []
  })

  const shippedKb = PARTS.filter((part) => environments[part.id] === "client").reduce(
    (sum, part) => sum + part.sizeKb,
    0,
  )

  return (
    <div className="space-y-4">
      <ul className="divide-y divide-neutral-800 text-sm">
        {PARTS.map((part) => (
          <li key={part.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
            <span className="min-w-0">
              <code className="text-sky-300">{part.name}</code>
              <span className="block text-xs text-neutral-400">{part.job}</span>
            </span>
            <span className="flex gap-1" role="group" aria-label={`Where ${part.name} runs`}>
              {(["server", "client"] as const).map((environment) => (
                <button
                  key={environment}
                  type="button"
                  aria-pressed={environments[part.id] === environment}
                  onClick={() => setEnvironment(part.id, environment)}
                  className={`rounded px-2 py-1 text-xs focus-visible:outline-2 focus-visible:outline-sky-400 ${
                    environments[part.id] === environment
                      ? environment === "server"
                        ? "bg-emerald-700 text-white"
                        : "bg-sky-600 text-white"
                      : "border border-neutral-600 text-neutral-300 hover:bg-neutral-800"
                  }`}
                >
                  {environment}
                </button>
              ))}
            </span>
          </li>
        ))}
      </ul>

      <div
        className="space-y-2 rounded-lg border border-neutral-700 p-4 text-sm"
        aria-live="polite"
      >
        <p>
          JavaScript sent to the browser for these components:{" "}
          <span className="font-semibold text-neutral-50 tabular-nums">{shippedKb} KB</span>{" "}
          <span className="text-neutral-500">(illustrative sizes)</span>
        </p>
        {problems.length === 0 ? (
          <p className="text-emerald-400">
            Valid split. Server parts send HTML only, no JavaScript.
          </p>
        ) : (
          <ul className="list-disc space-y-1 pl-5 text-rose-400">
            {problems.map((problem) => (
              <li key={problem}>{problem}</li>
            ))}
          </ul>
        )}
      </div>
      <p className="text-xs text-neutral-500">
        Hint: the best split keeps only ImageGallery and AddToCartButton on the client.
      </p>
    </div>
  )
}
