import { describe, expect, it } from 'vitest'
import { listaDoCapitulo, listaPorId, listas } from './listas'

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
})
