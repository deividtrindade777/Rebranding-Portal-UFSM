// Calendário da tela inicial: feriados reais + eventos acadêmicos da persona.
// Feriados nacionais e pontos facultativos de nov/2026 a fev/2027 (Santa Maria não tem feriado municipal nesse período).
// Fonte: proximoferiado.net/feriados/rs/santa-maria. Os eventos acadêmicos são fictícios, como o resto do protótipo.
import { periodoMatricula, semestreAtual } from './personas.js'

export const FERIADOS = [
  { data: '2026-11-02', nome: 'Finados', tipo: 'feriado' },
  { data: '2026-11-15', nome: 'Proclamação da República', tipo: 'feriado' },
  { data: '2026-11-20', nome: 'Dia da Consciência Negra', tipo: 'feriado' },
  { data: '2026-12-24', nome: 'Véspera de Natal (ponto facultativo)', tipo: 'facultativo' },
  { data: '2026-12-25', nome: 'Natal', tipo: 'feriado' },
  { data: '2026-12-31', nome: 'Véspera de Ano-Novo (ponto facultativo)', tipo: 'facultativo' },
  { data: '2027-01-01', nome: 'Confraternização Universal', tipo: 'feriado' },
  { data: '2027-02-08', nome: 'Carnaval (ponto facultativo)', tipo: 'facultativo' },
  { data: '2027-02-09', nome: 'Carnaval (ponto facultativo)', tipo: 'facultativo' },
]

export const FIM_DAS_AULAS = '2026-12-19'

const [dia, mes, ano] = periodoMatricula.ate.split('/')
const ACADEMICOS = [
  { data: `${ano}-${mes}-${dia}`, nome: `Último dia para solicitar matrícula ${periodoMatricula.semestre}`, tipo: 'prazo', destino: 'matricula' },
  { data: FIM_DAS_AULAS, nome: `Último dia de aulas do semestre ${semestreAtual}`, tipo: 'prazo' },
]

// "08/12" → "2026-12-08" (avaliações de agosto a dezembro são de 2026).
const isoDaAvaliacao = ddmm => {
  const [d, m] = ddmm.split('/')
  return `${Number(m) >= 8 ? 2026 : 2027}-${m}-${d}`
}

export function eventosDoAluno(aluno) {
  const avaliacoes = aluno.cursos.flatMap(c => c.avaliacoes.map(a => ({
    data: isoDaAvaliacao(a.data),
    nome: `${a.nome} · ${c.nome}`,
    tipo: 'avaliacao',
    destino: 'notas',
  })))
  const mapa = {}
  for (const e of [...FERIADOS, ...ACADEMICOS, ...avaliacoes]) (mapa[e.data] ??= []).push(e)
  return mapa
}

export const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const deIso = s => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d) }
