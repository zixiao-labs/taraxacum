import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['packages/*/src/**/*.{test,spec}.ts'],
    passWithNoTests: true,
    environment: 'node',
    globals: false,
    coverage: {
      provider: 'v8',
      include: ['packages/*/src/**/*.ts'],
      exclude: ['**/*.{test,spec}.ts', '**/*.d.ts'],
      reporter: ['text', 'json', 'html'],
    },
  },
})
