// Escreve dist/version.json com o commit publicado.
// Usado pelo workflow de deploy para saber se o site no ar já está no HEAD.
import { writeFileSync, mkdirSync } from 'node:fs'

const outDir = new URL('../dist/', import.meta.url)
mkdirSync(outDir, { recursive: true })
writeFileSync(
  new URL('version.json', outDir),
  JSON.stringify({ sha: process.env.GITHUB_SHA || 'dev', builtAt: new Date().toISOString() }) + '\n',
)
console.log(`version.json gerado (${process.env.GITHUB_SHA || 'dev'}).`)
