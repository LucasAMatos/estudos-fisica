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
