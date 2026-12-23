import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { cursos, grade, ofertaLabel, semestresDoCurso } from '../data/grade'
import { lerCurso, salvarCurso } from '../curso'

export default function Grade() {
  const { curso } = useParams()
  // #54/#55: sem curso na URL, usa o que o estudante respondeu na home.
  const selecionado = cursos.find((c) => c.id === (curso ?? lerCurso()))
  const [anoExport, setAnoExport] = useState('todos')
  const [printAno, setPrintAno] = useState<string | null>(null)
  const [exportado, setExportado] = useState<string | null>(null)

  function avisar(msg: string) {
    setExportado(msg)
    window.setTimeout(() => setExportado(null), 2200)
  }

  // #70: /grade/:curso troca de curso sem remontar o componente; zera a exportação.
  useEffect(() => {
    setAnoExport('todos')
    setPrintAno(null)
    setExportado(null)
  }, [curso])

  if (!selecionado) {
    return (
      <>
        <div className="page-head">
          <h1>Grade curricular</h1>
          <p className="muted">Matrizes oficiais da UEL, currículo 2023.</p>
        </div>

        <div className="tabs">
          {cursos.map((c) => (
            <Link key={c.id} to={`/grade/${c.id}`} className="tab" onClick={() => salvarCurso(c.id)}>
              {c.nome}
            </Link>
          ))}
        </div>

        <div className="cards">
          {cursos.map((c) => (
            <Link key={c.id} to={`/grade/${c.id}`} className="card">
              <h3>{c.nome}</h3>
              <p className="muted">
                {grade.meta[c.id].turno} · {grade.meta[c.id].duracao}
              </p>
              <span className="card-cta">Abrir grade →</span>
            </Link>
          ))}
        </div>
      </>
    )
  }

  const meta = grade.meta[selecionado.id]
  const anos = grade.cursos[selecionado.id]
  const colunasDoCurso = semestresDoCurso(selecionado.id)
  const hoje = new Date().toLocaleDateString('pt-BR')

  function exportarPdf() {
    if (anoExport !== 'todos' && !anos.some((a) => a.ano === anoExport)) {
      avisar('Nada para exportar neste curso.')
      return
    }
    setPrintAno(anoExport === 'todos' ? null : anoExport)
    window.setTimeout(() => {
      window.print()
      setPrintAno(null)
      avisar('Se o diálogo abriu, escolha "Salvar como PDF".')
    }, 120)
  }

  return (
    <>
      <div className="page-head">
        <h1>Grade curricular</h1>
        <p className="muted">Matrizes oficiais da UEL, currículo 2023.</p>
      </div>

      <div className="tabs">
        {cursos.map((c) => (
          <Link
            key={c.id}
            to={`/grade/${c.id}`}
            className={`tab ${selecionado?.id === c.id ? 'active' : ''}`}
            aria-current={selecionado?.id === c.id ? 'page' : undefined}
            onClick={() => salvarCurso(c.id)}
          >
            {c.nome}
          </Link>
        ))}
      </div>

      <div className="curso-meta grade-meta">
        <span className="chip">{meta.turno}</span>
        <span className="chip">{meta.duracao}</span>
        <span className="chip">{meta.carga}</span>
      </div>

      <div className="grade-export">
        <label className="field field-inline">
          <span>Ano para exportar</span>
          <select value={anoExport} onChange={(e) => setAnoExport(e.target.value)}>
            <option value="todos">Grade completa</option>
            {anos.map((a) => (
              <option key={a.ano} value={a.ano}>
                {a.ano}
              </option>
            ))}
          </select>
        </label>
        <div className="grade-export-botoes">
          <button type="button" className="btn btn-secundario" onClick={exportarPdf}>
            PDF
          </button>
        </div>
        <span className="muted small" role="status">
          {exportado}
        </span>
      </div>

      <div className="grade-print-header">
        <h1>
          Grade curricular · {selecionado.nome}
          {printAno ? ` · ${printAno}` : ''}
        </h1>
        <p>
          {meta.turno} · {meta.duracao} · {meta.carga}
        </p>
        <p>estudos-física · phisics.peeoh.workers.dev · gerado em {hoje}</p>
      </div>

      {anos.map((ano) => {
        const colunas = colunasDoCurso.filter((c) => c.ano === ano.ano)
        const anuais = colunas.find((c) => c.oferta === 'A')?.disciplinas ?? []
        return (
          <section key={ano.ano} className={`ano ${printAno && printAno !== ano.ano ? 'print-hide' : ''}`}>
            <h2>{ano.ano}</h2>
            <div className="grade-semestres">
              {['1S', '2S'].map((oferta) => {
                const disciplinas = colunas.find((c) => c.oferta === oferta)?.disciplinas ?? []
                return (
                  <div className="grade-semestre" key={oferta}>
                    <h3>{ofertaLabel(oferta)}</h3>
                    {disciplinas.length ? (
                      <ul className="disciplinas">
                        {disciplinas.map((d) => (
                          <li key={d.codigo}>
                            <Link to={`/disciplina/${d.codigo}`} className="disciplina-row compacta">
                              <span className="code">{d.codigo}</span>
                              <span className="nome">{d.nome}</span>
                              <span className="ch">{d.ch} h</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="muted small grade-vazio">Nada neste semestre.</p>
                    )}
                  </div>
                )
              })}
            </div>
            {anuais.length > 0 && (
              <div className="grade-anuais">
                <h3>Disciplinas anuais</h3>
                <table>
                  <thead>
                    <tr>
                      <th>Código</th>
                      <th>Disciplina</th>
                      <th>CH</th>
                    </tr>
                  </thead>
                  <tbody>
                    {anuais.map((d) => (
                      <tr key={d.codigo}>
                        <td className="code">
                          <Link to={`/disciplina/${d.codigo}`}>{d.codigo}</Link>
                        </td>
                        <td>{d.nome}</td>
                        <td>{d.ch} h</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )
      })}

      <div className="grade-print-footer">
        Fonte: PROGRAD/UEL · Catálogo de Cursos 2025 · estudos-física (MIT) · {hoje}
      </div>
    </>
  )
}
