import { FormEvent, useMemo, useState } from 'react'
import { grade } from '../data/grade'
import { Sucesso } from '../components/Estado'

const MAX = 2000
const MIN = 10

type Estado = 'idle' | 'enviando' | 'ok' | 'erro'

export default function Sugestoes() {
  const [mensagem, setMensagem] = useState('')
  const [disciplina, setDisciplina] = useState('')
  const [contato, setContato] = useState('')
  const [site, setSite] = useState('')
  const [estado, setEstado] = useState<Estado>('idle')
  const [erro, setErro] = useState('')

  const disciplinas = useMemo(() => {
    const mapa = new Map<string, string>()
    for (const curso of Object.values(grade.cursos)) {
      for (const ano of curso) {
        for (const d of ano.disciplinas) if (!mapa.has(d.codigo)) mapa.set(d.codigo, d.nome)
      }
    }
    return [...mapa.entries()].sort((a, b) => a[0].localeCompare(b[0]))
  }, [])

  async function enviar(e: FormEvent) {
    e.preventDefault()
    const texto = mensagem.trim()
    if (texto.length < MIN) {
      setEstado('erro')
      setErro(`Escreva pelo menos ${MIN} caracteres.`)
      return
    }
    setEstado('enviando')
    setErro('')
    try {
      const res = await fetch('/api/sugestoes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mensagem: texto,
          disciplina: disciplina || undefined,
          contato: contato.trim() || undefined,
          site,
        }),
      })
      const dados: { ok?: boolean; erro?: string } = await res.json().catch(() => ({}))
      if (res.ok && dados.ok) {
        setEstado('ok')
        setMensagem('')
        setDisciplina('')
        setContato('')
      } else {
        setEstado('erro')
        setErro(dados.erro || 'Não foi possível enviar. Tente de novo.')
      }
    } catch {
      setEstado('erro')
      setErro('Falha de rede. Verifique sua conexão e tente de novo.')
    }
  }

  if (estado === 'ok') {
    return (
      <section className="section form-ok">
        <Sucesso
          titulo="Recebido!"
          acao={
            <button className="btn" onClick={() => setEstado('idle')}>
              Enviar outra
            </button>
          }
        >
          Valeu pela sugestão. Ela vai ser lida com carinho (e sem pressa).
        </Sucesso>
      </section>
    )
  }

  return (
    <>
      <div className="page-head">
        <h1>Fale com a gente</h1>
        <p className="muted">Correção de conteúdo, ideia de disciplina, reclamação construtiva: manda.</p>
      </div>

      <form className="form" onSubmit={enviar}>
        <label className="field">
          <span>Sua sugestão *</span>
          <textarea
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
            maxLength={MAX}
            rows={6}
            required
            placeholder="O que você acha que o site precisa?"
          />
          <span className="counter">
            {mensagem.length}/{MAX}
          </span>
        </label>

        <div className="form-row">
          <label className="field">
            <span>Disciplina (opcional)</span>
            <select value={disciplina} onChange={(e) => setDisciplina(e.target.value)}>
              <option value="">Nenhuma em específico</option>
              {disciplinas.map(([codigo, nome]) => (
                <option key={codigo} value={codigo}>
                  {codigo} · {nome}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Contato (opcional)</span>
            <input
              type="email"
              value={contato}
              onChange={(e) => setContato(e.target.value)}
              maxLength={200}
              autoComplete="email"
              placeholder="seu@email.com"
            />
          </label>
        </div>

        {/* honeypot: invisível para humanos, irresistível para bots */}
        <div className="hp" aria-hidden="true">
          <label>
            Não preencha
            <input tabIndex={-1} autoComplete="off" value={site} onChange={(e) => setSite(e.target.value)} />
          </label>
        </div>

        {estado === 'erro' && (
          <p className="form-erro" role="alert">
            {erro}
          </p>
        )}

        <div className="form-acoes">
          <button className="btn" type="submit" disabled={estado === 'enviando'}>
            {estado === 'enviando' ? 'Enviando…' : 'Enviar sugestão'}
          </button>
          <span className="muted small">Nada do que você escreve é executado: o texto é guardado como texto.</span>
        </div>
      </form>
    </>
  )
}
