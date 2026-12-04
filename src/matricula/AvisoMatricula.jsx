import { periodoMatricula } from '../data/personas.js'

// Frente Matrícula — Cenário 1, Cena 1 do MoLIC: aviso prioritário e atalho "Realizar Matrícula" no Início.
// Contrato com a base: recebe `onRealizarMatricula`, que leva à tela de matrícula.
export default function AvisoMatricula({ onRealizarMatricula }) {
  if (!periodoMatricula.aberto) return null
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
