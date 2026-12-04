import CourseCard from '../components/CourseCard.jsx'
import { semestreAtual } from '../data/personas.js'

export default function NotasFrequencia({ aluno, abrir }) {
  return (
    <section className="tela" aria-labelledby="titulo-notas">
      <div className="section-heading">
        <div>
          <h2 id="titulo-notas">Notas e Frequência</h2>
          <p>Semestre {semestreAtual} · toque em uma disciplina para ver os detalhes</p>
        </div>
      </div>
      <div className="cursos">{aluno.cursos.map(c => <CourseCard curso={c} key={c.codigo} abrirAoMostrar={c.codigo === abrir} />)}</div>
      <p className="nota-rodape">Faltas permitidas: 25% da carga horária de cada disciplina.</p>
    </section>
  )
}
