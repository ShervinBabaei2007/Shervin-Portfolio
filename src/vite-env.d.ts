/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SENTRY_DSN?: string
}

/** The year the site was built, set by `define` in vite.config.ts. */
declare const __BUILD_YEAR__: number
