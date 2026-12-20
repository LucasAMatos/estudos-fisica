import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { cursos, grade } from '../data/grade'

function baixar(nome: string, conteudo: string, tipo: string) {
  const blob = new Blob([conteudo], { type: tipo })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = nome
  a.click()
  URL.revokeObjectURL(url)
}

function slugAno(ano: string) {
  return ano.replace('º ano', 'ano').replace(/\s+/g, '')
}

export default function Grade() {
  const { curso } = useParams()
  const selecionado = cursos.find((c) => c.id === curso)
  const [anoExport, setAnoExport] = useState('todos')
  const [printAno, setPrintAno] = useState<string | null>(null)
  const [exportado, setExportado] = useState<string | null>(null)

  function avisar(msg: string) {
    setExportado(msg)
    window.setTimeout(() => setExportado(null), 2200)
  }

  if (!selecionado) {
    return (
      <>
        <div className="page-head">
          <h1>Grade curricular</h1>
          <p className="muted">Matrizes oficiais da UEL, currículo 2023.</p>
        </div>

        <div className="tabs">
          {cursos.map((c) => (
            <Link key={c.id} to={`/grade/${c.id}`} className="tab">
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
  const sel = selecionado
  const anosExport = anoExport === 'todos' ? anos : anos.filter((a) => a.ano === anoExport)
  const hoje = new Date().toLocaleDateString('pt-BR')

  function exportarCsv() {
    const linhas = [['codigo', 'nome', 'oferta', 'carga_horaria', 'pre_requisitos', 'ano']]
    for (const ano of anosExport) {
      for (const d of ano.disciplinas) {
        linhas.push([
          d.codigo,
          d.nome,
          d.oferta,
          String(d.ch),
          (d.prereqCodes ?? []).join('; ') || d.prereq || '',
          ano.ano,
        ])
      }
    }
    const csv = linhas
      .map((linha) =>
        linha
          .map((campo) => (/[;"\n]/.test(campo) ? `"${campo.replace(/"/g, '""')}"` : campo))
          .join(';'),
      )
      .join('\r\n')
    const sufixo = anoExport === 'todos' ? 'completa' : slugAno(anoExport)
    baixar(`grade-${sel.id}-${sufixo}.csv`, '\uFEFF' + csv, 'text/csv;charset=utf-8')
    avisar('CSV baixado.')
  }

  function exportarJson() {
    const dados = {
      curso: sel.id,
      nome: sel.nome,
      meta,
      anos: anosExport,
    }
    const sufixo = anoExport === 'todos' ? 'completa' : slugAno(anoExport)
    baixar(
      `grade-${sel.id}-${sufixo}.json`,
      JSON.stringify(dados, null, 2) + '\n',
      'application/json',
    )
    avisar('JSON baixado.')
  }

  function exportarPdf() {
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
          <span>Exportar</span>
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
          <button type="button" className="btn btn-secundario" onClick={exportarCsv}>
            CSV
          </button>
          <button type="button" className="btn btn-secundario" onClick={exportarJson}>
            JSON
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

      {anos.map((ano) => (
        <section key={ano.ano} className={`ano ${printAno && printAno !== ano.ano ? 'print-hide' : ''}`}>
          <h2>{ano.ano}</h2>
          <ul className="disciplinas">
            {ano.disciplinas.map((d) => (
              <li key={`${ano.ano}-${d.codigo}`}>
                <Link to={`/disciplina/${d.codigo}`} className="disciplina-row">
                  <span className="code">{d.codigo}</span>
                  <span className="nome">{d.nome}</span>
                  <span className="oferta">{d.oferta}</span>
                  <span className="ch">{d.ch} h</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div className="grade-print-footer">
        Fonte: PROGRAD/UEL · Catálogo de Cursos 2025 · estudos-física (MIT) · {hoje}
      </div>
    </>
  )
}
