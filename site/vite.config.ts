import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import pkg from './package.json'
import { glossario } from './src/data/glossario'

export default defineConfig({
  define: {
    // Versão exibida no rodapé; o deploy roda em GitHub Actions, onde GITHUB_SHA existe.
    __APP_VERSION__: JSON.stringify(pkg.version),
    __COMMIT_SHA__: JSON.stringify(process.env.GITHUB_SHA || 'dev'),
    // Contagem exibida na home sem levar o glossário para o bundle (#85).
    __GLOSSARIO_TOTAL__: JSON.stringify(glossario.length),
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      injectRegister: null,
      manifest: {
        name: 'estudos-física',
        short_name: 'estudos-física',
        description: 'Material de apoio para estudantes de Física da UEL.',
        lang: 'pt-BR',
        theme_color: '#3538a8',
        background_color: '#faf9f6',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,jpeg,webp,woff2}'],
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/api\//],
        clientsClaim: true,
        runtimeCaching: [
          {
            // Glossário é conteúdo estático: abre offline com a última resposta (#85).
            urlPattern: /\/api\/glossario(\?.*)?$/,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'api-glossario',
              expiration: { maxEntries: 1, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
          {
            // Demais chamadas de API nunca são cacheadas: sempre rede.
            urlPattern: /\/api\//,
            handler: 'NetworkOnly',
          },
        ],
      },
    }),
  ],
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
