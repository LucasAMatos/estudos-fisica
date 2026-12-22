import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Dialog } from '@base-ui/react/dialog'
import { agruparPorLetra, filtrarTermos, letraDoTermo } from '../data/glossario'

// Glossário consultável em qualquer página, num drawer lateral (#61).
// Não importa KaTeX de propósito: a página /glossario continua sendo o lugar das fórmulas.
export default function GlossarioDrawer() {
  const [aberto, setAberto] = useState(false)
  const [busca, setBusca] = useState('')
  const [letra, setLetra] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const letras = useMemo(() => agruparPorLetra().map((g) => g.letra), [])
  const grupos = useMemo(() => {
    const termos = filtrarTermos(busca).filter((t) => !letra || letraDoTermo(t) === letra)
    return agruparPorLetra(termos)
  }, [busca, letra])
  const total = grupos.reduce((n, g) => n + g.termos.length, 0)

  function aoAbrirMudar(open: boolean) {
    setAberto(open)
    if (open) {
      setBusca('')
      setLetra(null)
    }
  }

  return (
    <Dialog.Root open={aberto} onOpenChange={aoAbrirMudar}>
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
                {grupo.termos.map((t) => (
                  <Link
                    key={t.id}
                    to={`/glossario#${t.id}`}
                    className="glossario-drawer-termo"
                    onClick={() => setAberto(false)}
                  >
                    <strong>
                      {t.termo}
                      {t.ingles && <span className="glossario-ingles"> / {t.ingles}</span>}
                    </strong>
                    <span>{t.definicao}</span>
                  </Link>
                ))}
              </section>
            ))}

            {total === 0 && <p className="muted small">Nada encontrado. Tente um termo mais curto.</p>}
          </div>

          <footer className="glossario-drawer-rodape">
            <Link to="/glossario" onClick={() => setAberto(false)}>
              Abrir a página do glossário →
            </Link>
          </footer>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
