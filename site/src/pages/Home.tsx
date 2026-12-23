import { useState } from 'react'
import { Link } from 'react-router-dom'
import { cursos, grade, totalDisciplinas, type CursoId } from '../data/grade'
import { listas } from '../data/listas'
import Noticias from '../components/Noticias'
import { limparCurso, lerCurso, salvarCurso } from '../curso'

const ferramentas = [
  {
    to: '/grade',
    simbolo: '∑',
    titulo: 'Grade curricular',
    desc: 'As disciplinas da Licenciatura e do Bacharelado, com ementa e pré-requisitos.',
    cta: 'ver disciplinas',
  },
  {
    to: '/fluxograma',
    simbolo: '⌁',
    titulo: 'Fluxograma',
    desc: 'Quem trava quem, por ano e por pré-requisito. Monte o semestre sem surpresa.',
    cta: 'abrir fluxograma',
  },
  {
    to: '/tabuas',
    simbolo: 'ƒ',
    titulo: 'Tábuas de cálculo',
    desc: 'Derivadas e integrais em KaTeX, com filtro e download em .tex ou .md.',
    cta: 'consultar fórmulas',
  },
  {
    to: '/?glossario=1',
    simbolo: 'Aa',
    titulo: 'Glossário',
    desc: `${__GLOSSARIO_TOTAL__} termos de Física ligados às disciplinas e entre si, com busca e fórmulas.`,
    cta: 'explorar termos',
  },
  {
    to: '/exercicios/listas',
    simbolo: '✎',
    titulo: 'Listas de exercícios',
    desc: 'Exercícios resolvidos por disciplina e tópico, com gabarito escondido e download.',
    cta: 'abrir listas',
  },
  {
    to: '/abnt',
    simbolo: '§',
    titulo: 'Guias de escrita',
    desc: 'ABNT, modelos de relatório e o checklist antes de entregar o trabalho.',
    cta: 'abrir guias',
  },
]

const equacoes = ['F = m·a', 'E = mc²', 'iℏ ∂ψ/∂t = Ĥψ', '∇·E = ρ/ε₀', 'S = k_B ln Ω', '∮B·dl = μ₀i', 'ΔxΔp ≥ ℏ/2']

export default function Home() {
  const [escolha, setEscolha] = useState<CursoId | null>(lerCurso)

  function escolher(id: CursoId) {
    salvarCurso(id)
    setEscolha(id)
  }

  function esquecer() {
    limparCurso()
    setEscolha(null)
  }

  function abrirBusca() {
    // A busca global escuta o atalho na janela; o evento sintético abre o mesmo painel.
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }))
  }

  return (
    <>
      <section className="home-hero">
        <div className="home-hero-grid">
          <div>
            <p className="eyebrow">UEL · Física · Londrina, PR</p>
            <h1>
              Física na UEL, <span className="grad">sem ruído</span>.
            </h1>
            <p className="lead">
              Grade, matérias, listas e guias do curso inteiro num lugar só. De estudante para
              estudante, com o rigor que a prova cobra.
            </p>
            <div className="home-acoes">
              <Link to="/grade" className="btn">
                Explorar a grade →
              </Link>
              <Link to="/?glossario=1" className="btn btn-secundario">
                Abrir o glossário
              </Link>
            </div>
            <p className="home-meta">
              <span>
                <b>{totalDisciplinas()}</b> disciplinas
              </span>
              <span>
                <b>{__GLOSSARIO_TOTAL__}</b> termos
              </span>
              <span>
                <b>{listas.length}</b> listas resolvidas
              </span>
              <span>
                <b>2023</b> currículo
              </span>
            </p>
          </div>

          <div className="home-orbita" aria-hidden="true">
            <svg viewBox="0 0 420 420" role="presentation">
              <defs>
                <linearGradient id="orbita-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="var(--accent)" />
                  <stop offset="1" stopColor="var(--accent-2)" />
                </linearGradient>
                <radialGradient id="orbita-nucleo" cx="50%" cy="50%" r="50%">
                  <stop offset="0" stopColor="var(--ink)" />
                  <stop offset=".35" stopColor="var(--accent)" stopOpacity=".85" />
                  <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="210" cy="210" r="46" fill="url(#orbita-nucleo)" opacity=".4" />
              <circle cx="210" cy="210" r="7" fill="var(--ink)" />
              <g className="gira">
                <g transform="rotate(-28 210 210)">
                  <ellipse className="anel destacado" cx="210" cy="210" rx="186" ry="72" />
                  <circle className="eletron" cx="396" cy="210" r="4.5" />
                </g>
              </g>
              <g className="gira reverso">
                <g transform="rotate(62 210 210)">
                  <ellipse className="anel" cx="210" cy="210" rx="152" ry="58" />
                  <circle className="eletron v" cx="362" cy="210" r="3.5" />
                </g>
              </g>
              <g className="gira lento">
                <g transform="rotate(150 210 210)">
                  <ellipse className="anel" cx="210" cy="210" rx="118" ry="44" />
                </g>
              </g>
            </svg>
          </div>
        </div>
      </section>

      <div className="home-equacoes" aria-hidden="true">
        <div className="home-equacoes-trilho">
          {[...equacoes, ...equacoes].map((eq, i) => (
            <span className="home-eq" key={i}>
              {eq}
            </span>
          ))}
        </div>
      </div>

      <Noticias />

      <section className="section">
        <div className="home-secao-h">
          <h2>Ferramentas</h2>
          <p>Tudo no ar, feito para o curso da UEL.</p>
        </div>
        <div className="home-grade">
          {ferramentas.map((f) => (
            <Link key={f.to} to={f.to} className="home-item">
              <span className="home-item-topo">
                <span className="home-simbolo">{f.simbolo}</span>
              </span>
              <h3>{f.titulo}</h3>
              <p>{f.desc}</p>
              <span className="home-seta">{f.cta} →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-busca">
        <div>
          <b>Achar qualquer coisa</b>
          <span>A busca global indexa disciplinas, tábuas, referências, listas e termos do glossário.</span>
        </div>
        <button type="button" className="home-busca-caixa" onClick={abrirBusca}>
          ⌕ Buscar disciplina, termo, tábua… <kbd>Ctrl K</kbd>
        </button>
      </section>

      <section className="section">
        <div className="home-secao-h">
          <h2>De qual curso você é?</h2>
          <p>Escolha uma vez: a grade e as referências abrem no seu curso. Dá para trocar depois.</p>
        </div>
        <div className="home-cursos">
          {cursos.map((c) => {
            const meta = grade.meta[c.id]
            const escolhido = escolha === c.id
            return (
              <Link
                key={c.id}
                to={`/grade/${c.id}`}
                className={`home-curso ${escolhido ? 'escolhido' : ''}`}
                aria-current={escolhido ? 'true' : undefined}
                onClick={() => escolher(c.id)}
              >
                <h3>{c.nome}</h3>
                <p className="muted small">
                  {meta.turno} · {meta.duracao} · {meta.carga}
                </p>
                <p>{meta.foco}</p>
                <span className="home-seta">
                  {escolhido ? 'seu curso · abrir grade' : 'sou deste curso →'}
                </span>
              </Link>
            )
          })}
        </div>
        {escolha && (
          <p className="muted small home-escolha">
            Curso lembrado neste navegador.{' '}
            <button type="button" className="link-botao" onClick={esquecer}>
              Esquecer escolha
            </button>
          </p>
        )}
      </section>
    </>
  )
}
