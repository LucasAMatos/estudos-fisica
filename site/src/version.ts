// Versão do site: `site/package.json` é a fonte da verdade.
// O build injeta a versão e o commit em `__APP_VERSION__`/`__COMMIT_SHA__`.

export interface VersaoSite {
  version: string
  sha: string | null
  builtAt: string | null
}

const REPO = 'https://github.com/LucasAMatos/estudos-fisica'

// Versão da build que está rodando (mesmo offline, no PWA).
export function versaoAtual(): VersaoSite {
  const sha = typeof __COMMIT_SHA__ === 'string' && __COMMIT_SHA__ !== 'dev' ? __COMMIT_SHA__ : null
  return { version: __APP_VERSION__, sha, builtAt: null }
}

// Lê o version.json publicado, tolerando o formato antigo (só `sha`).
export function parseVersao(dados: unknown): VersaoSite | null {
  if (!dados || typeof dados !== 'object') return null
  const d = dados as Record<string, unknown>
  if (typeof d.version !== 'string') return null
  return {
    version: d.version,
    sha: typeof d.sha === 'string' ? d.sha : null,
    builtAt: typeof d.builtAt === 'string' ? d.builtAt : null,
  }
}

// Versão no ar agora (usada no aviso de atualização do PWA).
export async function buscarVersaoPublicada(
  fetchImpl: typeof fetch = fetch,
): Promise<VersaoSite | null> {
  try {
    const resposta = await fetchImpl('/version.json', { cache: 'no-store' })
    if (!resposta.ok) return null
    return parseVersao(await resposta.json())
  } catch {
    return null
  }
}

export function shaCurto(sha: string | null): string | null {
  if (!sha || sha === 'dev') return null
  return sha.slice(0, 7)
}

export function rotuloVersao(v: VersaoSite): string {
  const sha = shaCurto(v.sha)
  return sha ? `v${v.version} · ${sha}` : `v${v.version}-dev`
}

export function urlCommit(sha: string): string {
  return `${REPO}/commit/${sha}`
}
