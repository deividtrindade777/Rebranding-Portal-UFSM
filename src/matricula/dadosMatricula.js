// Turmas oferecidas na matrícula de 2027/1, por persona. Ana Souza: 3º semestre de Sistemas de Informação
// (Cenário 1). Rafael Martins: 8º semestre de Ciência da Computação.
// Dados fictícios. O conflito do Cenário 1 está programado: a Turma 10 de Desenvolvimento Web (optativa)
// ocorre na segunda às 08:30, no mesmo horário de Programação Orientada a Objetos (obrigatória).
// A Turma 11 da mesma optativa não tem conflito e é a sugestão do sistema.

export const DIAS_UTEIS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex']
export const DIAS_POR_EXTENSO = { Seg: 'Segunda', Ter: 'Terça', Qua: 'Quarta', Qui: 'Quinta', Sex: 'Sexta' }

// Blocos de 2 h usados pela grade semanal.
export const BLOCOS = [
  { inicio: '08:30', fim: '10:30' },
  { inicio: '10:30', fim: '12:30' },
  { inicio: '13:30', fim: '15:30' },
  { inicio: '15:30', fim: '17:30' },
]

const ofertaAna = [
  {
    codigo: 'ELC1080', nome: 'Programação Orientada a Objetos', tipo: 'Obrigatória', creditos: 4, cor: 'blue',
    turmas: [
      { id: 'ELC1080-10', turma: '10', professor: 'Prof. Dr. Carlos Amaral', vagas: 8, sala: 'Prédio 07 – Sala 214',
        aulas: [{ dia: 'Seg', inicio: '08:30' }, { dia: 'Qua', inicio: '08:30' }] },
    ],
  },
  {
    codigo: 'ELC1082', nome: 'Sistemas Operacionais', tipo: 'Obrigatória', creditos: 4, cor: 'green',
    turmas: [
      { id: 'ELC1082-10', turma: '10', professor: 'Profa. Dra. Lúcia Ramos', vagas: 12, sala: 'Prédio 07 – Sala 208',
        aulas: [{ dia: 'Ter', inicio: '10:30' }, { dia: 'Qui', inicio: '10:30' }] },
    ],
  },
  {
    codigo: 'ELC1085', nome: 'Interação Humano-Computador', tipo: 'Obrigatória', creditos: 4, cor: 'purple',
    turmas: [
      { id: 'ELC1085-10', turma: '10', professor: 'Profa. Dra. Helena Ferreira', vagas: 5, sala: 'Prédio 07 – Sala 202',
        aulas: [{ dia: 'Ter', inicio: '13:30' }, { dia: 'Sex', inicio: '13:30' }] },
    ],
  },
  {
    codigo: 'STC1010', nome: 'Estatística', tipo: 'Obrigatória', creditos: 4, cor: 'yellow',
    turmas: [
      { id: 'STC1010-10', turma: '10', professor: 'Prof. Dr. Roberto Lima', vagas: 20, sala: 'Prédio 13 – Sala 3115',
        aulas: [{ dia: 'Qua', inicio: '10:30' }, { dia: 'Sex', inicio: '10:30' }] },
    ],
  },
  {
    codigo: 'ELC1090', nome: 'Desenvolvimento Web', tipo: 'Optativa', creditos: 4, cor: 'teal',
    turmas: [
      { id: 'ELC1090-10', turma: '10', professor: 'Prof. Dr. Paulo Mendes', vagas: 6, sala: 'Prédio 07 – Lab. 106',
        aulas: [{ dia: 'Seg', inicio: '08:30' }, { dia: 'Qui', inicio: '08:30' }] },
      { id: 'ELC1090-11', turma: '11', professor: 'Prof. Dr. Paulo Mendes', vagas: 10, sala: 'Prédio 07 – Lab. 104',
        aulas: [{ dia: 'Seg', inicio: '15:30' }, { dia: 'Qui', inicio: '15:30' }] },
    ],
  },
]

const ofertaRafael = [
  {
    codigo: 'ELC1111', nome: 'Trabalho de Conclusão de Curso II', tipo: 'Obrigatória', creditos: 4, cor: 'blue',
    turmas: [
      { id: 'ELC1111-10', turma: '10', professor: 'Prof. Dr. André Costa', vagas: 15, sala: 'Prédio 07 – Sala 302',
        aulas: [{ dia: 'Ter', inicio: '13:30' }] },
    ],
  },
  {
    codigo: 'ELC1120', nome: 'Computação em Nuvem', tipo: 'Optativa', creditos: 4, cor: 'green',
    turmas: [
      { id: 'ELC1120-10', turma: '10', professor: 'Prof. Dr. Paulo Mendes', vagas: 9, sala: 'Prédio 07 – Sala 208',
        aulas: [{ dia: 'Seg', inicio: '10:30' }, { dia: 'Qua', inicio: '10:30' }] },
    ],
  },
  {
    codigo: 'ELC1125', nome: 'Aprendizado de Máquina', tipo: 'Optativa', creditos: 4, cor: 'purple',
    turmas: [
      { id: 'ELC1125-10', turma: '10', professor: 'Profa. Dra. Beatriz Nunes', vagas: 4, sala: 'Prédio 07 – Lab. 104',
        aulas: [{ dia: 'Seg', inicio: '10:30' }, { dia: 'Qui', inicio: '08:30' }] },
      { id: 'ELC1125-11', turma: '11', professor: 'Profa. Dra. Beatriz Nunes', vagas: 12, sala: 'Prédio 07 – Lab. 106',
        aulas: [{ dia: 'Ter', inicio: '15:30' }, { dia: 'Qui', inicio: '15:30' }] },
    ],
  },
  {
    codigo: 'ELC1130', nome: 'Empreendedorismo em Informática', tipo: 'Optativa', creditos: 2, cor: 'yellow',
    turmas: [
      { id: 'ELC1130-10', turma: '10', professor: 'Profa. Dra. Lúcia Ramos', vagas: 25, sala: 'Prédio 07 – Sala 105',
        aulas: [{ dia: 'Sex', inicio: '08:30' }] },
    ],
  },
]

export const ofertas = { ana: ofertaAna, rafael: ofertaRafael }
const todasAsDisciplinas = [...ofertaAna, ...ofertaRafael]

const fimDoBloco = inicio => BLOCOS.find(b => b.inicio === inicio)?.fim ?? ''

export function buscarTurma(id) {
  for (const disciplina of todasAsDisciplinas) {
    const turma = disciplina.turmas.find(t => t.id === id)
    if (turma) return { ...turma, disciplina }
  }
  return null
}

// "Seg e Qua · 08:30–10:30"; se os horários diferem entre os dias, "Seg 10:30–12:30, Qui 08:30–10:30".
export function descreverHorario(turma) {
  const inicios = new Set(turma.aulas.map(a => a.inicio))
  if (inicios.size > 1) return turma.aulas.map(a => `${a.dia} ${a.inicio}–${fimDoBloco(a.inicio)}`).join(', ')
  const { inicio } = turma.aulas[0]
  return `${turma.aulas.map(a => a.dia).join(' e ')} · ${inicio}–${fimDoBloco(inicio)}`
}

export function descreverHorarioPorExtenso(turma) {
  return turma.aulas.map(a => `${DIAS_POR_EXTENSO[a.dia]}, ${a.inicio}–${fimDoBloco(a.inicio)}`).join('; ')
}

// Processamento do Sistema 1 (MoLIC): turmas já escolhidas que ocupam algum horário da turma nova.
export function turmasEmConflito(turmaNova, idsSelecionados) {
  return idsSelecionados
    .map(buscarTurma)
    .filter(t => t && t.disciplina.codigo !== turmaNova.disciplina.codigo)
    .filter(t => t.aulas.some(a => turmaNova.aulas.some(b => a.dia === b.dia && a.inicio === b.inicio)))
}

// Outra turma da mesma disciplina que não choca com nada do que já foi escolhido.
export function sugerirTurma(turmaNova, idsSelecionados) {
  const outros = idsSelecionados.filter(id => id !== turmaNova.id)
  return turmaNova.disciplina.turmas
    .filter(t => t.id !== turmaNova.id)
    .map(t => buscarTurma(t.id))
    .find(t => turmasEmConflito(t, outros).length === 0) ?? null
}

export { fimDoBloco }
