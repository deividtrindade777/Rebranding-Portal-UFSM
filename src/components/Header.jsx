import { useState } from 'react'
import { hoje } from '../data/personas.js'

export default function Header({ aluno }) {
  const [notificacoesAbertas, setNotificacoesAbertas] = useState(false)
  return (
    <header className="topbar">
      <div className="topbar-brand" aria-hidden="true"><span className="brand-mark">◇</span><strong>UFSM</strong></div>
      <div className="welcome">
        <h1>Olá, {aluno.primeiroNome}</h1>
        <p>{hoje.dataPorExtenso}</p>
      </div>
      <div className="head-actions">
        <div className="notification-wrap">
          <button
            aria-label="Notificações"
            aria-expanded={notificacoesAbertas}
            className="bell"
            onClick={() => setNotificacoesAbertas(!notificacoesAbertas)}
          >
            <span aria-hidden="true">♧</span>
          </button>
          {notificacoesAbertas && (
            <div className="notifications" role="status">
              <strong>Notificações</strong>
              <p>Você não possui novas notificações.</p>
            </div>
          )}
        </div>
        <div className="profile">
          <div><b>{aluno.nome}</b><span>{aluno.curso} · {aluno.semestreDoCurso}</span></div>
          <div className="avatar" aria-hidden="true">{aluno.iniciais}</div>
        </div>
      </div>
    </header>
  )
}
