import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import LinkExterno from './LinkExterno'

describe('LinkExterno', () => {
  it('abre em nova aba e corta o acesso à página de origem', () => {
    const html = renderToStaticMarkup(<LinkExterno href="https://exemplo.com">Exemplo</LinkExterno>)
    expect(html).toContain('href="https://exemplo.com"')
    expect(html).toContain('target="_blank"')
    expect(html).toContain('rel="noopener noreferrer"')
  })

  it('não deixa o chamador sobrescrever target/rel', () => {
    const html = renderToStaticMarkup(
      <LinkExterno href="https://exemplo.com" target="_self" rel="opener">
        Exemplo
      </LinkExterno>,
    )
    expect(html).toContain('target="_blank"')
    expect(html).toContain('rel="noopener noreferrer"')
    expect(html).not.toContain('_self')
  })
})
