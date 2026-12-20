// Valida todas as fórmulas das tábuas com o KaTeX (pega erro de sintaxe LaTeX).
import { readFileSync } from 'node:fs'
import katex from 'katex'

const src = readFileSync(new URL('../src/data/tabuas.ts', import.meta.url), 'utf8')
const formulas = [...src.matchAll(/tex`([^`]*)`/g)].map((m) => m[1])

let ruins = 0
for (const latex of formulas) {
  const html = katex.renderToString(latex, { throwOnError: false, displayMode: true })
  if (html.includes('katex-error')) {
    ruins++
    console.log('FALHOU:', latex)
  }
}
console.log(`${formulas.length} fórmulas verificadas, ${ruins} com erro.`)
process.exit(ruins === 0 ? 0 : 1)
