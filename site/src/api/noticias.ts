export interface Noticia {
  titulo: string
  fonte: string
  data: string | null
  resumo: string
  link: string
}

interface RespostaNoticias {
  ok: boolean
  noticias: Noticia[]
  erro?: string
}

// Busca as notícias agregadas pelo Worker (#86). Sem cache aqui: o próprio
// Worker guarda o resultado por alguns minutos, e um erro não pode ficar preso.
export async function carregarNoticias(): Promise<Noticia[]> {
  const resposta = await fetch('/api/noticias')
  if (!resposta.ok) throw new Error(`notícias: HTTP ${resposta.status}`)
  const dados = (await resposta.json()) as RespostaNoticias
  if (!dados.ok || !Array.isArray(dados.noticias)) throw new Error('notícias: resposta inválida')
  return dados.noticias
}
