import { useEffect, useRef, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Header from './components/Header.jsx'
import BottomNav from './components/BottomNav.jsx'
import Inicio from './screens/Inicio.jsx'
import NotasFrequencia from './screens/NotasFrequencia.jsx'
import Horarios from './screens/Horarios.jsx'
import Documentos from './screens/Documentos.jsx'
import Matricula from './matricula/Matricula.jsx'
import { personaDaUrl } from './data/personas.js'
import { telas } from './navegacao.js'

export default function App() {
  const [aluno] = useState(personaDaUrl)
  const [tela, setTela] = useState('inicio')
  const [recolhida, setRecolhida] = useState(false)
  const conteudo = useRef(null)
  const primeiraRenderizacao = useRef(true)

  const navegar = id => { setTela(id); window.scrollTo(0, 0) }

  // Ao trocar de tela, leva o foco ao conteúdo e atualiza o título da aba (leitores de tela anunciam a mudança).
  useEffect(() => {
    document.title = `${telas.find(t => t.id === tela).rotulo} | Portal Acadêmico UFSM`
    if (primeiraRenderizacao.current) { primeiraRenderizacao.current = false; return }
    conteudo.current?.focus()
  }, [tela])

  const telasDoApp = {
    inicio: <Inicio aluno={aluno} onNavegar={navegar} />,
    notas: <NotasFrequencia aluno={aluno} />,
    horarios: <Horarios aluno={aluno} />,
    matricula: <Matricula aluno={aluno} onVoltar={() => navegar('inicio')} />,
    documentos: <Documentos />,
  }

  return (
    <div className={`app ${recolhida ? 'sidebar-is-collapsed' : ''}`}>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <Sidebar tela={tela} recolhida={recolhida} onAlternar={() => setRecolhida(v => !v)} onNavegar={navegar} />
      <main>
        <Header aluno={aluno} />
        <div className="page" id="conteudo" ref={conteudo} tabIndex={-1}>{telasDoApp[tela]}</div>
      </main>
      <BottomNav tela={tela} onNavegar={navegar} />
    </div>
  )
}
