import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // "@/foo" means "src/foo". The matching TypeScript side is `paths` in
      // tsconfig.app.json; both must agree.
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
