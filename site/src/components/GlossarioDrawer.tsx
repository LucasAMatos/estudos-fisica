import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Dialog } from '@base-ui/react/dialog'
import { carregarGlossario } from '../api/glossario'
import { agruparPorLetra, filtrarTermos, letraDoTermo } from '../glossario'
import type { Termo } from '../data/glossario'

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

// A grade é grande: carrega só quando um termo com disciplinas abre.
function Disciplinas({ codigos }: { codigos: string[] }) {
  const [lista, setLista] = useState<[string, string][] | null>(null)

  useEffect(() => {
    let vivo = true
    import('../data/grade').then(({ disciplinaPorCodigo }) => {
      if (!vivo) return
      const vistos = new Map<string, string>() // nome -> código
      for (const codigo of codigos) {
        const [occ] = disciplinaPorCodigo(codigo)
        if (occ && !vistos.has(occ.disciplina.nome)) vistos.set(occ.disciplina.nome, codigo)
      }
      setLista([...vistos.entries()])
    })
    return () => {
      vivo = false
    }
  }, [codigos])

  if (!lista || lista.length === 0) return null
  return (
    <div className="curso-meta">
      {lista.map(([nome, codigo]) => (
        <Link key={codigo} className="chip chip-link" to={`/disciplina/${codigo}`}>
          {nome}
        </Link>
      ))}
    </div>
  )
}

function Detalhe({
  termo,
  porId,
  aoIrPara,
}: {
  termo: Termo
  porId: Map<string, Termo>
  aoIrPara: (id: string) => void
}) {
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
                {porId.get(id)?.termo ?? id}
              </button>
            </span>
          ))}
        </p>
      )}
      {termo.disciplinas && termo.disciplinas.length > 0 && (
        <Disciplinas codigos={termo.disciplinas} />
      )}
    </div>
  )
}

// Glossário consultável em qualquer página, num drawer lateral (#61).
// Desde a #83 é o único ponto de consulta; os dados vêm da API de conteúdo (#85).
export default function GlossarioDrawer() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { pathname, hash } = useLocation()
  const pedido = params.get(PARAM)
  const aberto = pedido !== null
  const [busca, setBusca] = useState('')
  const [letra, setLetra] = useState<string | null>(null)
  const [expandido, setExpandido] = useState<string | null>(null)
  const [termos, setTermos] = useState<Termo[] | null>(null)
  const [erro, setErro] = useState(false)
  const [tentativa, setTentativa] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const porId = useMemo(() => new Map((termos ?? []).map((t) => [t.id, t])), [termos])
  const letras = useMemo(
    () => (termos ? agruparPorLetra(termos).map((g) => g.letra) : []),
    [termos],
  )
  const grupos = useMemo(() => {
    const filtrados = filtrarTermos(busca, termos ?? []).filter(
      (t) => !letra || letraDoTermo(t) === letra,
    )
    return agruparPorLetra(filtrados)
  }, [termos, busca, letra])
  const total = grupos.reduce((n, g) => n + g.termos.length, 0)
  const carregando = aberto && !termos && !erro

  // Busca o glossário na API na primeira abertura; erro permite tentar de novo.
  useEffect(() => {
    if (!aberto || termos) return
    let vivo = true
    setErro(false)
    carregarGlossario()
      .then((lista) => {
        if (vivo) setTermos(lista)
      })
      .catch(() => {
        if (vivo) setErro(true)
      })
    return () => {
      vivo = false
    }
  }, [aberto, termos, tentativa])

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

  // Deep link (ex.: /?glossario=momento-angular): abre já no termo, quando os dados chegam.
  useEffect(() => {
    if (!pedido || pedido === '1' || !termos) return
    const termo = porId.get(pedido)
    if (!termo) return
    setBusca(termo.termo)
    setLetra(null)
    setExpandido(termo.id)
  }, [pedido, termos, porId])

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
    <Dialog.Root open={aberto} modal onOpenChange={(open) => (open ? irParaUrl('1') : fechar())}>
      <Dialog.Trigger className="busca-botao" aria-label="Abrir glossário">
        <span aria-hidden="true">Aa</span>
        <span className="busca-botao-texto">Glossário</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="busca-overlay" />
        <Dialog.Popup
          className="glossario-drawer"
          aria-label="Glossário"
          aria-modal="true"
          initialFocus={inputRef}
        >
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
            {carregando && <p className="muted small">Carregando glossário…</p>}

            {erro && (
              <div className="glossario-drawer-erro">
                <p className="muted small">Não foi possível carregar o glossário.</p>
                <button
                  type="button"
                  className="btn btn-secundario"
                  onClick={() => setTentativa((n) => n + 1)}
                >
                  Tentar de novo
                </button>
              </div>
            )}

            {termos && (
              <>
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
                          {expandidoEste && <Detalhe termo={t} porId={porId} aoIrPara={irPara} />}
                        </article>
                      )
                    })}
                  </section>
                ))}

                {total === 0 && (
                  <p className="muted small">Nada encontrado. Tente um termo mais curto.</p>
                )}
              </>
            )}
          </div>

          <footer className="glossario-drawer-rodape">
            <Link to="/sugestoes">Faltou um termo? Mande uma sugestão →</Link>
          </footer>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
