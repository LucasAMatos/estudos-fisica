// API do site. Hoje só o campo de sugestões.
// Regras de segurança: validação no servidor, prepared statements no D1,
// nunca ecoar o texto do usuário como HTML e honeypot contra bots.

const LIMITE_MENSAGEM = 2000
const MINIMO_MENSAGEM = 10
const MAX_CONTATO = 200
const MAX_REQUISICOES = 3
const JANELA_MINUTOS = 10
const MAX_CORPO = 10_000

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/api/sugestoes') {
      if (request.method !== 'POST') {
        return json({ ok: false, erro: 'Método não permitido.' }, 405, { Allow: 'POST' })
      }
      return criarSugestao(request, env)
    }
    return json({ ok: false, erro: 'Rota não encontrada.' }, 404)
  },
}

async function criarSugestao(request, env) {
  const contentType = request.headers.get('content-type') ?? ''
  if (!contentType.includes('application/json')) {
    return json({ ok: false, erro: 'Envie JSON.' }, 415)
  }

  const corpo = await request.text()
  if (corpo.length > MAX_CORPO) {
    return json({ ok: false, erro: 'Payload grande demais.' }, 413)
  }

  let dados
  try {
    dados = JSON.parse(corpo)
  } catch {
    return json({ ok: false, erro: 'JSON inválido.' }, 400)
  }
  if (typeof dados !== 'object' || dados === null) {
    return json({ ok: false, erro: 'JSON inválido.' }, 400)
  }

  // Honeypot: bots preenchem, humanos não veem. Responde ok sem gravar.
  if (typeof dados.site === 'string' && dados.site.trim() !== '') {
    return json({ ok: true }, 201)
  }

  const mensagem = typeof dados.mensagem === 'string' ? dados.mensagem.replace(/\u0000/g, '').trim() : ''
  if (mensagem.length < MINIMO_MENSAGEM || mensagem.length > LIMITE_MENSAGEM) {
    return json(
      { ok: false, erro: `A mensagem deve ter entre ${MINIMO_MENSAGEM} e ${LIMITE_MENSAGEM} caracteres.` },
      400,
    )
  }

  let disciplina = null
  if (dados.disciplina !== undefined && dados.disciplina !== null && dados.disciplina !== '') {
    if (typeof dados.disciplina !== 'string' || !/^2[A-Z]{2,4}\d{2,3}$/.test(dados.disciplina)) {
      return json({ ok: false, erro: 'Disciplina inválida.' }, 400)
    }
    disciplina = dados.disciplina
  }

  let contato = null
  if (dados.contato !== undefined && dados.contato !== null && String(dados.contato).trim() !== '') {
    contato = String(dados.contato).trim()
    if (contato.length > MAX_CONTATO || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contato)) {
      return json({ ok: false, erro: 'Contato inválido.' }, 400)
    }
  }

  const ip = request.headers.get('CF-Connecting-IP') ?? 'desconhecido'
  const ipHash = await sha256(ip)

  try {
    // Rate limit: prepared statement, nunca string concatenada.
    const { total } = await env.DB.prepare(
      `SELECT COUNT(*) AS total FROM sugestoes
       WHERE ip_hash = ?1 AND created_at >= datetime('now', ?2)`,
    )
      .bind(ipHash, `-${JANELA_MINUTOS} minutes`)
      .first()

    if (total >= MAX_REQUISICOES) {
      return json({ ok: false, erro: 'Muitas sugestões em pouco tempo. Tente de novo mais tarde.' }, 429)
    }

    await env.DB.prepare(
      'INSERT INTO sugestoes (mensagem, disciplina, contato, ip_hash) VALUES (?1, ?2, ?3, ?4)',
    )
      .bind(mensagem, disciplina, contato, ipHash)
      .run()

    return json({ ok: true }, 201)
  } catch (erro) {
    console.error('falha ao gravar sugestão', erro)
    return json({ ok: false, erro: 'Erro interno. Tente de novo.' }, 500)
  }
}

async function sha256(texto) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto))
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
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
