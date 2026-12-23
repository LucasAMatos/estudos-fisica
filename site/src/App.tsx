import { lazy, Suspense, useEffect, useRef } from 'react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import BuscaGlobal from './components/BuscaGlobal'
import ErroRota from './components/ErroRota'
import GlossarioDrawer from './components/GlossarioDrawer'
import LinkExterno from './components/LinkExterno'
import Menu from './components/Menu'
import { ReexibirNoticias } from './components/Noticias'
import Tema from './components/Tema'
import Pwa from './components/Pwa'
import Versao from './components/Versao'
import { Carregando } from './components/Estado'

// Cada rota vira um chunk próprio: só baixa o código (e os dados) da página aberta.
const Grade = lazy(() => import('./pages/Grade'))
const Fluxograma = lazy(() => import('./pages/Fluxograma'))
const Referencias = lazy(() => import('./pages/Referencias'))
const Sugestoes = lazy(() => import('./pages/Sugestoes'))
const Contato = lazy(() => import('./pages/Contato'))
const Projeto = lazy(() => import('./pages/Projeto'))
const Conteudo = lazy(() => import('./pages/Conteudo'))
const Exercicios = lazy(() => import('./pages/Exercicios'))
const Listas = lazy(() => import('./pages/Listas'))
const Abnt = lazy(() => import('./pages/Abnt'))
const Relatorios = lazy(() => import('./pages/Relatorios'))
const Admin = lazy(() => import('./pages/Admin'))
const Disciplina = lazy(() => import('./pages/Disciplina'))
const NotFound = lazy(() => import('./pages/NotFound'))

// KaTeX é pesado: só carrega quando o usuário abre as tábuas, o glossário ou uma lista.
const Tabuas = lazy(() => import('./pages/Tabuas'))
const Lista = lazy(() => import('./pages/Lista'))

// #83: a página do glossário virou o drawer global. Deep links antigos
// (/glossario#termo) continuam abrindo o termo certo; id desconhecido abre o geral.
function GlossarioRedirect() {
  const { hash } = useLocation()
  let id = hash.slice(1)
  try {
    id = decodeURIComponent(id)
  } catch {
    id = ''
  }
  return <Navigate to={id ? `/?glossario=${encodeURIComponent(id)}` : '/?glossario=1'} replace />
}

export default function App() {
  const location = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const rotaAnterior = useRef(location.pathname)

  // #72: navegação de SPA não move o foco; leva para o conteúdo, menos em âncoras.
  useEffect(() => {
    const mudou = rotaAnterior.current !== location.pathname
    rotaAnterior.current = location.pathname
    if (!mudou || location.hash) return
    mainRef.current?.focus({ preventScroll: true })
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0)
    const titles: Record<string, string> = {
      '/': '',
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
            <GlossarioDrawer />
            <Menu />
            <Tema />
          </div>
        </div>
      </header>

      <main className="container main" id="conteudo" ref={mainRef} tabIndex={-1}>
        <ErroRota resetKey={location.pathname}>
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
              <Route path="/glossario" element={<GlossarioRedirect />} />
              <Route path="/abnt" element={<Abnt />} />
              <Route path="/disciplina/:codigo" element={<Disciplina />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErroRota>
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
            <ReexibirNoticias />
            <LinkExterno href="https://github.com/LucasAMatos/estudos-fisica">GitHub</LinkExterno>
          </span>
        </div>
      </footer>

      <Pwa />
    </div>
  )
}
