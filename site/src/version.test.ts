import { describe, expect, it } from 'vitest'
import { parseVersao, rotuloVersao, urlCommit } from './version'

describe('versão do site', () => {
  it('lê o version.json publicado', () => {
    expect(
      parseVersao({ version: '0.2.0', sha: 'abc1234def', builtAt: '2026-12-21T00:00:00Z' }),
    ).toEqual({ version: '0.2.0', sha: 'abc1234def', builtAt: '2026-12-21T00:00:00Z' })
  })

  it('ignora version.json antigo ou inválido', () => {
    expect(parseVersao({ sha: 'abc1234' })).toBeNull()
    expect(parseVersao(null)).toBeNull()
    expect(parseVersao('0.2.0')).toBeNull()
  })

  it('mostra a versão com o sha curto', () => {
    expect(rotuloVersao({ version: '0.2.0', sha: 'abc1234def', builtAt: null })).toBe(
      'v0.2.0 · abc1234',
    )
  })

  it('marca build local sem commit', () => {
    expect(rotuloVersao({ version: '0.2.0', sha: null, builtAt: null })).toBe('v0.2.0-dev')
    expect(rotuloVersao({ version: '0.2.0', sha: 'dev', builtAt: null })).toBe('v0.2.0-dev')
  })

  it('aponta para o commit no GitHub', () => {
    expect(urlCommit('abc1234')).toBe(
      'https://github.com/LucasAMatos/estudos-fisica/commit/abc1234',
    )
  })
})
