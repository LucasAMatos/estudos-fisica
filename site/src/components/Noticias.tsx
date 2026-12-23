import { useEffect, useRef, useState } from 'react'
import { carregarNoticias, type Noticia } from '../api/noticias'
import { useNoticiasOcultas } from '../noticias'
import { Carregando, Erro, Vazio } from './Estado'
import LinkExterno from './LinkExterno'

type Estado =
  | { tipo: 'carregando' }
  | { tipo: 'erro'; mensagem: string }
  | { tipo: 'ok'; noticias: Noticia[] }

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
  const focarReexibir = useRef(false)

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

  // Ao ocultar, o botão some junto com a seção: o foco vai para o reexibir no rodapé.
  useEffect(() => {
    if (!ocultas || !focarReexibir.current) return
    focarReexibir.current = false
    document.getElementById('reexibir-noticias')?.focus()
  }, [ocultas])

  if (ocultas) return null

  function ocultar() {
    focarReexibir.current = true
    definirOcultas(true)
  }

  return (
    <section className="section home-noticias" aria-labelledby="noticias-titulo">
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
        <ul className="noticias-lista">
          {estado.noticias.map((noticia) => (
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
