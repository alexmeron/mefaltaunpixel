import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

const src = resolve(__dirname, '../../src/magma/ui')

export default defineConfig({
  plugins: [react()],
  css: { modules: { generateScopedName: 'magma-[name]__[local]--[hash:base64:5]' } },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    sourcemap: true,
    lib: { entry: resolve(src, 'index.ts'), formats: ['es'], fileName: () => 'index.js', cssFileName: 'styles' },
    rollupOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^@base-ui\/react($|\/)/, /^motion($|\/)/, /^lucide-react($|\/)/],
    },
  },
})
