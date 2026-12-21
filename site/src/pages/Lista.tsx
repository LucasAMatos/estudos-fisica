import { Link, useParams } from 'react-router-dom'
import { listaPorId } from '../data/listas'
import { disciplinaPorCodigo } from '../data/grade'
import { Vazio } from '../components/Estado'

const nomeDoLivro: Record<string, string> = { halliday: 'Halliday', stewart: 'Stewart' }

export default function Lista() {
  const { lista: listaId } = useParams()
  const lista = listaPorId(listaId)

  if (!lista) {
    return (
      <Vazio
        titulo="Lista não encontrada"
        acao={
          <Link to="/exercicios" className="btn">
            Ver exercícios dos livros
          </Link>
        }
      >
        Essa lista pode ter mudado de endereço.
      </Vazio>
    )
  }

  const [ocorrencia] = disciplinaPorCodigo(lista.disciplina)

  return (
    <article className="lista">
      <p className="breadcrumb">
        <Link to="/exercicios">Exercícios</Link> /{' '}
        <Link to={`/exercicios/${lista.livroId}`}>{nomeDoLivro[lista.livroId] ?? lista.livroId}</Link> / Cap.{' '}
        {lista.capitulo}
      </p>

      <header className="lista-cabecalho">
        <p className="eyebrow">
          Física Geral I · {lista.disciplina} · Lista de exercícios
        </p>
        <h1>{lista.titulo}</h1>
        <p className="lead">{lista.subtitulo}</p>
        <p className="lista-fonte" dangerouslySetInnerHTML={{ __html: lista.fonte }} />
        <div className="curso-meta lista-ferramentas">
          <span className="chip">{lista.exercicios.length} exercícios</span>
          {ocorrencia && (
            <Link className="chip chip-link" to={`/disciplina/${lista.disciplina}`}>
              {ocorrencia.disciplina.nome}
            </Link>
          )}
          <button type="button" className="btn btn-secundario lista-print" onClick={() => window.print()}>
            Imprimir / PDF
          </button>
        </div>
      </header>

      <section className="lista-orientacoes" aria-labelledby="titulo-orientacoes">
        <h2 id="titulo-orientacoes">Orientações</h2>
        <ul>
          {lista.orientacoes.map((o, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: o }} />
          ))}
        </ul>
      </section>

      <p className="lista-aviso muted small">
        As resoluções ficam escondidas atrás de <strong>“Como resolver”</strong> — tente responder antes
        de abrir. Para levar as resoluções no PDF, abra os painéis antes de imprimir.
      </p>

      <nav className="lista-indice" aria-label="Exercícios desta lista">
        <h2>Índice</h2>
        <ul>
          {lista.exercicios.map((ex) => (
            <li key={ex.numero}>
              <a href={`#ex${ex.numero}`}>
                <span className="n">{ex.numero}.</span> {ex.titulo}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {lista.exercicios.map((ex) => (
        <article key={ex.numero} id={`ex${ex.numero}`} className="ex">
          <header className="ex-header">
            <span className="num-ex">Exercício {ex.numero}</span>
            <h2 className="ex-titulo">{ex.titulo}</h2>
            <div className="ex-marcadores">
              {ex.marcadores.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </header>

          <div className="lista-conteudo" dangerouslySetInnerHTML={{ __html: ex.enunciado }} />

          {ex.figura && (
            <figure className={`fig ${ex.figura.larga ? 'larga' : ''}`}>
              <img
                src={ex.figura.src}
                alt={ex.figura.alt}
                width={ex.figura.largura}
                height={ex.figura.altura}
                loading="lazy"
              />
              <figcaption dangerouslySetInnerHTML={{ __html: ex.figura.legenda }} />
            </figure>
          )}

          <details className="sol">
            <summary>Como resolver</summary>
            <div className="sol-corpo">
              <p className="estrategia">
                <strong>Estratégia.</strong>{' '}
                <span dangerouslySetInnerHTML={{ __html: ex.resolucao.estrategia }} />
              </p>
              <ol className="passos">
                {ex.resolucao.passos.map((passo, i) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: passo }} />
                ))}
              </ol>
              <p className="resposta">
                <strong>Resposta.</strong>{' '}
                <span dangerouslySetInnerHTML={{ __html: ex.resolucao.resposta }} />
              </p>
              {ex.resolucao.atencao && (
                <p className="atencao">
                  <strong>Erro comum.</strong>{' '}
                  <span dangerouslySetInnerHTML={{ __html: ex.resolucao.atencao }} />
                </p>
              )}
            </div>
          </details>
        </article>
      ))}

      <p className="lista-rodape muted small">
        Lista baseada em Halliday, Resnick &amp; Walker, <em>Fundamentos de Física</em>, vol. 1, cap.{' '}
        {lista.capitulo}. Enunciados reformulados e resoluções próprias.
      </p>
    </article>
  )
}
