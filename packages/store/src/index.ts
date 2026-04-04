/**
 * @taraxacum-webinfra/store
 *
 * Reactive state management for Taraxacum applications.
 * Deeply integrated with Alien Signals for optimal performance.
 *
 * Phase 0: Interface contracts and skeleton exports.
 * Full implementation in Phase 3.
 */

import type { TaraxacumApp, TaraxacumPlugin } from '@taraxacum-webinfra/core'

// ─── Public Type Contracts ────────────────────────────────────────────────────

/**
 * A store definition created by `defineStore()`.
 */
export interface Store<Id extends string, S> extends TaraxacumPlugin {
  /** The store's unique identifier */
  readonly $id: Id
  /** The reactive state returned by the setup function */
  readonly $state: S
  /** Reset the store to its initial state */
  $reset(): void
}

/**
 * Options for store plugin behavior.
 */
export interface StoreOptions {
  /**
   * Persist state to storage.
   * @default false
   */
  persist?: boolean | { storage?: 'localStorage' | 'sessionStorage'; key?: string }
}

// ─── Store Factory Stub (Phase 3) ────────────────────────────────────────────

/**
 * Defines a reactive store. Inspired by Pinia's setup store API.
 *
 * @example
 * ```ts
 * import { defineStore } from '@taraxacum-webinfra/store'
 * import { ref, computed } from 'vue'
 *
 * export const useCounterStore = defineStore('counter', () => {
 *   const count = ref(0)
 *   const doubleCount = computed(() => count.value * 2)
 *   function increment() { count.value++ }
 *   return { count, doubleCount, increment }
 * })
 * ```
 *
 * @remarks Full implementation in Phase 3.
 */
export function defineStore<Id extends string, S>(
  _id: Id,
  _setup: () => S,
  _options?: StoreOptions,
): () => Store<Id, S> {
  throw new Error('[taraxacum/store] defineStore() is not yet implemented. See Phase 3 roadmap.')
}

// Satisfy verbatimModuleSyntax
type _EnsureCoreImport = TaraxacumApp
export type { _EnsureCoreImport as _CoreApp }
