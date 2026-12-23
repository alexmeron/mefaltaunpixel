import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  css: { modules: { classNameStrategy: 'non-scoped' } },
  test: {
    environment: 'jsdom',
    include: ['src/magma/ui/__tests__/**/*.test.{ts,tsx}', 'src/__tests__/**/*.test.{ts,tsx}', 'scripts/__tests__/**/*.test.mjs'],
    setupFiles: ['src/magma/ui/__tests__/setup.ts'],
    globals: false,
  },
})
