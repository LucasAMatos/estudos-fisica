import { Link } from 'react-router-dom'
import LinkExterno from '../components/LinkExterno'

export default function NotFound() {
  return (
    <section className="nada" aria-labelledby="nada-titulo">
      <div className="nada-conteudo">
        <p className="nada-codigo">404 · horizonte de eventos</p>
        <h1 id="nada-titulo">Essa página sumiu no vácuo.</h1>
        <p className="nada-texto">
          Nem a luz escapa daqui. Volte para o <Link to="/">início</Link> ou olhe a{' '}
          <Link to="/grade">grade</Link>.
        </p>
      </div>
      <p className="nada-credito">
        Imagem:{' '}
        <LinkExterno href="https://commons.wikimedia.org/wiki/File:Black_hole_-_Messier_87.jpg">
          Event Horizon Telescope Collaboration
        </LinkExterno>{' '}
        ·{' '}
        <LinkExterno href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</LinkExterno> ·
        redimensionada e comprimida
      </p>
    </section>
  )
}
