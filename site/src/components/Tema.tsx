import { useEffect, useState } from 'react'

type Tema = 'auto' | 'light' | 'dark'
const CHAVE = 'estudos-fisica-tema'

function lerTema(): Tema {
  try {
    const t = localStorage.getItem(CHAVE)
    return t === 'light' || t === 'dark' ? t : 'auto'
  } catch {
    return 'auto'
  }
}

const PROXIMO: Record<Tema, Tema> = { auto: 'light', light: 'dark', dark: 'auto' }
const ROTULO: Record<Tema, string> = { auto: 'Automático', light: 'Claro', dark: 'Escuro' }
const ICONE: Record<Tema, string> = { auto: '◐', light: '☀', dark: '☾' }

export default function Tema() {
  const [tema, setTema] = useState<Tema>(lerTema)

  useEffect(() => {
    const root = document.documentElement
    if (tema === 'auto') delete root.dataset.theme
    else root.dataset.theme = tema
    try {
      localStorage.setItem(CHAVE, tema)
    } catch {
      // sem storage: só não persiste
    }
  }, [tema])

  return (
    <button
      className="tema-botao"
      onClick={() => setTema(PROXIMO[tema])}
      aria-label={`Tema: ${ROTULO[tema]}. Clique para mudar para ${ROTULO[PROXIMO[tema]].toLowerCase()}.`}
      title={`Tema: ${ROTULO[tema]}`}
    >
      <span aria-hidden="true">{ICONE[tema]}</span>
    </button>
  )
}
