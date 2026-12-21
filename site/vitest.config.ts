import { defineConfig } from 'vitest/config'
import pkg from './package.json'

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __COMMIT_SHA__: JSON.stringify('dev'),
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.{ts,tsx}', 'worker/**/*.test.mjs'],
  },
})
