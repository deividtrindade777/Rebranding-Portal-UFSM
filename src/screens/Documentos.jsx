import { useEffect, useRef, useState } from 'react'

// Nomes iguais aos do Portal Estudantil atual (menu "Documentos"), com os mais pedidos no topo.
const PRINCIPAIS = [
  { id: 'historico', nome: 'Histórico Escolar', descricao: 'Todas as disciplinas cursadas, notas e situação.' },
  { id: 'regular', nome: 'Declaração de Estudante Regular', descricao: 'Comprova o vínculo ativo com a UFSM.' },
]
const OUTROS = [
  { id: 'frequencia', nome: 'Atestado de Frequência' },
  { id: 'comprovante', nome: 'Comprovante de Matrícula' },
  { id: 'programas', nome: 'Programas das Disciplinas Vencidas' },
  { id: 'desempenho', nome: 'Índice de Desempenho Acadêmico' },
]

function Documento({ doc, estado, onGerar }) {
  return (
    <li className="documento">
      <div><b>{doc.nome}</b>{doc.descricao && <span>{doc.descricao}</span>}</div>
      <div className="documento-acao" aria-live="polite">
        {estado === 'gerando' && <span className="carregando"><span className="spinner" aria-hidden="true" />Gerando…</span>}
        {estado === 'pronto' && <span className="sucesso">PDF gerado (simulação)</span>}
        {estado !== 'gerando' && <button className="botao" onClick={onGerar}>{estado === 'pronto' ? 'Gerar de novo' : 'Gerar PDF'}</button>}
      </div>
    </li>
  )
}

export default function Documentos() {
  const [estados, setEstados] = useState({})
  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const gerar = id => {
    setEstados(e => ({ ...e, [id]: 'gerando' }))
    timers.current.push(setTimeout(() => setEstados(e => ({ ...e, [id]: 'pronto' })), 900))
  }
  const item = doc => <Documento key={doc.id} doc={doc} estado={estados[doc.id]} onGerar={() => gerar(doc.id)} />

  return (
    <section className="tela" aria-labelledby="titulo-documentos">
      <div className="section-heading"><div><h2 id="titulo-documentos">Documentos</h2><p>Os documentos são gerados em PDF</p></div></div>
      <h3 className="dia">Mais pedidos</h3>
      <ul className="documentos">{PRINCIPAIS.map(item)}</ul>
      <h3 className="dia">Outros documentos</h3>
      <ul className="documentos">{OUTROS.map(item)}</ul>
    </section>
  )
}
