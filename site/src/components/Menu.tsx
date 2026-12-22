import { Link, useLocation } from 'react-router-dom'
import { Menu as MenuUI } from '@base-ui/react/menu'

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
      { to: '/?glossario=1', label: 'Glossário' },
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
  const location = useLocation()

  return (
    <nav className="nav" aria-label="Principal">
      {GRUPOS.map((g) => {
        const ativo = g.itens.some(
          (i) => location.pathname === i.to || location.pathname.startsWith(`${i.to}/`),
        )
        return (
          <MenuUI.Root key={g.id}>
            <MenuUI.Trigger className={`nav-grupo-botao ${ativo ? 'ativo' : ''}`}>
              {g.titulo}
              <span aria-hidden="true" className="nav-seta">
                ▾
              </span>
            </MenuUI.Trigger>
            <MenuUI.Portal>
              <MenuUI.Positioner sideOffset={8} align="start" className="nav-positioner">
                <MenuUI.Popup className="nav-painel">
                  {g.itens.map((i) => (
                    <MenuUI.LinkItem
                      key={i.to}
                      render={<Link to={i.to} />}
                      className={`nav-item ${location.pathname === i.to ? 'active' : ''}`}
                    >
                      {i.label}
                    </MenuUI.LinkItem>
                  ))}
                </MenuUI.Popup>
              </MenuUI.Positioner>
            </MenuUI.Portal>
          </MenuUI.Root>
        )
      })}
    </nav>
  )
}
