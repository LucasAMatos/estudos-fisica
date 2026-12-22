// Índice de busca global, montado a partir dos dados do site.
// O glossário vem da API de conteúdo (#85); o resto ainda vive no bundle.
import { cursos, grade } from '../data/grade'
import { carregarGlossario } from '../api/glossario'
import { referencias } from '../data/referencias'
import { tabuas } from '../data/tabuas'
import { listas } from '../data/listas'

export type Tipo = 'Disciplina' | 'Curso' | 'Tábua' | 'Referência' | 'Lista' | 'Termo' | 'Página'

export interface Entrada {
  id: string
  tipo: Tipo
  titulo: string
  sub: string
  to: string
  busca: string
}

export interface Resultado extends Entrada {
  score: number
}

export function normalizar(s: string) {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

let cache: Promise<Entrada[]> | null = null

export function indice(): Promise<Entrada[]> {
  cache ??= montarIndice().catch((erro: unknown) => {
    cache = null // erro não fica em cache: a próxima busca tenta de novo
    throw erro
  })
  return cache
}

async function montarIndice(): Promise<Entrada[]> {
  const entradas: Entrada[] = []

  // Páginas fixas
  const paginas: [string, string, string][] = [
    ['Início', '/', 'Página inicial'],
    ['Grade curricular', '/grade', 'Disciplinas da Licenciatura e do Bacharelado'],
    ['Fluxograma', '/fluxograma', 'Pré-requisitos: o que trava o quê'],
    ['Referências', '/referencias', 'Livros sugeridos por disciplina'],
    ['Tábuas de cálculo', '/tabuas', 'Derivadas e integrais'],
    ['Sugestões', '/sugestoes', 'Fale com a gente'],
    ['Projeto', '/projeto', 'O que é o estudos-física, para quem e como funciona'],
    ['O que já temos', '/conteudo', 'Mapa do site: páginas e recursos disponíveis'],
    ['Exercícios dos livros', '/exercicios', 'Capítulos do Halliday e do Stewart por volume e tópico'],
    ['Listas de exercícios', '/exercicios/listas', 'Exercícios resolvidos por disciplina e tópico'],
    ['Guia de ABNT', '/abnt', 'Citações, referências, formatação e checklist do trabalho'],
    ['Fale conosco', '/contato', 'Formulário de contato por e-mail'],
    ['Modelos de relatório', '/relatorios', 'Modelos em Markdown e LaTeX, estrutura e checklist do relatório'],
  ]
  for (const [titulo, to, sub] of paginas) {
    entradas.push({ id: `pagina:${to}`, tipo: 'Página', titulo, sub, to, busca: `${titulo} ${sub}` })
  }

  // Cursos
  for (const c of cursos) {
    entradas.push({
      id: `curso:${c.id}`,
      tipo: 'Curso',
      titulo: c.nome,
      sub: `Grade · ${grade.meta[c.id].turno ?? ''}`,
      to: `/grade/${c.id}`,
      busca: `${c.nome} grade curricular`,
    })
  }

  // Disciplinas (deduplicadas por código)
  const porCodigo = new Map<string, { nome: string; ocorrencias: string[] }>()
  for (const c of cursos) {
    for (const ano of grade.cursos[c.id]) {
      for (const d of ano.disciplinas) {
        const atual = porCodigo.get(d.codigo) ?? { nome: d.nome, ocorrencias: [] }
        atual.ocorrencias.push(`${c.nome} · ${ano.ano}`)
        porCodigo.set(d.codigo, atual)
      }
    }
  }
  for (const [codigo, { nome, ocorrencias }] of porCodigo) {
    entradas.push({
      id: `disciplina:${codigo}`,
      tipo: 'Disciplina',
      titulo: `${codigo} · ${nome}`,
      sub: ocorrencias.join(' / '),
      to: `/disciplina/${codigo}`,
      busca: `${codigo} ${nome} ${ocorrencias.join(' ')}`,
    })
  }

  // Fórmulas das tábuas
  for (const t of tabuas) {
    for (const secao of t.secoes) {
      for (const f of secao.formulas) {
        entradas.push({
          id: `tabua:${t.id}:${secao.titulo}:${f.nome}`,
          tipo: 'Tábua',
          titulo: f.nome,
          sub: `${t.titulo} · ${secao.titulo}`,
          to: `/tabuas/${t.id}`,
          busca: `${f.nome} ${f.latex} ${t.titulo} ${secao.titulo}`,
        })
      }
    }
  }

  // Listas de exercícios resolvidas
  for (const l of listas) {
    entradas.push({
      id: `lista:${l.id}`,
      tipo: 'Lista',
      titulo: l.titulo,
      sub: `Lista · ${l.topicos.join(', ')} · ${l.exercicios.length} exercícios`,
      to: `/exercicios/lista/${l.id}`,
      busca: `${l.titulo} ${l.subtitulo} ${l.topicos.join(' ')} ${l.nivel} ${
        porCodigo.get(l.disciplina)?.nome ?? ''
      } lista exercícios resoluções ${l.exercicios.map((e) => e.titulo).join(' ')}`,
    })
  }

  // Termos do glossário (vindos da API de conteúdo)
  for (const t of await carregarGlossario()) {
    entradas.push({
      id: `termo:${t.id}`,
      tipo: 'Termo',
      titulo: t.ingles ? `${t.termo} / ${t.ingles}` : t.termo,
      sub: `Glossário · ${t.area}`,
      to: `/?glossario=${t.id}`,
      busca: `${t.termo} ${t.ingles ?? ''} ${t.definicao} ${t.area} ${(t.sinonimos ?? []).join(' ')}`,
    })
  }

  // Livros sugeridos
  const nomeDaDisciplina = new Map<string, string>()
  for (const [codigo, { nome }] of porCodigo) nomeDaDisciplina.set(codigo, nome)
  for (const [codigo, lista] of Object.entries(referencias)) {
    for (const r of lista) {
      entradas.push({
        id: `ref:${codigo}:${r.autores}:${r.titulo}`,
        tipo: 'Referência',
        titulo: r.titulo,
        sub: `${r.autores} · ${nomeDaDisciplina.get(codigo) ?? codigo}`,
        to: `/disciplina/${codigo}`,
        busca: `${r.autores} ${r.titulo} ${r.nota ?? ''} ${nomeDaDisciplina.get(codigo) ?? ''}`,
      })
    }
  }

  return entradas
}

export async function buscar(q: string, limite = 20): Promise<Resultado[]> {
  const nq = normalizar(q.trim())
  if (nq.length < 2) return []
  const tokens = nq.split(/\s+/)

  const out: Resultado[] = []
  for (const e of await indice()) {
    const t = normalizar(e.titulo)
    const b = normalizar(e.busca)
    let score = 0
    if (t === nq) score = 100
    else if (t.startsWith(nq)) score = 80
    else if (t.includes(nq)) score = 60
    else if (b.includes(nq)) score = 40
    else if (tokens.every((tok) => b.includes(tok))) score = 20
    if (score > 0) out.push({ ...e, score })
  }

  return out.sort((a, b) => b.score - a.score || a.titulo.localeCompare(b.titulo, 'pt-BR')).slice(0, limite)
}
