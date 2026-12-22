import { Link } from 'react-router-dom'
import LinkExterno from '../components/LinkExterno'
import { cursos, grade, totalDisciplinas } from '../data/grade'
import { totalReferenciasUnicas } from '../data/referencias'
import { tabuas } from '../data/tabuas'

const totalFormulas = tabuas.reduce(
  (n, t) => n + t.secoes.reduce((m, s) => m + s.formulas.length, 0),
  0,
)

const codigosComEmenta = (() => {
  const codigos = new Set<string>()
  for (const c of cursos) {
    for (const ano of grade.cursos[c.id]) {
      for (const d of ano.disciplinas) if (d.ementa) codigos.add(d.codigo)
    }
  }
  return codigos.size
})()

const noAr = [
  { titulo: 'Grade curricular', desc: `${totalDisciplinas()} disciplinas em 2 habilitações`, to: '/grade' },
  { titulo: 'Ementas oficiais', desc: `${codigosComEmenta} disciplinas com ementa da PROGRAD`, to: '/grade' },
  { titulo: 'Fluxograma', desc: 'Quem trava quem, por ano e pré-requisito', to: '/fluxograma' },
  { titulo: 'Referências sugeridas', desc: `${totalReferenciasUnicas()} obras clássicas por disciplina`, to: '/referencias' },
  { titulo: 'Tábuas de cálculo', desc: `${totalFormulas} fórmulas de derivadas e integrais`, to: '/tabuas' },
  { titulo: 'Listas de exercícios', desc: 'Exercícios resolvidos por disciplina e tópico, com gabarito e download', to: '/exercicios/listas' },
  { titulo: 'Guia de ABNT', desc: 'Citações, referências, formatação e checklist', to: '/abnt' },
  { titulo: 'Contato', desc: 'Formulário que chega na equipe por e-mail', to: '/contato' },
  { titulo: 'Modelos de relatório', desc: 'Modelos em Markdown e LaTeX + checklist de laboratório', to: '/relatorios' },
  { titulo: 'Sugestões', desc: 'Mande ideia ou correção (com moderação)', to: '/sugestoes' },
]

const emConstrucao = [
  { numero: 2, titulo: 'Documentos utilizados no curso' },
  { numero: 4, titulo: 'Menu do RU' },
  { numero: 5, titulo: 'Ferramentas utilizadas no curso' },
  { numero: 7, titulo: 'Tópicos de cálculo' },
  { numero: 8, titulo: 'Aulas de cálculo em vídeo' },
  { numero: 13, titulo: 'Melhorias de UX' },
]

export default function Conteudo() {
  return (
    <>
      <div className="page-head">
        <p className="eyebrow">Mapa do site</p>
        <h1>O que já temos</h1>
        <p className="lead">
          Tudo o que está no ar hoje e o que vem por aí. Se você se perdeu na navegação, comece por aqui.
        </p>
      </div>

      <section className="section">
        <h2>Já no ar</h2>
        <div className="cards">
          {noAr.map((item) => (
            <Link key={item.titulo} to={item.to} className="card">
              <h3>{item.titulo}</h3>
              <p className="muted">{item.desc}</p>
              <span className="card-cta">Abrir →</span>
            </Link>
          ))}
          <div className="card card-estatico">
            <h3>Busca global</h3>
            <p className="muted">Aperte Ctrl+K (ou Cmd+K) em qualquer página.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Em construção</h2>
        <p className="muted">Acompanhe cada uma nas issues do GitHub.</p>
        <ul className="construcao">
          {emConstrucao.map((item) => (
            <li key={item.numero}>
              <LinkExterno href={`https://github.com/LucasAMatos/estudos-fisica/issues/${item.numero}`}>
                {item.titulo}
              </LinkExterno>
              <span className="muted small"> · issue #{item.numero}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
