import { FormEvent, useState } from 'react'
import { Sucesso } from '../components/Estado'

const MAX = 2000
const MIN = 10

type Estado = 'idle' | 'enviando' | 'ok' | 'erro'

const assuntos = [
  { valor: 'sugestao', rotulo: 'Sugestão' },
  { valor: 'correcao', rotulo: 'Correção de conteúdo' },
  { valor: 'outro', rotulo: 'Outro' },
]

export default function Contato() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [assunto, setAssunto] = useState('sugestao')
  const [mensagem, setMensagem] = useState('')
  const [site, setSite] = useState('')
  const [estado, setEstado] = useState<Estado>('idle')
  const [erro, setErro] = useState('')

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
      const res = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: nome.trim(),
          email: email.trim(),
          assunto,
          mensagem: texto,
          site,
        }),
      })
      const dados: { ok?: boolean; erro?: string } = await res.json().catch(() => ({}))
      if (res.ok && dados.ok) {
        setEstado('ok')
        setNome('')
        setEmail('')
        setAssunto('sugestao')
        setMensagem('')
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
          titulo="Mensagem recebida!"
          acao={
            <button className="btn" onClick={() => setEstado('idle')}>
              Enviar outra
            </button>
          }
        >
          A equipe vai ler e, se você deixou e-mail, pode responder por lá.
        </Sucesso>
      </section>
    )
  }

  return (
    <>
      <div className="page-head">
        <h1>Fale conosco</h1>
        <p className="muted">
          Dúvida, correção ou ideia: manda a mensagem. Ela chega na equipe do projeto.
        </p>
      </div>

      <form className="form" onSubmit={enviar}>
        <div className="form-row">
          <label className="field">
            <span>Nome *</span>
            <input
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              maxLength={80}
              required
              autoComplete="name"
              placeholder="Como quer ser chamado"
            />
          </label>
          <label className="field">
            <span>Seu e-mail *</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              maxLength={200}
              required
              autoComplete="email"
              placeholder="seu@email.com"
            />
          </label>
        </div>

        <label className="field">
          <span>Assunto *</span>
          <select value={assunto} onChange={(e) => setAssunto(e.target.value)}>
            {assuntos.map((a) => (
              <option key={a.valor} value={a.valor}>
                {a.rotulo}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Mensagem *</span>
          <textarea
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
            maxLength={MAX}
            rows={6}
            required
            placeholder="Escreva sua mensagem…"
          />
          <span className="counter">
            {mensagem.length}/{MAX}
          </span>
        </label>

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
            {estado === 'enviando' ? 'Enviando…' : 'Enviar mensagem'}
          </button>
          <span className="muted small">Seu e-mail só é usado para responder.</span>
        </div>
      </form>
    </>
  )
}
