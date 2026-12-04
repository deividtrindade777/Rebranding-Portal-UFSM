// Cálculos de frequência e notas usados pelos cartões de disciplina.

export const formatarNota = nota => nota.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

export function frequencia(curso) {
  const permitidas = Math.floor(curso.cargaHoraria * 0.25)
  const restantes = permitidas - curso.faltas
  const percentual = Math.round(((curso.aulasDadas - curso.faltas) / curso.aulasDadas) * 100)
  const estado = restantes < 0 ? 'critico' : restantes <= 3 ? 'atencao' : 'ok'
  return { permitidas, restantes, percentual, estado }
}

export function ultimaNotaLancada(curso) {
  return [...curso.avaliacoes].reverse().find(a => a.nota !== null) ?? null
}

// Distribui as faltas em datas de aula (2 faltas por aula de 2 h), só para exibir o registro por data.
const DATAS_AULA = ['04/08', '11/08', '18/08', '25/08', '01/09', '15/09', '22/09', '29/09', '06/10', '20/10', '27/10', '03/11', '10/11', '17/11', '24/11', '01/12']

export function faltasPorData(curso) {
  const registros = []
  let restante = curso.faltas
  let i = curso.codigo.charCodeAt(curso.codigo.length - 1) % 4
  while (restante > 0) {
    const qtd = Math.min(2, restante)
    registros.push({ data: DATAS_AULA[i % DATAS_AULA.length], faltas: qtd })
    restante -= qtd
    i += 3
  }
  return registros.sort((a, b) => DATAS_AULA.indexOf(a.data) - DATAS_AULA.indexOf(b.data))
}

export const nomeDoCurso = (aluno, codigo) => aluno.cursos.find(c => c.codigo === codigo)?.nome ?? codigo
export const corDoCurso = (aluno, codigo) => aluno.cursos.find(c => c.codigo === codigo)?.cor ?? 'blue'
