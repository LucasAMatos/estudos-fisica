import { describe, expect, it } from 'vitest'
import { cursos, grade, semestresDoCurso, totalDisciplinas } from './grade'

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

describe('grade por semestre', () => {
  it('não perde nem duplica disciplina em nenhum curso', () => {
    for (const c of cursos) {
      const naGrade = grade.cursos[c.id].flatMap((a) => a.disciplinas.map((d) => d.codigo))
      const nosSemestres = semestresDoCurso(c.id).flatMap((col) => col.disciplinas.map((d) => d.codigo))
      expect(nosSemestres.sort()).toEqual(naGrade.sort())
    }
  })

  it('mantém as disciplinas anuais numa coluna própria', () => {
    const colunas = semestresDoCurso('bacharelado')
    const anuais = colunas.filter((c) => c.oferta === 'A')
    expect(anuais.length).toBeGreaterThan(0)
    const naGrade = grade.cursos.bacharelado.flatMap((a) => a.disciplinas).filter((d) => d.oferta === 'A')
    expect(anuais.flatMap((c) => c.disciplinas).map((d) => d.codigo).sort()).toEqual(
      naGrade.map((d) => d.codigo).sort(),
    )
  })

  it('ordena 1S, 2S e anual dentro de cada ano', () => {
    const ordem = ['1S', '2S', 'A']
    const porAno = new Map<string, string[]>()
    for (const col of semestresDoCurso('bacharelado')) {
      porAno.set(col.ano, [...(porAno.get(col.ano) ?? []), col.oferta])
    }
    for (const ofertas of porAno.values()) {
      const indices = ofertas.map((o) => ordem.indexOf(o))
      expect(indices).toEqual([...indices].sort((a, b) => a - b))
    }
  })

  it('tem título com ano e semestre', () => {
    const titulos = semestresDoCurso('licenciatura').map((c) => c.titulo)
    expect(titulos[0]).toBe('1º ano · 1º semestre')
    expect(titulos).toContain('1º ano · 2º semestre')
  })
})
