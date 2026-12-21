import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CHAVE_PROGRESSO, livroPorId, livros } from '../data/exercicios'
import { listaDoCapitulo, listasDoLivro } from '../data/listas'
import { disciplinaPorCodigo } from '../data/grade'

function normalizar(s: string) {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export default function Exercicios() {
  const { livro } = useParams()
  const ativo = livroPorId(livro)
  const listas = listasDoLivro(ativo.id)

  const [busca, setBusca] = useState('')
  const [estudados, setEstudados] = useState<Set<string>>(() => {
    try {
      const salvo = localStorage.getItem(CHAVE_PROGRESSO)
      return new Set<string>(salvo ? JSON.parse(salvo) : [])
    } catch {
      return new Set()
    }
  })

  const total = ativo.volumes.reduce((n, v) => n + v.capitulos.length, 0)
  const feitos = ativo.volumes.reduce(
    (n, v) => n + v.capitulos.filter((c) => estudados.has(`${ativo.id}-${v.id}-${c.numero}`)).length,
    0,
  )

  const q = normalizar(busca.trim())

  const disciplinasDoVolume = useMemo(
    () =>
      (codes: string[]) => {
        const vistos = new Map<string, string>() // nome -> código
        for (const code of codes) {
          const [occ] = disciplinaPorCodigo(code)
          if (occ && !vistos.has(occ.disciplina.nome)) vistos.set(occ.disciplina.nome, code)
        }
        return [...vistos.entries()]
      },
    [],
  )

  function alternar(id: string) {
    setEstudados((atual) => {
      const proximo = new Set(atual)
      if (proximo.has(id)) proximo.delete(id)
      else proximo.add(id)
      try {
        localStorage.setItem(CHAVE_PROGRESSO, JSON.stringify([...proximo]))
      } catch {
        // sem storage: progresso só nesta visita
      }
      return proximo
    })
  }

  return (
    <>
      <div className="page-head">
        <h1>Exercícios dos livros</h1>
        <p className="muted">
          Mapa de capítulos do Halliday e do Stewart, com o vínculo a cada disciplina e seu progresso.
        </p>
      </div>

      <div className="tabs">
        {livros.map((l) => (
          <Link
            key={l.id}
            to={`/exercicios/${l.id}`}
            className={`tab ${ativo.id === l.id ? 'active' : ''}`}
            aria-current={ativo.id === l.id ? 'page' : undefined}
          >
            {l.id === 'halliday' ? 'Halliday' : 'Stewart'}
          </Link>
        ))}
      </div>

      <div className="curso-meta">
        <span className="chip">{ativo.autores}</span>
        <span className="chip">{ativo.edicao}</span>
        <span className="chip">
          {feitos}/{total} capítulos estudados
        </span>
      </div>

      {listas.length > 0 && (
        <section className="listas-livro" aria-labelledby="listas-livro-titulo">
          <h2 id="listas-livro-titulo">Listas resolvidas</h2>
          <div className="cards">
            {listas.map((l) => (
              <Link key={l.id} to={`/exercicios/lista/${l.id}`} className="card">
                <h3>{l.titulo}</h3>
                <p className="muted small">
                  Capítulo {l.capitulo} · {l.exercicios.length} exercícios com resoluções
                </p>
                <span className="card-cta">Abrir lista →</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <p className="muted small">
        Aqui não tem enunciado: os exercícios são do livro (e têm direitos autorais). Esta página é o mapa
        — capítulo certo, tópico e disciplina. O progresso fica salvo só no seu navegador. As listas
        resolvidas, quando existem, são versões reformuladas com crédito à obra e resoluções próprias.
      </p>

      <label className="field busca-capitulo">
        <span>Buscar capítulo ou tópico</span>
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="ex.: momento angular, séries, eletromagnetismo"
        />
      </label>

      {ativo.volumes.map((volume) => {
        const caps = volume.capitulos.filter(
          (c) => !q || normalizar(`${c.titulo} ${c.topicos.join(' ')} cap ${c.numero}`).includes(q),
        )
        if (caps.length === 0 && q) return null
        return (
          <section key={volume.id} className="ano">
            <h2>{volume.titulo}</h2>
            <div className="curso-meta">
              {disciplinasDoVolume(volume.disciplinas).map(([nome, codigo]) => (
                <Link key={codigo} className="chip chip-link" to={`/disciplina/${codigo}`}>
                  {nome}
                </Link>
              ))}
            </div>

            {caps.length === 0 ? (
              <p className="muted">Nada encontrado neste volume.</p>
            ) : (
              <ul className="capitulos">
                {caps.map((c) => {
                  const id = `${ativo.id}-${volume.id}-${c.numero}`
                  const feito = estudados.has(id)
                  const lista = listaDoCapitulo(ativo.id, volume.id, c.numero)
                  return (
                    <li key={id} className={`capitulo ${feito ? 'feito' : ''}`}>
                      <label className="capitulo-check">
                        <input type="checkbox" checked={feito} onChange={() => alternar(id)} />
                        <span className="code">Cap. {c.numero}</span>
                        <span className="capitulo-titulo">{c.titulo}</span>
                      </label>
                      <div className="capitulo-topicos">
                        {c.topicos.map((t) => (
                          <span key={t} className="chip">
                            {t}
                          </span>
                        ))}
                        {lista && (
                          <Link className="chip chip-link" to={`/exercicios/lista/${lista.id}`}>
                            Lista resolvida →
                          </Link>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </section>
        )
      })}
    </>
  )
}
