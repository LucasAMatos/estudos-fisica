import { useEffect, useRef, useState } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import { buscarVersaoPublicada, rotuloVersao, type VersaoSite } from '../version'
import { criarVerificadorDeAtualizacao } from '../pwa-update'
import { deveMostrarDicaIos } from '../pwa-install'

interface PromptInstalacao extends Event {
  prompt: () => Promise<void>
}

const CHAVE_DISPENSA = 'estudos-fisica-instalar'

export default function Pwa() {
  const [instalavel, setInstalavel] = useState<PromptInstalacao | null>(null)
  const [dicaIos, setDicaIos] = useState(false)
  const [dispensado, setDispensado] = useState(
    () => sessionStorage.getItem(CHAVE_DISPENSA) === 'dispensado',
  )
  const [novaVersao, setNovaVersao] = useState<VersaoSite | null>(null)
  const verificarAtualizacao = useRef<(() => boolean) | null>(null)

  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_swUrl, registration) {
      if (registration) verificarAtualizacao.current = criarVerificadorDeAtualizacao(registration)
    },
  })

  // #92: ao retomar o app, procura SW novo (no máximo 1×/h).
  useEffect(() => {
    function aoMudarVisibilidade() {
      if (document.visibilityState === 'visible') verificarAtualizacao.current?.()
    }
    document.addEventListener('visibilitychange', aoMudarVisibilidade)
    return () => document.removeEventListener('visibilitychange', aoMudarVisibilidade)
  }, [])

  useEffect(() => {
    if (!needRefresh) {
      setNovaVersao(null)
      return
    }
    let ativo = true
    buscarVersaoPublicada().then((v) => {
      if (ativo) setNovaVersao(v)
    })
    return () => {
      ativo = false
    }
  }, [needRefresh])

  useEffect(() => {
    function aoPrompt(e: Event) {
      e.preventDefault()
      setInstalavel(e as PromptInstalacao)
    }
    function instalado() {
      setInstalavel(null)
    }
    window.addEventListener('beforeinstallprompt', aoPrompt)
    window.addEventListener('appinstalled', instalado)
    return () => {
      window.removeEventListener('beforeinstallprompt', aoPrompt)
      window.removeEventListener('appinstalled', instalado)
    }
  }, [])

  // #120: a altura do rodapé sticky varia com a quebra do texto. O toast usa
  // --rodape-h para ficar sempre acima dele.
  useEffect(() => {
    const rodape = document.querySelector('.footer')
    if (!rodape) return
    const medir = () => {
      document.documentElement.style.setProperty(
        '--rodape-h',
        `${rodape.getBoundingClientRect().height}px`,
      )
    }
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(rodape)
    return () => {
      observador.disconnect()
      document.documentElement.style.removeProperty('--rodape-h')
    }
  }, [])

  // #114: iOS/Safari não tem beforeinstallprompt; a dica é manual.
  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true
    setDicaIos(
      deveMostrarDicaIos({
        userAgent: navigator.userAgent,
        maxTouchPoints: navigator.maxTouchPoints,
        standalone,
        dispensado: sessionStorage.getItem(CHAVE_DISPENSA) === 'dispensado',
      }),
    )
  }, [])

  async function instalar() {
    if (!instalavel) return
    await instalavel.prompt()
    setInstalavel(null)
  }

  function dispensar() {
    sessionStorage.setItem(CHAVE_DISPENSA, 'dispensado')
    setDispensado(true)
  }

  return (
    <>
      {needRefresh && (
        <div className="pwa-toast" role="status">
          <span>
            Nova versão disponível{novaVersao ? `: ${rotuloVersao(novaVersao)}` : ''}.
          </span>
          <button className="btn" onClick={() => updateServiceWorker(true)}>
            Recarregar
          </button>
          <button className="btn btn-secundario" onClick={() => setNeedRefresh(false)}>
            Depois
          </button>
        </div>
      )}
      {instalavel && !dispensado && !needRefresh && (
        <div className="pwa-toast" role="status">
          <span>Instalar o estudos-física na tela inicial?</span>
          <button className="btn" onClick={instalar}>
            Instalar
          </button>
          <button className="btn btn-secundario" onClick={dispensar}>
            Agora não
          </button>
        </div>
      )}
      {!instalavel && dicaIos && !dispensado && !needRefresh && (
        <div className="pwa-toast" role="status">
          <span>Instalar na tela inicial: Compartilhar → Adicionar à Tela de Início.</span>
          <button className="btn btn-secundario" onClick={dispensar}>
            Agora não
          </button>
        </div>
      )}
    </>
  )
}
