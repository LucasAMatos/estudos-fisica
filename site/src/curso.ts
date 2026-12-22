import type { CursoId } from './data/grade'

// Curso escolhido pelo estudante, lembrado entre acessos (#55).
const CHAVE = 'estudos-fisica-curso'

export function lerCurso(): CursoId | null {
  try {
    const curso = localStorage.getItem(CHAVE)
    return curso === 'licenciatura' || curso === 'bacharelado' ? curso : null
  } catch {
    // Modo privado / storage bloqueado: segue sem lembrar.
    return null
  }
}

export function salvarCurso(curso: CursoId) {
  try {
    localStorage.setItem(CHAVE, curso)
  } catch {
    // sem storage: só não persiste
  }
}

export function limparCurso() {
  try {
    localStorage.removeItem(CHAVE)
  } catch {
    // sem storage: nada a limpar
  }
}
