import ScheduleList from '../components/ScheduleList.jsx'
import { semestreAtual } from '../data/personas.js'

const DIAS = ['Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado']

export default function Horarios({ aluno }) {
  // Segunda a sexta aparecem sempre, mesmo sem aula, para a semana não ficar com dias "faltando"; sábado só se houver aula.
  const dias = DIAS.map(dia => ({ dia, aulas: aluno.horarios.filter(a => a.dia === dia) }))
    .filter(d => d.dia !== 'Sábado' || d.aulas.length)
  return (
    <section className="tela" aria-labelledby="titulo-horarios">
      <div className="section-heading">
        <div><h2 id="titulo-horarios">Horários da semana</h2><p>Semestre {semestreAtual} · com sala e prédio de cada aula</p></div>
      </div>
      <div className="semana">
        {dias.map(({ dia, aulas }) => (
          <section key={dia} aria-labelledby={`dia-${dia}`}>
            <h3 className="dia" id={`dia-${dia}`}>{dia}</h3>
            {aulas.length
              ? <ScheduleList aluno={aluno} aulas={aulas} />
              : <p className="sem-aula">Sem aulas neste dia</p>}
          </section>
        ))}
      </div>
    </section>
  )
}
