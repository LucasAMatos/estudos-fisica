import { useState } from 'react'
import { Link } from 'react-router-dom'
import Sumario from '../components/Sumario'
import {
  CHAVE_CHECKLIST_RELATORIO,
  checklistRelatorio,
  criteriosAvaliacao,
  modelos,
  ModeloId,
  secoesRelatorio,
} from '../data/relatorios'

const TIPOS: Record<ModeloId, string> = {
  markdown: 'text/markdown',
  latex: 'application/x-tex',
  bibtex: 'text/plain',
}

function baixar(nome: string, conteudo: string, tipo: string) {
  const blob = new Blob([conteudo], { type: tipo })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = nome
  a.click()
  URL.revokeObjectURL(url)
}

export default function Relatorios() {
  const [modeloAtivo, setModeloAtivo] = useState<ModeloId>('markdown')
  const [copiado, setCopiado] = useState<string | null>(null)
  const [marcados, setMarcados] = useState<Set<number>>(() => {
    try {
      const salvo = localStorage.getItem(CHAVE_CHECKLIST_RELATORIO)
      return new Set<number>(salvo ? JSON.parse(salvo) : [])
    } catch {
      return new Set()
    }
  })

  const modelo = modelos.find((m) => m.id === modeloAtivo) ?? modelos[0]

  async function copiar() {
    try {
      await navigator.clipboard.writeText(modelo.conteudo)
      setCopiado(modelo.id)
      window.setTimeout(() => setCopiado(null), 1500)
    } catch {
      // sem clipboard (contexto inseguro): ignora
    }
  }

  function alternar(i: number) {
    setMarcados((atual) => {
      const proximo = new Set(atual)
      if (proximo.has(i)) proximo.delete(i)
      else proximo.add(i)
      try {
        localStorage.setItem(CHAVE_CHECKLIST_RELATORIO, JSON.stringify([...proximo]))
      } catch {
        // sem storage: o checklist vale só nesta visita
      }
      return proximo
    })
  }

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">Laboratório</p>
        <h1>Modelos de relatório</h1>
        <p className="lead">
          Estrutura, modelos prontos em Markdown e LaTeX e o checklist antes de entregar. As regras de
          formatação e referências estão no <Link to="/abnt">guia de ABNT</Link>.
        </p>
      </div>

      <Sumario />

      <section className="section">
        <h2>Estrutura do relatório</h2>
        <div className="relatorio-secoes">
          {secoesRelatorio.map((s) => (
            <article key={s.titulo} className="relatorio-secao">
              <h3>{s.titulo}</h3>
              <p>
                <strong>O que escrever.</strong> {s.oQueEscrever}
              </p>
              <p className="muted">
                <strong>Evite.</strong> {s.evitar}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="modelos">
        <h2>Modelos prontos</h2>
        <div className="tabs" role="group" aria-label="Modelos">
          {modelos.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`tab ${m.id === modelo.id ? 'active' : ''}`}
              aria-pressed={m.id === modelo.id}
              onClick={() => setModeloAtivo(m.id)}
            >
              {m.nome}
            </button>
          ))}
        </div>

        <p className="muted small">{modelo.descricao}</p>

        <div className="modelo-acoes">
          <button type="button" className="btn btn-secundario" onClick={copiar}>
            {copiado === modelo.id ? 'copiado!' : 'Copiar'}
          </button>
          <button
            type="button"
            className="btn btn-secundario"
            onClick={() => baixar(modelo.arquivo, modelo.conteudo, TIPOS[modelo.id])}
          >
            Baixar {modelo.arquivo}
          </button>
        </div>

        <pre className="modelo-codigo">
          <code>{modelo.conteudo}</code>
        </pre>

        {modelo.id === 'latex' && (
          <p className="muted small">
            No Overleaf: New Project → Upload Project com <code>relatorio.tex</code> (e a pasta{' '}
            <code>figuras/</code>) e compile com pdflatex. Localmente:{' '}
            <code>pdflatex relatorio.tex</code>.
          </p>
        )}
      </section>

      <section className="section">
        <h2>Checklist antes de entregar</h2>
        <p className="muted small">
          {marcados.size} de {checklistRelatorio.length} conferidos · fica salvo neste navegador.
        </p>
        <ul className="relatorios-checklist">
          {checklistRelatorio.map((item, i) => (
            <li key={item}>
              <label>
                <input type="checkbox" checked={marcados.has(i)} onChange={() => alternar(i)} />
                <span>{item}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>O que os professores costumam avaliar</h2>
        <ul>
          {criteriosAvaliacao.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>
    </>
  )
}
