import { BLOCOS, DIAS_POR_EXTENSO, DIAS_UTEIS } from './dadosMatricula.js'

// Grade de horários da matrícula. Recebe as turmas escolhidas e os ids das que estão em conflito.
// No computador é uma tabela (dias × horários); no celular vira uma lista por dia, sem rolagem lateral.
export default function GradeSemanal({ turmas, idsEmConflito = [], titulo = 'Sua grade semanal' }) {
  const aulasNoBloco = (dia, inicio) => turmas.filter(t => t.aulas.some(a => a.dia === dia && a.inicio === inicio))
  const emConflito = t => idsEmConflito.includes(t.id)

  const Aula = ({ turma }) => (
    <div className={`mat-aula ${turma.disciplina.cor} ${emConflito(turma) ? 'conflito' : ''}`}>
      <b>{turma.disciplina.nome}</b>
      <span>{turma.sala}</span>
      {emConflito(turma) && <em>Conflito de horário</em>}
    </div>
  )

  const dias = DIAS_UTEIS
    .map(dia => ({ dia, aulas: BLOCOS.flatMap(b => aulasNoBloco(dia, b.inicio).map(t => ({ turma: t, bloco: b }))) }))
    .filter(d => d.aulas.length)

  return (
    <div className="mat-grade">
      <table className="mat-tabela">
        <caption>{titulo}</caption>
        <thead>
          <tr>
            <th scope="col"><span className="mat-oculto">Horário</span></th>
            {DIAS_UTEIS.map(d => <th scope="col" key={d}><abbr title={DIAS_POR_EXTENSO[d]}>{d}</abbr></th>)}
          </tr>
        </thead>
        <tbody>
          {BLOCOS.map(b => (
            <tr key={b.inicio}>
              <th scope="row">{b.inicio}<small>{b.fim}</small></th>
              {DIAS_UTEIS.map(d => {
                const aulas = aulasNoBloco(d, b.inicio)
                return (
                  <td key={d} className={aulas.length > 1 ? 'choque' : ''}>
                    {aulas.map(t => <Aula turma={t} key={t.id} />)}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mat-lista-dias">
        <h3>{titulo}</h3>
        {dias.length === 0 && <p className="mat-vazio">Nenhuma turma escolhida ainda.</p>}
        {dias.map(({ dia, aulas }) => (
          <section key={dia}>
            <h4>{DIAS_POR_EXTENSO[dia]}</h4>
            <ul>
              {aulas.map(({ turma, bloco }) => (
                <li key={turma.id + dia}>
                  <span className="mat-hora">{bloco.inicio}–{bloco.fim}</span>
                  <Aula turma={turma} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {turmas.length === 0 && <p className="mat-grade-vazia">Escolha uma turma ao lado e ela aparece aqui.</p>}
    </div>
  )
}
