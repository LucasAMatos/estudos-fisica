import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Termo } from '../data/glossario'

const termos: Termo[] = [{ id: 'vetor', termo: 'Vetor', definicao: 'x', area: 'Matemática' }]

function respostaOk() {
  return new Response(JSON.stringify({ ok: true, termos }), { status: 200 })
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.resetModules()
})

describe('cliente da API do glossário', () => {
  it('busca uma vez e compartilha o resultado', async () => {
    const fetchFake = vi.fn(() => Promise.resolve(respostaOk()))
    vi.stubGlobal('fetch', fetchFake)
    const { carregarGlossario } = await import('./glossario')

    const [a, b] = await Promise.all([carregarGlossario(), carregarGlossario()])
    expect(a).toEqual(termos)
    expect(b).toEqual(termos)
    await carregarGlossario()
    expect(fetchFake).toHaveBeenCalledTimes(1)
    expect(fetchFake).toHaveBeenCalledWith('/api/glossario')
  })

  it('não guarda erro: permite tentar de novo', async () => {
    const fetchFake = vi
      .fn()
      .mockResolvedValueOnce(new Response('erro', { status: 500 }))
      .mockResolvedValueOnce(respostaOk())
    vi.stubGlobal('fetch', fetchFake)
    const { carregarGlossario } = await import('./glossario')

    await expect(carregarGlossario()).rejects.toThrow('HTTP 500')
    await expect(carregarGlossario()).resolves.toEqual(termos)
    expect(fetchFake).toHaveBeenCalledTimes(2)
  })

  it('rejeita resposta fora do contrato', async () => {
    vi.stubGlobal('fetch', () =>
      Promise.resolve(new Response(JSON.stringify({ ok: false }), { status: 200 })),
    )
    const { carregarGlossario } = await import('./glossario')
    await expect(carregarGlossario()).rejects.toThrow('resposta inválida')
  })
})
