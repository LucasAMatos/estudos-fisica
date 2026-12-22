import type { Termo } from '../data/glossario'

interface RespostaGlossario {
  ok: boolean
  termos: Termo[]
  erro?: string
}

let cache: Promise<Termo[]> | null = null

// Busca o glossário na API uma vez por sessão: drawer e busca global
// compartilham a mesma requisição. Erro não fica em cache, então dá para tentar de novo.
export function carregarGlossario(): Promise<Termo[]> {
  cache ??= fetch('/api/glossario')
    .then(async (resposta) => {
      if (!resposta.ok) throw new Error(`glossário: HTTP ${resposta.status}`)
      const dados = (await resposta.json()) as RespostaGlossario
      if (!dados.ok || !Array.isArray(dados.termos)) throw new Error('glossário: resposta inválida')
      return dados.termos
    })
    .catch((erro: unknown) => {
      cache = null
      throw erro
    })
  return cache
}
