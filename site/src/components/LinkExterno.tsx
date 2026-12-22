import { AnchorHTMLAttributes } from 'react'

/**
 * Link para fora do site.
 * Regra do projeto: link externo abre em nova aba e não dá acesso à página de
 * origem (noopener/noreferrer). Prefira este componente a um <a href="https://...">.
 */
export default function LinkExterno({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}
