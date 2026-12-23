// API do site: sugestões (público: POST) e moderação (senha: GET/PATCH/DELETE).
// Regras de segurança: validação no servidor, prepared statements no D1,
// comparação de senha em tempo constante, nunca ecoar texto do usuário como HTML.
import { glossario } from '../src/data/glossario'
import { responderNoticias } from './noticias.js'

const LIMITE_MENSAGEM = 2000
const MINIMO_MENSAGEM = 10
const MAX_CONTATO = 200
const MAX_NOME = 80
const MAX_REQUISICOES = 3
const JANELA_MINUTOS = 10
const MAX_CORPO = 10_000
const STATUS_VALIDOS = ['nova', 'lida', 'resolvida', 'arquivada']
const ASSUNTOS_CONTATO = {
  sugestao: 'Sugestão',
  correcao: 'Correção de conteúdo',
  outro: 'Outro',
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)

    if (url.pathname === '/api/sugestoes') {
      if (request.method === 'POST') return criarSugestao(request, env)
      if (request.method === 'GET') return listarSugestoes(request, env)
      return json({ ok: false, erro: 'Método não permitido.' }, 405, { Allow: 'GET, POST' })
    }

    const item = url.pathname.match(/^\/api\/sugestoes\/(\d+)$/)
    if (item) {
      const id = Number(item[1])
      if (request.method === 'PATCH') return atualizarSugestao(request, env, id)
      if (request.method === 'DELETE') return removerSugestao(request, env, id)
      return json({ ok: false, erro: 'Método não permitido.' }, 405, { Allow: 'PATCH, DELETE' })
    }

    if (url.pathname === '/api/contato') {
      if (request.method === 'POST') return criarContato(request, env)
      return json({ ok: false, erro: 'Método não permitido.' }, 405, { Allow: 'POST' })
    }

    if (url.pathname === '/api/glossario') return responderGlossario(request)

    if (url.pathname === '/api/noticias') return responderNoticias(request, ctx)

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

async function criarContato(request, env) {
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

  const nome =
    typeof dados.nome === 'string' ? dados.nome.replace(/[\u0000\r\n]+/g, ' ').trim() : ''
  if (nome.length < 2 || nome.length > MAX_NOME) {
    return json({ ok: false, erro: `O nome deve ter entre 2 e ${MAX_NOME} caracteres.` }, 400)
  }

  const email = typeof dados.email === 'string' ? dados.email.trim() : ''
  if (email.length > MAX_CONTATO || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, erro: 'E-mail inválido.' }, 400)
  }

  const assunto = typeof dados.assunto === 'string' ? dados.assunto : ''
  if (!Object.hasOwn(ASSUNTOS_CONTATO, assunto)) {
    return json(
      { ok: false, erro: `Assunto deve ser um de: ${Object.keys(ASSUNTOS_CONTATO).join(', ')}.` },
      400,
    )
  }

  const mensagem =
    typeof dados.mensagem === 'string' ? dados.mensagem.replace(/\u0000/g, '').trim() : ''
  if (mensagem.length < MINIMO_MENSAGEM || mensagem.length > LIMITE_MENSAGEM) {
    return json(
      { ok: false, erro: `A mensagem deve ter entre ${MINIMO_MENSAGEM} e ${LIMITE_MENSAGEM} caracteres.` },
      400,
    )
  }

  const ip = request.headers.get('CF-Connecting-IP') ?? 'desconhecido'
  const ipHash = await sha256(ip)

  try {
    const { total } = await env.DB.prepare(
      `SELECT COUNT(*) AS total FROM contatos
       WHERE ip_hash = ?1 AND created_at >= datetime('now', ?2)`,
    )
      .bind(ipHash, `-${JANELA_MINUTOS} minutes`)
      .first()

    if (total >= MAX_REQUISICOES) {
      return json({ ok: false, erro: 'Muitas mensagens em pouco tempo. Tente de novo mais tarde.' }, 429)
    }

    let enviado = 0
    let aviso
    if (env.RESEND_API_KEY && env.CONTATO_EMAIL) {
      try {
        await enviarEmailContato(env, { nome, email, assunto, mensagem })
        enviado = 1
      } catch (erro) {
        // A mensagem fica guardada no D1 mesmo se o e-mail falhar.
        console.error('falha ao enviar e-mail de contato', erro)
        aviso = 'Mensagem recebida, mas o e-mail pode atrasar.'
      }
    }

    await env.DB.prepare(
      'INSERT INTO contatos (nome, email, assunto, mensagem, enviado, ip_hash) VALUES (?1, ?2, ?3, ?4, ?5, ?6)',
    )
      .bind(nome, email, assunto, mensagem, enviado, ipHash)
      .run()

    return json(aviso ? { ok: true, aviso } : { ok: true }, 201)
  } catch (erro) {
    console.error('falha ao registrar contato', erro)
    return json({ ok: false, erro: 'Erro interno. Tente de novo.' }, 500)
  }
}

// Envia pelo Resend (https://resend.com). As chaves ficam em secrets do Worker,
// nunca no repositório: npx wrangler secret put RESEND_API_KEY
async function enviarEmailContato(env, { nome, email, assunto, mensagem }) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.CONTATO_REMETENTE || 'estudos-física <onboarding@resend.dev>',
      to: [env.CONTATO_EMAIL],
      reply_to: email,
      subject: `[Contato] ${ASSUNTOS_CONTATO[assunto]} — ${nome}`,
      text: `Nome: ${nome}\nE-mail: ${email}\nAssunto: ${ASSUNTOS_CONTATO[assunto]}\n\n${mensagem}`,
    }),
  })
  if (!res.ok) throw new Error(`Resend respondeu ${res.status}`)
}

async function listarSugestoes(request, env) {
  if (!(await autorizado(request, env))) return naoAutorizado()

  try {
    const { results } = await env.DB.prepare(
      `SELECT id, mensagem, disciplina, contato, status, created_at
       FROM sugestoes ORDER BY id DESC LIMIT 200`,
    ).all()
    return json({ ok: true, sugestoes: results })
  } catch (erro) {
    console.error('falha ao listar sugestões', erro)
    return json({ ok: false, erro: 'Erro interno.' }, 500)
  }
}

async function atualizarSugestao(request, env, id) {
  if (!(await autorizado(request, env))) return naoAutorizado()

  const dados = await lerJson(request)
  if (!dados || !STATUS_VALIDOS.includes(dados.status)) {
    return json({ ok: false, erro: `Status deve ser um de: ${STATUS_VALIDOS.join(', ')}.` }, 400)
  }

  try {
    const r = await env.DB.prepare('UPDATE sugestoes SET status = ?1 WHERE id = ?2')
      .bind(dados.status, id)
      .run()
    if (r.meta.changes === 0) return json({ ok: false, erro: 'Sugestão não encontrada.' }, 404)
    return json({ ok: true })
  } catch (erro) {
    console.error('falha ao atualizar sugestão', erro)
    return json({ ok: false, erro: 'Erro interno.' }, 500)
  }
}

async function removerSugestao(request, env, id) {
  if (!(await autorizado(request, env))) return naoAutorizado()

  try {
    const r = await env.DB.prepare('DELETE FROM sugestoes WHERE id = ?1').bind(id).run()
    if (r.meta.changes === 0) return json({ ok: false, erro: 'Sugestão não encontrada.' }, 404)
    return json({ ok: true })
  } catch (erro) {
    console.error('falha ao remover sugestão', erro)
    return json({ ok: false, erro: 'Erro interno.' }, 500)
  }
}

async function autorizado(request, env) {
  const esperado = env.ADMIN_PASSWORD
  if (!esperado) return false
  const header = request.headers.get('authorization') ?? ''
  const m = header.match(/^Bearer (.+)$/)
  if (!m) return false
  return iguais(m[1], esperado)
}

// Compara em tempo constante: sempre percorre o hash inteiro.
async function iguais(a, b) {
  const [ha, hb] = await Promise.all([sha256(a), sha256(b)])
  let diff = 0
  for (let i = 0; i < ha.length; i++) diff |= ha.charCodeAt(i) ^ hb.charCodeAt(i)
  return diff === 0
}

async function sha256(texto) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto))
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

async function lerJson(request) {
  if (!(request.headers.get('content-type') ?? '').includes('application/json')) return null
  const corpo = await request.text()
  if (corpo.length > MAX_CORPO) return null
  try {
    const dados = JSON.parse(corpo)
    return typeof dados === 'object' && dados !== null ? dados : null
  } catch {
    return null
  }
}

function naoAutorizado() {
  return json({ ok: false, erro: 'Não autorizado.' }, 401, { 'WWW-Authenticate': 'Bearer' })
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

// Conteúdo estático (#85): sem banco, com cache HTTP validado por ETag.
const GLOSSARIO_JSON = JSON.stringify({ ok: true, termos: glossario })
const GLOSSARIO_ETAG = `"${hashFnv1a(GLOSSARIO_JSON)}"`
const GLOSSARIO_CACHE = 'public, max-age=3600'

function responderGlossario(request) {
  if (request.method !== 'GET') {
    return json({ ok: false, erro: 'Método não permitido.' }, 405, { Allow: 'GET' })
  }

  const headers = {
    ETag: GLOSSARIO_ETAG,
    'Cache-Control': GLOSSARIO_CACHE,
    'X-Content-Type-Options': 'nosniff',
  }

  const ifNoneMatch = request.headers.get('if-none-match')
  if (ifNoneMatch?.split(',').some((valor) => valor.trim() === GLOSSARIO_ETAG)) {
    return new Response(null, { status: 304, headers })
  }

  return new Response(GLOSSARIO_JSON, {
    headers: { ...headers, 'Content-Type': 'application/json; charset=utf-8' },
  })
}

// FNV-1a: ETag só precisa mudar quando o conteúdo muda; não é criptográfico.
function hashFnv1a(texto) {
  let h = 0x811c9dc5
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return (h >>> 0).toString(16)
}
