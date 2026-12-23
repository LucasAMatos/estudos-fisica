import { useSyncExternalStore } from 'react'

// Seção de notícias oculta pelo estudante, lembrada entre acessos (#86).
// Mesmo padrão de preferências do tema e do curso: localStorage, com
// fallback silencioso quando o storage está bloqueado.
const CHAVE = 'estudos-fisica-noticias-ocultas'
const EVENTO = 'estudos-fisica:noticias'

export function lerNoticiasOcultas(): boolean {
  try {
    return localStorage.getItem(CHAVE) === '1'
  } catch {
    return false
  }
}

export function salvarNoticiasOcultas(ocultas: boolean) {
  try {
    if (ocultas) localStorage.setItem(CHAVE, '1')
    else localStorage.removeItem(CHAVE)
  } catch {
    // sem storage: só não persiste
  }
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(EVENTO))
}

// Seção e rodapé (link de reexibir) vivem em lados diferentes da árvore:
// o evento interno + o evento `storage` (outras abas) mantêm os dois em sincronia.
function inscrever(callback: () => void) {
  window.addEventListener(EVENTO, callback)
  window.addEventListener('storage', callback)
  return () => {
    window.removeEventListener(EVENTO, callback)
    window.removeEventListener('storage', callback)
  }
}

export function useNoticiasOcultas() {
  const ocultas = useSyncExternalStore(inscrever, lerNoticiasOcultas)
  return [ocultas, salvarNoticiasOcultas] as const
}
