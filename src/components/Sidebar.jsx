import { telas } from '../navegacao.js'
import Icone from './Icone.jsx'
import brasao from '../assets/brasao-ufsm.png'
import { semestreAtual } from '../data/personas.js'

export default function Sidebar({ tela, recolhida, onAlternar, onNavegar }) {
  return (
    <aside className={`sidebar ${recolhida ? 'collapsed' : ''}`}>
      <div className="brand">
        <img className="brand-mark" src={brasao} alt="" />
        <div className="brand-name"><strong>UFSM</strong><span>PORTAL ACADÊMICO</span></div>
        <button className="collapse-button" onClick={onAlternar} aria-label={recolhida ? 'Expandir barra lateral' : 'Recolher barra lateral'}><Icone nome={recolhida ? 'direita' : 'esquerda'} tamanho={16} /></button>
      </div>
      <div className="sidebar-rule" />
      <p className="nav-label">NAVEGAÇÃO</p>
      <nav aria-label="Navegação principal">
        {telas.filter(t => t.noMenu !== false).map(item => (
          <button
            key={item.id}
            className={`nav-link ${tela === item.id ? 'active' : ''}`}
            aria-current={tela === item.id ? 'page' : undefined}
            onClick={() => onNavegar(item.id)}
          >
            <Icone nome={item.icone} /><b>{item.rotulo}</b><i className="nav-tooltip" aria-hidden="true">{item.rotulo}</i>
          </button>
        ))}
      </nav>
      <div className="semester"><i /><div><b>{semestreAtual} — Ativo</b><span>Semestre em curso</span></div></div>
    </aside>
  )
}
