import AgendaInicio from '../components/AgendaInicio.jsx'
import AvisoMatricula from '../matricula/AvisoMatricula.jsx'

// Início: só o calendário da semana (dias × horários, com as aulas dentro), com feriados, avaliações e prazos.
// O aviso de matrícula fica como uma faixa fina acima: é a Cena 1 do Cenário 1 (MoLIC) e o atalho para a matrícula.
// O resumo de faltas e notas (Cena 1 do Cenário 2) fica em "Notas e Frequência", a um toque na barra de navegação.
export default function Inicio({ aluno, onNavegar, solicitacao }) {
  return (
    <div className="inicio">
      <AvisoMatricula solicitacao={solicitacao} onRealizarMatricula={() => onNavegar('matricula')} />
      <AgendaInicio aluno={aluno} onNavegar={onNavegar} />
    </div>
  )
}
