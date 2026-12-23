// Dica de instalação do PWA no iOS (#114): o Safari não dispara
// `beforeinstallprompt`, então o app ensina o caminho manual
// (Compartilhar → Adicionar à Tela de Início).

// Navegadores de terceiros no iOS não têm o mesmo menu do Safari.
const OUTROS_NAVEGADORES = /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/i

export interface AmbienteInstalacao {
  userAgent: string
  /** maxTouchPoints: o iPadOS 13+ se identifica como "Macintosh". */
  maxTouchPoints?: number
  /** display-mode: standalone ou navigator.standalone. */
  standalone: boolean
  /** O estudante já dispensou a dica nesta sessão. */
  dispensado: boolean
}

/** iPhone/iPad/iPod, incluindo iPadOS que se passa por Mac. */
export function ehIos(userAgent: string, maxTouchPoints = 0): boolean {
  if (/iPhone|iPad|iPod/.test(userAgent)) return true
  return /Macintosh/.test(userAgent) && maxTouchPoints > 1
}

/** Decide se a dica de instalação do iOS deve aparecer. */
export function deveMostrarDicaIos({
  userAgent,
  maxTouchPoints = 0,
  standalone,
  dispensado,
}: AmbienteInstalacao): boolean {
  if (dispensado || standalone) return false
  if (!ehIos(userAgent, maxTouchPoints)) return false
  return !OUTROS_NAVEGADORES.test(userAgent)
}
