import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    fs: {
      // Permite importar os markdown de ../docs durante o dev
      allow: ['..'],
    },
    proxy: {
      // `wrangler dev` roda a API em 8787 enquanto o Vite serve a SPA
      '/api': 'http://127.0.0.1:8787',
    },
  },
})
