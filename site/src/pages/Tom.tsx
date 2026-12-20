import { marked } from 'marked'
import guia from '../../../docs/guia-de-tom.md?raw'

export default function Tom() {
  const html = marked.parse(guia, { async: false })
  return <article className="prose" dangerouslySetInnerHTML={{ __html: html }} />
}
