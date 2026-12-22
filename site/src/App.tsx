import { lazy, Suspense, useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Grade from './pages/Grade'
import Fluxograma from './pages/Fluxograma'
import Referencias from './pages/Referencias'
import Sugestoes from './pages/Sugestoes'
import Contato from './pages/Contato'
import Projeto from './pages/Projeto'
import Conteudo from './pages/Conteudo'
import Exercicios from './pages/Exercicios'
import Listas from './pages/Listas'
import Abnt from './pages/Abnt'
import Relatorios from './pages/Relatorios'
import Admin from './pages/Admin'
import Disciplina from './pages/Disciplina'
import NotFound from './pages/NotFound'
import BuscaGlobal from './components/BuscaGlobal'
import LinkExterno from './components/LinkExterno'
import Menu from './components/Menu'
import Tema from './components/Tema'
import Pwa from './components/Pwa'
import Versao from './components/Versao'
import { Carregando } from './components/Estado'

// KaTeX é pesado: só carrega quando o usuário abre as tábuas, o glossário ou uma lista.
const Tabuas = lazy(() => import('./pages/Tabuas'))
const Glossario = lazy(() => import('./pages/Glossario'))
const Lista = lazy(() => import('./pages/Lista'))

export default function App() {
  const location = useLocation()
  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0)
    const titles: Record<string, string> = {
      '/': '',
      '/glossario': 'Glossário',
      '/abnt': 'Guia de ABNT',
      '/contato': 'Fale conosco',
      '/relatorios': 'Modelos de relatório',
    }
    const t = titles[location.pathname] ?? (location.pathname.startsWith('/grade') ? 'Grade curricular' : '')
    if (t) document.title = `${t} · estudos-física`
    else if (location.pathname.startsWith('/disciplina')) document.title = 'Disciplina · estudos-física'
    else if (location.pathname === '/exercicios/listas') document.title = 'Listas de exercícios · estudos-física'
    else if (location.pathname.startsWith('/exercicios/lista')) document.title = 'Lista de exercícios · estudos-física'
    else document.title = 'estudos-física'
  }, [location.pathname])

  return (
    <div className="app">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="brand">
            <span className="brand-mark" aria-hidden="true">⚛</span> estudos-física
          </Link>
          <div className="header-acoes">
            <BuscaGlobal />
            <Menu />
            <Tema />
          </div>
        </div>
      </header>

      <main className="container main" id="conteudo">
        <Suspense fallback={<Carregando />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/grade" element={<Grade />} />
            <Route path="/grade/:curso" element={<Grade />} />
            <Route path="/fluxograma" element={<Fluxograma />} />
            <Route path="/fluxograma/:curso" element={<Fluxograma />} />
            <Route path="/referencias" element={<Referencias />} />
            <Route path="/referencias/:curso" element={<Referencias />} />
            <Route path="/sugestoes" element={<Sugestoes />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="/projeto" element={<Projeto />} />
            <Route path="/conteudo" element={<Conteudo />} />
            <Route path="/exercicios" element={<Exercicios />} />
            <Route path="/exercicios/listas" element={<Listas />} />
            <Route path="/exercicios/lista/:lista" element={<Lista />} />
            <Route path="/exercicios/:livro" element={<Exercicios />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/tabuas" element={<Tabuas />} />
            <Route path="/tabuas/:tabua" element={<Tabuas />} />
            <Route path="/relatorios" element={<Relatorios />} />
            <Route path="/glossario" element={<Glossario />} />
            <Route path="/abnt" element={<Abnt />} />
            <Route path="/disciplina/:codigo" element={<Disciplina />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            UEL · Curso de Física · <Versao />
          </span>
          <span>
            <LinkExterno href="https://github.com/LucasAMatos/estudos-fisica/blob/main/LICENSE">
              Licença MIT
            </LinkExterno>{' '}
            · <Link to="/sugestoes">Sugestões</Link> · <Link to="/contato">Contato</Link> ·{' '}
            <LinkExterno href="https://github.com/LucasAMatos/estudos-fisica">GitHub</LinkExterno>
          </span>
        </div>
      </footer>

      <Pwa />
    </div>
  )
}
