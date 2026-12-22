import { Component, ErrorInfo, ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface Props {
  children: ReactNode
  // Muda quando a rota muda: limpa o erro para a nova página tentar renderizar.
  resetKey: string
}

interface State {
  erro: Error | null
}

// Fronteira de erro das rotas: um chunk que falha ao carregar não pode derrubar o app inteiro.
export default class ErroRota extends Component<Props, State> {
  state: State = { erro: null }

  static getDerivedStateFromError(erro: Error): State {
    return { erro }
  }

  componentDidCatch(erro: Error, info: ErrorInfo) {
    console.error('Erro ao carregar a rota:', erro, info.componentStack)
  }

  componentDidUpdate(anterior: Props) {
    if (this.state.erro && anterior.resetKey !== this.props.resetKey) {
      this.setState({ erro: null })
    }
  }

  render() {
    if (!this.state.erro) return this.props.children

    return (
      <div className="estado estado-erro" role="alert">
        <strong>Não foi possível carregar esta página.</strong>
        <p>Pode ser a conexão ou uma versão nova do site. Tente de novo.</p>
        <p className="erro-rota-acoes">
          <button type="button" className="btn" onClick={() => window.location.reload()}>
            Recarregar
          </button>
          <Link to="/" className="btn btn-secundario" onClick={() => this.setState({ erro: null })}>
            Voltar ao início
          </Link>
        </p>
      </div>
    )
  }
}
