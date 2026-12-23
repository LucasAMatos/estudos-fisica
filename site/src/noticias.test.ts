import { afterEach, describe, expect, it, vi } from 'vitest'
import { lerNoticiasOcultas, salvarNoticiasOcultas } from './noticias'

function storageEmMemoria() {
  const dados = new Map<string, string>()
  return {
    getItem: (chave: string) => dados.get(chave) ?? null,
    setItem: (chave: string, valor: string) => void dados.set(chave, valor),
    removeItem: (chave: string) => void dados.delete(chave),
  }
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('preferência de ocultar notícias', () => {
  it('começa visível e alterna entre oculta e visível', () => {
    vi.stubGlobal('localStorage', storageEmMemoria())
    expect(lerNoticiasOcultas()).toBe(false)
    salvarNoticiasOcultas(true)
    expect(lerNoticiasOcultas()).toBe(true)
    salvarNoticiasOcultas(false)
    expect(lerNoticiasOcultas()).toBe(false)
  })

  it('não quebra com storage bloqueado', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('bloqueado')
      },
      setItem: () => {
        throw new Error('bloqueado')
      },
      removeItem: () => {
        throw new Error('bloqueado')
      },
    })
    expect(lerNoticiasOcultas()).toBe(false)
    expect(() => salvarNoticiasOcultas(true)).not.toThrow()
    expect(() => salvarNoticiasOcultas(false)).not.toThrow()
  })
})
