import type { Termo } from './data/glossario'

// Helpers puros do glossário: recebem a lista, nunca importam os dados.
// Assim o cliente pode usá-los sem trazer o glossário inteiro para o bundle (#85).

export function normalizar(s: string) {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export function letraDoTermo(t: Termo): string {
  const c = normalizar(t.termo).charAt(0).toUpperCase()
  return /[A-Z]/.test(c) ? c : '#'
}

export interface Grupo {
  letra: string
  termos: Termo[]
}

/** Agrupa por letra inicial e ordena em pt-BR; termos sem letra vão para o fim. */
export function agruparPorLetra(lista: Termo[]): Grupo[] {
  const mapa = new Map<string, Termo[]>()
  for (const t of lista) {
    const letra = letraDoTermo(t)
    const atual = mapa.get(letra) ?? []
    atual.push(t)
    mapa.set(letra, atual)
  }
  return [...mapa.entries()]
    .map(([letra, termosDaLetra]) => ({
      letra,
      termos: termosDaLetra.sort((a, b) => a.termo.localeCompare(b.termo, 'pt-BR')),
    }))
    .sort((a, b) =>
      a.letra === '#' ? 1 : b.letra === '#' ? -1 : a.letra.localeCompare(b.letra, 'pt-BR'),
    )
}

/** Filtro local: procura no termo, definição, área, sinônimos e equivalente em inglês. */
export function filtrarTermos(q: string, lista: Termo[]): Termo[] {
  const nq = normalizar(q.trim())
  if (!nq) return lista
  return lista.filter((t) =>
    normalizar(
      [t.termo, t.ingles ?? '', t.definicao, t.area, ...(t.sinonimos ?? [])].join(' '),
    ).includes(nq),
  )
}
