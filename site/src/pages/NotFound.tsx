import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="nada" aria-labelledby="nada-titulo">
      <div className="nada-ceu" aria-hidden="true">
        <span className="nada-disco" />
        <span className="nada-buraco" />
      </div>
      <div className="nada-conteudo">
        <p className="nada-codigo">404 · horizonte de eventos</p>
        <h1 id="nada-titulo">Essa página sumiu no vácuo.</h1>
        <p className="nada-texto">
          Nem a luz escapa daqui. Volte para o <Link to="/">início</Link> ou olhe a{' '}
          <Link to="/grade">grade</Link>.
        </p>
      </div>
    </section>
  )
}
