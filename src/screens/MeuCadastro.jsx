import { useState } from 'react'
import Icone from '../components/Icone.jsx'

// Meu cadastro: tela simples com os dados acadêmicos e de contato da persona (dados fictícios).
// A atualização dos dados é só simulada no protótipo.
export default function MeuCadastro({ aluno }) {
  const [aviso, setAviso] = useState(false)
  const { cadastro } = aluno

  const Campo = ({ rotulo, valor }) => (
    <div className="cad-campo"><dt>{rotulo}</dt><dd>{valor}</dd></div>
  )

  return (
    <section className="tela cadastro" aria-labelledby="titulo-cadastro">
      <div className="section-heading">
        <div><h2 id="titulo-cadastro">Meu cadastro</h2><p>Confira seus dados. Se algo estiver errado, atualize o contato ou procure a coordenação do curso.</p></div>
      </div>

      <div className="cad-topo">
        <div className="avatar cad-avatar" aria-hidden="true">{aluno.iniciais}</div>
        <div>
          <b>{aluno.nome}</b>
          <span>{aluno.curso} · {aluno.semestreDoCurso}</span>
          <span className="cad-situacao"><Icone nome="check" tamanho={14} /> Matrícula regular</span>
        </div>
      </div>

      <div className="cad-grade">
        <section className="cad-bloco" aria-labelledby="cad-academicos">
          <h3 id="cad-academicos">Dados acadêmicos</h3>
          <dl>
            <Campo rotulo="Número de matrícula" valor={aluno.matricula} />
            <Campo rotulo="Curso" valor={aluno.curso} />
            <Campo rotulo="Semestre do curso" valor={aluno.semestreDoCurso} />
            <Campo rotulo="Ingresso" valor={cadastro.ingresso} />
            <Campo rotulo="Centro" valor={cadastro.centro} />
          </dl>
        </section>

        <section className="cad-bloco" aria-labelledby="cad-contato">
          <h3 id="cad-contato">Contato</h3>
          <dl>
            <Campo rotulo="E-mail institucional" valor={cadastro.email} />
            <Campo rotulo="Celular" valor={cadastro.celular} />
            <Campo rotulo="Cidade" valor={cadastro.cidade} />
          </dl>
          <button className="botao secundario" onClick={() => setAviso(true)}>Atualizar dados de contato</button>
          {aviso && (
            <p className="sv-aviso" role="status">No portal real, abre o formulário de atualização de contato. No protótipo, a ação é só simulada.</p>
          )}
        </section>
      </div>
    </section>
  )
}
