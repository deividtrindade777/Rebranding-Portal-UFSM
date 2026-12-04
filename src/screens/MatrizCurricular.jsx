import { useMemo, useState } from 'react'
import Icone from '../components/Icone.jsx'
import { formatarNota } from '../data/academico.js'
import { matrizes, notaFinal } from '../data/matriz.js'
import { buscarTurma } from '../matricula/dadosMatricula.js'
import { periodoMatricula, semestreAtual } from '../data/personas.js'

const SITUACAO = {
  aprovada: { rotulo: 'Aprovada', icone: 'check' },
  andamento: { rotulo: 'Em andamento', icone: 'horarios' },
  solicitada: { rotulo: `Solicitada para ${periodoMatricula.semestre}`, icone: 'matricula' },
  cursar: { rotulo: 'A cursar', icone: null },
}

// Matriz curricular: semestres do curso com a situação de cada disciplina.
// Ao selecionar uma disciplina, destaca as anteriores (pré-requisitos) e as posteriores (as que ela libera).
export default function MatrizCurricular({ aluno, solicitacao }) {
  const matriz = matrizes[aluno.id] ?? matrizes.ana
  const [selecionada, setSelecionada] = useState(null)

  const { info, todas } = useMemo(() => {
    const emAndamento = new Set(aluno.cursos.map(c => c.codigo))
    const solicitadas = new Set((solicitacao?.ids ?? []).map(id => buscarTurma(id)?.disciplina.codigo))
    const info = {}
    const todas = [...matriz.semestres.flat(), ...matriz.optativas]
    matriz.semestres.forEach((sem, i) => sem.forEach(disc => {
      const cursado = matriz.cursados[i]
      info[disc.codigo] = {
        ...disc, semestre: i + 1,
        situacao: cursado ? 'aprovada' : emAndamento.has(disc.codigo) ? 'andamento' : solicitadas.has(disc.codigo) ? 'solicitada' : 'cursar',
        cursadoEm: cursado, nota: cursado ? notaFinal(disc.codigo) : null,
      }
    }))
    matriz.optativas.forEach(disc => {
      info[disc.codigo] = { ...disc, semestre: null, optativa: true, situacao: solicitadas.has(disc.codigo) ? 'solicitada' : 'cursar' }
    })
    return { info, todas }
  }, [matriz, aluno, solicitacao])

  const obrigatorias = matriz.semestres.flat().filter(x => !x.codigo.startsWith('OPT'))
  const total = matriz.semestres.flat().reduce((s, x) => s + x.creditos, 0)
  const concluidos = matriz.semestres.flat().filter(x => info[x.codigo].situacao === 'aprovada').reduce((s, x) => s + x.creditos, 0)
  const contar = sit => obrigatorias.filter(x => info[x.codigo].situacao === sit).length
  const percentual = Math.round((concluidos / total) * 100)

  // relações da disciplina selecionada
  const sel = selecionada && info[selecionada]
  const anteriores = sel ? sel.pre : []
  const posteriores = sel ? todas.filter(x => x.pre.includes(selecionada)).map(x => x.codigo) : []
  const relacao = codigo => {
    if (!sel) return ''
    if (codigo === selecionada) return 'selecionada'
    if (anteriores.includes(codigo)) return 'anterior'
    if (posteriores.includes(codigo)) return 'posterior'
    return 'apagada'
  }

  const Cartao = ({ codigo }) => {
    const x = info[codigo]
    const r = relacao(codigo)
    const s = SITUACAO[x.situacao]
    const generica = codigo.startsWith('OPT')
    return (
      <button
        className={`mz-disc ${x.situacao} ${r}`}
        aria-pressed={codigo === selecionada}
        disabled={generica}
        onClick={() => setSelecionada(codigo === selecionada ? null : codigo)}
      >
        {r === 'anterior' && <span className="mz-tag anterior">Pré-requisito</span>}
        {r === 'posterior' && <span className="mz-tag posterior">Liberada por ela</span>}
        {!generica && <code>{codigo}</code>}
        <b>{x.nome}</b>
        <span className="mz-meta">{x.creditos} créditos{generica ? ' · escolha entre as optativas' : ''}</span>
        {!generica && (
          <span className="mz-situacao">
            {s.icone && <Icone nome={s.icone} tamanho={14} />}
            {x.situacao === 'aprovada' ? `Aprovada · ${formatarNota(x.nota)}` : s.rotulo}
          </span>
        )}
      </button>
    )
  }

  const Detalhe = () => {
    if (!sel) return null
    const s = SITUACAO[sel.situacao]
    const item = c => {
      const y = info[c]
      return (
        <li key={c}>
          <button className="link" onClick={() => setSelecionada(c)}>{y.nome}</button>
          <span className={`mz-mini ${y.situacao}`}>{y.situacao === 'aprovada' ? `Aprovada · ${formatarNota(y.nota)}` : SITUACAO[y.situacao].rotulo}</span>
        </li>
      )
    }
    const preOk = sel.pre.every(c => ['aprovada', 'andamento'].includes(info[c].situacao))
    return (
      <div className="mz-detalhe" aria-live="polite">
        <div className="mz-detalhe-topo">
          <div><code>{sel.codigo}</code><h3>{sel.nome}</h3></div>
          <button className="ag-fechar" aria-label="Fechar detalhes" onClick={() => setSelecionada(null)}><Icone nome="fechar" tamanho={18} /></button>
        </div>
        <p className="mz-detalhe-meta">
          {sel.optativa ? 'Optativa' : `${sel.semestre}º semestre`} · {sel.creditos} créditos · {sel.creditos * 15} h
        </p>
        <p className={`mz-detalhe-sit ${sel.situacao}`}>
          {sel.situacao === 'aprovada' ? `Aprovada em ${sel.cursadoEm} com nota ${formatarNota(sel.nota)}` : sel.situacao === 'andamento' ? `Em andamento em ${semestreAtual}` : s.rotulo}
        </p>
        {sel.situacao === 'cursar' && sel.pre.length > 0 && (
          <p className={`mz-aviso ${preOk ? 'ok' : 'pendente'}`}>
            {preOk ? 'Os pré-requisitos estão aprovados ou em andamento.' : 'Ainda há pré-requisitos a cursar.'}
          </p>
        )}
        <h4>Anteriores (pré-requisitos)</h4>
        {anteriores.length ? <ul className="mz-rel">{anteriores.map(item)}</ul> : <p className="mz-vazio">Nenhum pré-requisito.</p>}
        <h4>Posteriores (liberadas por esta disciplina)</h4>
        {posteriores.length ? <ul className="mz-rel">{posteriores.map(item)}</ul> : <p className="mz-vazio">Nenhuma disciplina depende desta.</p>}
      </div>
    )
  }

  const situacaoSemestre = i => {
    if (matriz.cursados[i]) return `Concluído em ${matriz.cursados[i]}`
    if (matriz.semestres[i].some(x => info[x.codigo].situacao === 'andamento')) return `Em andamento · ${semestreAtual}`
    return null
  }

  return (
    <section className="tela matriz" aria-labelledby="titulo-matriz">
      <div className="section-heading">
        <div><h2 id="titulo-matriz">Matriz curricular</h2><p>{matriz.curso} · {matriz.curriculo}</p></div>
      </div>

      <div className="mz-resumo">
        <div className="mz-progresso">
          <div className="freq-label"><span>Créditos concluídos</span><b>{concluidos} de {total}</b></div>
          <div className="bar" aria-hidden="true"><i className="ok" style={{ width: `${percentual}%` }} /></div>
          <p>{percentual}% do curso concluído</p>
        </div>
        <ul className="mz-contagem">
          <li className="aprovada"><b>{contar('aprovada')}</b>aprovadas</li>
          <li className="andamento"><b>{contar('andamento')}</b>em andamento</li>
          {contar('solicitada') > 0 && <li className="solicitada"><b>{contar('solicitada')}</b>solicitadas</li>}
          <li className="cursar"><b>{contar('cursar')}</b>a cursar</li>
        </ul>
      </div>
      <p className="mz-dica"><Icone nome="info" tamanho={16} /> Selecione uma disciplina para ver as anteriores (pré-requisitos) e as posteriores (que ela libera).</p>

      <div className="mz-corpo">
        <div className="mz-semestres">
          {matriz.semestres.map((sem, i) => (
            <section key={i} className="mz-semestre" aria-labelledby={`mz-s${i}`}>
              <div className="mz-semestre-cab">
                <h3 id={`mz-s${i}`}>{i + 1}º semestre</h3>
                {situacaoSemestre(i) && <span>{situacaoSemestre(i)}</span>}
              </div>
              <div className="mz-grade">{sem.map(x => <Cartao key={x.codigo} codigo={x.codigo} />)}</div>
              {sel && sel.semestre === i + 1 && <div className="mz-detalhe-inline"><Detalhe /></div>}
            </section>
          ))}
          <section className="mz-semestre" aria-labelledby="mz-opt">
            <div className="mz-semestre-cab"><h3 id="mz-opt">Optativas</h3><span>Escolha para completar os créditos de optativas</span></div>
            <div className="mz-grade">{matriz.optativas.map(x => <Cartao key={x.codigo} codigo={x.codigo} />)}</div>
            {sel?.optativa && <div className="mz-detalhe-inline"><Detalhe /></div>}
          </section>
        </div>
        <aside className="mz-lateral">
          {sel ? <Detalhe /> : <div className="mz-detalhe mz-vazio-lateral"><Icone nome="matriz" tamanho={28} /><p>Selecione uma disciplina para ver os detalhes, os pré-requisitos e o que ela libera.</p></div>}
        </aside>
      </div>
    </section>
  )
}
