// ESBOÇO — pertence à frente Matrícula (Cenário 1, Cenas 2 a 4 do MoLIC).
// Contrato com a base: recebe `aluno` (persona atual, ver src/data/personas.js) e `onVoltar` (volta ao Início).
// Substitua o conteúdo abaixo pelo fluxo de 3 etapas descrito em PLANO-MELHORIAS.md.
export default function Matricula({ onVoltar }) {
  return (
    <section className="tela">
      <div className="section-heading"><h2>Solicitação de matrícula</h2></div>
      <div className="vazio">
        <p>O fluxo de matrícula (Seleção → Revisão → Confirmação) está em desenvolvimento.</p>
        <button className="botao" onClick={onVoltar}>Voltar ao início</button>
      </div>
    </section>
  )
}
