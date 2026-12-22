import { KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { buscar, Resultado, Tipo } from '../search'

const ORDEM: Tipo[] = ['Disciplina', 'Curso', 'Tábua', 'Referência', 'Lista', 'Termo', 'Página']

export default function BuscaGlobal() {
  const [aberto, setAberto] = useState(false)
  const [q, setQ] = useState('')
  const [ativo, setAtivo] = useState(0)
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const focoAnterior = useRef<HTMLElement | null>(null)
  const navegou = useRef(false)

  const resultados = useMemo(() => buscar(q), [q])

  const grupos = useMemo(() => {
    const mapa = new Map<Tipo, Resultado[]>()
    for (const r of resultados) {
      const lista = mapa.get(r.tipo) ?? []
      lista.push(r)
      mapa.set(r.tipo, lista)
    }
    return ORDEM.filter((t) => mapa.has(t)).map((t) => [t, mapa.get(t)!] as const)
  }, [resultados])

  const flat = useMemo(() => grupos.flatMap(([, itens]) => itens), [grupos])

  useEffect(() => {
    function aoTeclar(e: globalThis.KeyboardEvent) {
      const alvo = e.target as HTMLElement
      const editavel =
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(alvo.tagName) || alvo.isContentEditable
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !editavel) {
        e.preventDefault()
        setAberto((a) => !a)
      } else if (e.key === 'Escape' && aberto) {
        setAberto(false)
      }
    }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [aberto])

  useEffect(() => {
    if (aberto) {
      focoAnterior.current = document.activeElement as HTMLElement
      setQ('')
      setAtivo(0)
      window.setTimeout(() => inputRef.current?.focus(), 0)
    } else if (!navegou.current) {
      // Ao abrir um resultado, o foco vai para a página de destino; restaurar
      // o foco aqui rolaria a página de volta ao topo e perderia a âncora.
      focoAnterior.current?.focus()
    }
    navegou.current = false
  }, [aberto])

  useEffect(() => setAtivo(0), [q])

  function abrirResultado(r?: Resultado) {
    if (!r) return
    navegou.current = true
    navigate(r.to)
    setAberto(false)
  }

  function aoTeclarNoInput(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setAtivo((i) => Math.min(i + 1, flat.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setAtivo((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      abrirResultado(flat[ativo])
    }
  }

  if (!aberto) {
    return (
      <button className="busca-botao" onClick={() => setAberto(true)} aria-label="Abrir busca (Ctrl+K)">
        <span aria-hidden="true">⌕</span>
        <span className="busca-botao-texto">Buscar</span>
        <kbd>Ctrl K</kbd>
      </button>
    )
  }

  return createPortal(
    <div
      className="busca-overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setAberto(false)
      }}
    >
      <div className="busca-modal" role="dialog" aria-modal="true" aria-label="Busca global">
        <input
          ref={inputRef}
          className="busca-input"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={aoTeclarNoInput}
          placeholder="Buscar disciplina, termo, tábua, lista, referência…"
          role="combobox"
          aria-expanded={flat.length > 0}
          aria-controls="busca-lista"
          aria-activedescendant={flat.length ? `busca-op-${ativo}` : undefined}
          aria-autocomplete="list"
        />

        <div className="busca-lista" id="busca-lista" role="listbox" aria-label="Resultados">
          {q.length < 2 && (
            <p className="busca-vazio">
              Digite pelo menos 2 letras. Ex.: "cálculo", "2FIS117", "gaussiana".
            </p>
          )}
          {q.length >= 2 && flat.length === 0 && (
            <p className="busca-vazio">Nada encontrado para "{q}".</p>
          )}

          {grupos.map(([tipo, itens]) => (
            <div key={tipo} role="group" aria-label={tipo} className="busca-grupo">
              <span className="busca-grupo-titulo" aria-hidden="true">
                {tipo}
              </span>
              {itens.map((r) => {
                const idx = flat.indexOf(r)
                return (
                  <div
                    key={r.id}
                    id={`busca-op-${idx}`}
                    role="option"
                    aria-selected={idx === ativo}
                    className={`busca-item ${idx === ativo ? 'ativo' : ''}`}
                    onMouseEnter={() => setAtivo(idx)}
                    onClick={() => abrirResultado(r)}
                  >
                    <span className="busca-titulo">{r.titulo}</span>
                    <span className="busca-sub">{r.sub}</span>
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        <footer className="busca-rodape">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> navegar
          </span>
          <span>
            <kbd>Enter</kbd> abrir
          </span>
          <span>
            <kbd>Esc</kbd> fechar
          </span>
        </footer>
      </div>
    </div>,
    document.body,
  )
}
