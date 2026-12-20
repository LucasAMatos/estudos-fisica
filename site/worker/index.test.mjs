import { describe, expect, it } from 'vitest'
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
