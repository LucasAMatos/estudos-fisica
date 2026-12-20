import { Link, useParams } from 'react-router-dom'
import { disciplinaPorCodigo } from '../data/grade'
import { referenciasDaDisciplina } from '../data/referencias'
import { Vazio } from '../components/Estado'

export default function Disciplina() {
  const { codigo } = useParams()
  const ocorrencias = codigo ? disciplinaPorCodigo(codigo) : []

  if (ocorrencias.length === 0) {
    return (
      <>
        <div className="page-head">
          <h1>Disciplina não encontrada</h1>
        </div>
        <Vazio
          titulo={codigo ? `Nada com o código ${codigo}.` : 'Código ausente na URL.'}
          acao={
            <Link to="/grade" className="btn btn-secundario">
              Ver a grade completa
            </Link>
          }
        />
      </>
    )
  }

  const { disciplina } = ocorrencias[0]
  const refs = referenciasDaDisciplina(disciplina.codigo)

  return (
    <>
      <p className="breadcrumb">
        <Link to="/grade">Grade</Link> / {disciplina.codigo}
      </p>
      <div className="page-head">
        <h1>{disciplina.nome}</h1>
        <div className="curso-meta">
          <span className="chip">{disciplina.codigo}</span>
          <span className="chip">{disciplina.ch} h</span>
          {disciplina.oferta && <span className="chip">{disciplina.oferta}</span>}
          {disciplina.prereq && (
            <span className="chip">
              Pré-requisito:{' '}
              {disciplina.prereqCodes?.length
                ? disciplina.prereqCodes.map((c, i) => (
                    <span key={c}>
                      {i > 0 && ', '}
                      <Link to={`/disciplina/${c}`}>{c}</Link>
                    </span>
                  ))
                : disciplina.prereq}
            </span>
          )}
        </div>
      </div>

      <p className="muted">
        Aparece em:{' '}
        {ocorrencias.map((o, i) => (
          <span key={`${o.curso}-${o.ano}`}>
            {i > 0 && ', '}
            {o.cursoNome} ({o.ano})
          </span>
        ))}
      </p>

      {disciplina.ementa && (
        <section className="section">
          <h2>Ementa oficial</h2>
          <p>{disciplina.ementa}</p>
          <p className="muted small">Fonte: Catálogo de Cursos da PROGRAD (UEL, 2025).</p>
        </section>
      )}

      {refs.length > 0 && (
        <section className="section">
          <h2>Referências sugeridas</h2>
          <p className="muted small">
            Curadoria nossa para estudar o conteúdo. Não é a bibliografia oficial da disciplina.
          </p>
          <ul className="refs">
            {refs.map((r) => (
              <li key={`${r.autores}-${r.titulo}`}>
                <strong>{r.autores}</strong>. {r.titulo}.
                {r.nota && <span className="muted"> {r.nota}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="section">
        <h2>Conteúdo</h2>
        <div className="em-construcao">
          <p>
            <strong>Em construção.</strong> Esta página vai seguir o template do projeto: o que é a
            disciplina, pré-requisitos de verdade, o que costuma cair, material, onde quebrar a cara e
            laboratório (quando houver).
          </p>
          <p className="muted">Tem algo para contribuir? Abra uma issue no GitHub.</p>
        </div>
      </section>
    </>
  )
}
