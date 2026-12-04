import { useEffect, useRef, useState } from 'react'
import Icone from './Icone.jsx'
import brasao from '../assets/brasao-ufsm.png'
import { hoje } from '../data/personas.js'

export default function Header({ aluno, notificacoes = [], onNavegar }) {
  const [aberto, setAberto] = useState(false)
  const [lidas, setLidas] = useState(false)
  const area = useRef(null)
  const naoLidas = lidas ? 0 : notificacoes.length

  // Fecha a lista com Esc ou com um clique fora dela.
  useEffect(() => {
    if (!aberto) return
    const tecla = e => e.key === 'Escape' && setAberto(false)
    const clique = e => !area.current?.contains(e.target) && setAberto(false)
    document.addEventListener('keydown', tecla)
    document.addEventListener('mousedown', clique)
    return () => { document.removeEventListener('keydown', tecla); document.removeEventListener('mousedown', clique) }
  }, [aberto])

  const alternar = () => { setAberto(!aberto); setLidas(true) }
  const abrirDestino = n => { setAberto(false); if (n.destino) onNavegar(n.destino) }

  return (
    <header className="topbar">
      <div className="topbar-brand"><img className="brand-mark" src={brasao} alt="" /><strong>UFSM</strong></div>
      <div className="welcome">
        <h1>Olá, {aluno.primeiroNome}</h1>
        <p>{hoje.dataPorExtenso}</p>
      </div>
      <div className="head-actions">
        <div className="notification-wrap" ref={area}>
          <button
            aria-label={naoLidas ? `Notificações: ${naoLidas} novas` : 'Notificações'}
            aria-expanded={aberto}
            aria-controls="lista-notificacoes"
            className="bell"
            onClick={alternar}
          >
            <Icone nome="sino" tamanho={22} />
            {naoLidas > 0 && <span className="bell-badge" aria-hidden="true">{naoLidas}</span>}
          </button>
          {aberto && (
            <div className="notifications" id="lista-notificacoes">
              <strong>Notificações</strong>
              {notificacoes.length === 0
                ? <p>Você não possui novas notificações.</p>
                : (
                  <ul>
                    {notificacoes.map(n => (
                      <li key={n.titulo}>
                        <button onClick={() => abrirDestino(n)}>
                          <b>{n.titulo}</b>
                          <span>{n.texto}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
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
