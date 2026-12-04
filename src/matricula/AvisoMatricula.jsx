import { periodoMatricula } from '../data/personas.js'

// ESBOÇO — pertence à frente Matrícula (Cenário 1, Cena 1 do MoLIC).
// Contrato com a base: recebe `onRealizarMatricula`, que leva à tela de matrícula.
// Quem assumir a frente pode refazer o visual à vontade, mantendo a prop.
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
