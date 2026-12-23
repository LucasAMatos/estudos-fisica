import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { cursos, grade, ofertaLabel, semestresDoCurso } from '../data/grade'

type Pos = { x: number; y: number; w: number; h: number }
type Edge = { from: string; to: string }

export default function Fluxograma() {
  const { curso } = useParams()
  const selecionado = cursos.find((c) => c.id === curso) ?? cursos[0]
  const [selected, setSelected] = useState<string | null>(null)
  const [visao, setVisao] = useState<'semestre' | 'ano'>('semestre')
  const [positions, setPositions] = useState<Record<string, Pos>>({})
  // #117: a dica de arrastar só faz sentido quando as colunas passam da tela.
  const [transborda, setTransborda] = useState(false)
  const canvasRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const nodeRefs = useRef(new Map<string, HTMLButtonElement>())

  useEffect(() => setSelected(null), [selecionado.id])

  const anos = grade.cursos[selecionado.id]
  const flat = useMemo(
    () => anos.flatMap((a) => a.disciplinas.map((d) => ({ ...d, ano: a.ano }))),
    [anos],
  )
  const byCode = useMemo(() => new Map(flat.map((d) => [d.codigo, d])), [flat])
  const order = useMemo(() => new Map(flat.map((d, i) => [d.codigo, i])), [flat])

  const colunas = useMemo(() => {
    if (visao === 'ano') {
      return grade.cursos[selecionado.id].map((a) => ({
        chave: a.ano,
        titulo: a.ano,
        oferta: '',
        disciplinas: a.disciplinas,
      }))
    }
    return semestresDoCurso(selecionado.id)
  }, [selecionado.id, visao])

  const { requires, unlocks } = useMemo(() => {
    const requires = new Map<string, string[]>()
    const unlocks = new Map<string, string[]>()
    for (const d of flat) {
      requires.set(d.codigo, [])
      unlocks.set(d.codigo, [])
    }
    for (const d of flat) {
      for (const p of d.prereqCodes ?? []) {
        if (!byCode.has(p)) continue
        requires.get(d.codigo)!.push(p)
        unlocks.get(p)!.push(d.codigo)
      }
    }
    return { requires, unlocks }
  }, [flat, byCode])

  const edges = useMemo<Edge[]>(
    () => flat.flatMap((d) => (requires.get(d.codigo) ?? []).map((p) => ({ from: p, to: d.codigo }))),
    [flat, requires],
  )

  const chain = useMemo(() => {
    if (!selected) return null
    const req = new Set<string>()
    const reqStack = [selected]
    while (reqStack.length) {
      const c = reqStack.pop()!
      for (const p of requires.get(c) ?? []) {
        if (!req.has(p)) {
          req.add(p)
          reqStack.push(p)
        }
      }
    }
    const unl = new Set<string>()
    const unlStack = [selected]
    while (unlStack.length) {
      const c = unlStack.pop()!
      for (const d of unlocks.get(c) ?? []) {
        if (!unl.has(d)) {
          unl.add(d)
          unlStack.push(d)
        }
      }
    }
    return { req, unl, all: new Set([selected, ...req, ...unl]) }
  }, [selected, requires, unlocks])

  const sortByOrder = (set: Set<string>) =>
    [...set].sort((a, b) => (order.get(a) ?? 0) - (order.get(b) ?? 0))

  const measure = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const base = canvas.getBoundingClientRect()
    const pos: Record<string, Pos> = {}
    nodeRefs.current.forEach((el, code) => {
      const r = el.getBoundingClientRect()
      pos[code] = { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height }
    })
    setPositions(pos)
  }

  useLayoutEffect(() => {
    measure()
  }, [selecionado.id, selected, visao])

  useEffect(() => {
    const onResize = () => measure()
    window.addEventListener('resize', onResize)
    const ro = new ResizeObserver(onResize)
    if (canvasRef.current) ro.observe(canvasRef.current)
    return () => {
      window.removeEventListener('resize', onResize)
      ro.disconnect()
    }
  }, [])

  // #117: mede o transbordo horizontal do diagrama (largura da janela, painel e visão mudam).
  useLayoutEffect(() => {
    const scroll = scrollRef.current
    const canvas = canvasRef.current
    if (!scroll || !canvas) return
    const medir = () => setTransborda(scroll.scrollWidth > scroll.clientWidth + 1)
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(scroll)
    ro.observe(canvas)
    return () => ro.disconnect()
  }, [visao, selecionado.id, selected])

  const size = useMemo(() => {
    const vals = Object.values(positions)
    if (!vals.length) return { w: 0, h: 0 }
    return {
      w: Math.max(...vals.map((p) => p.x + p.w)) + 8,
      h: Math.max(...vals.map((p) => p.y + p.h)) + 8,
    }
  }, [positions])

  const path = (e: Edge) => {
    const a = positions[e.from]
    const b = positions[e.to]
    if (!a || !b) return ''
    const x1 = a.x + a.w
    const y1 = a.y + a.h / 2
    const x2 = b.x
    const y2 = b.y + b.h / 2
    const dx = Math.max(30, Math.abs(x2 - x1) * 0.4)
    return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`
  }

  const edgeClass = (e: Edge) => {
    if (!chain) return 'fluxo-edge'
    return chain.all.has(e.from) && chain.all.has(e.to) ? 'fluxo-edge hl' : 'fluxo-edge dim'
  }

  const nodeClass = (code: string) => {
    if (!chain) return 'fluxo-node'
    if (code === selected) return 'fluxo-node selected'
    if (chain.req.has(code)) return 'fluxo-node req'
    if (chain.unl.has(code)) return 'fluxo-node unl'
    return 'fluxo-node dim'
  }

  const selecionada = selected ? byCode.get(selected) : null

  return (
    <>
      <div className="page-head">
        <h1>Fluxograma</h1>
        <p className="muted">
          Clique numa disciplina para ver o que ela exige e o que ela destrava. Setas mostram dependências
          entre pré-requisito e disciplina.
        </p>
      </div>

      <div className="tabs">
        {cursos.map((c) => (
          <Link key={c.id} to={`/fluxograma/${c.id}`} className={`tab ${selecionado.id === c.id ? 'active' : ''}`} aria-current={selecionado.id === c.id ? 'page' : undefined}>
            {c.nome}
          </Link>
        ))}
      </div>

      <div className="fluxo-vista" role="group" aria-label="Modo de visualização do fluxograma">
        <button
          type="button"
          className={visao === 'semestre' ? 'active' : ''}
          aria-pressed={visao === 'semestre'}
          onClick={() => setVisao('semestre')}
        >
          Por semestre
        </button>
        <button
          type="button"
          className={visao === 'ano' ? 'active' : ''}
          aria-pressed={visao === 'ano'}
          onClick={() => setVisao('ano')}
        >
          Por ano
        </button>
      </div>

      {visao === 'semestre' && (
        <p className="muted small">
          Disciplinas de oferta anual ficam na coluna “anual” e valem para o 1º e o 2º semestre.
        </p>
      )}

      <div className="fluxo-legend">
        <span><i className="dot req" /> exige antes</span>
        <span><i className="dot selected" /> selecionada</span>
        <span><i className="dot unl" /> destrava depois</span>
      </div>

      <div className={`fluxo-layout ${selecionada ? '' : 'sem-painel'}`}>
        <div className="fluxo-diagrama">
          {transborda && (
            <p className="muted small dica-scroll">
              Arraste para o lado para ver {visao === 'semestre' ? 'todos os semestres' : 'todos os anos'} →
            </p>
          )}
          <div className="fluxo-scroll" ref={scrollRef}>
          <div className="fluxo-canvas" ref={canvasRef}>
            <svg className="fluxo-svg" width={size.w} height={size.h} aria-hidden="true">
              {edges.map((e) => (
                <path key={`${e.from}-${e.to}`} d={path(e)} className={edgeClass(e)} />
              ))}
            </svg>
            <div
              className="fluxo-cols"
              style={{ gridTemplateColumns: `repeat(${colunas.length}, minmax(160px, 1fr))` }}
            >
              {colunas.map((col) => (
                <div className="fluxo-col" key={col.chave}>
                  <h3>{col.titulo}</h3>
                  {col.disciplinas.map((d) => (
                    <button
                      key={`${col.chave}-${d.codigo}`}
                      type="button"
                      ref={(el) => {
                        if (el) nodeRefs.current.set(d.codigo, el)
                        else nodeRefs.current.delete(d.codigo)
                      }}
                      className={nodeClass(d.codigo)}
                      aria-pressed={selected === d.codigo}
                      onClick={() => setSelected((s) => (s === d.codigo ? null : d.codigo))}
                      title={d.nome}
                    >
                      <span className="code">{d.codigo}</span>
                      <span>{d.nome}</span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
        </div>
        {!selecionada && (
          <p className="muted small fluxo-dica">
            Selecione uma disciplina no fluxograma para ver a cadeia completa: o que precisa vir antes e o
            que fica liberado depois.
          </p>
        )}

        {selecionada && chain && (
          <aside className="fluxo-panel">
            <>
              <p className="eyebrow">Selecionada</p>
              <h3>{selecionada.nome}</h3>
              <p className="muted">{selecionada.ano} · {selecionada.codigo} · {ofertaLabel(selecionada.oferta)}</p>
              <Link to={`/disciplina/${selecionada.codigo}`}>Abrir disciplina →</Link>

              <h3>Exige antes ({chain.req.size})</h3>
              {chain.req.size ? (
                <ul>
                  {sortByOrder(chain.req).map((c) => (
                    <li key={c}>
                      <Link to={`/disciplina/${c}`}>{byCode.get(c)?.nome}</Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted">Nada. É uma das primeiras do curso.</p>
              )}

              <h3>Destrava ({chain.unl.size})</h3>
              {chain.unl.size ? (
                <ul>
                  {sortByOrder(chain.unl).map((c) => (
                    <li key={c}>
                      <Link to={`/disciplina/${c}`}>{byCode.get(c)?.nome}</Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted">Nada. É uma das últimas do curso.</p>
              )}

              <button type="button" className="fluxo-clear" onClick={() => setSelected(null)}>
                Limpar seleção
              </button>
            </>
          </aside>
        )}
      </div>
    </>
  )
}
