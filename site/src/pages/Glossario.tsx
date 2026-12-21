import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import { agruparPorLetra, filtrarTermos, glossario, termoPorId } from '../data/glossario'
import { disciplinaPorCodigo } from '../data/grade'
import { Vazio } from '../components/Estado'

function render(latex: string) {
  // Conteúdo próprio e confiável (não vem do usuário).
  return katex.renderToString(latex, { throwOnError: false })
}

function disciplinasDoTermo(codes: string[] = []) {
  const vistos = new Map<string, string>() // nome -> código
  for (const code of codes) {
    const [occ] = disciplinaPorCodigo(code)
    if (occ && !vistos.has(occ.disciplina.nome)) vistos.set(occ.disciplina.nome, code)
  }
  return [...vistos.entries()]
}

export default function Glossario() {
  const [busca, setBusca] = useState('')
  const { hash } = useLocation()

  const grupos = useMemo(() => agruparPorLetra(filtrarTermos(busca)), [busca])
  const letras = useMemo(() => agruparPorLetra().map((g) => g.letra), [])
  const total = grupos.reduce((n, g) => n + g.termos.length, 0)

  // Vindo da busca global (Ctrl+K) com /glossario#termo: rola até o termo.
  useEffect(() => {
    if (!hash) return
    const alvo = document.getElementById(decodeURIComponent(hash.slice(1)))
    alvo?.scrollIntoView({ block: 'start' })
  }, [hash])

  return (
    <>
      <div className="page-head">
        <h1>Glossário de Física</h1>
        <p className="muted">
          {glossario.length} termos do curso, em uma a três frases. Busque pelo nome, pela definição
          ou pelo termo em inglês, e siga os links para as disciplinas onde cada um aparece.
        </p>
      </div>

      <label className="field glossario-busca">
        <span>Buscar termo, definição ou sinônimo</span>
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="ex.: momento angular, incerteza, derivada"
        />
      </label>

      {!busca && (
        <nav className="glossario-letras" aria-label="Ir para a letra">
          {letras.map((l) => (
            <a key={l} href={`#letra-${l}`} aria-label={`Termos com a letra ${l}`}>
              {l}
            </a>
          ))}
        </nav>
      )}

      <p className="muted small">
        {total} termo{total === 1 ? '' : 's'}
        {busca ? ` para “${busca}”` : ''}.
      </p>

      {grupos.map((grupo) => (
        <section key={grupo.letra} className="glossario-secao" id={`letra-${grupo.letra}`}>
          <h2 className="glossario-letra" aria-label={`Letra ${grupo.letra}`}>
            {grupo.letra}
          </h2>
          {grupo.termos.map((t) => (
            <article key={t.id} className="glossario-termo" id={t.id}>
              <h3>
                {t.termo}
                {t.ingles && <span className="glossario-ingles"> / {t.ingles}</span>}
              </h3>
              <p>{t.definicao}</p>
              {t.latex && (
                <div
                  className="glossario-formula"
                  dangerouslySetInnerHTML={{ __html: render(t.latex) }}
                />
              )}
              {t.sinonimos && t.sinonimos.length > 0 && (
                <p className="muted small">Também chamado de: {t.sinonimos.join(' · ')}.</p>
              )}
              {t.verTambem && t.verTambem.length > 0 && (
                <p className="small glossario-links">
                  Ver também:{' '}
                  {t.verTambem.map((id, i) => (
                    <span key={id}>
                      {i > 0 && ' · '}
                      <a href={`#${id}`}>{termoPorId(id)?.termo ?? id}</a>
                    </span>
                  ))}
                </p>
              )}
              {t.disciplinas && t.disciplinas.length > 0 && (
                <div className="curso-meta">
                  {disciplinasDoTermo(t.disciplinas).map(([nome, codigo]) => (
                    <Link key={codigo} className="chip chip-link" to={`/disciplina/${codigo}`}>
                      {nome}
                    </Link>
                  ))}
                </div>
              )}
            </article>
          ))}
        </section>
      ))}

      {total === 0 && (
        <Vazio
          titulo={`Nada encontrado para “${busca}”.`}
          acao={
            <button className="btn btn-secundario" onClick={() => setBusca('')}>
              Limpar busca
            </button>
          }
        >
          Tente um termo mais curto, ou procure em inglês (ex.: “momentum”).
        </Vazio>
      )}

      {total > 0 && (
        <p className="muted small glossario-fim">
          Faltou um termo?{' '}
          <Link to="/sugestoes">Mande uma sugestão</Link>. O mesmo índice alimenta a busca global
          (Ctrl+K).
        </p>
      )}
    </>
  )
}
