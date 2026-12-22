// Verificação de atualização do service worker quando o PWA volta a ficar
// visível (#92). O navegador só procura SW novo em navegação/relançamento, então
// um app instalado que fica dias em segundo plano nunca vê o aviso de versão nova.

const INTERVALO_PADRAO_MS = 60 * 60 * 1000

export interface RegistroSW {
  update: () => Promise<unknown>
}

/**
 * Cria o verificador com throttle: chama `registro.update()` no máximo uma vez
 * por intervalo. A primeira chamada logo após abrir não verifica de novo (o
 * navegador acabou de checar ao carregar).
 */
export function criarVerificadorDeAtualizacao(
  registro: RegistroSW,
  agora: () => number = () => Date.now(),
  intervalo = INTERVALO_PADRAO_MS,
) {
  let ultima = agora()
  return function verificar(): boolean {
    const t = agora()
    if (t - ultima < intervalo) return false
    ultima = t
    void registro.update().catch(() => {
      // Offline ou SW indisponível: tenta de novo na próxima retomada.
    })
    return true
  }
}
