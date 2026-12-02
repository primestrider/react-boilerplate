/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Validated in src/plugins/env; read it from `env` there. */
  readonly VITE_API_BASE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
