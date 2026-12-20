import { Link } from 'react-router-dom'
import { cursos, grade, totalDisciplinas } from '../data/grade'

export default function Home() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">UEL · Física</p>
        <h1>O curso de Física, do jeito que a gente precisava na primeira semana.</h1>
        <p className="lead">
          Grade completa, matérias organizadas e o que cai em cada disciplina. Direto de estudante para
          estudante, sem enrolação.
        </p>
        <p className="hero-actions">
          <Link to="/sugestoes" className="btn">Manda uma sugestão</Link>
        </p>
        <div className="stats">
          <div className="stat">
            <strong>{totalDisciplinas()}</strong>
            <span>disciplinas mapeadas</span>
          </div>
          <div className="stat">
            <strong>2</strong>
            <span>habilitações</span>
          </div>
          <div className="stat">
            <strong>2023</strong>
            <span>currículo vigente</span>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Comece pela grade</h2>
        <div className="cards">
          {cursos.map((c) => {
            const meta = grade.meta[c.id]
            return (
              <Link key={c.id} to={`/grade/${c.id}`} className="card">
                <h3>{c.nome}</h3>
                <p className="muted">
                  {meta.turno} · {meta.duracao} · {meta.carga}
                </p>
                <p>{meta.foco}</p>
                <span className="card-cta">Ver disciplinas →</span>
              </Link>
            )
          })}
          <Link to="/tom" className="card">
            <h3>Guia de tom</h3>
            <p>Como escrevemos: mentor informal, direto ao ponto e honesto sobre dificuldade.</p>
            <span className="card-cta">Ler o guia →</span>
          </Link>
          <Link to="/referencias" className="card">
            <h3>Referências</h3>
            <p>Os clássicos de cada disciplina: Halliday, Nussenzveig, Griffiths e companhia.</p>
            <span className="card-cta">Ver livros →</span>
          </Link>
        </div>
      </section>
    </>
  )
}
