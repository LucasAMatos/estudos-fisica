import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  FEEDS,
  coletarNoticias,
  parseFeed,
  responderNoticias,
  selecionarNoticias,
} from './noticias.js'

const RSS = `<?xml version="1.0"?>
<rss version="2.0"><channel>
  <item>
    <title>Buracos negros &amp; cia</title>
    <link>https://exemplo.com/a</link>
    <description><![CDATA[<p>Um <strong>resumo</strong> com <a href="#">link</a>.</p>]]></description>
    <pubDate>Tue, 22 Dec 2026 12:00:03 +0000</pubDate>
  </item>
  <item>
    <title>Sem link</title>
    <description>nada</description>
  </item>
  <item>
    <title>Link inseguro</title>
    <link>javascript:alert(1)</link>
  </item>
  <item>
    <title>Primeiro?</title>
    <link>https://exemplo.com/antiga</link>
    <pubDate>Mon, 01 Dec 2025 00:00:00 +0000</pubDate>
  </item>
</channel></rss>`

const ATOM = `<?xml version="1.0"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <entry>
    <title>Átomo de Rydberg</title>
    <link rel="alternate" href="https://exemplo.org/atomo"/>
    <summary>Tamanho enorme.</summary>
    <published>2026-12-20T08:00:00Z</published>
    <category>Physics</category>
  </entry>
  <entry>
    <title>Dobramento de proteínas</title>
    <link href="https://exemplo.org/proteina"/>
    <summary>Biologia.</summary>
    <updated>2026-12-19T08:00:00Z</updated>
    <category>Biology</category>
  </entry>
</feed>`

describe('parseFeed', () => {
  it('lê RSS: título, link, resumo sem HTML e data ISO', () => {
    const noticias = parseFeed(RSS, { nome: 'Exemplo' })
    expect(noticias).toEqual([
      {
        titulo: 'Buracos negros & cia',
        fonte: 'Exemplo',
        data: '2026-12-22T12:00:03.000Z',
        resumo: 'Um resumo com link.',
        link: 'https://exemplo.com/a',
      },
      {
        titulo: 'Primeiro?',
        fonte: 'Exemplo',
        data: '2025-12-01T00:00:00.000Z',
        resumo: '',
        link: 'https://exemplo.com/antiga',
      },
    ])
  })

  it('descarta item sem link ou com link não http(s)', () => {
    const titulos = parseFeed(RSS, { nome: 'Exemplo' }).map((n) => n.titulo)
    expect(titulos).not.toContain('Sem link')
    expect(titulos).not.toContain('Link inseguro')
  })

  it('lê Atom e filtra por categoria quando a fonte pede', () => {
    expect(parseFeed(ATOM, { nome: 'Quanta' }).map((n) => n.titulo)).toEqual([
      'Átomo de Rydberg',
      'Dobramento de proteínas',
    ])
    expect(
      parseFeed(ATOM, { nome: 'Quanta', categoria: 'Physics' }).map((n) => n.titulo),
    ).toEqual(['Átomo de Rydberg'])
  })

  it('remove o rodapé automático do WordPress do resumo', () => {
    const xml = `<rss><item><title>T</title><link>https://a.b</link>
      <description><![CDATA[<p>Resumo de verdade.</p><p>The post <a href="https://a.b">T</a> appeared first on <a href="https://a.b">Site</a>.</p>]]></description>
      </item></rss>`
    expect(parseFeed(xml, { nome: 'F' })[0].resumo).toBe('Resumo de verdade.')
  })

  it('corta resumo comprido na palavra, com reticências', () => {
    const xml = `<rss><item><title>T</title><link>https://a.b</link>
      <description>${'palavra '.repeat(60)}</description></item></rss>`
    const [noticia] = parseFeed(xml, { nome: 'F' })
    expect(noticia.resumo.length).toBeLessThanOrEqual(181)
    expect(noticia.resumo.endsWith('…')).toBe(true)
    expect(noticia.resumo).not.toContain('  ')
  })

  it('devolve lista vazia para XML quebrado', () => {
    expect(parseFeed('não é xml', { nome: 'F' })).toEqual([])
  })
})

describe('selecionarNoticias', () => {
  const noticia = (fonte, n, data) => ({
    titulo: `${fonte} ${n}`,
    fonte,
    data,
    resumo: '',
    link: `https://exemplo.com/${fonte}/${n}`,
  })

  it('alterna as fontes e limita o total', () => {
    const escolhidas = selecionarNoticias(
      [
        noticia('A', 1, '2026-12-22T00:00:00.000Z'),
        noticia('A', 2, '2026-12-21T00:00:00.000Z'),
        noticia('A', 3, '2026-12-20T00:00:00.000Z'),
        noticia('B', 1, '2026-12-19T00:00:00.000Z'),
        noticia('B', 2, '2026-12-18T00:00:00.000Z'),
        noticia('C', 1, '2026-12-17T00:00:00.000Z'),
      ],
      4,
    )
    expect(escolhidas.map((n) => n.titulo)).toEqual(['A 1', 'B 1', 'C 1', 'A 2'])
  })

  it('remove links repetidos e itens sem título/link', () => {
    const escolhidas = selecionarNoticias([
      noticia('A', 1, null),
      noticia('A', 1, null),
      { ...noticia('A', 2, null), titulo: '' },
    ])
    expect(escolhidas).toHaveLength(1)
  })
})

describe('coletarNoticias', () => {
  it('ignora a fonte fora do ar e junta as demais', async () => {
    const buscar = vi.fn(async (url) => {
      if (url === FEEDS[0].url) return new Response(RSS, { status: 200 })
      if (url === FEEDS[1].url) return new Response('erro', { status: 500 })
      throw new Error('fora do ar')
    })
    const noticias = await coletarNoticias(buscar)
    expect(buscar).toHaveBeenCalledTimes(FEEDS.length)
    expect(noticias.length).toBeGreaterThan(0)
    expect(noticias.every((n) => n.fonte === FEEDS[0].nome)).toBe(true)
  })

  it('devolve lista vazia quando todas as fontes falham', async () => {
    await expect(coletarNoticias(vi.fn(() => Promise.reject(new Error('offline'))))).resolves.toEqual(
      [],
    )
  })
})

describe('GET /api/noticias', () => {
  const req = () => new Request('https://exemplo.test/api/noticias')

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  function cacheFake(emCache = undefined) {
    const put = vi.fn(async () => {})
    vi.stubGlobal('caches', { default: { match: vi.fn(async () => emCache), put } })
    return put
  }

  it('só aceita GET', async () => {
    const res = await responderNoticias(
      new Request('https://exemplo.test/api/noticias', { method: 'POST' }),
      {},
    )
    expect(res.status).toBe(405)
    expect(res.headers.get('allow')).toBe('GET')
  })

  it('serve direto do cache quando existe', async () => {
    const emCache = new Response(JSON.stringify({ ok: true, noticias: [] }), {
      headers: { 'Content-Type': 'application/json' },
    })
    cacheFake(emCache)
    const buscar = vi.fn()
    vi.stubGlobal('fetch', buscar)

    const res = await responderNoticias(req(), {})
    expect(await res.json()).toEqual({ ok: true, noticias: [] })
    expect(buscar).not.toHaveBeenCalled()
  })

  it('busca as fontes, responde com cache público e guarda no cache', async () => {
    // Links diferentes por fonte, senão a deduplicação junta todos.
    let chamada = 0
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(RSS.replaceAll('exemplo.com', `exemplo${chamada++}.com`), { status: 200 })),
    )
    const put = cacheFake()
    const waitUntil = vi.fn()

    const res = await responderNoticias(req(), { waitUntil })
    const body = await res.json()
    expect(res.status).toBe(200)
    expect(body.ok).toBe(true)
    expect(body.noticias.length).toBeGreaterThanOrEqual(3)
    expect(res.headers.get('cache-control')).toContain('max-age=900')
    expect(waitUntil).toHaveBeenCalled()
    await waitUntil.mock.calls[0][0]
    expect(put).toHaveBeenCalledTimes(1)
  })

  it('responde 502 quando nenhuma fonte responde', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('offline'))))
    cacheFake()

    const res = await responderNoticias(req(), {})
    expect(res.status).toBe(502)
    expect((await res.json()).ok).toBe(false)
  })
})
