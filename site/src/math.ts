import katex from 'katex'

// Renderiza matemática inline ($...$) e em bloco ($$...$$) dentro do HTML das listas.
// Só recebe conteúdo próprio do site (nunca texto enviado por usuário): o restante
// do HTML passa direto e o KaTeX escapa o que está dentro da matemática.
const cache = new Map<string, string>()

export function renderizarMath(html: string): string {
  const salvo = cache.get(html)
  if (salvo !== undefined) return salvo
  const saida = html.replace(
    /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g,
    (_, bloco: string | undefined, inline: string | undefined) => {
      const display = bloco !== undefined
      return katex.renderToString((display ? bloco : inline)!.trim(), {
        throwOnError: false,
        displayMode: display,
      })
    },
  )
  cache.set(html, saida)
  return saida
}
