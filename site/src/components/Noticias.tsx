import { useEffect, useRef, useState } from 'react'
import { carregarNoticias, type Noticia } from '../api/noticias'
import { useNoticiasOcultas } from '../noticias'
import { Carregando, Erro, Vazio } from './Estado'
import LinkExterno from './LinkExterno'

type Estado =
  | { tipo: 'carregando' }
  | { tipo: 'erro'; mensagem: string }
  | { tipo: 'ok'; noticias: Noticia[] }

// #108: no celular a seção mostra só as primeiras notícias.
const NOTICIAS_VISIVEIS = 3

function useTelaCompacta(): boolean {
  const [compacta, setCompacta] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)')
    const aplicar = () => setCompacta(mq.matches)
    aplicar()
    mq.addEventListener('change', aplicar)
    return () => mq.removeEventListener('change', aplicar)
  }, [])

  return compacta
}

// Link de reexibir no rodapé (#86): some quando a seção está visível.
export function ReexibirNoticias() {
  const [ocultas, definirOcultas] = useNoticiasOcultas()
  if (!ocultas) return null
  return (
    <>
      <button
        type="button"
        id="reexibir-noticias"
        className="link-botao"
        onClick={() => definirOcultas(false)}
      >
        Mostrar notícias
      </button>{' '}
      ·{' '}
    </>
  )
}

export default function Noticias() {
  const [ocultas, definirOcultas] = useNoticiasOcultas()
  const [estado, setEstado] = useState<Estado>({ tipo: 'carregando' })
  const [tentativa, setTentativa] = useState(0)
  const [expandido, setExpandido] = useState(false)
  const compacta = useTelaCompacta()
  const secaoRef = useRef<HTMLElement>(null)
  const botaoMostrarRef = useRef<HTMLButtonElement>(null)
  const focarMostrar = useRef(false)
  const estavamOcultas = useRef(ocultas)

  useEffect(() => {
    if (ocultas) return
    let ativo = true
    setEstado({ tipo: 'carregando' })
    carregarNoticias()
      .then((noticias) => {
        if (ativo) setEstado({ tipo: 'ok', noticias })
      })
      .catch(() => {
        if (ativo) setEstado({ tipo: 'erro', mensagem: 'Não foi possível carregar as notícias.' })
      })
    return () => {
      ativo = false
    }
  }, [ocultas, tentativa])

  // #110: ao ocultar, o foco vai para o "Mostrar" sem rolar a página; ao
  // reexibir (aqui ou pelo rodapé), a seção volta para a vista.
  useEffect(() => {
    if (ocultas && focarMostrar.current) {
      focarMostrar.current = false
      botaoMostrarRef.current?.focus({ preventScroll: true })
    }
    if (estavamOcultas.current && !ocultas) {
      secaoRef.current?.scrollIntoView({ block: 'start' })
    }
    estavamOcultas.current = ocultas
  }, [ocultas])

  function ocultar() {
    focarMostrar.current = true
    definirOcultas(true)
  }

  if (ocultas) {
    return (
      <section
        ref={secaoRef}
        className="section home-noticias"
        aria-labelledby="noticias-titulo"
      >
        <div className="home-secao-h">
          <h2 id="noticias-titulo">Notícias de física</h2>
        </div>
        <p className="muted noticias-ocultas">
          Notícias ocultas.{' '}
          <button
            ref={botaoMostrarRef}
            type="button"
            className="link-botao"
            onClick={() => definirOcultas(false)}
          >
            Mostrar
          </button>
        </p>
      </section>
    )
  }

  const noticias = estado.tipo === 'ok' ? estado.noticias : []
  const visiveis = compacta && !expandido ? noticias.slice(0, NOTICIAS_VISIVEIS) : noticias

  return (
    <section ref={secaoRef} className="section home-noticias" aria-labelledby="noticias-titulo">
      <div className="home-secao-h">
        <h2 id="noticias-titulo">Notícias de física</h2>
        <button
          type="button"
          className="link-botao noticias-ocultar"
          onClick={ocultar}
          aria-label="Ocultar notícias da home"
        >
          Ocultar
        </button>
      </div>

      {estado.tipo === 'carregando' && <Carregando texto="Carregando notícias…" />}

      {estado.tipo === 'erro' && (
        <Erro mensagem={estado.mensagem} onRetry={() => setTentativa((n) => n + 1)} />
      )}

      {estado.tipo === 'ok' && estado.noticias.length === 0 && (
        <Vazio titulo="Nenhuma notícia agora.">
          As fontes não retornaram nada. Tente de novo mais tarde.
        </Vazio>
      )}

      {estado.tipo === 'ok' && estado.noticias.length > 0 && (
        <>
          <ul className="noticias-lista">
            {visiveis.map((noticia) => (
              <li key={noticia.link} className="noticia-card">
                <LinkExterno href={noticia.link} className="noticia-titulo">
                  {noticia.titulo}
                </LinkExterno>
                <p className="noticia-meta">
                  {noticia.fonte}
                  {noticia.data && (
                    <>
                      {' · '}
                      <time dateTime={noticia.data}>{formatarData(noticia.data)}</time>
                    </>
                  )}
                </p>
                {noticia.resumo && <p className="noticia-resumo">{noticia.resumo}</p>}
              </li>
            ))}
          </ul>
          {compacta && noticias.length > NOTICIAS_VISIVEIS && (
            <button
              type="button"
              className="link-botao noticias-ver-mais"
              aria-expanded={expandido}
              onClick={() => setExpandido((v) => !v)}
            >
              {expandido
                ? 'Ver menos notícias'
                : `Ver mais notícias (${noticias.length - NOTICIAS_VISIVEIS})`}
            </button>
          )}
        </>
      )}
    </section>
  )
}

function formatarData(iso: string): string {
  const data = new Date(iso)
  if (Number.isNaN(data.getTime())) return ''
  const mesmoAno = data.getFullYear() === new Date().getFullYear()
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    ...(mesmoAno ? {} : { year: 'numeric' }),
  }).format(data)
}
