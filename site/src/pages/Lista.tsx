import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import 'katex/dist/katex.min.css'
import {
  exercicioParaTex,
  listaParaMarkdown,
  listaParaTex,
  listaPorId,
  NIVEIS,
  ExercicioLista,
} from '../data/listas'
import { disciplinaPorCodigo } from '../data/grade'
import { renderizarMath } from '../math'
import { Vazio } from '../components/Estado'

const nomeDoLivro: Record<string, string> = { halliday: 'Halliday', stewart: 'Stewart' }

// Recurso implementado, mas oculto na interface por enquanto (#63).
const MOSTRAR_COPIAR_LATEX = false

function baixar(nome: string, conteudo: string, tipo: string) {
  const blob = new Blob([conteudo], { type: tipo })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = nome
  a.click()
  URL.revokeObjectURL(url)
}

export default function Lista() {
  const { lista: listaId } = useParams()
  const lista = listaPorId(listaId)
  const [abertas, setAbertas] = useState<Set<number>>(new Set())
  const [copiado, setCopiado] = useState<number | null>(null)

  if (!lista) {
    return (
      <Vazio
        titulo="Lista não encontrada"
        acao={
          <Link to="/exercicios/listas" className="btn">
            Ver todas as listas
          </Link>
        }
      >
        Essa lista pode ter mudado de endereço.
      </Vazio>
    )
  }

  const [ocorrencia] = disciplinaPorCodigo(lista.disciplina)
  const nomeDisciplina = ocorrencia?.disciplina.nome ?? lista.disciplina
  const html = (s: string) => ({ __html: renderizarMath(s) })

  function alternarResposta(numero: number) {
    setAbertas((atual) => {
      const proximo = new Set(atual)
      if (proximo.has(numero)) proximo.delete(numero)
      else proximo.add(numero)
      return proximo
    })
  }

  const numerosDosExercicios = lista.exercicios.map((e) => e.numero)
  const todosAbertos = numerosDosExercicios.length > 0 && abertas.size === numerosDosExercicios.length

  function alternarTodos() {
    setAbertas(todosAbertos ? new Set() : new Set(numerosDosExercicios))
  }

  async function copiarTex(ex: ExercicioLista) {
    try {
      await navigator.clipboard.writeText(exercicioParaTex(ex))
      setCopiado(ex.numero)
      window.setTimeout(() => setCopiado(null), 1500)
    } catch {
      // sem clipboard (contexto inseguro): ignora
    }
  }

  return (
    <article className="lista">
      <p className="breadcrumb">
        <Link to="/exercicios">Exercícios</Link> /{' '}
        <Link to={`/exercicios/${lista.livroId}`}>{nomeDoLivro[lista.livroId] ?? lista.livroId}</Link>{' '}
        / Cap. {lista.capitulo}
      </p>

      <header className="lista-cabecalho">
        <p className="eyebrow">
          {nomeDisciplina} · {lista.disciplina} · Lista de exercícios
        </p>
        <h1>{lista.titulo}</h1>
        <p className="lead">{lista.subtitulo}</p>
        <p className="lista-fonte" dangerouslySetInnerHTML={html(lista.fonte)} />
        <div className="curso-meta lista-ferramentas">
          <span className="chip">{lista.exercicios.length} exercícios</span>
          <span className="chip">{NIVEIS[lista.nivel]}</span>
          {ocorrencia && (
            <Link className="chip chip-link" to={`/disciplina/${lista.disciplina}`}>
              {ocorrencia.disciplina.nome}
            </Link>
          )}
          {lista.topicos.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        <div className="lista-downloads">
          <button type="button" className="btn btn-secundario" onClick={() => window.print()}>
            Imprimir / PDF
          </button>
          <button
            type="button"
            className="btn btn-secundario"
            onClick={() => baixar(`${lista.id}.tex`, listaParaTex(lista), 'application/x-tex')}
          >
            Baixar .tex
          </button>
          <button
            type="button"
            className="btn btn-secundario"
            onClick={() => baixar(`${lista.id}.md`, listaParaMarkdown(lista), 'text/markdown')}
          >
            Baixar .md
          </button>
        </div>
      </header>

      <section className="lista-orientacoes" aria-labelledby="titulo-orientacoes">
        <h2 id="titulo-orientacoes">Orientações</h2>
        <ul>
          {lista.orientacoes.map((o, i) => (
            <li key={i} dangerouslySetInnerHTML={html(o)} />
          ))}
        </ul>
      </section>

      <p className="lista-aviso muted small">
        As resoluções ficam escondidas atrás de <strong>“Como resolver”</strong> e o gabarito atrás de{' '}
        <strong>“Mostrar resposta”</strong> — tente responder antes de abrir. Para levar as resoluções
        no PDF, abra os painéis antes de imprimir.
      </p>

      <div className="lista-gabaritos">
        <button type="button" className="btn btn-secundario" onClick={alternarTodos}>
          {todosAbertos ? 'Esconder todos os gabaritos' : 'Mostrar todos os gabaritos'}
        </button>
      </div>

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

      {lista.exercicios.map((ex) => {
        const aberta = abertas.has(ex.numero)
        return (
          <article key={ex.numero} id={`ex${ex.numero}`} className="ex">
            <header className="ex-header">
              <span className="num-ex">Exercício {ex.numero}</span>
              <h2 className="ex-titulo">{ex.titulo}</h2>
              <a
                className="ex-link"
                href={`#ex${ex.numero}`}
                aria-label={`Link direto para o exercício ${ex.numero}`}
              >
                #
              </a>
              <div className="ex-marcadores">
                {ex.marcadores.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </header>

            <div className="lista-conteudo" dangerouslySetInnerHTML={html(ex.enunciado)} />

            {ex.figura && (
              <figure className={`fig ${ex.figura.larga ? 'larga' : ''}`}>
                <img
                  src={ex.figura.src}
                  alt={ex.figura.alt}
                  width={ex.figura.largura}
                  height={ex.figura.altura}
                  loading="lazy"
                />
                <figcaption dangerouslySetInnerHTML={html(ex.figura.legenda)} />
              </figure>
            )}

            <div className="ex-gabarito">
              <div className="ex-acoes">
                <button
                  type="button"
                  className="btn btn-secundario"
                  aria-expanded={aberta}
                  aria-controls={`gabarito-${ex.numero}`}
                  onClick={() => alternarResposta(ex.numero)}
                >
                  {aberta ? 'Esconder resposta' : 'Mostrar resposta'}
                </button>
                {MOSTRAR_COPIAR_LATEX && (
                  <button
                    type="button"
                    className="btn btn-secundario"
                    onClick={() => copiarTex(ex)}
                    title="Copia o exercício em LaTeX para colar no seu documento"
                  >
                    {copiado === ex.numero ? 'copiado!' : 'Copiar LaTeX'}
                  </button>
                )}
              </div>
              {aberta && (
                <p
                  className="resposta"
                  id={`gabarito-${ex.numero}`}
                  dangerouslySetInnerHTML={html(ex.resolucao.resposta)}
                />
              )}
            </div>

            <details className="sol">
              <summary>Como resolver</summary>
              <div className="sol-corpo">
                <p className="estrategia">
                  <strong>Estratégia.</strong>{' '}
                  <span dangerouslySetInnerHTML={html(ex.resolucao.estrategia)} />
                </p>
                <ol className="passos">
                  {ex.resolucao.passos.map((passo, i) => (
                    <li key={i} dangerouslySetInnerHTML={html(passo)} />
                  ))}
                </ol>
                <p className="resposta">
                  <strong>Resposta.</strong>{' '}
                  <span dangerouslySetInnerHTML={html(ex.resolucao.resposta)} />
                </p>
                {ex.resolucao.atencao && (
                  <p className="atencao">
                    <strong>Erro comum.</strong>{' '}
                    <span dangerouslySetInnerHTML={html(ex.resolucao.atencao)} />
                  </p>
                )}
              </div>
            </details>
          </article>
        )
      })}

      <p className="lista-rodape muted small">
        Lista baseada em {nomeDoLivro[lista.livroId] ?? lista.livroId}, cap. {lista.capitulo}.
        Enunciados reformulados ou próprios, e resoluções nossas.
      </p>
    </article>
  )
}
