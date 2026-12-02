import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import App from "./App"
import "./assets/main.css"
import { onUnauthorized } from "./plugins/axios/unauthorized"
import "./plugins/language"
import { queryClient } from "./plugins/tanstack/client"
import { setupZod } from "./plugins/zod"

setupZod()

// Session expired: drop cached data from the old session.
// Once the app has a login page, also redirect there, e.g. `router.navigate("/login")`.
onUnauthorized(() => queryClient.clear())

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
