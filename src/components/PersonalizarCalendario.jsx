import { useEffect, useRef } from 'react'
import Icone from './Icone.jsx'

const CHAVE = 'portal-ufsm-calendario'

export const PADRAO = {
  visualizacao: 'semana', // semana | agenda | mes
  dias: 'util',           // util | sabado | todos
  faixa: 'aulas',         // aulas | dia
  altura: 'media',        // compacta | media | ampla
  cores: 'disciplina',    // disciplina | neutra
  linhas: true,
  mostrarSala: true,
  mostrarProfessor: false,
  mostrarTipo: false,
  mostrarFeriados: true,
  mostrarEventos: true,
}

// Preferências ficam no navegador de quem usa (só conveniência; se o armazenamento falhar, usa o padrão).
// No celular, sem preferência salva, começa na agenda em lista, que cabe melhor numa tela estreita.
export function carregarPreferencias() {
  try {
    const salvo = JSON.parse(window.localStorage.getItem(CHAVE) ?? 'null')
    if (salvo) return { ...PADRAO, ...salvo }
  } catch { /* usa o padrão */ }
  return window.innerWidth <= 800 ? { ...PADRAO, visualizacao: 'agenda' } : PADRAO
}

export function salvarPreferencias(prefs) {
  try { window.localStorage.setItem(CHAVE, JSON.stringify(prefs)) } catch { /* sem armazenamento: ignora */ }
}

function Opcoes({ legenda, nome, valor, opcoes, onMudar }) {
  return (
    <fieldset className="pc-grupo">
      <legend>{legenda}</legend>
      <div className="pc-segmentos">
        {opcoes.map(([v, rotulo]) => (
          <label key={v} className={valor === v ? 'ativo' : ''}>
            <input type="radio" name={nome} value={v} checked={valor === v} onChange={() => onMudar({ [nome]: v })} />
            {rotulo}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Chave({ rotulo, nome, valor, onMudar }) {
  return (
    <label className="pc-chave">
      <input type="checkbox" checked={valor} onChange={e => onMudar({ [nome]: e.target.checked })} />
      <span className="pc-trilho" aria-hidden="true"><i /></span>
      {rotulo}
    </label>
  )
}

// Painel lateral "Personalizar calendário". As mudanças aparecem na hora, atrás do painel.
export default function PersonalizarCalendario({ prefs, onMudar, onRestaurar, onFechar }) {
  const painel = useRef(null)
  const fechar = useRef(onFechar)
  fechar.current = onFechar

  useEffect(() => {
    painel.current?.querySelector('input')?.focus()
    const tecla = e => {
      if (e.key === 'Escape') fechar.current()
      if (e.key === 'Tab') { // mantém o foco dentro do painel
        const focaveis = painel.current.querySelectorAll('input, button')
        const primeiro = focaveis[0], ultimo = focaveis[focaveis.length - 1]
        if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus() }
        else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus() }
      }
    }
    document.addEventListener('keydown', tecla)
    return () => document.removeEventListener('keydown', tecla)
  }, [])

  const semana = prefs.visualizacao === 'semana'
  return (
    <div className="pc-fundo" onMouseDown={e => e.target === e.currentTarget && onFechar()}>
      <div className="pc-painel" role="dialog" aria-modal="true" aria-labelledby="pc-titulo" ref={painel}>
        <div className="pc-topo">
          <h2 id="pc-titulo">Personalizar calendário</h2>
          <button className="pc-fechar" onClick={onFechar} aria-label="Fechar"><Icone nome="fechar" tamanho={20} /></button>
        </div>
        <p className="pc-ajuda">As mudanças aparecem na hora e ficam salvas neste navegador.</p>

        <Opcoes legenda="Visualização" nome="visualizacao" valor={prefs.visualizacao} onMudar={onMudar}
          opcoes={[['semana', 'Semana'], ['agenda', 'Agenda'], ['mes', 'Mês']]} />
        {prefs.visualizacao !== 'mes' && (
          <Opcoes legenda="Dias exibidos" nome="dias" valor={prefs.dias} onMudar={onMudar}
            opcoes={[['util', 'Seg a Sex'], ['sabado', 'Seg a Sáb'], ['todos', 'Semana toda']]} />
        )}
        {semana && (
          <>
            <Opcoes legenda="Faixa de horários" nome="faixa" valor={prefs.faixa} onMudar={onMudar}
              opcoes={[['aulas', 'Só horário das aulas'], ['dia', 'Dia todo (7h–22h)']]} />
            <Opcoes legenda="Altura das linhas" nome="altura" valor={prefs.altura} onMudar={onMudar}
              opcoes={[['compacta', 'Compacta'], ['media', 'Média'], ['ampla', 'Ampla']]} />
          </>
        )}
        {prefs.visualizacao !== 'mes' && (
          <>
            <Opcoes legenda="Cores das aulas" nome="cores" valor={prefs.cores} onMudar={onMudar}
              opcoes={[['disciplina', 'Uma cor por disciplina'], ['neutra', 'Neutras']]} />
            <fieldset className="pc-grupo">
              <legend>Mostrar em cada aula</legend>
              <Chave rotulo="Sala e prédio" nome="mostrarSala" valor={prefs.mostrarSala} onMudar={onMudar} />
              <Chave rotulo="Professor" nome="mostrarProfessor" valor={prefs.mostrarProfessor} onMudar={onMudar} />
              <Chave rotulo="Tipo de aula (teórica, prática…)" nome="mostrarTipo" valor={prefs.mostrarTipo} onMudar={onMudar} />
            </fieldset>
            <fieldset className="pc-grupo">
              <legend>Mostrar no calendário</legend>
              {semana && <Chave rotulo="Linhas de grade" nome="linhas" valor={prefs.linhas} onMudar={onMudar} />}
              <Chave rotulo="Feriados e pontos facultativos" nome="mostrarFeriados" valor={prefs.mostrarFeriados} onMudar={onMudar} />
              <Chave rotulo="Avaliações e prazos" nome="mostrarEventos" valor={prefs.mostrarEventos} onMudar={onMudar} />
            </fieldset>
          </>
        )}

        <div className="pc-rodape">
          <button className="link" onClick={onRestaurar}>Restaurar padrão</button>
          <button className="botao" onClick={onFechar}>Pronto</button>
        </div>
      </div>
    </div>
  )
}
