import { describe, expect, it } from 'vitest'
import {
  disciplinasDasListas,
  exercicioParaTex,
  filtrarListas,
  listaDoCapitulo,
  listaParaMarkdown,
  listaParaTex,
  listaPorId,
  listas,
  topicosDasListas,
} from './listas'
import { disciplinaPorCodigo } from './grade'
import { renderizarMath } from '../math'

describe('listas de exercícios', () => {
  it('toda lista tem exercícios numerados sem repetição', () => {
    for (const l of listas) {
      const numeros = l.exercicios.map((e) => e.numero)
      expect(l.exercicios.length, l.id).toBeGreaterThan(0)
      expect(new Set(numeros).size, l.id).toBe(numeros.length)
    }
  })

  it('todo exercício tem enunciado e resolução completa', () => {
    for (const l of listas) {
      for (const e of l.exercicios) {
        const onde = `${l.id} · exercício ${e.numero}`
        expect(e.titulo, onde).toBeTruthy()
        expect(e.enunciado, onde).toContain('<p>')
        expect(e.resolucao.estrategia, onde).toBeTruthy()
        expect(e.resolucao.passos.length, onde).toBeGreaterThan(0)
        expect(e.resolucao.resposta, onde).toBeTruthy()
      }
    }
  })

  it('toda figura aponta para a pasta pública de listas', () => {
    for (const l of listas) {
      for (const e of l.exercicios) {
        if (e.figura) expect(e.figura.src, `${l.id} · exercício ${e.numero}`).toMatch(/^\/listas\/figuras\//)
      }
    }
  })

  it('acha lista por id e por capítulo', () => {
    expect(listaPorId('halliday-cap2')?.capitulo).toBe(2)
    expect(listaPorId('nao-existe')).toBeUndefined()
    expect(listaDoCapitulo('halliday', 'v1', 2)?.id).toBe('halliday-cap2')
    expect(listaDoCapitulo('halliday', 'v1', 99)).toBeUndefined()
  })

  it('tem id único, tópicos, nível e disciplina válida', () => {
    expect(new Set(listas.map((l) => l.id)).size).toBe(listas.length)
    for (const l of listas) {
      expect(l.topicos.length, l.id).toBeGreaterThan(0)
      expect(['basico', 'medio', 'avancado'], l.id).toContain(l.nivel)
      expect(disciplinaPorCodigo(l.disciplina).length, `${l.id} -> ${l.disciplina}`).toBeGreaterThan(0)
    }
    expect(disciplinasDasListas().length).toBeGreaterThan(0)
    expect(topicosDasListas().length).toBeGreaterThan(0)
  })

  it('filtra por disciplina, tópico e busca', () => {
    expect(filtrarListas({ disciplina: '2MAT165' }).map((l) => l.id)).toEqual(['stewart-cap2'])
    const topico = topicosDasListas()[0]
    expect(filtrarListas({ topico }).every((l) => l.topicos.includes(topico))).toBe(true)
    expect(filtrarListas({ busca: 'limite por fatoração' }).map((l) => l.id)).toContain('stewart-cap2')
    expect(filtrarListas({ busca: 'zzzznada' })).toEqual([])
    expect(filtrarListas()).toHaveLength(listas.length)
  })

  it('filtra por nível e ordena', () => {
    expect(filtrarListas({ nivel: 'basico' }).every((l) => l.nivel === 'basico')).toBe(true)
    const porTitulo = filtrarListas({ ordem: 'titulo' }).map((l) => l.titulo)
    expect(porTitulo).toEqual([...porTitulo].sort((a, b) => a.localeCompare(b, 'pt-BR')))
    const porExercicios = filtrarListas({ ordem: 'exercicios' }).map((l) => l.exercicios.length)
    expect(porExercicios).toEqual([...porExercicios].sort((a, b) => b - a))
  })

  it('exporta um exercício isolado em LaTeX', () => {
    const ex = listas[0].exercicios[0]
    const tex = exercicioParaTex(ex)
    expect(tex).toContain(`\\section*{Exercício ${ex.numero}`)
    expect(tex).toContain('\\textbf{Resposta.}')
  })

  it('gera fonte .md e .tex com título, exercícios e respostas', () => {
    for (const l of listas) {
      const primeiro = l.exercicios[0].numero
      const md = listaParaMarkdown(l)
      expect(md, l.id).toContain(`# ${l.titulo}`)
      expect(md, l.id).toContain(`## Exercício ${primeiro}`)
      expect(md, l.id).toContain('**Resposta.**')
      const tex = listaParaTex(l)
      expect(tex, l.id).toContain('\\documentclass')
      expect(tex, l.id).toContain(`\\section*{Exercício ${primeiro}`)
      expect(tex, l.id).toContain('\\begin{document}')
    }
  })

  it('renderiza a matemática de todo conteúdo sem erro de KaTeX', () => {
    expect(renderizarMath('$x^2$')).toContain('katex')
    for (const l of listas) {
      for (const e of l.exercicios) {
        const trechos = [
          e.enunciado,
          e.resolucao.estrategia,
          ...e.resolucao.passos,
          e.resolucao.resposta,
          e.resolucao.atencao ?? '',
        ]
        for (const trecho of trechos) {
          expect(renderizarMath(trecho), `${l.id} · exercício ${e.numero}`).not.toContain('katex-error')
        }
      }
    }
  })
})
