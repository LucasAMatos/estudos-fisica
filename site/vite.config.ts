import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    fs: {
      // Permite importar os markdown de ../docs durante o dev
      allow: ['..'],
    },
  },
})
