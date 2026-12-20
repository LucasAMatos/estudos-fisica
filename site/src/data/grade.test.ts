import { describe, expect, it } from 'vitest'
import { cursos, grade, totalDisciplinas } from './grade'

describe('dados da grade', () => {
  it('tem as duas habilitações com anos', () => {
    expect(grade.cursos.licenciatura).toHaveLength(5)
    expect(grade.cursos.bacharelado).toHaveLength(4)
  })

  it('todo pré-requisito resolvido existe no mesmo curso', () => {
    for (const c of cursos) {
      const codigos = new Set(grade.cursos[c.id].flatMap((a) => a.disciplinas.map((d) => d.codigo)))
      for (const ano of grade.cursos[c.id]) {
        for (const d of ano.disciplinas) {
          for (const p of d.prereqCodes) {
            expect(codigos, `${d.codigo} -> ${p}`).toContain(p)
          }
        }
      }
    }
  })

  it('toda disciplina tem ementa da PROGRAD', () => {
    for (const c of cursos) {
      for (const ano of grade.cursos[c.id]) {
        for (const d of ano.disciplinas) {
          expect(d.ementa, d.codigo).toBeTruthy()
        }
      }
    }
  })

  it('mapeia mais de 60 disciplinas únicas', () => {
    expect(totalDisciplinas()).toBeGreaterThan(60)
  })
})
