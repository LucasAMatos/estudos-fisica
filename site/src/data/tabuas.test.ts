import { describe, expect, it } from 'vitest'
import katex from 'katex'
import { tabuas } from './tabuas'

describe('tábuas de cálculo', () => {
  const formulas = tabuas.flatMap((t) =>
    t.secoes.flatMap((s) => s.formulas.map((f) => ({ ...f, tabua: t.id }))),
  )

  it('todas as fórmulas compilam no KaTeX', () => {
    const comErro = formulas.filter((f) =>
      katex.renderToString(f.latex, { throwOnError: false, displayMode: true }).includes('katex-error'),
    )
    expect(comErro).toEqual([])
  })

  it('não repete a mesma fórmula dentro da mesma tábua', () => {
    for (const t of tabuas) {
      const todas = t.secoes.flatMap((s) => s.formulas.map((f) => f.latex))
      expect(new Set(todas).size, t.id).toBe(todas.length)
    }
  })

  it('toda fórmula tem nome e a tábua tem seções', () => {
    for (const f of formulas) expect(f.nome).toBeTruthy()
    for (const t of tabuas) expect(t.secoes.length).toBeGreaterThan(0)
  })
})
