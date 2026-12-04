import { useEffect, useRef, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Header from './components/Header.jsx'
import BottomNav from './components/BottomNav.jsx'
import Inicio from './screens/Inicio.jsx'
import NotasFrequencia from './screens/NotasFrequencia.jsx'
import MeuCadastro from './screens/MeuCadastro.jsx'
import MatrizCurricular from './screens/MatrizCurricular.jsx'
import Servicos from './screens/Servicos.jsx'
import Matricula from './matricula/Matricula.jsx'
import { periodoMatricula, personaDaUrl } from './data/personas.js'
import { telas } from './navegacao.js'

export default function App() {
  const [aluno] = useState(personaDaUrl)
  const [tela, setTela] = useState('inicio')
  const [recolhida, setRecolhida] = useState(false)
  // Solicitação de matrícula enviada nesta sessão (Cena 4 do MoLIC). Fica no App para o Início e o aviso saberem dela.
  const [solicitacao, setSolicitacao] = useState(null)
  const conteudo = useRef(null)
  const primeiraRenderizacao = useRef(true)

  // `extra.disciplina` abre direto o detalhe dessa disciplina em Notas e Frequência (achado do percurso cognitivo)
  const [disciplinaAberta, setDisciplinaAberta] = useState(null)
  const navegar = (id, extra) => { setTela(id); setDisciplinaAberta(extra?.disciplina ?? null); window.scrollTo(0, 0) }

  // Ao trocar de tela, leva o foco ao conteúdo e atualiza o título da aba (leitores de tela anunciam a mudança).
  useEffect(() => {
    document.title = `${telas.find(t => t.id === tela).rotulo} | Portal Acadêmico UFSM`
    if (primeiraRenderizacao.current) { primeiraRenderizacao.current = false; return }
    conteudo.current?.focus({ preventScroll: true })
  }, [tela])

  const notificacoes = [
    solicitacao
      ? { titulo: 'Matrícula registrada', texto: `Protocolo ${solicitacao.protocolo}`, destino: 'matricula' }
      : { titulo: `Matrícula ${periodoMatricula.semestre} aberta`, texto: `Solicite suas turmas até ${periodoMatricula.ate}`, destino: 'matricula' },
    ...aluno.notificacoes,
  ]

  const telasDoApp = {
    inicio: <Inicio aluno={aluno} onNavegar={navegar} solicitacao={solicitacao} />,
    notas: <NotasFrequencia aluno={aluno} abrir={disciplinaAberta} />,
    matricula: <Matricula aluno={aluno} solicitacao={solicitacao} onRegistrar={setSolicitacao} onVoltar={() => navegar('inicio')} />,
    cadastro: <MeuCadastro aluno={aluno} />,
    matriz: <MatrizCurricular aluno={aluno} solicitacao={solicitacao} />,
    servicos: <Servicos onNavegar={navegar} />,
  }

  return (
    <div className={`app ${recolhida ? 'sidebar-is-collapsed' : ''}`}>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <Sidebar tela={tela} recolhida={recolhida} onAlternar={() => setRecolhida(v => !v)} onNavegar={navegar} />
      <main>
        <Header aluno={aluno} notificacoes={notificacoes} onNavegar={navegar} />
        <div className="page" id="conteudo" ref={conteudo} tabIndex={-1}>{telasDoApp[tela]}</div>
      </main>
      <BottomNav tela={tela} onNavegar={navegar} />
    </div>
  )
}
