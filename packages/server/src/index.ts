/**
 * @taraxacum-webinfra/server
 *
 * Server-side rendering (SSR), static site generation (SSG), and API routes
 * for Taraxacum applications. Powered by Nitro.
 *
 * Phase 0: Interface contracts and skeleton exports.
 * Full implementation in Phase 4.
 */

import type { TaraxacumApp, TaraxacumPlugin } from '@taraxacum-webinfra/core'
import type { RouterOptions } from '@taraxacum-webinfra/router'
import type { StoreOptions } from '@taraxacum-webinfra/store'

// ─── Public Type Contracts ────────────────────────────────────────────────────

/**
 * Nitro server engine configuration.
 */
export interface NitroOptions {
  /**
   * Deployment preset (e.g. 'node-server', 'vercel', 'cloudflare-pages').
   * @default 'node-server'
   */
  preset?: string
  /** Port to listen on in development */
  port?: number
}

/**
 * Options for `createServer()`.
 */
export interface ServerOptions {
  /** Nitro engine configuration */
  nitro?: NitroOptions
  /** Router options passed to @taraxacum-webinfra/router */
  router?: RouterOptions
  /** Store options passed to @taraxacum-webinfra/store */
  store?: StoreOptions
  /**
   * Rendering mode.
   * @default 'ssr'
   */
  mode?: 'ssr' | 'ssg' | 'spa'
}

/**
 * The Taraxacum server plugin instance.
 */
export interface TaraxacumServer extends TaraxacumPlugin {
  /** Render the application to an HTML string (SSR) */
  renderToString(url: string): Promise<string>
  /** Generate all static pages (SSG) */
  generate(): Promise<void>
}

// ─── Plugin Factory Stub (Phase 4) ───────────────────────────────────────────

/**
 * Creates the Taraxacum server plugin.
 *
 * @example
 * ```ts
 * import { createSSRApp } from '@taraxacum-webinfra/core'
 * import { createServer } from '@taraxacum-webinfra/server'
 *
 * const app = createSSRApp()
 * app.use(createServer({ mode: 'ssr' }))
 * ```
 *
 * @remarks Full implementation in Phase 4.
 */
export function createServer(_options?: ServerOptions): TaraxacumServer {
  throw new Error('[taraxacum/server] createServer() is not yet implemented. See Phase 4 roadmap.')
}

// Satisfy verbatimModuleSyntax
type _EnsureCoreImport = TaraxacumApp
export type { _EnsureCoreImport as _CoreApp }
