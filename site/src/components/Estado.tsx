import { ReactNode } from 'react'

export function Carregando({ texto = 'Carregando…' }: { texto?: string }) {
  return (
    <p className="estado estado-carregando" role="status">
      {texto}
    </p>
  )
}

export function Vazio({
  titulo,
  children,
  acao,
}: {
  titulo: string
  children?: ReactNode
  acao?: ReactNode
}) {
  return (
    <div className="estado estado-vazio">
      <strong>{titulo}</strong>
      {children && <p>{children}</p>}
      {acao}
    </div>
  )
}

export function Erro({ mensagem, onRetry }: { mensagem: string; onRetry?: () => void }) {
  return (
    <div className="estado estado-erro" role="alert">
      <strong>Algo deu errado.</strong>
      <p>{mensagem}</p>
      {onRetry && (
        <button type="button" className="btn btn-secundario" onClick={onRetry}>
          Tentar de novo
        </button>
      )}
    </div>
  )
}

export function Sucesso({
  titulo,
  children,
  acao,
}: {
  titulo: string
  children?: ReactNode
  acao?: ReactNode
}) {
  return (
    <div className="estado estado-sucesso" role="status">
      <strong>{titulo}</strong>
      {children && <p>{children}</p>}
      {acao}
    </div>
  )
}
