/**
 * taraxacum
 *
 * Top-level integration package. Re-exports the public API of all
 * @taraxacum/* sub-packages for convenient single-package imports.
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
} from '@taraxacum/core'

// Router
export {
  createRouter,
  type RouterOptions,
  type RouteRecord,
  type RouteMeta,
  type TaraxacumRouter,
} from '@taraxacum/router'

// Store
export { defineStore, type Store, type StoreOptions } from '@taraxacum/store'

// Server
export {
  createServer,
  type ServerOptions,
  type NitroOptions,
  type TaraxacumServer,
} from '@taraxacum/server'

// Build
export {
  createBuildConfig,
  type BuildOptions,
  type DevOptions,
  type TaraxacumVitePluginOptions,
} from '@taraxacum/build'
