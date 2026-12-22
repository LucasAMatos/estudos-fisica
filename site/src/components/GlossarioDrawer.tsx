import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Dialog } from '@base-ui/react/dialog'
import {
  agruparPorLetra,
  filtrarTermos,
  letraDoTermo,
  termoPorId,
  type Termo,
} from '../data/glossario'
import { disciplinaPorCodigo } from '../data/grade'

const PARAM = 'glossario'

// Fórmula em KaTeX carregada sob demanda (#83): o drawer não pesa até precisar.
function Formula({ latex }: { latex: string }) {
  const [html, setHtml] = useState<string | null>(null)

  useEffect(() => {
    let ativo = true
    Promise.all([import('katex'), import('katex/dist/katex.min.css')]).then(([katex]) => {
      if (ativo) setHtml(katex.default.renderToString(latex, { throwOnError: false }))
    })
    return () => {
      ativo = false
    }
  }, [latex])

  if (!html) return null
  return <div className="glossario-formula" dangerouslySetInnerHTML={{ __html: html }} />
}

function disciplinasDoTermo(codes: string[] = []) {
  const vistos = new Map<string, string>() // nome -> código
  for (const code of codes) {
    const [occ] = disciplinaPorCodigo(code)
    if (occ && !vistos.has(occ.disciplina.nome)) vistos.set(occ.disciplina.nome, code)
  }
  return [...vistos.entries()]
}

function Detalhe({ termo, aoIrPara }: { termo: Termo; aoIrPara: (id: string) => void }) {
  const disciplinas = disciplinasDoTermo(termo.disciplinas)
  return (
    <div className="glossario-drawer-detalhe" id={`detalhe-${termo.id}`}>
      {termo.latex && <Formula latex={termo.latex} />}
      {termo.sinonimos && termo.sinonimos.length > 0 && (
        <p className="muted small">Também chamado de: {termo.sinonimos.join(' · ')}.</p>
      )}
      {termo.verTambem && termo.verTambem.length > 0 && (
        <p className="small">
          Ver também:{' '}
          {termo.verTambem.map((id, i) => (
            <span key={id}>
              {i > 0 && ' · '}
              <button type="button" className="link" onClick={() => aoIrPara(id)}>
                {termoPorId(id)?.termo ?? id}
              </button>
            </span>
          ))}
        </p>
      )}
      {disciplinas.length > 0 && (
        <div className="curso-meta">
          {disciplinas.map(([nome, codigo]) => (
            <Link key={codigo} className="chip chip-link" to={`/disciplina/${codigo}`}>
              {nome}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

// Glossário consultável em qualquer página, num drawer lateral (#61).
// Desde a #83 é o único ponto de consulta: a página /glossario virou redirect.
export default function GlossarioDrawer() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { pathname, hash } = useLocation()
  const pedido = params.get(PARAM)
  const aberto = pedido !== null
  const [busca, setBusca] = useState('')
  const [letra, setLetra] = useState<string | null>(null)
  const [expandido, setExpandido] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const letras = useMemo(() => agruparPorLetra().map((g) => g.letra), [])
  const grupos = useMemo(() => {
    const termos = filtrarTermos(busca).filter((t) => !letra || letraDoTermo(t) === letra)
    return agruparPorLetra(termos)
  }, [busca, letra])
  const total = grupos.reduce((n, g) => n + g.termos.length, 0)

  function irParaUrl(valor: string | null) {
    const proximo = new URLSearchParams(params)
    if (valor === null) proximo.delete(PARAM)
    else proximo.set(PARAM, valor)
    const query = proximo.toString()
    navigate(`${pathname}${query ? `?${query}` : ''}${hash}`, { replace: true })
  }

  function fechar() {
    setBusca('')
    setLetra(null)
    setExpandido(null)
    irParaUrl(null)
  }

  // Deep link (ex.: /?glossario=momento-angular): abre já no termo.
  useEffect(() => {
    if (!pedido || pedido === '1') return
    const termo = termoPorId(pedido)
    if (!termo) return
    setBusca(termo.termo)
    setLetra(null)
    setExpandido(termo.id)
  }, [pedido])

  // Mantém o termo expandido visível na lista.
  useEffect(() => {
    if (!aberto || !expandido) return
    document.getElementById(`drawer-${expandido}`)?.scrollIntoView({ block: 'nearest' })
  }, [aberto, expandido])

  function irPara(id: string) {
    setBusca('')
    setLetra(null)
    setExpandido(id)
  }

  return (
    <Dialog.Root open={aberto} onOpenChange={(open) => (open ? irParaUrl('1') : fechar())}>
      <Dialog.Trigger className="busca-botao" aria-label="Abrir glossário">
        <span aria-hidden="true">Aa</span>
        <span className="busca-botao-texto">Glossário</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="busca-overlay" />
        <Dialog.Popup className="glossario-drawer" aria-label="Glossário" initialFocus={inputRef}>
          <header className="glossario-drawer-topo">
            <h2>Glossário</h2>
            <Dialog.Close className="glossario-drawer-fechar" aria-label="Fechar glossário">
              ×
            </Dialog.Close>
          </header>

          <div className="glossario-drawer-filtros">
            <label className="field">
              <span>Buscar termo, definição ou sinônimo</span>
              <input
                ref={inputRef}
                type="search"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="ex.: momento angular, incerteza"
              />
            </label>

            <nav className="glossario-letras" aria-label="Filtrar por letra">
              {letras.map((l) => (
                <button
                  key={l}
                  type="button"
                  className={letra === l ? 'ativa' : ''}
                  aria-pressed={letra === l}
                  onClick={() => setLetra((atual) => (atual === l ? null : l))}
                >
                  {l}
                </button>
              ))}
            </nav>
          </div>

          <div className="glossario-drawer-lista">
            <p className="muted small">
              {total} termo{total === 1 ? '' : 's'}
              {busca ? ` para “${busca}”` : ''}.
            </p>

            {grupos.map((grupo) => (
              <section key={grupo.letra}>
                <h3 className="glossario-letra">{grupo.letra}</h3>
                {grupo.termos.map((t) => {
                  const expandidoEste = expandido === t.id
                  return (
                    <article key={t.id} id={`drawer-${t.id}`} className="glossario-drawer-item">
                      <button
                        type="button"
                        className="glossario-drawer-termo"
                        aria-expanded={expandidoEste}
                        aria-controls={expandidoEste ? `detalhe-${t.id}` : undefined}
                        onClick={() => setExpandido(expandidoEste ? null : t.id)}
                      >
                        <strong>
                          {t.termo}
                          {t.ingles && <span className="glossario-ingles"> / {t.ingles}</span>}
                        </strong>
                        <span>{t.definicao}</span>
                      </button>
                      {expandidoEste && <Detalhe termo={t} aoIrPara={irPara} />}
                    </article>
                  )
                })}
              </section>
            ))}

            {total === 0 && <p className="muted small">Nada encontrado. Tente um termo mais curto.</p>}
          </div>

          <footer className="glossario-drawer-rodape">
            <Link to="/sugestoes">Faltou um termo? Mande uma sugestão →</Link>
          </footer>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
