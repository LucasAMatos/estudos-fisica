import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

interface Item {
  to: string
  label: string
}

interface Grupo {
  id: string
  titulo: string
  itens: Item[]
}

const GRUPOS: Grupo[] = [
  {
    id: 'curso',
    titulo: 'Curso',
    itens: [
      { to: '/grade', label: 'Grade curricular' },
      { to: '/fluxograma', label: 'Fluxograma' },
      { to: '/referencias', label: 'Referências' },
    ],
  },
  {
    id: 'ferramentas',
    titulo: 'Ferramentas',
    itens: [
      { to: '/tabuas', label: 'Tábuas de cálculo' },
      { to: '/glossario', label: 'Glossário' },
      { to: '/abnt', label: 'Guia de ABNT' },
      { to: '/relatorios', label: 'Modelos de relatório' },
      { to: '/exercicios', label: 'Exercícios (Halliday/Stewart)' },
    ],
  },
  {
    id: 'sobre',
    titulo: 'Sobre',
    itens: [
      { to: '/projeto', label: 'Projeto' },
      { to: '/conteudo', label: 'O que já temos' },
      { to: '/sugestoes', label: 'Sugestões' },
      { to: '/contato', label: 'Contato' },
    ],
  },
]

export default function Menu() {
  const [aberto, setAberto] = useState<string | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const location = useLocation()

  useEffect(() => setAberto(null), [location.pathname])

  useEffect(() => {
    function fora(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setAberto(null)
    }
    function esc(e: KeyboardEvent) {
      if (e.key === 'Escape') setAberto(null)
    }
    document.addEventListener('mousedown', fora)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', fora)
      document.removeEventListener('keydown', esc)
    }
  }, [])

  return (
    <nav className="nav" ref={navRef} aria-label="Principal">
      {GRUPOS.map((g) => {
        const ativo = g.itens.some(
          (i) => location.pathname === i.to || location.pathname.startsWith(`${i.to}/`),
        )
        const abertoEsse = aberto === g.id
        return (
          <div className="nav-grupo" key={g.id}>
            <button
              type="button"
              className={`nav-grupo-botao ${ativo ? 'ativo' : ''}`}
              aria-expanded={abertoEsse}
              aria-controls={`nav-painel-${g.id}`}
              onClick={() => setAberto(abertoEsse ? null : g.id)}
            >
              {g.titulo}
              <span aria-hidden="true" className="nav-seta">
                ▾
              </span>
            </button>
            <div id={`nav-painel-${g.id}`} className={`nav-painel ${abertoEsse ? 'aberto' : ''}`}>
              {g.itens.map((i) => (
                <NavLink
                  key={i.to}
                  to={i.to}
                  className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
                >
                  {i.label}
                </NavLink>
              ))}
            </div>
          </div>
        )
      })}
    </nav>
  )
}
