import { Link } from 'react-router-dom'
import { livros } from '../data/exercicios'

export type AbaExercicios = 'halliday' | 'stewart' | 'listas'

export default function AbasExercicios({ ativo }: { ativo: AbaExercicios }) {
  return (
    <div className="tabs">
      {livros.map((l) => (
        <Link
          key={l.id}
          to={`/exercicios/${l.id}`}
          className={`tab ${ativo === l.id ? 'active' : ''}`}
          aria-current={ativo === l.id ? 'page' : undefined}
        >
          {l.id === 'halliday' ? 'Halliday' : 'Stewart'}
        </Link>
      ))}
      <Link
        to="/exercicios/listas"
        className={`tab ${ativo === 'listas' ? 'active' : ''}`}
        aria-current={ativo === 'listas' ? 'page' : undefined}
      >
        Listas
      </Link>
    </div>
  )
}
