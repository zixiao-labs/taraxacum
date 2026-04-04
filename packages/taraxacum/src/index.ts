/**
 * taraxacum
 *
 * Top-level integration package. Re-exports the public API of all
 * @taraxacum-webinfra/* sub-packages for convenient single-package imports.
 *
 * Phase 0: Re-export surface.
 */

// Core
export {
  VERSION,
  createApp,
  createSSRApp,
  type TaraxacumApp,
  type TaraxacumPlugin,
  type CreateAppOptions,
  type CreateSSRAppOptions,
} from '@taraxacum-webinfra/core'

// Router
export {
  createRouter,
  type RouterOptions,
  type RouteRecord,
  type RouteMeta,
  type TaraxacumRouter,
} from '@taraxacum-webinfra/router'

// Store
export { defineStore, type Store, type StoreOptions } from '@taraxacum-webinfra/store'

// Server
export {
  createServer,
  type ServerOptions,
  type NitroOptions,
  type TaraxacumServer,
} from '@taraxacum-webinfra/server'

// Build
export {
  createBuildConfig,
  type BuildOptions,
  type DevOptions,
  type TaraxacumVitePluginOptions,
} from '@taraxacum-webinfra/build'
