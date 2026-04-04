/**
 * @taraxacum-webinfra/router
 *
 * File-system based routing for Taraxacum applications.
 * Built on vue-router with compile-time route generation via unplugin-vue-router.
 *
 * Phase 0: Interface contracts and plugin skeleton.
 * Full implementation in Phase 2.
 */

import type { TaraxacumApp, TaraxacumPlugin } from '@taraxacum-webinfra/core'

// ─── Public Type Contracts ────────────────────────────────────────────────────

/**
 * Configuration for the Taraxacum router.
 */
export interface RouterOptions {
  /**
   * Base URL for all routes.
   * @default '/'
   */
  base?: string
  /**
   * History mode for client-side navigation.
   * @default 'history'
   */
  history?: 'history' | 'hash' | 'memory'
  /**
   * Root directory where page files are resolved.
   * @default 'src/pages'
   */
  pagesDir?: string
}

/**
 * A resolved route record after file-system scanning.
 */
export interface RouteRecord {
  /** The route path (e.g. '/users/:id') */
  path: string
  /** The resolved component module path */
  component: string
  /** Nested child routes */
  children?: RouteRecord[]
  /** Route meta information */
  meta?: RouteMeta
}

/**
 * Metadata attached to a route, declared via `defineRoute()` macro.
 */
export interface RouteMeta {
  /** Page title */
  title?: string
  /** Middleware keys to apply */
  middleware?: string[]
  /** Named layout to use */
  layout?: string
  /** Whether the route requires authentication */
  requiresAuth?: boolean
  /** Arbitrary additional meta fields */
  [key: string]: unknown
}

/**
 * The Taraxacum router plugin instance.
 */
export interface TaraxacumRouter extends TaraxacumPlugin {
  /** Current resolved routes */
  readonly routes: RouteRecord[]
}

// ─── Plugin Factory Stub (Phase 2) ───────────────────────────────────────────

/**
 * Creates the Taraxacum router plugin.
 *
 * @example
 * ```ts
 * import { createApp } from '@taraxacum-webinfra/core'
 * import { createRouter } from '@taraxacum-webinfra/router'
 *
 * const app = createApp()
 * app.use(createRouter({ history: 'history' }))
 * ```
 *
 * @remarks Full implementation in Phase 2.
 */
export function createRouter(_options?: RouterOptions): TaraxacumRouter {
  throw new Error('[taraxacum/router] createRouter() is not yet implemented. See Phase 2 roadmap.')
}

// Satisfy verbatimModuleSyntax — TaraxacumApp is imported as a type above
type _EnsureCoreImport = TaraxacumApp
export type { _EnsureCoreImport as _CoreApp }
