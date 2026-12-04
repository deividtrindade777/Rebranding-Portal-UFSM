import { useEffect, useId, useRef, useState } from 'react'
import Icone from './Icone.jsx'
import { faltasPorData, formatarNota, frequencia, ultimaNotaLancada } from '../data/academico.js'

const TEMPO_DE_CARGA = 800

function textoMargem({ restantes }) {
  if (restantes < 0) return `Limite de faltas ultrapassado em ${-restantes}.`
  if (restantes === 0) return 'Você atingiu o limite de faltas.'
  return `Você ainda pode ter ${restantes} ${restantes === 1 ? 'falta' : 'faltas'} nesta disciplina.`
}

// Cartão de disciplina do "Meu Semestre Atual" (Cenário 2, MoLIC):
// Cena 1 = resumo; toque = carrega e expande a Cena 2 (detalhe) na mesma tela; falha = aviso + nova tentativa.
export default function CourseCard({ curso, abrirAoMostrar = false }) {
  const [aberto, setAberto] = useState(false)
  const [estado, setEstado] = useState('ocioso') // ocioso | carregando | erro | pronto
  const tentativas = useRef(0)
  const timer = useRef(null)
  const idDetalhe = useId()

  useEffect(() => () => clearTimeout(timer.current), [])
  const cartao = useRef(null)
  useEffect(() => {
    if (!abrirAoMostrar) return
    setAberto(true); carregar()
    cartao.current?.scrollIntoView({ block: 'start' })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const freq = frequencia(curso)
  const ultima = ultimaNotaLancada(curso)

  const carregar = () => {
    tentativas.current += 1
    const falhar = curso.falhaNaPrimeiraCarga && tentativas.current === 1
    setEstado('carregando')
    timer.current = setTimeout(() => setEstado(falhar ? 'erro' : 'pronto'), TEMPO_DE_CARGA)
  }

  const alternar = () => {
    const abrir = !aberto
    setAberto(abrir)
    if (abrir && (estado === 'ocioso' || estado === 'erro')) carregar()
  }

  return (
    <article className={`curso ${curso.cor}`} ref={cartao}>
      <button className="curso-resumo" aria-expanded={aberto} aria-controls={idDetalhe} onClick={alternar}>
        <div className="curso-topo">
          <div><code>{curso.codigo}</code><h3>{curso.nome}</h3></div>
          <em>{curso.cargaHoraria} h</em>
        </div>
        <p className="professor">{curso.professor}</p>

        <div className="freq-label"><span>Frequência</span><b>{freq.percentual}%</b></div>
        <div className="bar" aria-hidden="true"><i className={freq.estado} style={{ width: `${freq.percentual}%` }} /></div>
        <p className={`faltas ${freq.estado}`}>
          {curso.faltas} {curso.faltas === 1 ? 'falta' : 'faltas'} de {freq.permitidas} permitidas
        </p>

        <p className="ultima-nota">
          {ultima
            ? <>Última nota lançada: <b>{ultima.nome} — {formatarNota(ultima.nota)}</b></>
            : 'Nenhuma nota lançada ainda'}
        </p>

        <div className="curso-rodape">
          <span>Próxima aula: <b>{curso.proximaAula}</b></span>
          <span className="ver-detalhes">{aberto ? 'Fechar detalhes' : 'Ver detalhes'} <Icone nome={aberto ? 'acima' : 'abaixo'} tamanho={16} /></span>
        </div>
      </button>

      <div id={idDetalhe} className="curso-detalhe" hidden={!aberto} aria-live="polite">
        {estado === 'carregando' && (
          <p className="carregando"><span className="spinner" aria-hidden="true" />Carregando notas e frequência…</p>
        )}

        {estado === 'erro' && (
          <div className="erro" role="alert">
            <b>Não foi possível carregar os detalhes.</b>
            <p>Verifique sua conexão e tente novamente.</p>
            <button className="botao" onClick={carregar}>Tentar novamente</button>
          </div>
        )}

        {estado === 'pronto' && (
          <>
            <p className={`margem ${freq.estado}`}>{textoMargem(freq)}</p>

            <div className="detalhe-bloco">
              <h4>Avaliações</h4>
              <ul className="lista-detalhe">
                {curso.avaliacoes.map(a => (
                  <li key={a.nome}>
                    <span>{a.nome} <small>· {a.data}</small></span>
                    {a.nota === null ? <span className="pendente">Não lançada</span> : <b>{formatarNota(a.nota)}</b>}
                  </li>
                ))}
              </ul>
            </div>

            <div className="detalhe-bloco">
              <h4>Faltas por data</h4>
              {curso.faltas === 0
                ? <p className="pendente">Nenhuma falta registrada.</p>
                : (
                  <ul className="lista-detalhe">
                    {faltasPorData(curso).map(r => (
                      <li key={r.data}><span>{r.data}</span><b>{r.faltas} {r.faltas === 1 ? 'falta' : 'faltas'}</b></li>
                    ))}
                  </ul>
                )}
              <p className="nota-rodape">{curso.aulasDadas} aulas dadas até agora · sala {curso.sala}</p>
            </div>
          </>
        )}
      </div>
    </article>
  )
}
