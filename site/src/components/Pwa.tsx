import { useEffect, useState } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'

interface PromptInstalacao extends Event {
  prompt: () => Promise<void>
}

const CHAVE_DISPENSA = 'estudos-fisica-instalar'

export default function Pwa() {
  const [instalavel, setInstalavel] = useState<PromptInstalacao | null>(null)
  const [dispensado, setDispensado] = useState(
    () => sessionStorage.getItem(CHAVE_DISPENSA) === 'dispensado',
  )

  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW()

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
          <span>Nova versão disponível.</span>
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
    </>
  )
}
