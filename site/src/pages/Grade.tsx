import { Link, useParams } from 'react-router-dom'
import { cursos, grade } from '../data/grade'

export default function Grade() {
  const { curso } = useParams()
  const selecionado = cursos.find((c) => c.id === curso)

  return (
    <>
      <div className="page-head">
        <h1>Grade curricular</h1>
        <p className="muted">Matrizes oficiais da UEL, currículo 2023.</p>
      </div>

      <div className="tabs">
        {cursos.map((c) => (
          <Link key={c.id} to={`/grade/${c.id}`} className={`tab ${selecionado?.id === c.id ? 'active' : ''}`} aria-current={selecionado?.id === c.id ? 'page' : undefined}>
            {c.nome}
          </Link>
        ))}
      </div>

      {selecionado ? (
        <>
          <div className="curso-meta">
            <span className="chip">{grade.meta[selecionado.id].turno}</span>
            <span className="chip">{grade.meta[selecionado.id].duracao}</span>
            <span className="chip">{grade.meta[selecionado.id].carga}</span>
          </div>

          {grade.cursos[selecionado.id].map((ano) => (
            <section key={ano.ano} className="ano">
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
        </>
      ) : (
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
      )}
    </>
  )
}
