import { telas } from '../navegacao.js'
import { semestreAtual } from '../data/personas.js'

export default function Sidebar({ tela, recolhida, onAlternar, onNavegar }) {
  return (
    <aside className={`sidebar ${recolhida ? 'collapsed' : ''}`}>
      <div className="brand">
        <div className="brand-mark" aria-hidden="true">◇</div>
        <div className="brand-name"><strong>UFSM</strong><span>PORTAL ACADÊMICO</span></div>
        <button className="collapse-button" onClick={onAlternar} aria-label={recolhida ? 'Expandir barra lateral' : 'Recolher barra lateral'}>{recolhida ? '›' : '‹'}</button>
      </div>
      <div className="sidebar-rule" />
      <p className="nav-label">NAVEGAÇÃO</p>
      <nav aria-label="Navegação principal">
        {telas.map(item => (
          <button
            key={item.id}
            className={`nav-link ${tela === item.id ? 'active' : ''}`}
            aria-current={tela === item.id ? 'page' : undefined}
            onClick={() => onNavegar(item.id)}
          >
            <span aria-hidden="true">{item.icone}</span><b>{item.rotulo}</b><i className="nav-tooltip" aria-hidden="true">{item.rotulo}</i>
          </button>
        ))}
      </nav>
      <div className="semester"><i /><div><b>{semestreAtual} — Ativo</b><span>Semestre em curso</span></div></div>
    </aside>
  )
}
