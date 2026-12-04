import { telas } from '../navegacao.js'

// Barra de navegação inferior do celular (Cenário 2, Req 05): sempre com texto, ao alcance do polegar.
export default function BottomNav({ tela, onNavegar }) {
  return (
    <nav className="bottom-nav" aria-label="Navegação principal">
      {telas.filter(t => t.celular).map(item => (
        <button
          key={item.id}
          className={tela === item.id ? 'active' : ''}
          aria-current={tela === item.id ? 'page' : undefined}
          onClick={() => onNavegar(item.id)}
        >
          <span aria-hidden="true">{item.icone}</span>
          <b>{item.rotulo}</b>
        </button>
      ))}
    </nav>
  )
}
