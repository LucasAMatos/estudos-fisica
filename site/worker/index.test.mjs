import { describe, expect, it, vi } from 'vitest'
import worker from './index.js'

function mockDb({ total = 0, rows = [], changes = 1 } = {}) {
  const calls = []
  const stmt = {
    sql: '',
    args: [],
    bind(...args) {
      this.args = args
      return this
    },
    async first() {
      calls.push({ sql: this.sql, args: this.args })
      return { total }
    },
    async all() {
      calls.push({ sql: this.sql, args: this.args })
      return { results: rows }
    },
    async run() {
      calls.push({ sql: this.sql, args: this.args })
      return { meta: { changes } }
    },
  }
  return {
    calls,
    prepare(sql) {
      stmt.sql = sql
      return stmt
    },
  }
}

function makeEnv(extra = {}) {
  return { ADMIN_PASSWORD: 'segredo', DB: mockDb(), ...extra }
}

const req = (path, init) => new Request(`https://exemplo.test${path}`, init)
const auth = { Authorization: 'Bearer segredo' }
const jsonPost = (body) => ({
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})

async function call(request, env = makeEnv()) {
  const res = await worker.fetch(request, env)
  return { status: res.status, body: await res.json(), env }
}

describe('API de sugestões', () => {
  it('aceita sugestão válida', async () => {
    const { status } = await call(req('/api/sugestoes', jsonPost({ mensagem: 'Adicionar capítulo do Moysés' })))
    expect(status).toBe(201)
  })

  it('rejeita mensagem curta', async () => {
    const { status } = await call(req('/api/sugestoes', jsonPost({ mensagem: 'oi' })))
    expect(status).toBe(400)
  })

  it('rejeita JSON inválido', async () => {
    const { status } = await call(
      req('/api/sugestoes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{nope' }),
    )
    expect(status).toBe(400)
  })

  it('exige content-type JSON', async () => {
    const { status } = await call(req('/api/sugestoes', { method: 'POST', body: 'mensagem longa o suficiente' }))
    expect(status).toBe(415)
  })

  it('honeypot responde 201 mas não grava nada', async () => {
    const env = makeEnv()
    const { status } = await call(req('/api/sugestoes', jsonPost({ mensagem: 'spam de bot', site: 'http://x' })), env)
    expect(status).toBe(201)
    expect(env.DB.calls).toEqual([])
  })

    it('rejeita disciplina fora do formato', async () => {
    const { status } = await call(
      req('/api/sugestoes', jsonPost({ mensagem: 'teste de disciplina', disciplina: "XX; DROP TABLE" })),
    )
    expect(status).toBe(400)
  })

  it('rejeita contato que não é e-mail', async () => {
    const { status } = await call(req('/api/sugestoes', jsonPost({ mensagem: 'teste de contato', contato: 'nope' })))
    expect(status).toBe(400)
  })

  it('rate limit após 3 envios na janela', async () => {
    const { status } = await call(
      req('/api/sugestoes', jsonPost({ mensagem: 'mais uma sugestão válida' })),
      makeEnv({ DB: mockDb({ total: 3 }) }),
    )
    expect(status).toBe(429)
  })

  it('não permite método não suportado', async () => {
    const { status } = await call(req('/api/sugestoes', { method: 'PUT' }))
    expect(status).toBe(405)
  })
})

describe('moderação (autenticada)', () => {
  it('lista exige senha', async () => {
    expect((await call(req('/api/sugestoes'))).status).toBe(401)
  })

  it('senha errada dá 401', async () => {
    const { status } = await call(req('/api/sugestoes', { headers: { Authorization: 'Bearer errada' } }))
    expect(status).toBe(401)
  })

  it('senha certa lista sugestões', async () => {
    const rows = [{ id: 1, mensagem: 'x', status: 'nova' }]
    const { status, body } = await call(req('/api/sugestoes', { headers: auth }), makeEnv({ DB: mockDb({ rows }) }))
    expect(status).toBe(200)
    expect(body.sugestoes).toEqual(rows)
  })

  it('PATCH valida o status', async () => {
    const { status } = await call(
      req('/api/sugestoes/1', {
        method: 'PATCH',
        headers: { ...auth, 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'hackeada' }),
      }),
    )
    expect(status).toBe(400)
  })

  it('PATCH exige senha', async () => {
    const { status } = await call(
      req('/api/sugestoes/1', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'lida' }),
      }),
    )
    expect(status).toBe(401)
  })

  it('DELETE inexistente dá 404', async () => {
    const { status } = await call(req('/api/sugestoes/99', { method: 'DELETE', headers: auth }), makeEnv({ DB: mockDb({ changes: 0 }) }))
    expect(status).toBe(404)
  })
})

describe('API de contato', () => {
  const valido = {
    nome: 'Ana Souza',
    email: 'ana@exemplo.com',
    assunto: 'sugestao',
    mensagem: 'Queria um capítulo novo sobre óptica geométrica',
  }

  it('aceita mensagem válida e grava no D1', async () => {
    const env = makeEnv()
    const { status, body } = await call(req('/api/contato', jsonPost(valido)), env)
    expect(status).toBe(201)
    expect(body.ok).toBe(true)
    expect(env.DB.calls.some((c) => c.sql.includes('INSERT INTO contatos'))).toBe(true)
  })

  it('rejeita nome curto, e-mail inválido, assunto desconhecido e mensagem curta', async () => {
    expect((await call(req('/api/contato', jsonPost({ ...valido, nome: 'A' })))).status).toBe(400)
    expect((await call(req('/api/contato', jsonPost({ ...valido, email: 'nope' })))).status).toBe(400)
    expect((await call(req('/api/contato', jsonPost({ ...valido, assunto: 'spam' })))).status).toBe(400)
    expect((await call(req('/api/contato', jsonPost({ ...valido, mensagem: 'oi' })))).status).toBe(400)
  })

  it('honeypot responde 201 mas não grava', async () => {
    const env = makeEnv()
    const { status } = await call(req('/api/contato', jsonPost({ ...valido, site: 'http://x' })), env)
    expect(status).toBe(201)
    expect(env.DB.calls).toEqual([])
  })

  it('rate limit após 3 mensagens na janela', async () => {
    const { status } = await call(req('/api/contato', jsonPost(valido)), makeEnv({ DB: mockDb({ total: 3 }) }))
    expect(status).toBe(429)
  })

  it('não tenta enviar e-mail sem configuração', async () => {
    const spy = vi.fn()
    vi.stubGlobal('fetch', spy)
    try {
      const { status } = await call(req('/api/contato', jsonPost(valido)), makeEnv())
      expect(status).toBe(201)
      expect(spy).not.toHaveBeenCalled()
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it('envia e-mail pelo Resend quando configurado', async () => {
    const spy = vi.fn(async () => new Response('{}', { status: 200 }))
    vi.stubGlobal('fetch', spy)
    try {
      const { status } = await call(
        req('/api/contato', jsonPost(valido)),
        makeEnv({ RESEND_API_KEY: 'chave', CONTATO_EMAIL: 'equipe@exemplo.com' }),
      )
      expect(status).toBe(201)
      expect(spy).toHaveBeenCalledTimes(1)
      const [url, init] = spy.mock.calls[0]
      expect(url).toBe('https://api.resend.com/emails')
      const corpo = JSON.parse(init.body)
      expect(corpo.to).toEqual(['equipe@exemplo.com'])
      expect(corpo.reply_to).toBe('ana@exemplo.com')
      expect(corpo.text).toContain('óptica')
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it('não permite método não suportado', async () => {
    expect((await call(req('/api/contato', { method: 'GET' }))).status).toBe(405)
  })
})

describe('API de conteúdo', () => {
  it('serve o glossário com ETag e cache público', async () => {
    const res = await worker.fetch(req('/api/glossario'), makeEnv())
    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toContain('application/json')
    expect(res.headers.get('cache-control')).toContain('public')
    expect(res.headers.get('etag')).toMatch(/^".+"$/)
    const corpo = await res.json()
    expect(corpo.ok).toBe(true)
    expect(corpo.termos.length).toBeGreaterThan(0)
    expect(corpo.termos[0]).toMatchObject({
      id: expect.any(String),
      termo: expect.any(String),
      definicao: expect.any(String),
    })
  })

  it('responde 304 quando o If-None-Match bate', async () => {
    const primeira = await worker.fetch(req('/api/glossario'), makeEnv())
    const etag = primeira.headers.get('etag')
    const segunda = await worker.fetch(
      req('/api/glossario', { headers: { 'If-None-Match': etag } }),
      makeEnv(),
    )
    expect(segunda.status).toBe(304)
    expect(segunda.headers.get('etag')).toBe(etag)
    expect(await segunda.text()).toBe('')
  })

  it('responde 200 com ETag diferente', async () => {
    const res = await worker.fetch(
      req('/api/glossario', { headers: { 'If-None-Match': '"outro"' } }),
      makeEnv(),
    )
    expect(res.status).toBe(200)
  })

  it('não permite método não suportado', async () => {
    const res = await worker.fetch(req('/api/glossario', { method: 'POST' }), makeEnv())
    expect(res.status).toBe(405)
    expect(res.headers.get('allow')).toBe('GET')
  })
})
