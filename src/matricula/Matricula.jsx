import { useEffect, useRef, useState } from 'react'
import GradeSemanal from './GradeSemanal.jsx'
import Icone from '../components/Icone.jsx'
import {
  buscarTurma, descreverHorario, descreverHorarioPorExtenso, ofertas, sugerirTurma, turmasEmConflito,
} from './dadosMatricula.js'
import { periodoMatricula } from '../data/personas.js'
import './matricula.css'

// Frente Matrícula — Cenário 1 (Ana Souza, web), Cenas 2 a 4 do MoLIC.
// Cena 2: seleção de turmas com grade semanal (Processamento 1 valida choque de horário e sugere outra turma).
// Cena 3: revisão, com "Voltar e alterar" (fala de ruptura de volta à Cena 2).
// Processamento 2: registra a solicitação e gera o protocolo. Cena 4: confirmação e comprovante.
// Contrato com a base: recebe `aluno` (persona atual), `solicitacao` (já enviada nesta sessão, ou null),
// `onRegistrar` (guarda a solicitação no App) e `onVoltar` (volta ao Início).

const ETAPAS = ['Seleção de disciplinas', 'Revisão da grade', 'Confirmação']
const TEMPO_DE_REGISTRO = 1200

export default function Matricula({ aluno, solicitacao, onRegistrar, onVoltar }) {
  const disciplinasOfertadas = ofertas[aluno.id] ?? ofertas.ana
  // Se a solicitação já foi enviada, reabre direto na confirmação (Cena 4).
  const [etapa, setEtapa] = useState(solicitacao ? 3 : 1)
  const [ids, setIds] = useState(solicitacao?.ids ?? []) // ordem de escolha: a última turma escolhida é a "nova" num conflito
  const [dicaAberta, setDicaAberta] = useState(true)
  const [registrando, setRegistrando] = useState(false)
  const [baixado, setBaixado] = useState(false)
  const titulo = useRef(null)
  const primeiraEtapa = useRef(true)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  // Ao trocar de etapa, leva o foco ao título da etapa (leitores de tela anunciam onde a pessoa está).
  useEffect(() => {
    if (primeiraEtapa.current) { primeiraEtapa.current = false; return }
    window.scrollTo(0, 0)
    titulo.current?.focus()
  }, [etapa])

  const turmas = ids.map(buscarTurma)
  const conflitos = encontrarConflitos(ids)
  const idsEmConflito = [...new Set(conflitos.flatMap(c => [c.nova.id, ...c.outras.map(o => o.id)]))]
  const creditos = turmas.reduce((soma, t) => soma + t.disciplina.creditos, 0)

  // Achado da avaliação heurística (visibilidade do estado): no celular o alerta ficava abaixo da lista,
  // fora da tela. Quando surge um conflito novo, a página rola até ele.
  const areaAlertas = useRef(null)
  const qtdConflitos = useRef(0)
  useEffect(() => {
    if (conflitos.length > qtdConflitos.current) areaAlertas.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    qtdConflitos.current = conflitos.length
  }, [conflitos.length])

  function alternarTurma(turma) {
    setIds(atual => {
      if (atual.includes(turma.id)) return atual.filter(id => id !== turma.id)
      const semMesmaDisciplina = atual.filter(id => buscarTurma(id).disciplina.codigo !== turma.disciplina.codigo)
      return [...semMesmaDisciplina, turma.id]
    })
  }

  const trocarTurma = (de, para) => setIds(atual => [...atual.filter(id => id !== de.id), para.id])
  const remover = turma => setIds(atual => atual.filter(id => id !== turma.id))

  function finalizar() {
    setRegistrando(true)
    timer.current = setTimeout(() => {
      const agora = new Date()
      onRegistrar({
        ids,
        protocolo: `MAT-${periodoMatricula.semestre.replace('/', '')}-${String(Math.floor(100000 + Math.random() * 900000))}`,
        dataHora: agora.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }),
      })
      setRegistrando(false)
      setEtapa(3)
    }, TEMPO_DE_REGISTRO)
  }

  return (
    <section className="tela mat" aria-labelledby="mat-titulo">
      <div className="section-heading">
        <div>
          <h2 id="mat-titulo">Solicitação de matrícula · {periodoMatricula.semestre}</h2>
          <p>{aluno.nome} · {aluno.curso} · prazo até {periodoMatricula.ate}</p>
        </div>
      </div>

      <Etapas atual={etapa} />

      {etapa === 1 && (
        <>
          <h3 className="mat-titulo-etapa" ref={titulo} tabIndex={-1}>Etapa 1 de 3 — Escolha suas turmas</h3>

          {dicaAberta && (
            <aside className="mat-dica" aria-label="Como funciona a matrícula">
              <div>
                <b>Como funciona</b>
                <p>
                  Escolha uma turma de cada disciplina que você quer cursar. Ela aparece na grade ao lado, com a sala.
                  Se dois horários baterem, o portal avisa e sugere outra turma. Depois é só revisar e confirmar.
                </p>
              </div>
              <button className="link" onClick={() => setDicaAberta(false)}>Entendi</button>
            </aside>
          )}

          <div className="mat-selecao">
            <section aria-labelledby="mat-ofertadas">
              <h4 id="mat-ofertadas" className="mat-subtitulo">Disciplinas ofertadas para o seu semestre</h4>
              <ul className="mat-disciplinas">
                {disciplinasOfertadas.map(d => (
                  <li className={`mat-disciplina ${d.cor}`} key={d.codigo}>
                    <div className="mat-disciplina-topo">
                      <div><code>{d.codigo}</code><h5>{d.nome}</h5></div>
                      <span className={`mat-tipo ${d.tipo === 'Optativa' ? 'optativa' : ''}`}>{d.tipo} · {d.creditos} créditos</span>
                    </div>
                    {d.turmas.map(t => {
                      const turma = buscarTurma(t.id)
                      const escolhida = ids.includes(t.id)
                      return (
                        <button
                          key={t.id}
                          className={`mat-turma ${escolhida ? 'escolhida' : ''} ${escolhida && idsEmConflito.includes(t.id) ? 'conflito' : ''}`}
                          aria-pressed={escolhida}
                          onClick={() => alternarTurma(turma)}
                        >
                          <span className="mat-check" aria-hidden="true">{escolhida && <Icone nome="check" tamanho={16} />}</span>
                          <span className="mat-turma-info">
                            <b>Turma {t.turma} · {descreverHorario(t)}</b>
                            <span>{t.professor}</span>
                            <Sala sala={t.sala} />
                          </span>
                          <span className="mat-vagas">{t.vagas} vagas</span>
                        </button>
                      )
                    })}
                  </li>
                ))}
              </ul>
            </section>

            <div className="mat-coluna-grade">
              <div ref={areaAlertas} className="mat-alertas">{conflitos.map(c => (
                <AlertaConflito key={c.nova.id} conflito={c} onTrocar={trocarTurma} onRemover={remover} />
              ))}</div>
              <GradeSemanal turmas={turmas} idsEmConflito={idsEmConflito} />
            </div>
          </div>

          <div className="mat-rodape">
            <p id="mat-resumo-selecao">
              {turmas.length === 0
                ? 'Nenhuma turma escolhida.'
                : `${turmas.length} ${turmas.length === 1 ? 'disciplina' : 'disciplinas'} · ${creditos} créditos`}
              {conflitos.length > 0 && <strong> Resolva o conflito de horário para continuar.</strong>}
            </p>
            <button
              className="botao"
              disabled={turmas.length === 0 || conflitos.length > 0}
              aria-describedby="mat-resumo-selecao"
              onClick={() => setEtapa(2)}
            >
              Revisar e Confirmar Matrícula
            </button>
          </div>
        </>
      )}

      {etapa === 2 && (
        <>
          <h3 className="mat-titulo-etapa" ref={titulo} tabIndex={-1}>Etapa 2 de 3 — Revise sua grade</h3>
          <p className="mat-orientacao">Confira as disciplinas, os horários e onde será cada aula. Se quiser mudar algo, volte e altere.</p>

          <div className="mat-revisao">
            <ul className="mat-resumo">
              {turmas.map(t => (
                <li key={t.id} className={t.disciplina.cor}>
                  <div><code>{t.disciplina.codigo}</code><b>{t.disciplina.nome}</b><small>Turma {t.turma} · {t.disciplina.tipo} · {t.disciplina.creditos} créditos</small></div>
                  <dl>
                    <div><dt>Horário</dt><dd>{descreverHorarioPorExtenso(t)}</dd></div>
                    <div><dt>Local</dt><dd><Sala sala={t.sala} /></dd></div>
                    <div><dt>Professor</dt><dd>{t.professor}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>
            <GradeSemanal turmas={turmas} titulo="Como fica sua semana" />
          </div>

          <div className="mat-rodape">
            <button className="botao secundario" onClick={() => setEtapa(1)} disabled={registrando}>← Voltar e alterar</button>
            {registrando
              ? <p className="carregando" role="status"><span className="spinner" aria-hidden="true" />Registrando sua solicitação…</p>
              : <button className="botao" onClick={finalizar}>Finalizar Solicitação</button>}
          </div>
        </>
      )}

      {etapa === 3 && solicitacao && (
        <>
          <div className="mat-sucesso" role="status">
            <span className="mat-sucesso-icone" aria-hidden="true"><Icone nome="check" tamanho={26} /></span>
            <div>
              <h3 ref={titulo} tabIndex={-1}>Sua solicitação de matrícula foi registrada com sucesso!</h3>
              <p>Protocolo <b className="mat-protocolo">{solicitacao.protocolo}</b> · {solicitacao.dataHora}</p>
              <p>Guarde o comprovante: ele tem suas disciplinas com os horários, prédios e salas.</p>
            </div>
          </div>

          <div className="mat-acoes-finais">
            <button className="botao" onClick={() => { baixarComprovante(aluno, turmas, creditos, solicitacao); setBaixado(true) }}><Icone nome="baixar" tamanho={18} /> Baixar comprovante</button>
            {baixado && <span className="mat-baixado" role="status"><Icone nome="check" tamanho={16} /> Comprovante salvo na pasta de downloads</span>}
            <button className="botao secundario" onClick={onVoltar}>Voltar ao início</button>
            <button className="link" onClick={() => setEtapa(1)}>Alterar solicitação</button>
          </div>

          <h4 className="mat-subtitulo">Onde serão suas aulas</h4>
          <ul className="mat-mapa">
            {turmas.map(t => (
              <li key={t.id}><b>{t.disciplina.nome}</b><span>{descreverHorario(t)}</span><Sala sala={t.sala} /></li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}

function Sala({ sala }) {
  return <span className="mat-sala"><Icone nome="local" tamanho={14} />{sala}</span>
}

function Etapas({ atual }) {
  return (
    <ol className="mat-etapas" aria-label="Etapas da matrícula">
      {ETAPAS.map((nome, i) => {
        const n = i + 1
        const estado = n < atual ? 'feita' : n === atual ? 'atual' : ''
        return (
          <li key={nome} className={estado} aria-current={n === atual ? 'step' : undefined}>
            <span aria-hidden="true">{n < atual ? <Icone nome="check" tamanho={16} /> : n}</span>
            <b>{nome}</b>
            {n < atual && <span className="mat-oculto"> (concluída)</span>}
          </li>
        )
      })}
    </ol>
  )
}

function AlertaConflito({ conflito, onTrocar, onRemover }) {
  const { nova, outras, sugestao } = conflito
  const horario = nova.aulas.find(a => outras.some(o => o.aulas.some(b => b.dia === a.dia && b.inicio === a.inicio)))
  return (
    <div className="mat-alerta" role="alert">
      <b><Icone nome="alerta" tamanho={18} /> Conflito de horário</b>
      <p>
        <strong>{nova.disciplina.nome}</strong> (Turma {nova.turma}) ocorre no mesmo horário de{' '}
        <strong>{outras.map(o => o.disciplina.nome).join(', ')}</strong> ({descreverHorarioPorExtenso({ aulas: [horario] })}).
      </p>
      {sugestao
        ? <p>A <strong>Turma {sugestao.turma}</strong> de {nova.disciplina.nome} tem vaga e não bate com sua grade: {descreverHorario(sugestao)}, {sugestao.sala}.</p>
        : <p>Não há outra turma desta disciplina sem conflito. Remova uma das duas para continuar.</p>}
      <div className="mat-alerta-acoes">
        {sugestao && <button className="botao" onClick={() => onTrocar(nova, sugestao)}>Trocar para a Turma {sugestao.turma}</button>}
        <button className="botao secundario" onClick={() => onRemover(nova)}>Remover {nova.disciplina.nome}</button>
      </div>
    </div>
  )
}

// Agrupa os choques pela turma escolhida por último (a "nova"), que é a que o alerta propõe trocar.
function encontrarConflitos(ids) {
  const conflitos = []
  const jaListadas = new Set()
  for (let i = ids.length - 1; i >= 0; i--) {
    const nova = buscarTurma(ids[i])
    if (jaListadas.has(nova.id)) continue
    const outras = turmasEmConflito(nova, ids.slice(0, i))
    if (outras.length) {
      conflitos.push({ nova, outras, sugestao: sugerirTurma(nova, ids) })
      jaListadas.add(nova.id)
      outras.forEach(o => jaListadas.add(o.id))
    }
  }
  return conflitos
}

// Comprovante simples em HTML (abre em qualquer navegador e pode ser impresso ou salvo em PDF).
function baixarComprovante(aluno, turmas, creditos, { protocolo, dataHora }) {
  const linhas = turmas.map(t => `
    <tr><td>${t.disciplina.codigo}</td><td>${t.disciplina.nome}</td><td>${t.turma}</td>
    <td>${descreverHorarioPorExtenso(t)}</td><td>${t.sala}</td><td>${t.professor}</td></tr>`).join('')
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<title>Comprovante de matrícula ${protocolo}</title>
<style>body{font:14px/1.5 Arial,sans-serif;color:#071d37;max-width:900px;margin:32px auto;padding:0 16px}
h1{font-size:20px;margin:0}table{width:100%;border-collapse:collapse;margin-top:18px}
th,td{border:1px solid #b7c9dc;padding:8px;text-align:left;vertical-align:top}th{background:#eef4fa}
.ok{padding:12px 14px;border-left:5px solid #208c4b;background:#eef8f1;margin:16px 0}</style></head><body>
<h1>Universidade Federal de Santa Maria · Portal do Aluno</h1>
<p>Comprovante de solicitação de matrícula · ${periodoMatricula.semestre}</p>
<div class="ok"><b>Solicitação registrada com sucesso.</b><br>Protocolo: <b>${protocolo}</b> · ${dataHora}</div>
<p><b>Estudante:</b> ${aluno.nome} · Matrícula ${aluno.matricula}<br><b>Curso:</b> ${aluno.curso}</p>
<table><thead><tr><th>Código</th><th>Disciplina</th><th>Turma</th><th>Horários</th><th>Local</th><th>Professor</th></tr></thead>
<tbody>${linhas}</tbody></table>
<p>Total: ${turmas.length} disciplinas · ${creditos} créditos</p>
<p style="color:#4f6f95;font-size:12px">Documento gerado pelo protótipo do redesign do Portal do Aluno (trabalho de IHC). Dados fictícios.</p>
</body></html>`
  const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `comprovante-matricula-${protocolo}.html`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
