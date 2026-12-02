# React 19 Project Structure Guide

This project follows a **feature-based architecture** with clearly separated modules for features, shared utilities, and global plugins. It is a **scalable React 19 starter kit** using Vite, TypeScript, React Router, Zustand, TailwindCSS, TanStack Query, and a best-practice folder structure (mirrors `vue-boilerplate`). It provides:

- Organized feature-based architecture
- Built-in i18n support (typed translation keys)
- Shared reusable components, hooks, and models
- Auto-generated feature scaffolding (`create-feature` script)
- Modern tooling: ESLint, Prettier, TypeScript, React Compiler

---

## 🚀 Getting Started

Requires Node `^22.22.2 || ^24.15.0 || >=26` (`.nvmrc` pins 24 for `nvm use` and CI).

```bash
npm install
cp .env.example .env
npm run dev            # http://localhost:7600 (add `-- --host` to open it from another device)
```

| Script                          | Description                              |
| ------------------------------- | ---------------------------------------- |
| `npm run dev`                   | Start dev server                         |
| `npm run build`                 | Type-check + production build            |
| `npm run preview`               | Preview production build (port 7800)     |
| `npm test`                      | Vitest in watch mode                     |
| `npm run test:run`              | Run tests once (for CI)                  |
| `npm run test:coverage`         | Run tests once with coverage report      |
| `npm run type-check`            | TypeScript check only                    |
| `npm run lint`                  | ESLint (with `--fix`)                    |
| `npm run lint:check`            | ESLint without fixing (for CI)           |
| `npm run format`                | Prettier (sorted imports)                |
| `npm run format:check`          | Prettier without writing (for CI)        |
| `npm run create-feature <name>` | Scaffold a new feature (kebab-case name) |

---

## 🗂 Folder Structure Overview

```
src/
├── assets/                       # Static styles and assets (CSS, images)
├── main.tsx                      # App bootstrap
├── App.tsx                       # Root component (providers + router)

├── plugins/                      # Global library setup
│   ├── axios/                    # Axios instance + interceptors (auth token, error shape)
│   ├── language/                 # i18next setup, locales, typed `translate()`
│   ├── tanstack/                 # QueryClient + provider
│   └── zod/                      # Global (translated) fallback validation message

├── router/                       # Combines all feature routes

├── features/                     # Feature-specific domains
│   ├── feature-a/
│   │   ├── components/           # UI components specific to feature-a
│   │   ├── languages/            # i18n messages specific to feature-a
│   │   ├── layouts/              # Layout components (with <Outlet />)
│   │   ├── models/               # Types, page paths, zod schemas
│   │   ├── routes/               # Route configs (RouteObject[], lazy-loaded)
│   │   ├── services/             # api.ts (fetchers) + queries.ts (TanStack query/mutation factory)
│   │   ├── stores/               # Zustand stores
│   │   └── views/                # Page components
│   └── feature-b/                # (Repeat structure for other features)

├── shared/                       # Shared code reused across features
│   ├── components/               # Global reusable components
│   ├── helpers/                  # Pure helper functions (e.g. date)
│   ├── hooks/                    # Shared React hooks
│   ├── languages/                # Shared i18n messages (e.g. validation)
│   ├── models/                   # Shared types/interfaces
│   ├── routes/                   # Global or fallback routes
│   └── views/                    # Shared views (e.g. 404 Page)
```

---

## 📚 Learn React course (`/learn`)

`src/features/learn` is an in-app course that teaches React from zero, open at `http://localhost:7600/learn` (also linked from the landing page). It has seven chapters: fundamentals, hooks and patterns, state management (Zustand, Redux Toolkit, TanStack Query), React Router, ecosystem and patterns (TypeScript, portals, higher-order components, animation, axios, TanStack Query and react-hook-form in depth), testing and debugging (Vitest, React Testing Library, Playwright, React DevTools), and rendering models (plain React vs SSR vs React Server Components vs React Router framework mode vs Next.js). Every lesson pairs a plain explanation with real-world examples, a "Coming from Vue" note, and live demos.

- Lesson content is data in `content/<chapter>.ts` (English only); the UI chrome is translated in `languages/`.
- Live demos live in `components/demos/<chapter>/` and are registered by key in that folder's `index.ts`; a typo in a demo key is a type error.
- Progress ("mark as done") is saved in localStorage by a persisted Zustand store (`stores/progress.store.ts`).

The feature is self-contained: delete `src/features/learn`, its two lines in `src/router/index.tsx` and `src/plugins/language/locales/*.ts`, and the landing page link to remove it.

---

## 🔁 Vue → React mapping

| vue-boilerplate     | react-boilerplate                                |
| ------------------- | ------------------------------------------------ |
| vue-router          | react-router (`RouteObject[]` + `lazy`)          |
| pinia               | zustand                                          |
| vue-i18n            | i18next + react-i18next                          |
| @tanstack/vue-query | @tanstack/react-query                            |
| vee-validate + zod  | react-hook-form + @hookform/resolvers + zod      |
| composables/        | hooks/                                           |
| route `name` (enum) | `XxxPagePath` const object                       |
| `useBaseFieldError` | built-in `setError("field", { type: "server" })` |

### Notes

- **Translations**: inside components use `const { t } = useTranslation()` (re-renders on language change, keys are type-checked). Outside components use `translate()` from `@/plugins/language`.
- **Backend form errors**: call react-hook-form's `setError(field, { type: "server", message })`; it is cleared automatically when the field is re-validated.
- **API calls**: `services/api.ts` holds plain fetchers (`axiosInstance.get/post`, relative URLs resolve to `VITE_API_BASE_URL`). `services/queries.ts` wraps them in `queryOptions()` / `mutationOptions()` with keys from generic to specific; components call `useQuery(postQueries.list())` and never write keys inline.
- **Auth (HttpOnly cookie)**: the token lives in an `HttpOnly` cookie set by the backend, so JavaScript never reads or stores it. The axios interceptor sends `withCredentials` and the CSRF header (`X-XSRF-TOKEN`, copied from the `XSRF-TOKEN` cookie) only to requests whose resolved origin matches `VITE_API_BASE_URL` (or the page origin when it is unset), never to third-party or protocol-relative (`//host`) URLs. Opt out per request with `{ meta: { requiresAuth: false } }`. The backend must:
  - set the auth cookie on login: `HttpOnly; Secure; SameSite=Lax; Path=/` (add `Domain=.your-domain.com` when the API is on another subdomain), and clear it on logout;
  - answer CORS with the exact frontend origin (not `*`) and `Access-Control-Allow-Credentials: true`;
  - set a readable (non-HttpOnly) `XSRF-TOKEN` cookie and check `X-XSRF-TOKEN` on state-changing requests (Laravel Sanctum does this by default; otherwise change `xsrfCookieName` / `xsrfHeaderName` in `src/plugins/axios`).

  Frontend and API must be on the same site (e.g. `app.example.com` + `api.example.com`); browsers block cross-site cookies.

- **Session expired (401)**: when our own API answers 401 to an authenticated request, the interceptor calls the listeners registered with `onUnauthorized()` from `@/plugins/axios/unauthorized`. `src/main.tsx` clears the query cache there; add a redirect once the app has a login page.
- **Query errors and retries**: the interceptor rejects with `ApiError` (an `Error` subclass with `status`, `data` and the original `AxiosError` as `cause`). Query/mutation errors are typed as `ApiError` (registered in `src/plugins/tanstack/react-query.d.ts`), so `error.status` needs no cast. Request errors are logged to the console in development only. Failed queries retry once only for network errors, 408, 429 and 5xx (`shouldRetryQuery`); other 4xx fail immediately.
- **Environment variables**: declare every `VITE_*` variable in the zod schema in `src/plugins/env` and read it from `env`, not `import.meta.env`. An invalid value stops the app at startup with a message naming the variable. `VITE_*` values are public: never put secrets in them.
- **Query Devtools**: a toggle appears at the bottom-left in `npm run dev`; it is removed from production builds.
- **Language**: `<html lang>` follows the active i18n language.
- **Forms**: `BaseFormField` passes `id`, `aria-invalid`, `aria-describedby` and `aria-required` to its control through a render function: `<BaseFormField label="Name" error={...}>{(control) => <input {...control} {...register("name")} />}</BaseFormField>`.
- **Lint**: ESLint uses type-aware rules (`recommendedTypeChecked`) and `@tanstack/eslint-plugin-query`. Pass async handlers as `onSubmit={(event) => void handleSubmit(event)}`.
- **Tests**: Vitest + Testing Library (jsdom). Put `*.test.ts(x)` next to the file under test; import `describe`/`it`/`expect` from `vitest` (globals are off). Shared setup lives in `src/test/setup.ts`.
- **CI**: `.github/workflows/ci.yml` runs format check, lint, type-check, tests, build and `npm audit` on every PR and on pushes to `main`.
- **Errors**: a pathless root route renders `RootErrorBoundary` for any route error (render errors, failed lazy chunks, `throw data(...)`). Add `ErrorBoundary` to a nested route to contain errors to that area.
- **Import boundaries** (enforced by ESLint): inside a feature use relative imports; a feature never imports another feature; `shared/` never imports `features/`. Compose features in `src/router`.
- **Enums**: `erasableSyntaxOnly` is enabled, so use `as const` objects instead of TypeScript `enum`.

---

## 🔒 Deployment: security headers

The production build is static files, so security headers are set by whatever serves them (Nginx, Vercel, Netlify, a CDN). Set at least these on every HTML response, and serve `index.html` for unknown paths (SPA fallback):

```http
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://api.example.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
Strict-Transport-Security: max-age=63072000; includeSubDomains
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
```

- `connect-src`: list the origin of `VITE_API_BASE_URL` and every third-party API the app calls (the example feature also needs `https://jsonplaceholder.typicode.com`).
- The CSP applies to production builds only; the Vite dev server injects inline scripts for HMR, so do not send this header in development.
- Roll out with `Content-Security-Policy-Report-Only` first, check the browser console for violations, then switch to the enforcing header.
- With cookie auth, the CSP is the main defence that keeps injected scripts from acting with the user's session.

---

### Packages Dependencies

- **react / react-dom** – UI library.
- **react-router** – Routing system for handling pages.
- **zustand** – State management library.
- **i18next / react-i18next** – Internationalization support.
- **axios** – HTTP client for API calls.
- **@tanstack/react-query** – Data fetching & caching utilities.
- **react-hook-form / @hookform/resolvers** – Form state & validation.
- **zod** – Schema validation & parsing.
- **tailwindcss / @tailwindcss/vite** – Utility-first CSS framework.
- **date-fns** – Date utilities.

### Dev Dependencies (tooling and testing)

- **@tanstack/react-query-devtools / @tanstack/eslint-plugin-query** – Query Devtools (development only) and lint rules for TanStack Query.

- **vitest / @vitest/coverage-v8** – Test runner and coverage.
- **jsdom** – Browser-like environment for tests.
- **@testing-library/react / dom / user-event / jest-dom** – Render components and query them the way users do.
