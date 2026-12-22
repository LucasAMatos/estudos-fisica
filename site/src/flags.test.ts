import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { flags, flagsDaBusca } from './flags'

const SRC = fileURLToPath(new URL('.', import.meta.url))
const FLAG_LOCAL = /^(?:export )?const \w+ = (?:true|false)\b/m

function fontes(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entrada) => {
    const caminho = join(dir, entrada.name)
    if (entrada.isDirectory()) return fontes(caminho)
    if (!/\.tsx?$/.test(entrada.name)) return []
    if (entrada.name === 'flags.ts' || entrada.name.includes('.test.')) return []
    return [caminho]
  })
}

describe('flags', () => {
  it('começa com os padrões do site', () => {
    expect(flags.copiarLatex).toBe(false)
  })

  it('só aceita override quando permitido', () => {
    expect(flagsDaBusca('?flag=copiarLatex', false)).toEqual({})
    expect(flagsDaBusca('?flag=copiarLatex', true)).toEqual({ copiarLatex: true })
  })

  it('lê várias flags e ignora desconhecidas', () => {
    expect(flagsDaBusca('?flag=outra,copiarLatex,outra', true)).toEqual({ copiarLatex: true })
  })

  it('não deixa flag declarada fora do módulo', () => {
    const infratores = fontes(SRC).filter((arquivo) => FLAG_LOCAL.test(readFileSync(arquivo, 'utf8')))
    expect(infratores).toEqual([])
  })
})
