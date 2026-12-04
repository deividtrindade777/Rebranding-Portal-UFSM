import { useMemo, useState } from 'react'
import Icone from './Icone.jsx'
import { corDoCurso, nomeDoCurso } from '../data/academico.js'
import { hoje } from '../data/personas.js'
import { FIM_DAS_AULAS, deIso, eventosDoAluno, iso } from '../data/calendario.js'

const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
const SEMANA = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado']
const INICIAIS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
const NOME_TIPO = { feriado: 'Feriado', facultativo: 'Ponto facultativo', avaliacao: 'Avaliação', prazo: 'Prazo' }
// Navegação limitada ao período com dados (nov/2026 a fev/2027).
const PRIMEIRO_MES = new Date(2026, 10, 1)
const ULTIMO_MES = new Date(2027, 1, 1)

const porExtenso = d => `${SEMANA[d.getDay()].replace('-feira', '')}, ${d.getDate()} de ${MESES[d.getMonth()]}`

// Calendário do Início: mês com feriados, avaliações e prazos; ao escolher um dia, mostra os eventos e as aulas dele.
export default function Calendario({ aluno, onNavegar, embutido = false }) {
  const hojeData = deIso(hoje.iso)
  const [mes, setMes] = useState(new Date(hojeData.getFullYear(), hojeData.getMonth(), 1))
  const [selecionado, setSelecionado] = useState(hoje.iso)
  const eventos = useMemo(() => eventosDoAluno(aluno), [aluno])

  const dias = []
  const inicio = new Date(mes); inicio.setDate(1 - mes.getDay())
  for (let i = 0; i < 42; i++) {
    const d = new Date(inicio); d.setDate(inicio.getDate() + i)
    dias.push(d)
  }
  const semanas = []
  for (let i = 0; i < 6; i++) semanas.push(dias.slice(i * 7, i * 7 + 7))
  const ultimaSemanaVazia = semanas[5].every(d => d.getMonth() !== mes.getMonth())
  if (ultimaSemanaVazia) semanas.pop()

  const mudarMes = delta => {
    const novo = new Date(mes.getFullYear(), mes.getMonth() + delta, 1)
    if (novo < PRIMEIRO_MES || novo > ULTIMO_MES) return
    setMes(novo)
  }

  const dSel = deIso(selecionado)
  const eventosDoDia = eventos[selecionado] ?? []
  const feriado = eventosDoDia.some(e => e.tipo === 'feriado')
  const temAula = !feriado && selecionado <= FIM_DAS_AULAS && selecionado >= '2026-08-03'
  const aulas = temAula ? aluno.horarios.filter(a => a.dia === SEMANA[dSel.getDay()]) : []

  const rotuloDia = d => {
    const ev = eventos[iso(d)] ?? []
    const partes = [`${d.getDate()} de ${MESES[d.getMonth()]}`]
    if (iso(d) === hoje.iso) partes.push('hoje')
    if (ev.length) partes.push(ev.map(e => e.nome).join('; '))
    return partes.join(', ')
  }

  return (
    <section className={`calendario ${embutido ? 'embutido' : ''}`} aria-labelledby="cal-titulo">
      <div className="cal-topo">
        <h2 id="cal-titulo" className={embutido ? 'oculto' : ''}>Calendário</h2>
        <div className="cal-nav">
          <button onClick={() => mudarMes(-1)} disabled={mes <= PRIMEIRO_MES} aria-label="Mês anterior"><Icone nome="esquerda" tamanho={18} /></button>
          <b aria-live="polite">{MESES[mes.getMonth()]} {mes.getFullYear()}</b>
          <button onClick={() => mudarMes(1)} disabled={mes >= ULTIMO_MES} aria-label="Próximo mês"><Icone nome="direita" tamanho={18} /></button>
        </div>
      </div>

      <table className="cal-grade" aria-labelledby="cal-titulo">
        <thead>
          <tr>{INICIAIS.map((l, i) => <th key={i} scope="col" abbr={SEMANA[i]}>{l}</th>)}</tr>
        </thead>
        <tbody>
          {semanas.map((semana, i) => (
            <tr key={i}>
              {semana.map(d => {
                const id = iso(d)
                const ev = eventos[id] ?? []
                const tipos = [...new Set(ev.map(e => e.tipo))]
                const classes = [
                  'cal-dia',
                  d.getMonth() !== mes.getMonth() && 'fora',
                  (d.getDay() === 0 || d.getDay() === 6) && 'fds',
                  tipos.includes('feriado') && 'feriado',
                  id === hoje.iso && 'hoje',
                  id === selecionado && 'selecionado',
                ].filter(Boolean).join(' ')
                return (
                  <td key={id}>
                    <button className={classes} aria-pressed={id === selecionado} aria-label={rotuloDia(d)} onClick={() => setSelecionado(id)}>
                      <span>{d.getDate()}</span>
                      {tipos.length > 0 && <i className="cal-marcas" aria-hidden="true">{tipos.map(t => <em key={t} className={t} />)}</i>}
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="cal-legenda" aria-label="Legenda">
        <li><em className="feriado" />Feriado</li>
        <li><em className="avaliacao" />Avaliação</li>
        <li><em className="prazo" />Prazo</li>
        <li><em className="facultativo" />Ponto facultativo</li>
      </ul>

      <div className="cal-dia-detalhe" aria-live="polite">
        <h3>{selecionado === hoje.iso ? `Hoje · ${porExtenso(dSel)}` : porExtenso(dSel)}</h3>
        {eventosDoDia.length === 0 && aulas.length === 0 && <p className="cal-vazio">Nada marcado para este dia.</p>}
        <ul>
          {eventosDoDia.map(e => (
            <li key={e.nome} className={`cal-evento ${e.tipo}`}>
              {e.destino
                ? <button onClick={() => onNavegar(e.destino)}><small>{NOME_TIPO[e.tipo]}</small><b>{e.nome}</b></button>
                : <div><small>{NOME_TIPO[e.tipo]}</small><b>{e.nome}</b></div>}
            </li>
          ))}
          {aulas.map(a => (
            <li key={a.inicio + a.codigo} className={`cal-aula ${corDoCurso(aluno, a.codigo)}`}>
              <span className="cal-hora">{a.inicio}<small>{a.fim}</small></span>
              <div><b>{nomeDoCurso(aluno, a.codigo)}</b><span>{a.sala}</span></div>
            </li>
          ))}
        </ul>
        <button className="link" onClick={() => onNavegar('horarios')}>Ver horários da semana <Icone nome="direita" tamanho={16} /></button>
      </div>
    </section>
  )
}
