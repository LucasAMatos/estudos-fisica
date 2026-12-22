import { describe, expect, it } from 'vitest'
import { buscar, indice, normalizar } from '../search'

describe('busca global', () => {
  it('normaliza acentos e caixa', () => {
    expect(normalizar('Cálculo I')).toBe('calculo i')
  })

  it('monta o índice com todos os tipos de conteúdo', () => {
    const tipos = new Set(indice().map((e) => e.tipo))
    expect(tipos).toEqual(
      new Set(['Disciplina', 'Curso', 'Tábua', 'Referência', 'Lista', 'Termo', 'Página']),
    )
  })

  it('acha disciplina pelo código', () => {
    const r = buscar('2FIS117')
    expect(r[0]).toMatchObject({ tipo: 'Disciplina', to: '/disciplina/2FIS117' })
  })

  it('acha fórmula pelo nome', () => {
    const r = buscar('gaussiana')
    expect(r[0]).toMatchObject({ tipo: 'Tábua', to: '/tabuas/integrais' })
  })

  it('acha livro pelo autor', () => {
    const r = buscar('halliday')
    const livros = r.filter((x) => x.tipo === 'Referência')
    expect(livros.length).toBeGreaterThan(0)
    expect(livros.every((x) => x.sub.includes('Halliday'))).toBe(true)
  })

  it('acha lista de exercícios pelo título', () => {
    const r = buscar('movimento em uma dimensão')
    expect(r[0]).toMatchObject({ tipo: 'Lista', to: '/exercicios/lista/halliday-cap2' })
  })

  it('ignora busca com menos de 2 letras', () => {
    expect(buscar('a')).toEqual([])
    expect(buscar('  ')).toEqual([])
  })

  it('não retorna nada para termo inexistente', () => {
    expect(buscar('zzzznada')).toEqual([])
  })
})
