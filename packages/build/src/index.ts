/**
 * @taraxacum-webinfra/build
 *
 * Vite 6 + Rolldown based build toolchain for Taraxacum applications.
 * Provides dev server, production build, and CLI tools.
 *
 * Phase 0: Interface contracts and skeleton exports.
 * Full implementation in Phase 5.
 */

import type { ServerOptions } from '@taraxacum-webinfra/server'

// ─── Public Type Contracts ────────────────────────────────────────────────────

/**
 * Development server options.
 */
export interface DevOptions {
  /** Port to listen on */
  port?: number
  /** Host to bind to */
  host?: string | boolean
  /** Enable HTTPS */
  https?: boolean
  /** Open browser on start */
  open?: boolean | string
}

/**
 * Production build options.
 */
export interface BuildOptions {
  /**
   * Output directory.
   * @default 'dist'
   */
  outDir?: string
  /**
   * Use Rolldown for production bundling.
   * @default true
   */
  rolldown?: boolean
  /** Enable source maps */
  sourcemap?: boolean | 'inline' | 'hidden'
  /** Minify output */
  minify?: boolean | 'esbuild' | 'terser'
  /** Server-side options forwarded to @taraxacum-webinfra/server */
  server?: ServerOptions
}

/**
 * Full Vite plugin config for Taraxacum integration.
 */
export interface TaraxacumVitePluginOptions {
  /** Dev server overrides */
  dev?: DevOptions
  /** Build overrides */
  build?: BuildOptions
}

// ─── Factory Stubs (Phase 5) ─────────────────────────────────────────────────

/**
 * Returns a Vite plugin configuration for Taraxacum.
 *
 * @example
 * ```ts
 * // vite.config.ts
 * import { createBuildConfig } from '@taraxacum-webinfra/build'
 * export default createBuildConfig()
 * ```
 *
 * @remarks Full implementation in Phase 5.
 */
export function createBuildConfig(_options?: TaraxacumVitePluginOptions): unknown {
  throw new Error(
    '[taraxacum/build] createBuildConfig() is not yet implemented. See Phase 5 roadmap.',
  )
}
