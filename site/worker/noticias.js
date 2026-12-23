// Notícias de física na home (#86).
//
// O Worker agrega feeds RSS de fontes conhecidas, normaliza os itens e guarda
// o resultado na Cache API por alguns minutos. Assim a home não busca cada
// feed a cada visita, e uma fonte fora do ar não derruba as outras: cada feed
// é independente (Promise.allSettled).

export const FEEDS = [
  { nome: 'Physics World', url: 'https://physicsworld.com/feed/' },
  { nome: 'ScienceDaily', url: 'https://www.sciencedaily.com/rss/matter_energy/physics.xml' },
  { nome: 'Phys.org', url: 'https://phys.org/rss-feed/physics-news/' },
  // Quanta cobre várias áreas: só entram as entradas marcadas como Physics.
  { nome: 'Quanta Magazine', url: 'https://www.quantamagazine.org/feed/', categoria: 'Physics' },
]

export const MAX_NOTICIAS = 6
const JANELA_CACHE = 900 // 15 minutos
const TIMEOUT_FEED = 8000
const MAX_RESUMO = 180
const AGENTE = 'estudos-fisica (+https://phisics.peeoh.workers.dev)'

export async function responderNoticias(request, ctx) {
  if (request.method !== 'GET') {
    return json({ ok: false, erro: 'Método não permitido.' }, 405, { Allow: 'GET' })
  }

  const chave = new Request(new URL('/api/noticias', request.url))
  try {
    const emCache = await caches.default.match(chave)
    if (emCache) return emCache
  } catch {
    // Sem Cache API (ex.: ambiente sem cache): segue buscando as fontes.
  }

  const noticias = await coletarNoticias()
  if (noticias.length === 0) {
    return json({ ok: false, erro: 'Nenhuma fonte de notícias respondeu.' }, 502)
  }

  const resposta = json(
    { ok: true, atualizadoEm: new Date().toISOString(), noticias },
    200,
    { 'Cache-Control': `public, max-age=${JANELA_CACHE}` },
  )
  try {
    ctx?.waitUntil(caches.default.put(chave, resposta.clone()).catch(() => {}))
  } catch {
    // Sem cache: a resposta segue normalmente.
  }
  return resposta
}

// Busca todos os feeds em paralelo. Fonte que falha é ignorada; se todas
// falharem, devolve lista vazia (o chamador decide o status).
export async function coletarNoticias(buscar = fetch) {
  const resultados = await Promise.allSettled(
    FEEDS.map(async (fonte) => {
      const resposta = await buscar(fonte.url, {
        headers: { 'User-Agent': AGENTE, Accept: 'application/rss+xml, application/xml, text/xml' },
        signal: AbortSignal.timeout(TIMEOUT_FEED),
      })
      if (!resposta.ok) throw new Error(`${fonte.nome}: HTTP ${resposta.status}`)
      return parseFeed(await resposta.text(), fonte)
    }),
  )

  const todas = resultados.flatMap((r) => (r.status === 'fulfilled' ? r.value : []))
  return selecionarNoticias(todas)
}

// Mistura as fontes: ordena cada uma por data e pega uma de cada por vez,
// para uma fonte prolífica não ocupar todos os espaços.
export function selecionarNoticias(noticias, maximo = MAX_NOTICIAS) {
  const vistas = new Set()
  const porFonte = new Map()
  for (const noticia of noticias) {
    if (!noticia.titulo || !noticia.link || vistas.has(noticia.link)) continue
    vistas.add(noticia.link)
    if (!porFonte.has(noticia.fonte)) porFonte.set(noticia.fonte, [])
    porFonte.get(noticia.fonte).push(noticia)
  }

  for (const lista of porFonte.values()) {
    lista.sort((a, b) => (b.data ?? '').localeCompare(a.data ?? ''))
  }

  const escolhidas = []
  let restou = true
  while (escolhidas.length < maximo && restou) {
    restou = false
    for (const lista of porFonte.values()) {
      const noticia = lista.shift()
      if (!noticia) continue
      escolhidas.push(noticia)
      restou = true
      if (escolhidas.length === maximo) break
    }
  }
  return escolhidas
}

// Lê RSS 2.0 (<item>) e Atom (<entry>). Devolve só o que a home precisa:
// título, fonte, data (ISO ou null), resumo curto e link http(s).
export function parseFeed(xml, fonte) {
  const blocos = [...String(xml).matchAll(/<(item|entry)\b[^>]*>([\s\S]*?)<\/\1>/gi)]
  return blocos.flatMap(([, , bloco]) => {
    if (fonte.categoria && !temCategoria(bloco, fonte.categoria)) return []

    const titulo = textoLimpo(tag(bloco, 'title'))
    const link = linkDoBloco(bloco)
    if (!titulo || !link) return []

    return [
      {
        titulo,
        fonte: fonte.nome,
        data: dataDoBloco(bloco),
        resumo: resumir(tag(bloco, 'description') || tag(bloco, 'summary')),
        link,
      },
    ]
  })
}

function temCategoria(bloco, categoria) {
  const alvo = categoria.toLowerCase()
  return [...bloco.matchAll(/<category(?:\s[^>]*)?>([\s\S]*?)<\/category>/gi)].some(
    (m) => textoLimpo(m[1]).toLowerCase() === alvo,
  )
}

function linkDoBloco(bloco) {
  const simples = tag(bloco, 'link')
  if (simples) return urlSegura(simples)
  const atributo = bloco.match(/<link\b[^>]*\bhref=["']([^"']+)["']/i)
  return atributo ? urlSegura(atributo[1]) : ''
}

function urlSegura(texto) {
  try {
    const url = new URL(texto.trim())
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : ''
  } catch {
    return ''
  }
}

function dataDoBloco(bloco) {
  const bruto = tag(bloco, 'pubDate') || tag(bloco, 'published') || tag(bloco, 'updated')
  const data = new Date(textoLimpo(bruto))
  return Number.isNaN(data.getTime()) ? null : data.toISOString()
}

function tag(texto, nome) {
  const m = texto.match(new RegExp(`<${nome}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${nome}>`, 'i'))
  return m ? m[1] : ''
}

// CDATA -> HTML -> texto puro, com entidades resolvidas e espaços colapsados.
function textoLimpo(bruto) {
  let texto = String(bruto ?? '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
  texto = decodificarEntidades(texto).replace(/<[^>]*>/g, ' ')
  return texto
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,;:!?])/g, '$1')
    .trim()
}

const ENTIDADES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  ldquo: '“',
  rdquo: '”',
  lsquo: '‘',
  rsquo: '’',
  ndash: '–',
  mdash: '—',
  hellip: '…',
  middot: '·',
  deg: '°',
}

function decodificarEntidades(texto) {
  return texto.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (original, codigo) => {
    if (codigo[0] === '#') {
      const hexadecimal = codigo[1]?.toLowerCase() === 'x'
      const numero = parseInt(codigo.slice(hexadecimal ? 2 : 1), hexadecimal ? 16 : 10)
      if (!Number.isFinite(numero) || numero < 0 || numero > 0x10ffff) return original
      return String.fromCodePoint(numero)
    }
    return ENTIDADES[codigo.toLowerCase()] ?? original
  })
}

// Muitos feeds (WordPress) terminam a descrição com "The post … appeared
// first on …": é boilerplate do site, não resumo.
function resumir(bruto) {
  const texto = textoLimpo(bruto).replace(
    /\s*The post\b.*?\b(?:first appeared|appeared first) on\b.*$/i,
    '',
  )
  return truncar(texto)
}

function truncar(texto, maximo = MAX_RESUMO) {
  if (texto.length <= maximo) return texto
  const corte = texto.slice(0, maximo)
  const espaco = corte.lastIndexOf(' ')
  return `${(espaco > maximo * 0.6 ? corte.slice(0, espaco) : corte).trimEnd()}…`
}

function json(corpo, status = 200, headers = {}) {
  return new Response(JSON.stringify(corpo), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store',
      ...headers,
    },
  })
}
