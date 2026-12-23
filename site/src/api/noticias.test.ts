import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Noticia } from './noticias'

const noticias: Noticia[] = [
  {
    titulo: 'Uma notícia',
    fonte: 'Physics World',
    data: '2026-12-22T12:00:00.000Z',
    resumo: 'Resumo.',
    link: 'https://exemplo.com/a',
  },
]

function respostaOk() {
  return new Response(JSON.stringify({ ok: true, noticias }), { status: 200 })
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('cliente da API de notícias', () => {
  it('busca /api/noticias e devolve os itens', async () => {
    const fetchFake = vi.fn(() => Promise.resolve(respostaOk()))
    vi.stubGlobal('fetch', fetchFake)

    const { carregarNoticias } = await import('./noticias')
    await expect(carregarNoticias()).resolves.toEqual(noticias)
    expect(fetchFake).toHaveBeenCalledWith('/api/noticias')
  })

  it('rejeita erro HTTP', async () => {
    vi.stubGlobal('fetch', () => Promise.resolve(new Response('erro', { status: 502 })))
    const { carregarNoticias } = await import('./noticias')
    await expect(carregarNoticias()).rejects.toThrow('HTTP 502')
  })

  it('rejeita resposta fora do contrato', async () => {
    vi.stubGlobal('fetch', () =>
      Promise.resolve(new Response(JSON.stringify({ ok: false }), { status: 200 })),
    )
    const { carregarNoticias } = await import('./noticias')
    await expect(carregarNoticias()).rejects.toThrow('resposta inválida')
  })
})
