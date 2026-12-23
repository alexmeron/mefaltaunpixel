import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), imagetools()],
  // Scan only the app entry; video/ and standalone/ hold unrelated harnesses
  optimizeDeps: { entries: ['index.html'] },
})
