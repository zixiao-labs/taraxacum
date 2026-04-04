/**
 * @taraxacum-webinfra/core
 *
 * Runtime core for the Taraxacum framework.
 * Provides application creation, plugin infrastructure, and the foundational
 * interfaces that all other packages depend on.
 *
 * Phase 0: Interface contracts and skeleton exports.
 * Full implementation follows in Phase 1.
 */

// ─── Version ─────────────────────────────────────────────────────────────────

export const VERSION = '0.0.0' as const

// ─── Public Type Contracts ────────────────────────────────────────────────────

/**
 * Base interface that all Taraxacum plugins must satisfy.
 */
export interface TaraxacumPlugin {
  /**
   * Called when the plugin is installed into a Taraxacum application.
   * @param app - The Taraxacum application instance
   * @param options - Optional plugin-specific configuration
   */
  install(app: TaraxacumApp, options?: Record<string, unknown>): void
}

/**
 * Core application instance created by `createApp()` or `createSSRApp()`.
 * This interface is the central contract between Core and all other packages.
 */
export interface TaraxacumApp {
  /** The application's unique identifier */
  readonly id: string
  /** Install a plugin into this application */
  use(plugin: TaraxacumPlugin, options?: Record<string, unknown>): this
  /** Mount the application to a DOM element (client-side) */
  mount(rootContainer: string | Element): void
  /** Unmount the application */
  unmount(): void
}

/**
 * Options accepted by `createApp()`.
 */
export interface CreateAppOptions {
  /** Whether to enable Vue Vapor Mode (default: true when available) */
  vapor?: boolean
  /** Application-level provide/inject values */
  provide?: Record<string | symbol, unknown>
}

/**
 * Options accepted by `createSSRApp()`.
 */
export interface CreateSSRAppOptions extends CreateAppOptions {
  /** Hydration strategy for server-rendered HTML */
  hydration?: 'full' | 'lazy' | 'none'
}

// ─── Application Factory Stubs (Phase 1) ─────────────────────────────────────

/**
 * Creates a new Taraxacum client-side application.
 *
 * @example
 * ```ts
 * import { createApp } from '@taraxacum-webinfra/core'
 * const app = createApp({ vapor: true })
 * app.mount('#app')
 * ```
 *
 * @remarks Full implementation in Phase 1.
 */
export function createApp(_options?: CreateAppOptions): TaraxacumApp {
  throw new Error('[taraxacum/core] createApp() is not yet implemented. See Phase 1 roadmap.')
}

/**
 * Creates a new Taraxacum SSR application.
 *
 * @example
 * ```ts
 * import { createSSRApp } from '@taraxacum-webinfra/core'
 * const app = createSSRApp({ hydration: 'full' })
 * ```
 *
 * @remarks Full implementation in Phase 4.
 */
export function createSSRApp(_options?: CreateSSRAppOptions): TaraxacumApp {
  throw new Error('[taraxacum/core] createSSRApp() is not yet implemented. See Phase 4 roadmap.')
}
