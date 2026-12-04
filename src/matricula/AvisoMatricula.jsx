import Icone from '../components/Icone.jsx'
import { periodoMatricula } from '../data/personas.js'

// Frente Matrícula — Cenário 1, Cena 1 do MoLIC: aviso prioritário e atalho "Realizar Matrícula" no Início.
// Depois de enviada, o aviso passa a mostrar o protocolo e leva de volta ao comprovante (feedback, Req 06).
// Contrato com a base: recebe `solicitacao` (ou null) e `onRealizarMatricula`, que leva à tela de matrícula.
export default function AvisoMatricula({ solicitacao, onRealizarMatricula }) {
  if (!periodoMatricula.aberto) return null
  if (solicitacao) {
    return (
      <section className="aviso-matricula enviada" aria-labelledby="aviso-matricula-titulo">
        <div>
          <h2 id="aviso-matricula-titulo"><Icone nome="check" tamanho={18} /> Solicitação de matrícula enviada</h2>
          <p>Protocolo {solicitacao.protocolo} · você pode alterar até {periodoMatricula.ate}.</p>
        </div>
        <button className="botao secundario" onClick={onRealizarMatricula}>Ver comprovante e salas</button>
      </section>
    )
  }
  return (
    <section className="aviso-matricula" aria-labelledby="aviso-matricula-titulo">
      <div>
        <h2 id="aviso-matricula-titulo">Período de Matrícula Aberto</h2>
        <p>Solicite suas turmas de {periodoMatricula.semestre} até {periodoMatricula.ate}.</p>
      </div>
      <button className="botao" onClick={onRealizarMatricula}>Realizar Matrícula</button>
    </section>
  )
}
