import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import { tabuas, tabuaPorId, Tabua } from '../data/tabuas'
import { Vazio } from '../components/Estado'

function render(latex: string) {
  // Conteúdo próprio e confiável (não vem do usuário).
  return katex.renderToString(latex, { throwOnError: false, displayMode: true })
}

function normalizar(s: string) {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

function gerarTex(tabua: Tabua) {
  const corpo = tabua.secoes.map((secao) => {
    const formulas = secao.formulas
      .map((f) => `${f.latex}${f.condicao ? `, \\quad ${f.condicao.replace('≠', '\\neq')}` : ''} \\\\`)
      .join('\n')
    return `\\section*{${secao.titulo}}\n\\begin{align*}\n${formulas}\n\\end{align*}`
  })
  return `\\documentclass[11pt]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage{amsmath,amssymb}
\\usepackage[a4paper,margin=2cm]{geometry}
\\title{${tabua.titulo}}
\\author{estudos-física -- UEL}
\\begin{document}
\\maketitle
${corpo.join('\n\n')}
\\end{document}
`
}

function gerarMd(tabua: Tabua) {
  const linhas = tabua.secoes.flatMap((secao) => [
    `## ${secao.titulo}`,
    '',
    ...secao.formulas.map((f) => `- **${f.nome}:** $${f.latex}$${f.condicao ? ` (${f.condicao})` : ''}`),
    '',
  ])
  return `# ${tabua.titulo}\n\n${linhas.join('\n')}`
}

function baixar(nome: string, conteudo: string, tipo: string) {
  const blob = new Blob([conteudo], { type: tipo })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = nome
  a.click()
  URL.revokeObjectURL(url)
}

export default function Tabuas() {
  const { tabua } = useParams()
  const ativa = tabuaPorId(tabua)
  const [busca, setBusca] = useState('')
  const [copiada, setCopiada] = useState<string | null>(null)

  const secoes = useMemo(() => {
    const q = normalizar(busca.trim())
    if (!q) return ativa.secoes
    return ativa.secoes
      .map((s) => ({
        ...s,
        formulas: s.formulas.filter((f) => normalizar(`${f.nome} ${f.latex} ${s.titulo}`).includes(q)),
      }))
      .filter((s) => s.formulas.length > 0)
  }, [ativa, busca])

  const total = secoes.reduce((n, s) => n + s.formulas.length, 0)

  async function copiar(latex: string) {
    try {
      await navigator.clipboard.writeText(latex)
      setCopiada(latex)
      window.setTimeout(() => setCopiada(null), 1500)
    } catch {
      // sem clipboard (contexto inseguro): ignora
    }
  }

  return (
    <>
      <div className="page-head">
        <h1>Tábuas de cálculo</h1>
        <p className="muted">Derivadas e integrais para consultar rápido e imprimir antes da prova.</p>
      </div>

      <div className="tabs">
        {tabuas.map((t) => (
          <Link
            key={t.id}
            to={`/tabuas/${t.id}`}
            className={`tab ${ativa.id === t.id ? 'active' : ''}`}
            aria-current={ativa.id === t.id ? 'page' : undefined}
          >
            {t.id === 'derivadas' ? 'Derivadas' : 'Integrais'}
          </Link>
        ))}
      </div>

      <div className="tabuas-acoes">
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Filtrar (ex.: seno, log, x^2)"
          aria-label="Filtrar fórmulas"
        />
        <div className="tabuas-botoes">
          <button className="btn btn-secundario" onClick={() => window.print()}>
            Imprimir / PDF
          </button>
          <button
            className="btn btn-secundario"
            onClick={() => baixar(`${ativa.id}.tex`, gerarTex(ativa), 'application/x-tex')}
          >
            Baixar .tex
          </button>
          <button
            className="btn btn-secundario"
            onClick={() => baixar(`${ativa.id}.md`, gerarMd(ativa), 'text/markdown')}
          >
            Baixar .md
          </button>
        </div>
      </div>

      <p className="muted small tabuas-info">
        {total} fórmula{total === 1 ? '' : 's'} · para PDF, use "Imprimir" e escolha "Salvar como PDF".
      </p>

      <div className="tabua">
        <header className="tabua-header">
          <h2>{ativa.titulo}</h2>
          <span className="muted small">estudos-física · UEL</span>
        </header>

        {secoes.map((secao) => (
          <section className="tabua-secao" key={secao.titulo}>
            <h3>{secao.titulo}</h3>
            <ul>
              {secao.formulas.map((f) => (
                <li className="formula" key={`${secao.titulo}-${f.nome}`}>
                  <span className="formula-nome">{f.nome}</span>
                  <span className="formula-math" dangerouslySetInnerHTML={{ __html: render(f.latex) }} />
                  {f.condicao && <span className="formula-cond">{f.condicao}</span>}
                  <button className="copiar" onClick={() => copiar(f.latex)} title="Copiar LaTeX">
                    {copiada === f.latex ? 'copiado!' : 'copiar'}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}

        {total === 0 && (
          <Vazio
            titulo={`Nada encontrado para "${busca}".`}
            acao={
              <button className="btn btn-secundario" onClick={() => setBusca('')}>
                Limpar filtro
              </button>
            }
          />
        )}
      </div>
    </>
  )
}
