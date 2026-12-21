import gradeJson from './grade.json'

export interface Disciplina {
  codigo: string
  nome: string
  oferta: string
  ch: number
  prereq: string | null
  prereqCodes: string[]
  ementa: string | null
}

export interface Ano {
  ano: string
  disciplinas: Disciplina[]
}

export interface CursoMeta {
  turno?: string
  duracao?: string
  carga?: string
  foco?: string
}

export type CursoId = 'licenciatura' | 'bacharelado'

export interface ColunaGrade {
  chave: string
  titulo: string
  ano: string
  oferta: string
  disciplinas: Disciplina[]
}

const ORDEM_OFERTA = ['1S', '2S', 'A']

const ROTULOS_OFERTA: Record<string, string> = {
  '1S': '1º semestre',
  '2S': '2º semestre',
  A: 'anual',
}

export function ofertaLabel(oferta: string) {
  return ROTULOS_OFERTA[oferta] ?? oferta
}

// Quebra a grade do curso em colunas: uma por semestre de oferta (1S/2S) e,
// quando existe, uma para as disciplinas anuais (A), que valem para o ano todo.
export function semestresDoCurso(curso: CursoId): ColunaGrade[] {
  const colunas: ColunaGrade[] = []
  for (const ano of grade.cursos[curso]) {
    const ofertas = [...new Set(ano.disciplinas.map((d) => d.oferta))]
    ofertas.sort((a, b) => ordemDaOferta(a) - ordemDaOferta(b))
    for (const oferta of ofertas) {
      colunas.push({
        chave: `${ano.ano}-${oferta}`,
        titulo: `${ano.ano} · ${ofertaLabel(oferta)}`,
        ano: ano.ano,
        oferta,
        disciplinas: ano.disciplinas.filter((d) => d.oferta === oferta),
      })
    }
  }
  return colunas
}

function ordemDaOferta(oferta: string) {
  const i = ORDEM_OFERTA.indexOf(oferta)
  return i === -1 ? ORDEM_OFERTA.length : i
}

export interface GradeData {
  meta: Record<CursoId, CursoMeta>
  cursos: Record<CursoId, Ano[]>
}

export const grade = gradeJson as GradeData

export const cursos: { id: CursoId; nome: string }[] = [
  { id: 'licenciatura', nome: 'Licenciatura' },
  { id: 'bacharelado', nome: 'Bacharelado' },
]

export const cursosPorCodigo = cursos.map((c) => c.id)

export function disciplinaPorCodigo(codigo: string) {
  const ocorrencias: { curso: CursoId; cursoNome: string; ano: string; disciplina: Disciplina }[] = []
  for (const { id, nome } of cursos) {
    for (const ano of grade.cursos[id]) {
      for (const d of ano.disciplinas) {
        if (d.codigo.toLowerCase() === codigo.toLowerCase()) {
          ocorrencias.push({ curso: id, cursoNome: nome, ano: ano.ano, disciplina: d })
        }
      }
    }
  }
  return ocorrencias
}

export function totalDisciplinas() {
  const codes = new Set<string>()
  for (const curso of cursos) {
    for (const ano of grade.cursos[curso.id]) for (const d of ano.disciplinas) codes.add(d.codigo)
  }
  return codes.size
}
