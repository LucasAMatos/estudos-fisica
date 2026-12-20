import { FormEvent, useEffect, useMemo, useState } from 'react'
import { Erro, Vazio } from '../components/Estado'

interface Sugestao {
  id: number
  mensagem: string
  disciplina: string | null
  contato: string | null
  status: string
  created_at: string
}

const FILTROS = ['todas', 'nova', 'lida', 'resolvida', 'arquivada'] as const
const CHAVE_SENHA = 'estudos-fisica-admin'

function formatarData(s: string) {
  const d = new Date(s.replace(' ', 'T') + 'Z')
  return Number.isNaN(d.getTime()) ? s : d.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })
}

export default function Admin() {
  const [senha, setSenha] = useState(() => sessionStorage.getItem(CHAVE_SENHA) ?? '')
  const [autenticado, setAutenticado] = useState(false)
  const [sugestoes, setSugestoes] = useState<Sugestao[]>([])
  const [filtro, setFiltro] = useState<(typeof FILTROS)[number]>('todas')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  async function carregar(s: string = senha) {
    setCarregando(true)
    setErro('')
    try {
      const res = await fetch('/api/sugestoes', { headers: { Authorization: `Bearer ${s}` } })
      if (res.status === 401) {
        sessionStorage.removeItem(CHAVE_SENHA)
        setAutenticado(false)
        setErro('Senha incorreta.')
        return
      }
      const dados: { ok?: boolean; sugestoes?: Sugestao[]; erro?: string } = await res.json().catch(() => ({}))
      if (res.ok && dados.ok) {
        setSugestoes(dados.sugestoes ?? [])
        setAutenticado(true)
        sessionStorage.setItem(CHAVE_SENHA, s)
      } else {
        setErro(dados.erro || 'Erro ao carregar.')
      }
    } catch {
      setErro('Falha de rede.')
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    if (senha) carregar(senha)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function entrar(e: FormEvent) {
    e.preventDefault()
    carregar()
  }

  async function mudarStatus(id: number, status: string) {
    const res = await fetch(`/api/sugestoes/${id}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${senha}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    if (res.ok) setSugestoes((lista) => lista.map((x) => (x.id === id ? { ...x, status } : x)))
    else setErro('Não foi possível atualizar.')
  }

  async function remover(id: number) {
    if (!window.confirm('Excluir essa sugestão? Não tem volta.')) return
    const res = await fetch(`/api/sugestoes/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${senha}` },
    })
    if (res.ok) setSugestoes((lista) => lista.filter((x) => x.id !== id))
    else setErro('Não foi possível excluir.')
  }

  function sair() {
    sessionStorage.removeItem(CHAVE_SENHA)
    setSenha('')
    setAutenticado(false)
    setSugestoes([])
  }

  const contagem = useMemo(() => {
    const c: Record<string, number> = { todas: sugestoes.length }
    for (const s of sugestoes) c[s.status] = (c[s.status] ?? 0) + 1
    return c
  }, [sugestoes])

  if (!autenticado) {
    return (
      <>
        <div className="page-head">
          <h1>Moderação</h1>
          <p className="muted">Área restrita: sugestões enviadas pelo site.</p>
        </div>
        <form className="form" onSubmit={entrar}>
          <label className="field">
            <span>Senha</span>
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          {erro && <p className="form-erro" role="alert">{erro}</p>}
          <button className="btn" type="submit" disabled={carregando}>
            {carregando ? 'Entrando…' : 'Entrar'}
          </button>
        </form>
      </>
    )
  }

  const visiveis = filtro === 'todas' ? sugestoes : sugestoes.filter((s) => s.status === filtro)

  return (
    <>
      <div className="page-head admin-head">
        <div>
          <h1>Moderação</h1>
          <p className="muted">{sugestoes.length} sugestões recebidas.</p>
        </div>
        <button className="btn btn-secundario" onClick={sair}>Sair</button>
      </div>

      <div className="tabs">
        {FILTROS.map((f) => (
          <button key={f} className={`tab ${filtro === f ? 'active' : ''}`} onClick={() => setFiltro(f)}>
            {f} ({contagem[f] ?? 0})
          </button>
        ))}
      </div>

      {erro && <Erro mensagem={erro} onRetry={() => carregar()} />}

      {visiveis.length === 0 ? (
        <Vazio titulo="Nada aqui.">Nenhuma sugestão com esse filtro.</Vazio>
      ) : (
        <ul className="admin-lista">
          {visiveis.map((s) => (
            <li key={s.id} className="admin-card">
              <header>
                <span className={`status status-${s.status}`}>{s.status}</span>
                <span className="muted small">#{s.id} · {formatarData(s.created_at)}</span>
                {s.disciplina && <span className="chip">{s.disciplina}</span>}
              </header>
              <p className="admin-mensagem">{s.mensagem}</p>
              <footer>
                {s.contato && <a href={`mailto:${s.contato}`}>{s.contato}</a>}
                <span className="admin-acoes">
                  {s.status !== 'lida' && <button onClick={() => mudarStatus(s.id, 'lida')}>Lida</button>}
                  {s.status !== 'resolvida' && <button onClick={() => mudarStatus(s.id, 'resolvida')}>Resolvida</button>}
                  {s.status !== 'arquivada' && <button onClick={() => mudarStatus(s.id, 'arquivada')}>Arquivar</button>}
                  <button className="perigo" onClick={() => remover(s.id)}>Excluir</button>
                </span>
              </footer>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
