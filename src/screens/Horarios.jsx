import ScheduleList from '../components/ScheduleList.jsx'
import { semestreAtual } from '../data/personas.js'

const DIAS = ['Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado']

export default function Horarios({ aluno }) {
  const dias = DIAS.map(dia => ({ dia, aulas: aluno.horarios.filter(a => a.dia === dia) })).filter(d => d.aulas.length)
  return (
    <section className="tela" aria-labelledby="titulo-horarios">
      <div className="section-heading">
        <div><h2 id="titulo-horarios">Horários da semana</h2><p>Semestre {semestreAtual} · com sala e prédio de cada aula</p></div>
      </div>
      <div className="semana">
        {dias.map(({ dia, aulas }) => (
          <section key={dia} aria-labelledby={`dia-${dia}`}>
            <h3 className="dia" id={`dia-${dia}`}>{dia}</h3>
            <ScheduleList aluno={aluno} aulas={aulas} />
          </section>
        ))}
      </div>
    </section>
  )
}
