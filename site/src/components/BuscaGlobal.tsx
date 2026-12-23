import { KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Dialog } from '@base-ui/react/dialog'
import type { Resultado, Tipo } from '../search'

const ORDEM: Tipo[] = ['Disciplina', 'Curso', 'Tábua', 'Referência', 'Lista', 'Termo', 'Página']

type Buscar = typeof import('../search')['buscar']

export default function BuscaGlobal() {
  const [aberto, setAberto] = useState(false)
  const [q, setQ] = useState('')
  const [ativo, setAtivo] = useState(0)
  const [buscar, setBuscar] = useState<Buscar | null>(null)
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const navegou = useRef(false)

  // O índice de busca carrega os dados do site: baixa só quando a busca abre.
  useEffect(() => {
    if (!aberto || buscar) return
    let vivo = true
    import('../search').then((m) => {
      if (vivo) setBuscar(() => m.buscar)
    })
    return () => {
      vivo = false
    }
  }, [aberto, buscar])

  const [resultados, setResultados] = useState<Resultado[]>([])

  // A busca é assíncrona: o glossário vem da API de conteúdo (#85).
  useEffect(() => {
    if (!buscar) return
    let vivo = true
    buscar(q)
      .then((r) => {
        if (vivo) setResultados(r)
      })
      .catch(() => {
        if (vivo) setResultados([])
      })
    return () => {
      vivo = false
    }
  }, [buscar, q])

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
      }
    }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [])

  useEffect(() => {
    if (aberto) {
      setQ('')
      setAtivo(0)
    }
  }, [aberto])

  useEffect(() => setAtivo(0), [q])

  // Mantém a opção ativa visível quando as setas passam da dobra (#71).
  useEffect(() => {
    if (!aberto) return
    document.getElementById(`busca-op-${ativo}`)?.scrollIntoView({ block: 'nearest' })
  }, [aberto, ativo])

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

  return (
    <Dialog.Root open={aberto} onOpenChange={(open) => setAberto(open)}>
      <Dialog.Trigger className="busca-botao" aria-label="Abrir busca (Ctrl+K)">
        <span aria-hidden="true">⌕</span>
        <span className="busca-botao-texto">Buscar</span>
        <kbd>Ctrl K</kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="busca-overlay" />
        <Dialog.Popup
          className="busca-modal"
          aria-label="Busca global"
          initialFocus={inputRef}
          finalFocus={() => {
            // Ao abrir um resultado, não devolve o foco ao botão do cabeçalho:
            // isso rolaria a página para o topo e perderia a âncora do destino.
            if (navegou.current) {
              navegou.current = false
              return false
            }
            return true
          }}
        >
          <div className="busca-topo">
            <input
              ref={inputRef}
              className="busca-input"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={aoTeclarNoInput}
              placeholder="Buscar disciplina, termo, tábua, referência…"
              aria-label="Buscar no site"
              role="combobox"
              aria-expanded={flat.length > 0}
              aria-controls="busca-lista"
              aria-activedescendant={flat.length ? `busca-op-${ativo}` : undefined}
              aria-autocomplete="list"
            />
            <Dialog.Close className="busca-fechar" aria-label="Fechar busca">
              ×
            </Dialog.Close>
          </div>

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
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
