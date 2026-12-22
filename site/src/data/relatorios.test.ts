import { describe, expect, it } from 'vitest'
import { checklistRelatorio, criteriosAvaliacao, modelos, secoesRelatorio } from './relatorios'

describe('modelos de relatório', () => {
  it('tem seções com o que escrever e o que evitar', () => {
    expect(secoesRelatorio.length).toBeGreaterThan(5)
    for (const s of secoesRelatorio) {
      expect(s.titulo).toBeTruthy()
      expect(s.oQueEscrever).toBeTruthy()
      expect(s.evitar).toBeTruthy()
    }
  })

  it('tem modelos com id, arquivo e conteúdo', () => {
    expect(new Set(modelos.map((m) => m.id)).size).toBe(modelos.length)
    expect(new Set(modelos.map((m) => m.arquivo)).size).toBe(modelos.length)
    for (const m of modelos) expect(m.conteudo.length, m.id).toBeGreaterThan(100)
  })

  it('o modelo LaTeX tem pacotes, seções e ambientes fechados', () => {
    const tex = modelos.find((m) => m.id === 'latex')!.conteudo
    for (const pacote of ['amsmath', 'graphicx', 'booktabs', 'siunitx', 'hyperref', 'geometry']) {
      expect(tex, pacote).toMatch(
        new RegExp(`\\\\usepackage(\\[[^\\]]*\\])?\\{[^}]*\\b${pacote}\\b`),
      )
    }
    expect(tex).toContain('\\begin{document}')
    expect(tex).toContain('\\end{document}')
    for (const secao of [
      'Objetivo',
      'Introdução teórica',
      'Materiais e métodos',
      'Resultados',
      'Discussão',
      'Conclusão',
    ]) {
      expect(tex).toContain(`\\section{${secao}}`)
    }
    const ambientes = [...tex.matchAll(/\\begin\{(\w+)\}/g)].map((m) => m[1])
    for (const nome of new Set(ambientes)) {
      const abre = tex.match(new RegExp(`\\\\begin\\{${nome}\\}`, 'g')) ?? []
      const fecha = tex.match(new RegExp(`\\\\end\\{${nome}\\}`, 'g')) ?? []
      expect(abre.length, nome).toBe(fecha.length)
    }
  })

  it('o modelo Markdown tem as seções do guia', () => {
    const md = modelos.find((m) => m.id === 'markdown')!.conteudo
    for (const secao of [
      '## Objetivo',
      '## Materiais e métodos',
      '## Resultados',
      '## Discussão',
      '## Conclusão',
      '## Referências',
    ]) {
      expect(md).toContain(secao)
    }
  })

  it('o .bib tem entradas com chaves balanceadas', () => {
    const bib = modelos.find((m) => m.id === 'bibtex')!.conteudo
    expect((bib.match(/@\w+\{/g) ?? []).length).toBeGreaterThan(0)
    expect((bib.match(/\{/g) ?? []).length).toBe((bib.match(/\}/g) ?? []).length)
  })

  it('checklist e critérios de avaliação não estão vazios', () => {
    expect(checklistRelatorio.length).toBeGreaterThan(5)
    expect(new Set(checklistRelatorio).size).toBe(checklistRelatorio.length)
    expect(criteriosAvaliacao.length).toBeGreaterThan(3)
  })
})
