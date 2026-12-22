import { Link, useParams } from 'react-router-dom'
import { cursos, grade } from '../data/grade'
import { referenciasDaDisciplina, totalReferenciasUnicas } from '../data/referencias'
import { lerCurso, salvarCurso } from '../curso'

export default function Referencias() {
  const { curso } = useParams()
  // #55: lembra o curso escolhido na home/grade.
  const selecionado = cursos.find((c) => c.id === (curso ?? lerCurso()))

  return (
    <>
      <div className="page-head">
        <h1>Referências sugeridas</h1>
        <p className="muted">
          {totalReferenciasUnicas()} obras clássicas para estudar o conteúdo das disciplinas. São
          <strong> sugestões nossas</strong> — a bibliografia oficial de cada turma fica no Portal do
          Estudante.
        </p>
      </div>

      <div className="tabs">
        {cursos.map((c) => (
          <Link key={c.id} to={`/referencias/${c.id}`} className={`tab ${selecionado?.id === c.id ? 'active' : ''}`} aria-current={selecionado?.id === c.id ? 'page' : undefined} onClick={() => salvarCurso(c.id)}>
            {c.nome}
          </Link>
        ))}
      </div>

      {selecionado ? (
        grade.cursos[selecionado.id].map((ano) => (
          <section key={ano.ano} className="ano">
            <h2>{ano.ano}</h2>
            {ano.disciplinas.map((d) => {
              const refs = referenciasDaDisciplina(d.codigo)
              return (
                <details key={`${ano.ano}-${d.codigo}`} className="ref-group">
                  <summary>
                    <span className="code">{d.codigo}</span>
                    <span className="ref-nome">{d.nome}</span>
                    <span className="ref-count">{refs.length}</span>
                  </summary>
                  <ul className="refs">
                    {refs.map((r) => (
                      <li key={`${r.autores}-${r.titulo}`}>
                        <strong>{r.autores}</strong>. {r.titulo}.
                        {r.nota && <span className="muted"> {r.nota}</span>}
                      </li>
                    ))}
                  </ul>
                </details>
              )
            })}
          </section>
        ))
      ) : (
        <div className="cards">
          {cursos.map((c) => (
            <Link key={c.id} to={`/referencias/${c.id}`} className="card">
              <h3>{c.nome}</h3>
              <span className="card-cta">Ver referências →</span>
            </Link>
          ))}
        </div>
      )}
    </>
  )
}
