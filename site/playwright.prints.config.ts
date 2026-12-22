import { defineConfig, devices } from '@playwright/test'

// Configuração só para gerar prints do site inteiro (não é o e2e normal).
// Uso: npm run prints
export default defineConfig({
  testDir: './e2e-prints',
  timeout: 180_000,
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:8787',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm run e2e:server',
    url: 'http://127.0.0.1:8787',
    reuseExistingServer: true,
    timeout: 120_000,
  },
})
