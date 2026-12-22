import { useEffect, useState } from 'react'

interface Item {
  id: string
  texto: string
  nivel: number
}

function slug(texto: string) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// Sumário automático "Nesta página" (#47): lê os títulos do conteúdo,
// acompanha a rolagem e é recolhível fora do desktop largo.
export default function Sumario({ incluirH3 = false }: { incluirH3?: boolean }) {
  const [itens, setItens] = useState<Item[]>([])
  const [ativo, setAtivo] = useState('')
  const [aberto, setAberto] = useState(false)

  // Coleta os títulos uma vez, criando ids estáveis quando faltam.
  useEffect(() => {
    const seletor = incluirH3 ? '#conteudo h2, #conteudo h3' : '#conteudo h2'
    const elementos = [...document.querySelectorAll<HTMLElement>(seletor)]
    const usados = new Set([...document.querySelectorAll<HTMLElement>('[id]')].map((e) => e.id))
    const lista: Item[] = []
    for (const el of elementos) {
      const texto = (el.textContent ?? '').trim()
      if (!texto) continue
      if (!el.id) {
        const base = slug(texto) || 'secao'
        let id = base
        let n = 2
        while (usados.has(id)) id = `${base}-${n++}`
        el.id = id
        usados.add(id)
      }
      lista.push({ id: el.id, texto, nivel: el.tagName === 'H3' ? 3 : 2 })
    }
    setItens(lista)
  }, [incluirH3])

  // Desktop largo: fixo na lateral. No resto: recolhível.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1400px)')
    const aplicar = () => setAberto(mq.matches)
    aplicar()
    mq.addEventListener('change', aplicar)
    return () => mq.removeEventListener('change', aplicar)
  }, [])

  // Scrollspy: marca a última seção que passou do topo.
  useEffect(() => {
    if (itens.length < 3) return
    const aoRolar = () => {
      let atual = itens[0].id
      for (const item of itens) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= 140) atual = item.id
      }
      setAtivo(atual)
    }
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    window.addEventListener('resize', aoRolar)
    return () => {
      window.removeEventListener('scroll', aoRolar)
      window.removeEventListener('resize', aoRolar)
    }
  }, [itens])

  if (itens.length < 3) return null

  return (
    <details
      className="sumario"
      open={aberto}
      onToggle={(e) => setAberto((e.currentTarget as HTMLDetailsElement).open)}
    >
      <summary>Nesta página</summary>
      <ul>
        {itens.map((item) => (
          <li key={item.id} className={item.nivel === 3 ? 'nivel-3' : undefined}>
            <a href={`#${item.id}`} aria-current={ativo === item.id ? 'location' : undefined}>
              {item.texto}
            </a>
          </li>
        ))}
      </ul>
    </details>
  )
}
