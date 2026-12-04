import { corDoCurso, nomeDoCurso } from '../data/academico.js'

// Lista vertical de aulas (sem tabela larga, para caber no celular).
export default function ScheduleList({ aluno, aulas }) {
  return (
    <ol className="timeline">
      {aulas.map(aula => (
        <li className={`schedule-item ${corDoCurso(aluno, aula.codigo)} ${aula.agora ? 'current' : ''}`} key={`${aula.dia}-${aula.inicio}`}>
          <div className="time"><b>{aula.inicio}</b><span>{aula.fim}</span></div>
          <div className="track" aria-hidden="true"><i /></div>
          <div className="schedule-info">
            <div><h3>{nomeDoCurso(aluno, aula.codigo)}</h3>{aula.agora && <strong>AGORA</strong>}</div>
            <p>{aula.sala}</p>
            <em>{aula.tipo}</em>
          </div>
        </li>
      ))}
    </ol>
  )
}
