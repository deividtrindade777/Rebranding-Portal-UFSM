import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Icone from './Icone.jsx'

// Menu do perfil: abre ao clicar no nome/avatar do cabeçalho.
// Mostra os dados do aluno, atalhos de cadastro e serviços, a troca de persona (só para demonstrar o protótipo) e Sair.
export default function MenuPerfil({ aluno, outra, onNavegar }) {
  const [aberto, setAberto] = useState(false)
  const [saiu, setSaiu] = useState(false)
  const area = useRef(null)
  const botao = useRef(null)
  const menu = useRef(null)

  const itens = () => [...(menu.current?.querySelectorAll('[role="menuitem"]') ?? [])]
  const fechar = (devolverFoco = true) => { setAberto(false); if (devolverFoco) botao.current?.focus() }

  useEffect(() => {
    if (!aberto) return
    itens()[0]?.focus()
    const clique = e => !area.current?.contains(e.target) && setAberto(false)
    document.addEventListener('mousedown', clique)
    return () => document.removeEventListener('mousedown', clique)
  }, [aberto])

  // teclado: setas percorrem as opções, Esc fecha, Tab sai do menu
  const teclado = e => {
    const lista = itens(), i = lista.indexOf(document.activeElement)
    if (e.key === 'Escape') { e.preventDefault(); fechar() }
    else if (e.key === 'ArrowDown') { e.preventDefault(); lista[(i + 1) % lista.length]?.focus() }
    else if (e.key === 'ArrowUp') { e.preventDefault(); lista[(i - 1 + lista.length) % lista.length]?.focus() }
    else if (e.key === 'Home') { e.preventDefault(); lista[0]?.focus() }
    else if (e.key === 'End') { e.preventDefault(); lista[lista.length - 1]?.focus() }
    else if (e.key === 'Tab') setAberto(false)
  }

  const ir = destino => { fechar(false); onNavegar(destino) }

  // a tela de saída vai direto no <body>: dentro do cabeçalho ela ficaria presa à área dele
  if (saiu) {
    return createPortal(
      <div className="saiu" role="dialog" aria-modal="true" aria-labelledby="saiu-titulo">
        <div>
          <Icone nome="check" tamanho={28} />
          <h2 id="saiu-titulo">Você saiu do Portal do Aluno</h2>
          <p>Por segurança, feche o navegador se estiver num computador compartilhado.</p>
          <button className="botao" autoFocus onClick={() => { setSaiu(false); onNavegar('inicio') }}>Entrar novamente</button>
          <small>Simulação: no portal real, esta ação encerra a sessão.</small>
        </div>
      </div>,
      document.body,
    )
  }

  return (
    <div className="perfil-wrap" ref={area}>
      <button
        ref={botao}
        className="profile"
        aria-haspopup="menu"
        aria-expanded={aberto}
        aria-controls="menu-perfil"
        aria-label={`Menu do perfil de ${aluno.nome}`}
        onClick={() => setAberto(!aberto)}
      >
        <div className="profile-texto"><b>{aluno.nome}</b><span>{aluno.curso} · {aluno.semestreDoCurso}</span></div>
        <div className="avatar" aria-hidden="true">{aluno.iniciais}</div>
        <Icone nome={aberto ? 'acima' : 'abaixo'} tamanho={16} className="profile-seta" />
      </button>

      {aberto && (
        <div className="menu-perfil" id="menu-perfil" role="menu" aria-label="Perfil" ref={menu} onKeyDown={teclado}>
          <div className="mp-cab" role="presentation">
            <div className="avatar" aria-hidden="true">{aluno.iniciais}</div>
            <div><b>{aluno.nome}</b><span>{aluno.curso}</span><span>{aluno.semestreDoCurso} · Matrícula {aluno.matricula}</span></div>
          </div>
          <button role="menuitem" onClick={() => ir('cadastro')}><Icone nome="cadastro" tamanho={18} />Meu cadastro</button>
          <button role="menuitem" onClick={() => ir('servicos')}><Icone nome="servicos" tamanho={18} />Documentos e serviços</button>
          <div className="mp-sep" role="separator" />
          <p className="mp-rotulo" role="presentation">Demonstração do protótipo</p>
          <button role="menuitem" onClick={() => { window.location.search = `?persona=${outra.id}` }}>
            <Icone nome="cadastro" tamanho={18} />Ver como {outra.nome}
          </button>
          <div className="mp-sep" role="separator" />
          <button role="menuitem" className="mp-sair" onClick={() => { setAberto(false); setSaiu(true) }}><Icone nome="sair" tamanho={18} />Sair</button>
        </div>
      )}
    </div>
  )
}
