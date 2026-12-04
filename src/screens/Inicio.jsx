import Icone from '../components/Icone.jsx'
import CourseCard from '../components/CourseCard.jsx'
import ScheduleList from '../components/ScheduleList.jsx'
import AvisoMatricula from '../matricula/AvisoMatricula.jsx'
import { frequencia } from '../data/academico.js'
import { hoje, semestreAtual } from '../data/personas.js'

function Stat({ simbolo, valor, titulo, nota, cor }) {
  return (
    <article className="stat-card">
      <span className={`stat-icon ${cor}`}><Icone nome={simbolo} tamanho={30} /></span>
      <div><strong>{valor}</strong><b>{titulo}</b><small>{nota}</small></div>
    </article>
  )
}

export default function Inicio({ aluno, onNavegar, solicitacao }) {
  const aulasDeHoje = aluno.horarios.filter(a => a.dia === hoje.diaDaSemana)
  const frequenciaMedia = Math.round(aluno.cursos.reduce((soma, c) => soma + frequencia(c).percentual, 0) / aluno.cursos.length)

  return (
    <>
      <AvisoMatricula solicitacao={solicitacao} onRealizarMatricula={() => onNavegar('matricula')} />

      <section className="stats" aria-label="Resumo acadêmico">
        <Stat simbolo="livro" valor={aluno.cursos.length} titulo="Disciplinas em andamento" nota={semestreAtual} cor="blue" />
        <Stat simbolo="calendario" valor={`${frequenciaMedia}%`} titulo="Frequência média" nota="neste semestre" cor="green" />
        <Stat simbolo="grafico" valor={aluno.indiceDesempenho} titulo="Índice de desempenho" nota="acumulado" cor="purple" />
        <Stat simbolo="medalha" valor={aluno.creditosCursados} titulo="Créditos cursados" nota={`de ${aluno.creditosTotais} totais`} cor="mint" />
      </section>

      <div className="dashboard-grid">
        <section aria-labelledby="semestre-atual">
          <div className="section-heading">
            <div><h2 id="semestre-atual">Meu Semestre Atual</h2><p>Toque em uma disciplina para ver todas as notas e faltas</p></div>
          </div>
          <div className="cursos">{aluno.cursos.map(c => <CourseCard curso={c} key={c.codigo} />)}</div>
        </section>

        <div className="right-column">
          <section aria-labelledby="hoje">
            <div className="section-heading">
              <h2 id="hoje">Hoje — {hoje.diaDaSemana}</h2>
              <button className="link" onClick={() => onNavegar('horarios')}>Ver semana →</button>
            </div>
            <ScheduleList aluno={aluno} aulas={aulasDeHoje} />
          </section>

          <section className="atalhos" aria-labelledby="atalhos">
            <h2 id="atalhos">Documentos mais pedidos</h2>
            <button onClick={() => onNavegar('documentos')}>Histórico Escolar <span aria-hidden="true">→</span></button>
            <button onClick={() => onNavegar('documentos')}>Declaração de Estudante Regular <span aria-hidden="true">→</span></button>
            <button onClick={() => onNavegar('documentos')}>Todos os documentos <span aria-hidden="true">→</span></button>
          </section>

        </div>
      </div>
    </>
  )
}
