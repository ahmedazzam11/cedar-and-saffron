import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base keeps assets working on GitHub Pages project sites and local previews.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { host: '127.0.0.1', port: 5173 },
  build: { outDir: 'dist', sourcemap: false },
})
