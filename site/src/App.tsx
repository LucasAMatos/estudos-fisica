import { lazy, Suspense, useEffect } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Grade from './pages/Grade'
import Fluxograma from './pages/Fluxograma'
import Referencias from './pages/Referencias'
import Sugestoes from './pages/Sugestoes'
import Admin from './pages/Admin'
import Disciplina from './pages/Disciplina'
import Tom from './pages/Tom'
import NotFound from './pages/NotFound'
import BuscaGlobal from './components/BuscaGlobal'

// KaTeX é pesado: só carrega quando o usuário abre as tábuas.
const Tabuas = lazy(() => import('./pages/Tabuas'))

export default function App() {
  const location = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    const titles: Record<string, string> = { '/': '', '/tom': 'Guia de tom' }
    const t = titles[location.pathname] ?? (location.pathname.startsWith('/grade') ? 'Grade curricular' : '')
    if (t) document.title = `${t} · estudos-física`
    else if (location.pathname.startsWith('/disciplina')) document.title = 'Disciplina · estudos-física'
    else document.title = 'estudos-física'
  }, [location.pathname])

  return (
    <div className="app">
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="brand">
            <span className="brand-mark">⚛</span> estudos-física
          </Link>
          <div className="header-acoes">
            <BuscaGlobal />
            <nav className="nav">
              <NavLink to="/" end>Início</NavLink>
              <NavLink to="/grade">Grade</NavLink>
              <NavLink to="/fluxograma">Fluxograma</NavLink>
              <NavLink to="/referencias">Referências</NavLink>
              <NavLink to="/tabuas">Tábuas</NavLink>
              <NavLink to="/tom">Tom</NavLink>
            </nav>
          </div>
        </div>
      </header>

      <main className="container main">
        <Suspense fallback={<p className="muted">Carregando…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/grade" element={<Grade />} />
            <Route path="/grade/:curso" element={<Grade />} />
            <Route path="/fluxograma" element={<Fluxograma />} />
            <Route path="/fluxograma/:curso" element={<Fluxograma />} />
            <Route path="/referencias" element={<Referencias />} />
            <Route path="/referencias/:curso" element={<Referencias />} />
            <Route path="/sugestoes" element={<Sugestoes />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/tabuas" element={<Tabuas />} />
            <Route path="/tabuas/:tabua" element={<Tabuas />} />
            <Route path="/disciplina/:codigo" element={<Disciplina />} />
            <Route path="/tom" element={<Tom />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>UEL · Curso de Física</span>
          <span>
            Conteúdo aberto sob licença MIT ·{' '}
            <Link to="/sugestoes">Sugestões</Link> ·{' '}
            <a href="https://github.com/LucasAMatos/estudos-fisica">GitHub</a>
          </span>
        </div>
      </footer>
    </div>
  )
}
