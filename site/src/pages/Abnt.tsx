import { useState } from 'react'
import LinkExterno from '../components/LinkExterno'
import Sumario from '../components/Sumario'
import {
  CHAVE_CHECKLIST_ABNT,
  checklistAbnt,
  errosComuns,
  fontesAbnt,
  secoesAbnt,
} from '../data/abnt'

export default function Abnt() {
  const [copiado, setCopiado] = useState<string | null>(null)
  const [marcados, setMarcados] = useState<Set<number>>(() => {
    try {
      const salvo = localStorage.getItem(CHAVE_CHECKLIST_ABNT)
      return new Set<number>(salvo ? JSON.parse(salvo) : [])
    } catch {
      return new Set()
    }
  })

  async function copiar(texto: string, chave: string) {
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(chave)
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
        localStorage.setItem(CHAVE_CHECKLIST_ABNT, JSON.stringify([...proximo]))
      } catch {
        // sem storage: o checklist vale só nesta visita
      }
      return proximo
    })
  }

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">Escrita acadêmica</p>
        <h1>Guia de ABNT</h1>
        <p className="lead">
          Citação, referências, formatação e o checklist do que os professores cobram nos relatórios,
          resenhas e no TCC.
        </p>
        <p className="muted small">
          Guia rápido — não substitui o manual da biblioteca. As normas são atualizadas e cada curso
          tem suas manias: confirme os detalhes no manual oficial.
        </p>
      </div>

      <Sumario />

      <nav className="abnt-indice" aria-label="Seções do guia">
        {secoesAbnt.map((s) => (
          <a key={s.id} href={`#${s.id}`}>
            {s.norma} · {s.titulo}
          </a>
        ))}
        <a href="#erros">Erros comuns</a>
        <a href="#checklist">Checklist</a>
        <a href="#fontes">Fontes</a>
      </nav>

      {secoesAbnt.map((s) => (
        <section key={s.id} id={s.id} className="abnt-secao">
          <h2>
            <span className="abnt-norma">{s.norma}</span> {s.titulo}
          </h2>
          <p className="muted">{s.resumo}</p>
          {s.itens && (
            <ul>
              {s.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {s.exemplos && (
            <div className="abnt-exemplos">
              {s.exemplos.map((ex, i) => {
                const chave = `${s.id}-${i}`
                return (
                  <div key={chave} className="abnt-exemplo">
                    <span className="abnt-tipo">{ex.tipo}</span>
                    <div className="abnt-texto">
                      <code>{ex.texto}</code>
                      <button
                        type="button"
                        className="btn btn-secundario abnt-copiar"
                        onClick={() => copiar(ex.texto, chave)}
                        aria-label={`Copiar exemplo de ${ex.tipo}`}
                      >
                        {copiado === chave ? 'copiado!' : 'copiar'}
                      </button>
                    </div>
                    {ex.dica && <p className="muted small">{ex.dica}</p>}
                  </div>
                )
              })}
            </div>
          )}
        </section>
      ))}

      <section id="erros" className="abnt-secao">
        <h2>Erros comuns</h2>
        <ul className="abnt-erros">
          {errosComuns.map((e) => (
            <li key={e.erro}>
              <span className="abnt-errado">✗ {e.erro}</span>
              <span className="abnt-certo">✓ {e.certo}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="checklist" className="abnt-secao">
        <h2>Checklist antes de entregar</h2>
        <p className="muted small">
          {marcados.size} de {checklistAbnt.length} conferidos · fica salvo neste navegador.
        </p>
        <ul className="abnt-checklist">
          {checklistAbnt.map((item, i) => (
            <li key={item}>
              <label>
                <input type="checkbox" checked={marcados.has(i)} onChange={() => alternar(i)} />
                <span>{item}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section id="fontes" className="abnt-secao">
        <h2>Fontes oficiais</h2>
        <ul className="abnt-fontes">
          {fontesAbnt.map((f) => (
            <li key={f.url}>
              <LinkExterno href={f.url}>{f.titulo}</LinkExterno>
              <span className="muted"> — {f.descricao}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
