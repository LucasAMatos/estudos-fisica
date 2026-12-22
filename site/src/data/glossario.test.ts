import { describe, expect, it } from 'vitest'
import katex from 'katex'
import { agruparPorLetra, filtrarTermos } from '../glossario'
import { glossario, idDoTermo, termoPorId } from './glossario'
import { disciplinaPorCodigo } from './grade'

describe('glossário', () => {
  it('tem ids únicos e derivados do termo', () => {
    const ids = glossario.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const t of glossario) expect(t.id, t.termo).toBe(idDoTermo(t.termo))
  })

  it('tem definição e área em todo termo', () => {
    for (const t of glossario) {
      expect(t.definicao.length, t.termo).toBeGreaterThan(20)
      expect(t.area, t.termo).toBeTruthy()
    }
  })

  it('só referencia termos existentes em verTambem', () => {
    for (const t of glossario) {
      for (const id of t.verTambem ?? []) {
        expect(termoPorId(id), `${t.termo} -> ${id}`).toBeDefined()
      }
    }
  })

  it('só referencia disciplinas existentes na grade', () => {
    for (const t of glossario) {
      for (const codigo of t.disciplinas ?? []) {
        expect(disciplinaPorCodigo(codigo).length, `${t.termo} -> ${codigo}`).toBeGreaterThan(0)
      }
    }
  })

  it('compila toda fórmula no KaTeX', () => {
    const comErro = glossario.filter(
      (t) => t.latex && katex.renderToString(t.latex, { throwOnError: false }).includes('katex-error'),
    )
    expect(comErro.map((t) => t.termo)).toEqual([])
  })

  it('agrupa por letra cobrindo todos os termos', () => {
    const grupos = agruparPorLetra(glossario)
    expect(grupos.flatMap((g) => g.termos)).toHaveLength(glossario.length)
    const letras = grupos.map((g) => g.letra)
    expect(letras).toEqual([...letras].sort((a, b) => a.localeCompare(b, 'pt-BR')))
    // A letra vem do termo de verdade, não tudo em "#".
    expect(letras).toContain('M')
    expect(letras).not.toEqual(['#'])
  })

  it('filtra por termo, definição, sinônimo e inglês', () => {
    expect(filtrarTermos('momento angular', glossario).map((t) => t.termo)).toContain('Momento angular')
    expect(filtrarTermos('quantidade de movimento', glossario).map((t) => t.termo)).toContain('Momento linear')
    expect(filtrarTermos('momentum', glossario).map((t) => t.termo)).toContain('Momento linear')
    expect(filtrarTermos('zzzznada', glossario)).toEqual([])
    expect(filtrarTermos('  ', glossario)).toHaveLength(glossario.length)
  })
})
