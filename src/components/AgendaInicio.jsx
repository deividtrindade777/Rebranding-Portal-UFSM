import { useEffect, useMemo, useRef, useState } from 'react'
import Icone from './Icone.jsx'
import Calendario from './Calendario.jsx'
import PersonalizarCalendario, { PADRAO, carregarPreferencias, salvarPreferencias } from './PersonalizarCalendario.jsx'
import { formatarNota, frequencia, ultimaNotaLancada } from '../data/academico.js'
import { hoje } from '../data/personas.js'
import { FIM_DAS_AULAS, deIso, eventosDoAluno, iso } from '../data/calendario.js'

const SEMANA = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado']
const CURTO = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const MESES_LONGOS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
const NOME_TIPO = { feriado: 'Feriado', facultativo: 'Ponto facultativo', avaliacao: 'Avaliação', prazo: 'Prazo' }
const DIAS_VISIVEIS = { util: [1, 2, 3, 4, 5], sabado: [1, 2, 3, 4, 5, 6], todos: [0, 1, 2, 3, 4, 5, 6] }
const ALTURA_HORA = { compacta: 44, media: 60, ampla: 84 }
const INICIO_SEMESTRE = '2026-08-03'
const PRIMEIRA_SEMANA = '2026-11-01'
const ULTIMA_SEMANA = '2027-02-28'

const minutos = h => { const [a, b] = h.split(':').map(Number); return a * 60 + b }
const domingoDa = d => { const x = new Date(d); x.setDate(d.getDate() - d.getDay()); return x }
const somaDias = (d, n) => { const x = new Date(d); x.setDate(d.getDate() + n); return x }

// Início: calendário grande da semana. Colunas = dias, linhas = horários, aulas dentro da grade.
// Mostra feriados, avaliações e prazos na faixa "dia inteiro". A aparência é personalizável e fica salva no navegador.
export default function AgendaInicio({ aluno, onNavegar }) {
  const [prefs, setPrefs] = useState(carregarPreferencias)
  const [painelAberto, setPainelAberto] = useState(false)
  const [domingo, setDomingo] = useState(() => domingoDa(deIso(hoje.iso)))
  const [selecionada, setSelecionada] = useState(null)
  const botaoPersonalizar = useRef(null)
  const painelDetalhe = useRef(null)
  const eventos = useMemo(() => eventosDoAluno(aluno), [aluno])

  useEffect(() => { salvarPreferencias(prefs) }, [prefs])
  useEffect(() => { setSelecionada(null) }, [domingo, prefs.visualizacao])
  // no celular o resumo pode abrir fora da tela: rola até ele
  useEffect(() => { if (selecionada) painelDetalhe.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) }, [selecionada])

  const dias = DIAS_VISIVEIS[prefs.dias].map(n => somaDias(domingo, n))
  const primeiro = somaDias(domingo, 0), ultimo = somaDias(domingo, 6)
  const podeVoltar = iso(primeiro) > PRIMEIRA_SEMANA
  const podeAvancar = iso(somaDias(domingo, 7)) <= ULTIMA_SEMANA

  const feriadoDe = id => (eventos[id] ?? []).find(e => e.tipo === 'feriado')
  const temAula = id => id >= INICIO_SEMESTRE && id <= FIM_DAS_AULAS && !feriadoDe(id)
  const aulasDe = d => (temAula(iso(d)) ? aluno.horarios.filter(a => a.dia === SEMANA[d.getDay()]) : [])
  const eventosDe = d => (eventos[iso(d)] ?? []).filter(e => (e.tipo === 'feriado' || e.tipo === 'facultativo' ? prefs.mostrarFeriados : prefs.mostrarEventos))
  const curso = codigo => aluno.cursos.find(c => c.codigo === codigo)

  // faixa de horas: só onde há aulas na semana, ou o dia todo
  const todasAulas = aluno.horarios
  const horaIni = prefs.faixa === 'dia' ? 7 : Math.floor(Math.min(...todasAulas.map(a => minutos(a.inicio))) / 60)
  const horaFim = prefs.faixa === 'dia' ? 22 : Math.ceil(Math.max(...todasAulas.map(a => minutos(a.fim))) / 60)
  const pxHora = ALTURA_HORA[prefs.altura]
  const horas = []
  for (let h = horaIni; h < horaFim; h++) horas.push(h)

  const intervalo = primeiro.getMonth() === ultimo.getMonth()
    ? `${primeiro.getDate()} a ${ultimo.getDate()} de ${MESES_LONGOS[ultimo.getMonth()]} de ${ultimo.getFullYear()}`
    : `${primeiro.getDate()} de ${MESES[primeiro.getMonth()]} a ${ultimo.getDate()} de ${MESES[ultimo.getMonth()]} de ${ultimo.getFullYear()}`
  const semAulasNaSemana = dias.every(d => aulasDe(d).length === 0)
  const motivoSemAulas = iso(primeiro) > FIM_DAS_AULAS ? 'Semestre encerrado: sem aulas até o início de 2027/1.' : 'Sem aulas nesta semana.'

  const Bloco = ({ aula, d, estilo }) => {
    const c = curso(aula.codigo)
    const id = `${iso(d)}-${aula.inicio}`
    const agora = aula.agora && iso(d) === hoje.iso
    return (
      <button
        className={`ag-aula ${prefs.cores === 'disciplina' ? c?.cor ?? 'blue' : 'neutra'} ${selecionada?.id === id ? 'ativa' : ''}`}
        style={estilo}
        aria-pressed={selecionada?.id === id}
        aria-label={`${c?.nome}, ${CURTO[d.getDay()]} ${aula.inicio} às ${aula.fim}, ${aula.sala}`}
        onClick={() => setSelecionada(selecionada?.id === id ? null : { id, aula, d })}
      >
        <b>{c?.nome}</b>
        <span className="ag-aula-hora">{aula.inicio}–{aula.fim}</span>
        {prefs.mostrarSala && <span>{aula.sala}</span>}
        {prefs.mostrarProfessor && <span>{c?.professor}</span>}
        {prefs.mostrarTipo && <em>{aula.tipo}</em>}
        {agora && <strong>AGORA</strong>}
      </button>
    )
  }

  const Chip = ({ e }) => (
    e.destino
      ? <button className={`ag-chip ${e.tipo}`} onClick={() => onNavegar(e.destino)} title={e.nome}><small>{NOME_TIPO[e.tipo]}</small>{e.nome}</button>
      : <span className={`ag-chip ${e.tipo}`} title={e.nome}><small>{NOME_TIPO[e.tipo]}</small>{e.nome}</span>
  )

  const detalhe = selecionada && (() => {
    const c = curso(selecionada.aula.codigo)
    const f = frequencia(c)
    const ultima = ultimaNotaLancada(c)
    return (
      <div className="ag-detalhe" aria-live="polite" ref={painelDetalhe}>
        <span className={`ag-detalhe-cor ${c.cor}`} aria-hidden="true" />
        <div>
          <b>{c.nome}</b>
          <span>{SEMANA[selecionada.d.getDay()]}, {selecionada.aula.inicio}–{selecionada.aula.fim} · {selecionada.aula.tipo}</span>
          <span><Icone nome="local" tamanho={14} /> {selecionada.aula.sala} · {c.professor}</span>
          <span className={`ag-faltas ${f.estado}`}>{c.faltas} faltas de {f.permitidas} permitidas · {f.restantes >= 0 ? `você ainda pode ter ${f.restantes}` : `limite ultrapassado em ${-f.restantes}`} · frequência {f.percentual}%</span>
          <span className="ag-nota">{ultima ? <>Última nota lançada: <b>{ultima.nome} — {formatarNota(ultima.nota)}</b></> : 'Nenhuma nota lançada ainda'}</span>
        </div>
        <button className="botao secundario" onClick={() => onNavegar('notas', { disciplina: c.codigo })}>Ver todas as notas e faltas</button>
        <button className="ag-fechar" aria-label="Fechar detalhes" onClick={() => setSelecionada(null)}><Icone nome="fechar" tamanho={18} /></button>
      </div>
    )
  })()

  return (
    <section className={`agenda ${prefs.linhas ? '' : 'sem-linhas'}`} aria-labelledby="agenda-titulo">
      <div className="ag-topo">
        <div>
          <h2 id="agenda-titulo">{prefs.visualizacao === 'mes' ? 'Meu calendário' : 'Minha semana'}</h2>
          {prefs.visualizacao !== 'mes' && <p>{intervalo} · <span className="ag-dica">toque numa aula para ver faltas e notas</span></p>}
        </div>
        <div className="ag-acoes">
          {prefs.visualizacao !== 'mes' && (
            <div className="ag-nav">
              <button onClick={() => setDomingo(somaDias(domingo, -7))} disabled={!podeVoltar} aria-label="Semana anterior"><Icone nome="esquerda" tamanho={18} /></button>
              <button className="ag-hoje" onClick={() => setDomingo(domingoDa(deIso(hoje.iso)))}>Hoje</button>
              <button onClick={() => setDomingo(somaDias(domingo, 7))} disabled={!podeAvancar} aria-label="Próxima semana"><Icone nome="direita" tamanho={18} /></button>
            </div>
          )}
          <button ref={botaoPersonalizar} className="botao secundario ag-personalizar" aria-haspopup="dialog" onClick={() => setPainelAberto(true)}>
            <Icone nome="ajustes" tamanho={18} /> Personalizar
          </button>
        </div>
      </div>

      {prefs.visualizacao === 'mes' && <Calendario aluno={aluno} onNavegar={onNavegar} embutido />}

      {prefs.visualizacao === 'semana' && (
        <div className="ag-rolagem">
          <div className="ag-grade" style={{ '--colunas': dias.length, '--px-hora': `${pxHora}px` }}>
            <div className="ag-canto" aria-hidden="true" />
            {dias.map(d => {
              const id = iso(d)
              return (
                <div key={id} className={`ag-cab ${id === hoje.iso ? 'hoje' : ''} ${feriadoDe(id) ? 'feriado' : ''}`}>
                  <span>{CURTO[d.getDay()]}</span><b>{d.getDate()}</b>
                </div>
              )
            })}

            <div className="ag-rotulo-dia-todo">dia todo</div>
            {dias.map(d => (
              <div key={'e' + iso(d)} className="ag-dia-todo">
                {eventosDe(d).map(e => <Chip e={e} key={e.nome} />)}
              </div>
            ))}

            <div className="ag-horas" style={{ height: horas.length * pxHora }} aria-hidden="true">
              {horas.map(h => <span key={h} style={{ top: (h - horaIni) * pxHora }}>{String(h).padStart(2, '0')}:00</span>)}
            </div>
            {dias.map(d => {
              const id = iso(d)
              const fer = feriadoDe(id)
              return (
                <div key={'c' + id} className={`ag-coluna ${id === hoje.iso ? 'hoje' : ''} ${fer ? 'feriado' : ''}`} style={{ height: horas.length * pxHora }}>
                  {prefs.linhas && horas.slice(1).map(h => <i key={h} className="ag-linha" style={{ top: (h - horaIni) * pxHora }} aria-hidden="true" />)}
                  {fer && prefs.mostrarFeriados && <div className="ag-faixa-feriado"><b>{fer.nome}</b><span>Sem aulas</span></div>}
                  {aulasDe(d).map(a => (
                    <Bloco key={a.inicio} aula={a} d={d} estilo={{
                      top: ((minutos(a.inicio) - horaIni * 60) / 60) * pxHora + 2,
                      height: ((minutos(a.fim) - minutos(a.inicio)) / 60) * pxHora - 4,
                    }} />
                  ))}
                </div>
              )
            })}
          </div>
          {semAulasNaSemana && <p className="ag-sem-aulas"><span>{motivoSemAulas}</span></p>}
        </div>
      )}

      {prefs.visualizacao === 'agenda' && (
        <ol className="ag-lista">
          {dias.map(d => {
            const id = iso(d)
            const aulas = aulasDe(d), evs = eventosDe(d)
            return (
              <li key={id} className={id === hoje.iso ? 'hoje' : ''}>
                <div className="ag-lista-data"><span>{CURTO[d.getDay()]}</span><b>{d.getDate()}</b></div>
                <div className="ag-lista-itens">
                  {evs.map(e => <Chip e={e} key={e.nome} />)}
                  {aulas.map(a => (
                    <div key={a.inicio} className="ag-lista-aula">
                      <Bloco aula={a} d={d} />
                      {selecionada?.id === `${id}-${a.inicio}` && detalhe}
                    </div>
                  ))}
                  {aulas.length === 0 && evs.length === 0 && <p className="ag-vazio">Sem aulas</p>}
                </div>
              </li>
            )
          })}
        </ol>
      )}

      {prefs.visualizacao === 'semana' && detalhe}

      {painelAberto && (
        <PersonalizarCalendario
          prefs={prefs}
          onMudar={mudanca => setPrefs(p => ({ ...p, ...mudanca }))}
          onRestaurar={() => setPrefs(PADRAO)}
          onFechar={() => { setPainelAberto(false); botaoPersonalizar.current?.focus() }}
        />
      )}
    </section>
  )
}
