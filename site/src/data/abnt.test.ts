import { describe, expect, it } from 'vitest'
import { checklistAbnt, errosComuns, fontesAbnt, secoesAbnt } from './abnt'

describe('guia de ABNT', () => {
  it('tem seções com id único, norma e resumo', () => {
    const ids = secoesAbnt.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const s of secoesAbnt) {
      expect(s.norma, s.id).toMatch(/^NBR \d{4,5}$/)
      expect(s.resumo, s.id).toBeTruthy()
      expect((s.itens?.length ?? 0) + (s.exemplos?.length ?? 0), s.id).toBeGreaterThan(0)
    }
  })

  it('cobre as normas pedidas na issue', () => {
    const normas = secoesAbnt.map((s) => s.norma)
    for (const n of ['NBR 14724', 'NBR 10520', 'NBR 6023', 'NBR 6028', 'NBR 15287']) {
      expect(normas).toContain(n)
    }
  })

  it('tem exemplos copiáveis completos', () => {
    for (const s of secoesAbnt) {
      for (const ex of s.exemplos ?? []) {
        expect(ex.tipo, s.id).toBeTruthy()
        expect(ex.texto.length, `${s.id} · ${ex.tipo}`).toBeGreaterThan(15)
      }
    }
  })

  it('lista erros, checklist e fontes https', () => {
    expect(errosComuns.length).toBeGreaterThan(0)
    for (const e of errosComuns) {
      expect(e.erro).toBeTruthy()
      expect(e.certo).toBeTruthy()
    }
    expect(checklistAbnt.length).toBeGreaterThan(5)
    expect(new Set(checklistAbnt).size).toBe(checklistAbnt.length)
    for (const f of fontesAbnt) expect(f.url).toMatch(/^https:\/\//)
  })
})
