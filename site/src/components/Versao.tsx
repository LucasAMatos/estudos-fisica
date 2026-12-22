import { rotuloVersao, urlCommit, versaoAtual } from '../version'
import LinkExterno from './LinkExterno'

// Mostra a versão da build em execução (não a do servidor): no PWA em cache
// continua sendo a versão que a pessoa está usando.
export default function Versao() {
  const versao = versaoAtual()
  const rotulo = rotuloVersao(versao)

  return (
    <span className="versao" title={versao.sha ? `Commit ${versao.sha}` : 'Build local, sem commit publicado'}>
      {versao.sha ? <LinkExterno href={urlCommit(versao.sha)}>{rotulo}</LinkExterno> : rotulo}
    </span>
  )
}
