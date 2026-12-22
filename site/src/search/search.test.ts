import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import { glossario } from '../data/glossario'
import { buscar, indice, normalizar } from '../search'

// A busca carrega o glossário pela API de conteúdo (#85); nos testes, serve os dados locais.
beforeAll(() => {
  vi.stubGlobal('fetch', async () =>
    new Response(JSON.stringify({ ok: true, termos: glossario }), { status: 200 }),
  )
})

afterAll(() => {
  vi.unstubAllGlobals()
})

describe('busca global', () => {
  it('normaliza acentos e caixa', () => {
    expect(normalizar('Cálculo I')).toBe('calculo i')
  })

  it('monta o índice com todos os tipos de conteúdo', async () => {
    const tipos = new Set((await indice()).map((e) => e.tipo))
    expect(tipos).toEqual(
      new Set(['Disciplina', 'Curso', 'Tábua', 'Referência', 'Lista', 'Termo', 'Página']),
    )
  })

  it('acha disciplina pelo código', async () => {
    const r = await buscar('2FIS117')
    expect(r[0]).toMatchObject({ tipo: 'Disciplina', to: '/disciplina/2FIS117' })
  })

  it('acha fórmula pelo nome', async () => {
    const r = await buscar('gaussiana')
    expect(r[0]).toMatchObject({ tipo: 'Tábua', to: '/tabuas/integrais' })
  })

  it('acha livro pelo autor', async () => {
    const r = await buscar('halliday')
    const livros = r.filter((x) => x.tipo === 'Referência')
    expect(livros.length).toBeGreaterThan(0)
    expect(livros.every((x) => x.sub.includes('Halliday'))).toBe(true)
  })

  it('acha lista de exercícios pelo título', async () => {
    const r = await buscar('movimento em uma dimensão')
    expect(r[0]).toMatchObject({ tipo: 'Lista', to: '/exercicios/lista/halliday-cap2' })
  })

  it('acha termo do glossário servido pela API', async () => {
    const r = await buscar('momento angular')
    expect(r.some((x) => x.tipo === 'Termo' && x.to === '/?glossario=momento-angular')).toBe(true)
  })

  it('ignora busca com menos de 2 letras', async () => {
    expect(await buscar('a')).toEqual([])
    expect(await buscar('  ')).toEqual([])
  })

  it('não retorna nada para termo inexistente', async () => {
    expect(await buscar('zzzznada')).toEqual([])
  })
})
