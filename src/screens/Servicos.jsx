import { useEffect, useRef, useState } from 'react'
import Icone from '../components/Icone.jsx'

// Serviços: reúne, em categorias com nomes claros, o que no portal atual fica espalhado em barras horizontais
// (Meu Cadastro, Documentos, Solicitações, Assistência, Links Úteis) — Cenário de Análise 1, Req 01 e 04.
// A busca atende à necessidade mais citada na pesquisa: encontrar funcionalidades rapidamente (69,6%).
// Estágios, assistência e solicitações são sistemas à parte da UFSM; aqui os itens apenas simulam o acesso.
const CATEGORIAS = [
  {
    id: 'documentos', titulo: 'Documentos', icone: 'documentos', descricao: 'Gere histórico, declarações e atestados em PDF.',
    itens: [
      { nome: 'Histórico Escolar', pdf: true, chaves: 'notas disciplinas cursadas' },
      { nome: 'Declaração de Estudante Regular', pdf: true, chaves: 'vínculo comprovante' },
      { nome: 'Atestado de Frequência', pdf: true },
      { nome: 'Comprovante de Matrícula', pdf: true },
      { nome: 'Programas das Disciplinas Vencidas', pdf: true, chaves: 'ementa' },
    ],
  },
  {
    id: 'solicitacoes', titulo: 'Solicitações', icone: 'solicitacao', descricao: 'Pedidos à coordenação e ao departamento de registro.',
    itens: [
      { nome: 'Trancamento de disciplina', chaves: 'cancelar desistir' },
      { nome: 'Aproveitamento de disciplinas', chaves: 'equivalência transferência' },
      { nome: 'Revisão de nota', chaves: 'prova recurso' },
      { nome: 'Acompanhar minhas solicitações', chaves: 'protocolo andamento' },
    ],
  },
  {
    id: 'estagios', titulo: 'Estágios', icone: 'estagio', descricao: 'Termo de compromisso e relatórios de estágio.',
    itens: [
      { nome: 'Termo de compromisso', chaves: 'contrato tce' },
      { nome: 'Enviar relatório de estágio', chaves: 'entrega' },
    ],
  },
  {
    id: 'assistencia', titulo: 'Assistência Estudantil', icone: 'assistencia', descricao: 'Benefícios, alimentação e moradia.',
    itens: [
      { nome: 'Benefício Socioeconômico', chaves: 'bse auxílio bolsa' },
      { nome: 'Restaurante Universitário', chaves: 'ru almoço refeição cardápio' },
      { nome: 'Moradia estudantil', chaves: 'casa do estudante' },
    ],
  },
  {
    id: 'cadastro', titulo: 'Meu Cadastro', icone: 'cadastro', descricao: 'Dados pessoais, endereço e contato.',
    itens: [
      { nome: 'Ver meu cadastro', destino: 'cadastro', chaves: 'dados pessoais nome matrícula' },
      { nome: 'Atualizar contato', destino: 'cadastro', chaves: 'endereço telefone celular email' },
    ],
  },
  {
    id: 'links', titulo: 'Links Úteis', icone: 'link', descricao: 'Outros sistemas da universidade.',
    itens: [
      { nome: 'Moodle', chaves: 'aulas ead' },
      { nome: 'Biblioteca', chaves: 'livros empréstimo' },
      { nome: 'Calendário acadêmico', chaves: 'datas semestre' },
      { nome: 'E-mail institucional', chaves: 'email' },
    ],
  },
]

const normalizar = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export default function Servicos({ onNavegar }) {
  const [busca, setBusca] = useState('')
  const [aberto, setAberto] = useState(null)
  const [pdfs, setPdfs] = useState({}) // nome do documento → 'gerando' | 'pronto'
  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const termo = normalizar(busca.trim())

  const categorias = CATEGORIAS.map(c => ({
    ...c,
    itens: termo
      ? c.itens.filter(i => normalizar(`${i.nome} ${i.chaves ?? ''} ${c.titulo}`).includes(termo))
      : c.itens,
  })).filter(c => c.itens.length)
  const total = categorias.reduce((s, c) => s + c.itens.length, 0)

  const abrir = (c, i) => {
    if (i.destino) return onNavegar(i.destino)
    if (i.pdf) {
      setPdfs(p => ({ ...p, [i.nome]: 'gerando' }))
      timers.current.push(setTimeout(() => setPdfs(p => ({ ...p, [i.nome]: 'pronto' })), 900))
      return
    }
    setAberto(`${c.id}:${i.nome}`)
  }

  return (
    <section className="tela servicos" aria-labelledby="titulo-servicos">
      <div className="section-heading">
        <div><h2 id="titulo-servicos">Serviços</h2><p>Documentos, solicitações, estágios, assistência e outros sistemas da UFSM</p></div>
      </div>

      <div className="sv-busca">
        <Icone nome="busca" tamanho={20} />
        <label htmlFor="sv-campo" className="oculto">Buscar serviço</label>
        <input id="sv-campo" type="search" placeholder="Buscar serviço, por exemplo: declaração, estágio, RU" value={busca}
          onChange={e => { setBusca(e.target.value); setAberto(null) }} autoComplete="off" />
      </div>
      <p className="sv-contagem" aria-live="polite">
        {termo ? (total ? `${total} ${total === 1 ? 'serviço encontrado' : 'serviços encontrados'}` : 'Nenhum serviço encontrado. Tente outra palavra.') : ''}
      </p>

      <div className="sv-grade">
        {categorias.map(c => (
          <section key={c.id} className="sv-categoria" aria-labelledby={`sv-${c.id}`}>
            <div className="sv-cab">
              <span className="sv-icone"><Icone nome={c.icone} tamanho={22} /></span>
              <div><h3 id={`sv-${c.id}`}>{c.titulo}</h3><p>{c.descricao}</p></div>
            </div>
            <ul>
              {c.itens.map(i => {
                const id = `${c.id}:${i.nome}`
                return (
                  <li key={i.nome}>
                    <button onClick={() => abrir(c, i)} aria-expanded={i.destino || i.pdf ? undefined : aberto === id} aria-describedby={i.pdf ? `pdf-${id}` : undefined}>
                      <span>{i.nome}</span>
                      {i.pdf
                        ? <span className="sv-pdf">{pdfs[i.nome] === 'gerando' ? <><span className="spinner" aria-hidden="true" />Gerando…</> : pdfs[i.nome] === 'pronto' ? <><Icone nome="check" tamanho={16} />PDF gerado</> : <><Icone nome="baixar" tamanho={16} />PDF</>}</span>
                        : <Icone nome={i.destino ? 'direita' : 'externo'} tamanho={16} />}
                    </button>
                    {i.pdf && <span id={`pdf-${id}`} className="oculto" aria-live="polite">{pdfs[i.nome] === 'pronto' ? 'PDF gerado (simulação)' : pdfs[i.nome] === 'gerando' ? 'Gerando PDF' : ''}</span>}
                    {aberto === id && (
                      <p className="sv-aviso" role="status">
                        No portal real, este item abre o sistema de {c.titulo.toLowerCase()} da UFSM. No protótipo, o acesso é só simulado.
                      </p>
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </section>
  )
}
