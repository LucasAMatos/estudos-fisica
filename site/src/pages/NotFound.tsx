import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <>
      <p className="eyebrow">404</p>
      <h1>Essa página sumiu no vácuo.</h1>
      <p>
        Volte para o <Link to="/">início</Link> ou olhe a <Link to="/grade">grade</Link>.
      </p>
    </>
  )
}
