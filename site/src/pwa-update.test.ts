import { describe, expect, it, vi } from 'vitest'
import { criarVerificadorDeAtualizacao } from './pwa-update'

describe('verificação de atualização do PWA', () => {
  it('chama update no máximo uma vez por hora', () => {
    const update = vi.fn().mockResolvedValue(undefined)
    let agora = 1_000_000
    const verificar = criarVerificadorDeAtualizacao({ update }, () => agora)

    // Logo após abrir: o navegador acabou de checar, não repete.
    expect(verificar()).toBe(false)
    agora += 30 * 60 * 1000
    expect(verificar()).toBe(false)
    agora += 31 * 60 * 1000
    expect(verificar()).toBe(true)
    expect(update).toHaveBeenCalledTimes(1)

    agora += 10 * 60 * 1000
    expect(verificar()).toBe(false)
    expect(update).toHaveBeenCalledTimes(1)
  })

  it('não quebra quando update falha (offline)', async () => {
    const update = vi.fn().mockRejectedValue(new Error('offline'))
    let agora = 0
    const verificar = criarVerificadorDeAtualizacao({ update }, () => agora)
    agora += 61 * 60 * 1000
    expect(verificar()).toBe(true)
    // Deixa a rejeição tratada assentar: nada de unhandled rejection.
    await Promise.resolve()
    expect(update).toHaveBeenCalledTimes(1)
  })
})
