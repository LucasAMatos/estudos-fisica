import { defineConfig, devices } from '@playwright/test'

// Tablet genérico (iPad de 10" em retrato); a paisagem troca só o viewport.
const TABLET = {
  viewport: { width: 768, height: 1024 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
}

// Um IP por projeto: em produção cada estudante tem o seu, e o rate limit do
// Worker não confunde os projetos rodando em paralelo.
const ip = (endereco: string) => ({ extraHTTPHeaders: { 'CF-Connecting-IP': endereco } })

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://127.0.0.1:8787',
    trace: 'on-first-retry',
  },
  // Mesma suíte em telas diferentes, nas duas orientações: pega quebras de
  // layout que só aparecem em certa largura/altura. O IP é único por projeto
  // porque o Worker limita envios por IP (10 min) e os formulários rodam em
  // todos eles contra o mesmo servidor local.
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], ...ip('10.10.0.1') } },
    { name: 'tablet-retrato', use: { ...TABLET, ...ip('10.10.0.2') } },
    {
      name: 'tablet-paisagem',
      use: { ...TABLET, viewport: { width: 1024, height: 768 }, ...ip('10.10.0.3') },
    },
    { name: 'mobile-retrato', use: { ...devices['Pixel 5'], ...ip('10.10.0.4') } },
    {
      name: 'mobile-paisagem',
      use: { ...devices['Pixel 5'], viewport: { width: 851, height: 393 }, ...ip('10.10.0.5') },
    },
  ],
  webServer: {
    command: 'npm run e2e:server',
    url: 'http://127.0.0.1:8787',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})
