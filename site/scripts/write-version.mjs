// Escreve dist/version.json com a versão e o commit publicados.
// Usado pelo workflow de deploy para saber se o site no ar já está no HEAD
// e pela interface para mostrar a versão disponível no aviso de atualização.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const sha = process.env.GITHUB_SHA || 'dev'
const outDir = new URL('../dist/', import.meta.url)
mkdirSync(outDir, { recursive: true })
writeFileSync(
  new URL('version.json', outDir),
  JSON.stringify({ version: pkg.version, sha, builtAt: new Date().toISOString() }) + '\n',
)
console.log(`version.json gerado (${pkg.version}, ${sha}).`)
