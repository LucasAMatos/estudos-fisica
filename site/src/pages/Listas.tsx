import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import AbasExercicios from '../components/AbasExercicios'
import { Vazio } from '../components/Estado'
import { disciplinaPorCodigo } from '../data/grade'
import {
  disciplinasDasListas,
  filtrarListas,
  listas,
  NIVEIS,
  ORDENS,
  OrdemListas,
  topicosDasListas,
} from '../data/listas'

function nomeDaDisciplina(codigo: string) {
  const [ocorrencia] = disciplinaPorCodigo(codigo)
  return ocorrencia?.disciplina.nome ?? codigo
}

export default function Listas() {
  const [disciplina, setDisciplina] = useState('')
  const [topico, setTopico] = useState('')
  const [nivel, setNivel] = useState('')
  const [busca, setBusca] = useState('')
  const [ordem, setOrdem] = useState<OrdemListas>('titulo')

  const filtradas = useMemo(
    () => filtrarListas({ disciplina, topico, nivel, busca, ordem }),
    [disciplina, topico, nivel, busca, ordem],
  )

  const totalExercicios = filtradas.reduce((n, l) => n + l.exercicios.length, 0)

  function limpar() {
    setDisciplina('')
    setTopico('')
    setNivel('')
    setBusca('')
  }

  return (
    <>
      <div className="page-head">
        <h1>Listas de exercícios</h1>
        <p className="muted">
          Exercícios resolvidos por disciplina e tópico, com gabarito escondido e download da fonte
          (.tex/.md) ou PDF. Conteúdo próprio ou de fonte aberta, sempre com crédito.
        </p>
      </div>

      <AbasExercicios ativo="listas" />

      <div className="listas-filtros">
        <label className="field" htmlFor="filtro-disciplina">
          <span>Disciplina</span>
          <select id="filtro-disciplina" value={disciplina} onChange={(e) => setDisciplina(e.target.value)}>
            <option value="">Todas</option>
            {disciplinasDasListas().map((codigo) => (
              <option key={codigo} value={codigo}>
                {nomeDaDisciplina(codigo)} ({listas.filter((l) => l.disciplina === codigo).length})
              </option>
            ))}
          </select>
        </label>
        <label className="field" htmlFor="filtro-topico">
          <span>Tópico</span>
          <select id="filtro-topico" value={topico} onChange={(e) => setTopico(e.target.value)}>
            <option value="">Todos</option>
            {topicosDasListas().map((t) => (
              <option key={t} value={t}>
                {t} ({listas.filter((l) => l.topicos.includes(t)).length})
              </option>
            ))}
          </select>
        </label>
        <label className="field" htmlFor="filtro-nivel">
          <span>Nível</span>
          <select id="filtro-nivel" value={nivel} onChange={(e) => setNivel(e.target.value)}>
            <option value="">Todos</option>
            {(Object.keys(NIVEIS) as Array<keyof typeof NIVEIS>).map((n) => (
              <option key={n} value={n}>
                {NIVEIS[n]} ({listas.filter((l) => l.nivel === n).length})
              </option>
            ))}
          </select>
        </label>
        <label className="field" htmlFor="filtro-busca">
          <span>Buscar</span>
          <input
            id="filtro-busca"
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="ex.: limites, queda livre"
          />
        </label>
        <label className="field" htmlFor="filtro-ordem">
          <span>Ordenar por</span>
          <select id="filtro-ordem" value={ordem} onChange={(e) => setOrdem(e.target.value as OrdemListas)}>
            {(Object.keys(ORDENS) as OrdemListas[]).map((o) => (
              <option key={o} value={o}>
                {ORDENS[o]}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="muted small">
        {filtradas.length} de {listas.length} lista{listas.length === 1 ? '' : 's'} ·{' '}
        {totalExercicios} exercício{totalExercicios === 1 ? '' : 's'}.
      </p>

      {filtradas.length === 0 ? (
        <Vazio
          titulo="Nenhuma lista com esses filtros."
          acao={
            <button className="btn btn-secundario" onClick={limpar}>
              Limpar filtros
            </button>
          }
        />
      ) : (
        <div className="cards">
          {filtradas.map((l) => (
            <Link key={l.id} to={`/exercicios/lista/${l.id}`} className="card">
              <h3>{l.titulo}</h3>
              <p className="muted small">{l.subtitulo}</p>
              <div className="curso-meta">
                <span className="chip">{nomeDaDisciplina(l.disciplina)}</span>
                <span className="chip">{NIVEIS[l.nivel]}</span>
                {l.topicos.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
              <span className="card-cta">Abrir lista →</span>
            </Link>
          ))}
        </div>
      )}
    </>
  )
}
