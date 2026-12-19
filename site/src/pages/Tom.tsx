import { marked } from 'marked'
import guia from '../../../docs/guia-de-tom.md?raw'

export default function Tom() {
  return (
    <article className="prose" dangerouslySetInnerHTML={{ __html: marked.parse(guia) }} />
  )
}
