// Flags de funcionalidade do site (#84).
//
// Toda flag mora aqui e é usada como `flags.<nome>`; nunca declare uma
// constante local em página ou componente. A convenção completa (nome,
// remoção, quando não usar flag) está no CONTRIBUTING.md.

const padroes = {
  // Implementado, mas oculto na interface. Remover a flag (e o código morto)
  // quando o recurso for publicado ou descartado.
  copiarLatex: false,
} as const satisfies Record<string, boolean>

export type NomeFlag = keyof typeof padroes

// Override para QA local: em desenvolvimento, `?flag=copiarLatex` (ou
// `?flag=uma,outra`) liga flags só naquela sessão do navegador. Em produção o
// parâmetro é ignorado, para funcionalidade incompleta não vazar para o usuário.
export function flagsDaBusca(
  busca: string,
  permitirOverride: boolean,
): Partial<Record<NomeFlag, boolean>> {
  if (!permitirOverride) return {}
  const nomes = new URLSearchParams(busca)
    .getAll('flag')
    .flatMap((valor) => valor.split(','))
    .map((valor) => valor.trim())
    .filter((valor): valor is NomeFlag => Object.hasOwn(padroes, valor))
  return Object.fromEntries(nomes.map((nome) => [nome, true]))
}

export const flags: Readonly<Record<NomeFlag, boolean>> = Object.freeze({
  ...padroes,
  ...flagsDaBusca(typeof window === 'undefined' ? '' : window.location.search, import.meta.env.DEV),
})
