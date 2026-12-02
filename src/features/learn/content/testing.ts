import type { Chapter } from "../models"

export const testingChapter: Chapter = {
  id: "testing",
  title: "Testing and Debugging",
  description:
    "Vitest and React Testing Library as set up in this project, testing hooks, stores and API calls, end-to-end tests with Playwright, and debugging with React DevTools.",
  lessons: [
    /* ======================================================================
     * 1. WHY AND WHAT TO TEST
     * ==================================================================== */
    {
      slug: "testing-basics-with-vitest",
      title: "Testing basics with Vitest",
      summary: "What to test, the testing pyramid, and how Vitest is set up in this project.",
      minutes: 7,
      blocks: [
        {
          type: "text",
          text: "A test is a small program that uses your code and checks the result. Its real value is confidence: you can refactor, upgrade React or add a feature and know in seconds that checkout still works. Good tests check **behavior the user or caller sees**, not implementation details, so they keep passing when you rewrite the internals.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: "Tests are the smoke detectors of a house. You do not watch them all day; you install them in the rooms where a fire would hurt most, and they shout the moment something burns.",
        },
        { type: "heading", text: "The testing pyramid" },
        {
          type: "table",
          headers: ["Kind", "Checks", "Tool here", "How many"],
          rows: [
            ["Unit", "One function, reducer, schema or store", "Vitest", "Many: fast and cheap"],
            [
              "Component / integration",
              "A component with its hooks, as a user uses it",
              "Vitest + React Testing Library",
              "Many, for important UI",
            ],
            [
              "End-to-end (E2E)",
              "The real app in a real browser, full flows",
              "Playwright (not installed here)",
              "A few critical journeys",
            ],
          ],
        },
        { type: "heading", text: "Vitest in this project" },
        {
          type: "code",
          title: "vitest.config.ts",
          code: `export default mergeConfig(
  viteConfig, // same aliases, React Compiler and plugins as the app
  defineConfig({
    test: {
      environment: "jsdom",            // a fake browser DOM in Node
      setupFiles: ["./src/test/setup.ts"],
      css: false,
      restoreMocks: true,              // every vi.fn / spy is reset between tests
    },
  }),
)`,
        },
        {
          type: "code",
          language: "bash",
          code: `npm run test          # watch mode while you work
npm run test:run      # run once (CI)
npm run test:coverage # with a coverage report`,
        },
        { type: "heading", text: "A first unit test" },
        {
          type: "code",
          title: "cart.test.ts, next to cart.ts",
          code: `import { describe, expect, it } from "vitest"

import { cartTotal } from "./cart"

describe("cartTotal", () => {
  it("adds price times quantity for every line", () => {
    const lines = [
      { price: 10, quantity: 2 },
      { price: 5, quantity: 1 },
    ]
    expect(cartTotal(lines)).toBe(25)
  })

  it("returns 0 for an empty cart", () => {
    expect(cartTotal([])).toBe(0)
  })
})`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Vitest globals are off in this project, so always import `describe`, `it`, `expect` and `vi` from `vitest`. Put test files next to the code they test, named `*.test.ts` or `*.test.tsx`.",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Start with the code where a bug costs money or trust: price and tax calculations, permission checks, form validation schemas, reducers, and the date formatting on invoices. Pure functions there are the cheapest tests you will ever write.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Vitest is the same tool Vue projects use; `describe`/`it`/`expect` and `vi.mock` are identical. The component part changes: `@testing-library/react` instead of `@vue/test-utils` or `@testing-library/vue`, but the queries are the same.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Test behavior, not implementation details.",
            "Many unit and component tests, a few E2E tests.",
            "Vitest reuses the Vite config; import test functions explicitly.",
            "Start where bugs are most expensive.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 2. REACT TESTING LIBRARY
     * ==================================================================== */
    {
      slug: "react-testing-library",
      title: "Testing components with React Testing Library",
      summary:
        "Render a component, find elements the way users do, interact with user-event and assert the result.",
      minutes: 9,
      blocks: [
        {
          type: "text",
          text: "React Testing Library (RTL) renders a component into the fake DOM and gives you tools to use it like a person would: find the button by its label, type into the field, click submit, then check what appears. If your test needs to know a state variable's name, it is testing the wrong thing.",
        },
        {
          type: "code",
          title: "LoginForm.test.tsx",
          code: `import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import LoginForm from "./LoginForm"

describe("LoginForm", () => {
  it("shows an error when the email is invalid", async () => {
    const user = userEvent.setup()
    render(<LoginForm onSubmit={vi.fn()} />)

    await user.type(screen.getByLabelText("Email"), "not-an-email")
    await user.click(screen.getByRole("button", { name: "Sign in" }))

    expect(await screen.findByText("Enter a valid email")).toBeInTheDocument()
  })

  it("submits the values when the form is valid", async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<LoginForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText("Email"), "rina@example.com")
    await user.type(screen.getByLabelText("Password"), "correct horse")
    await user.click(screen.getByRole("button", { name: "Sign in" }))

    expect(onSubmit).toHaveBeenCalledWith({ email: "rina@example.com", password: "correct horse" })
  })
})`,
        },
        { type: "heading", text: "Choosing a query" },
        {
          type: "table",
          headers: ["Query", "Use when"],
          rows: [
            [
              '`getByRole("button", { name: "Save" })`',
              "First choice: how assistive technology sees the page",
            ],
            ['`getByLabelText("Email")`', "Form fields"],
            ['`getByText("No orders yet")`', "Non-interactive text"],
            ['`getByTestId("chart")`', "Last resort, when nothing visible identifies it"],
          ],
        },
        {
          type: "list",
          items: [
            "`getBy...`: must exist now, throws otherwise.",
            "`queryBy...`: returns `null` when missing; use it to assert something is **not** there.",
            "`findBy...`: waits (async) until it appears; use it after anything asynchronous.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Queries by role and label are an accessibility check for free. If you cannot find your button with `getByRole`, a screen reader user cannot find it either.",
        },
        { type: "heading", text: "Components that need providers" },
        {
          type: "code",
          title: "Wrap with what the component uses: router, query client, i18n",
          code: `function renderWithProviders(ui: ReactNode) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>)
}

// Routes: render the real route config in a memory router
const router = createMemoryRouter(learnRoutes, { initialEntries: ["/learn/jsx"] })
render(<RouterProvider router={router} />)
expect(await screen.findByRole("heading", { level: 1, name: /JSX/ })).toBeInTheDocument()`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Avoid testing internals: no reading component state, no counting renders, no asserting on CSS class names. Use `userEvent` instead of `fireEvent`: it types character by character and fires focus, keyboard and pointer events like a real user.",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "This project's own examples: `src/shared/components/BaseFormField.test.tsx` (a field and its error), `src/features/example/components/ExampleForm.test.tsx` (a react-hook-form form) and `src/features/learn/views/LessonView.test.tsx` (a routed page).",
        },
        {
          type: "callout",
          tone: "vue",
          text: "With `@vue/test-utils` you often reach into `wrapper.vm`. RTL deliberately has no such thing: you only see the DOM. If you used `@testing-library/vue`, the queries and `userEvent` are exactly the same.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Render, find like a user, interact with `userEvent`, assert on the screen.",
            "Prefer role and label queries; `findBy` for async, `queryBy` for absence.",
            "Wrap components in the providers they need.",
            "Never assert on internals.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 3. HOOKS, STORES AND API MOCKS
     * ==================================================================== */
    {
      slug: "testing-hooks-stores-and-apis",
      title: "Testing hooks, stores and API calls",
      summary:
        "renderHook for custom hooks, resetting Zustand stores, and mocking service modules the way this project does.",
      minutes: 9,
      blocks: [
        { type: "heading", text: "Custom hooks with renderHook" },
        {
          type: "code",
          code: `import { act, renderHook } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { useCounter } from "./useCounter"

describe("useCounter", () => {
  it("increments and resets", () => {
    const { result } = renderHook(() => useCounter(5))

    act(() => result.current.increment())
    expect(result.current.count).toBe(6)

    act(() => result.current.reset())
    expect(result.current.count).toBe(5)
  })
})`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "`act` makes React apply the state updates before you assert. RTL wraps `render`, `userEvent` and `findBy` in `act` for you; you only call it yourself when you trigger updates directly, as above.",
        },
        { type: "heading", text: "Zustand stores" },
        {
          type: "text",
          text: "A store is a module-level singleton, so state leaks from one test into the next unless you reset it. Test actions directly through `getState()`; no component needed.",
        },
        {
          type: "code",
          code: `import { beforeEach, describe, expect, it } from "vitest"

import { useCartStore } from "./cart.store"

describe("cart store", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] }) // fresh state for every test
    localStorage.clear()                 // persisted stores write here
  })

  it("adds the same product twice as quantity 2", () => {
    const { addItem } = useCartStore.getState()
    addItem({ id: "tea", price: 4 })
    addItem({ id: "tea", price: 4 })
    expect(useCartStore.getState().items).toEqual([{ id: "tea", price: 4, quantity: 2 }])
  })
})`,
        },
        { type: "heading", text: "API calls: mock the service module" },
        {
          type: "text",
          text: "Components here never call axios directly; they use query hooks that call functions in `services/api.ts`. So a test replaces that module with `vi.mock` and decides what each function returns. This is exactly how `PostsComponent.test.tsx` works.",
        },
        {
          type: "code",
          title: "Shaped like src/features/example/components/tanstack/PostsComponent.test.tsx",
          code: `vi.mock("../services/api", () => ({
  fetchOrders: vi.fn(),
  createOrder: vi.fn(),
}))

it("shows the orders from the server", async () => {
  vi.mocked(api.fetchOrders).mockResolvedValue([{ id: 1042, total: 54 }])
  renderWithProviders(<OrderList />)
  expect(await screen.findByText("Order #1042")).toBeInTheDocument()
})

it("shows the error message when the request fails", async () => {
  vi.mocked(api.fetchOrders).mockRejectedValue(new ApiError("Server down", { status: 500 }))
  renderWithProviders(<OrderList />)
  expect(await screen.findByRole("alert")).toHaveTextContent("Server down")
})`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Create a **new** QueryClient per test with `retry: false`. A shared client keeps cached data between tests, and retries make failing-request tests slow or flaky.",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "For bigger apps, many teams mock at the network level with MSW (Mock Service Worker) instead: the real axios instance and interceptors run, and only the HTTP response is fake. It is not installed here; module mocks are enough for this project's layering.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Testing a composable in Vue often needs a host component; `renderHook` is React's ready-made host. Pinia's `createTestingPinia` maps to resetting a Zustand store with `setState` in `beforeEach`.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "`renderHook` plus `act` for custom hooks.",
            "Reset stores (and localStorage) before each test.",
            "Mock the service module with `vi.mock`; set results with `vi.mocked(...)`.",
            "Fresh QueryClient per test, `retry: false`.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 4. END-TO-END WITH PLAYWRIGHT
     * ==================================================================== */
    {
      slug: "end-to-end-with-playwright",
      title: "End-to-end tests with Playwright",
      summary: "Drive the real app in real browsers for the few journeys that must never break.",
      minutes: 6,
      blocks: [
        {
          type: "text",
          text: "Component tests run in a fake DOM with mocked APIs. An **end-to-end** test starts the real app, opens a real browser (Chromium, Firefox, WebKit), and clicks through it like a customer. They are slower and harder to keep stable, so you write a handful, for the journeys that pay the bills.",
        },
        {
          type: "callout",
          tone: "analogy",
          text: "Unit tests check each car part on the bench. An E2E test is the test drive: it is the only way to know the car actually gets you to the shop and back.",
        },
        {
          type: "code",
          language: "bash",
          title: "Setup (not installed in this project)",
          code: `npm init playwright@latest   # adds @playwright/test, a config and an e2e folder
npx playwright test          # run all E2E tests headless
npx playwright test --ui     # interactive mode with time-travel debugging`,
        },
        {
          type: "code",
          title: "e2e/checkout.spec.ts",
          code: `import { expect, test } from "@playwright/test"

test("a customer can buy a product", async ({ page }) => {
  await page.goto("/products")
  await page.getByRole("link", { name: "Jasmine Tea" }).click()
  await page.getByRole("button", { name: "Add to cart" }).click()
  await page.getByRole("link", { name: "Cart (1)" }).click()
  await page.getByRole("button", { name: "Checkout" }).click()

  await expect(page.getByRole("heading", { name: "Thank you for your order" })).toBeVisible()
})`,
        },
        {
          type: "list",
          items: [
            "Playwright uses the same role and label queries as RTL, so the habits transfer.",
            "`expect(...).toBeVisible()` waits automatically: no manual sleeps.",
            "Run against a test backend or mock routes with `page.route()`; never against production data.",
            "In CI, start the built app (`npm run build && npm run preview`) through the `webServer` option.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not E2E-test everything. Every E2E test is slow and touches many moving parts. Cover sign in, the main purchase or create flow, and anything legally required; leave the rest to component tests.",
        },
        {
          type: "callout",
          tone: "realWorld",
          text: "Typical E2E suite for a store: sign up, sign in, search and add to cart, checkout with a test card, and see the order in the account page. Five tests, run on every pull request.",
        },
        {
          type: "callout",
          tone: "vue",
          text: "Framework-agnostic: a Playwright or Cypress suite written for a Vue app keeps working after a React rewrite as long as the visible labels stay the same. That makes E2E tests a great safety net during a Vue to React migration.",
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "E2E tests run the real app in real browsers.",
            "Use role and label locators; assertions wait for you.",
            "Keep the suite small: the critical journeys only.",
            "Run in CI against a built app and test data.",
          ],
        },
      ],
    },

    /* ======================================================================
     * 5. DEBUGGING
     * ==================================================================== */
    {
      slug: "debugging-react-apps",
      title: "Debugging with React DevTools and your editor",
      summary:
        "Inspect components and props, find slow renders with the Profiler, and set up your editor to catch bugs early.",
      minutes: 7,
      blocks: [
        { type: "heading", text: "React DevTools" },
        {
          type: "text",
          text: "Install the **React Developer Tools** browser extension (Chrome, Firefox or Edge). It adds two tabs to the browser's developer tools:",
        },
        {
          type: "list",
          items: [
            "**Components**: the render tree. Select a component to see and edit its props, state, hooks and context live. The eye icon jumps to the DOM element, the brackets icon to the source.",
            '**Profiler**: record an interaction, then see every component that rendered, how long it took, and **why** it rendered (enable "Record why each component rendered" in settings).',
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: 'In the Components tab, components optimized by the React Compiler show a "Memo ✨" badge. It is a quick way to confirm the compiler in this project is working on your component.',
        },
        { type: "heading", text: "A debugging routine" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Reproduce** it reliably and write the steps down.",
            "**Read the console**: React's warnings (missing key, controlled to uncontrolled, hydration mismatch) usually name the component.",
            "**Inspect** the component in DevTools: are the props and state what you expected?",
            "**Check the network tab** (and the TanStack Query Devtools) for failed or duplicated requests.",
            "**Pause** with a `debugger;` statement or a breakpoint in the browser's Sources tab, then step through.",
            "**Fix, then add a test** that would have caught it.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "StrictMode renders components twice and runs effects twice in development on purpose. A doubled `console.log` is not a bug; a doubled request without cleanup or a doubled item in a list is a real bug that StrictMode just revealed.",
        },
        { type: "heading", text: "Editor setup" },
        {
          type: "table",
          headers: ["Tool", "What it catches", "In this project"],
          rows: [
            ["TypeScript", "Wrong props, missing fields, null access", "`npm run type-check`"],
            [
              "ESLint + react-hooks",
              "Rule-of-hooks errors, missing effect dependencies, impure render",
              "`npm run lint`",
            ],
            ["Prettier", "Formatting debates", "`npm run format`"],
            [
              "Editor extensions",
              "All of the above as you type",
              "ESLint, Prettier and Tailwind CSS IntelliSense for VS Code",
            ],
          ],
        },
        {
          type: "callout",
          tone: "realWorld",
          text: '"The page is slow when I type in the search box": record with the Profiler, type one letter, and look for a large component that re-rendered for every key press. The fix is usually moving state down, `useDeferredValue`, or a virtualized list, all covered earlier in this course.',
        },
        {
          type: "callout",
          tone: "vue",
          text: 'Vue DevTools has the same two ideas: a component inspector and a performance timeline. The React version adds "why did this render", which matters more in React because re-renders flow down the tree.',
        },
        { type: "heading", text: "Recap" },
        {
          type: "list",
          items: [
            "Components tab: inspect props, state and hooks live.",
            "Profiler: find what rendered, how long, and why.",
            "Follow a routine: reproduce, console, inspect, network, breakpoint, fix plus test.",
            "Let TypeScript, ESLint and Prettier catch bugs in the editor.",
          ],
        },
      ],
    },
  ],
}
