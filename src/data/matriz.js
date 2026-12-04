// Matrizes curriculares fictícias das personas (mesmo padrão de dados fictícios do resto do protótipo).
// Cada disciplina: código, nome, créditos e pré-requisitos (`pre`, códigos de disciplinas anteriores).
// As disciplinas em andamento são as mesmas de "Meu Semestre Atual"; as do 3º semestre da Ana são as da matrícula 2027/1.

const d = (codigo, nome, creditos, pre = []) => ({ codigo, nome, creditos, pre })

const sistemasDeInformacao = {
  curso: 'Sistemas de Informação',
  curriculo: 'Currículo 2026',
  semestres: [
    [d('ELC1060', 'Algoritmos e Programação', 4), d('MTM1019', 'Cálculo I', 6), d('ELC1061', 'Introdução aos Sistemas de Informação', 4),
      d('ELC1062', 'Matemática Discreta', 4), d('CAD1001', 'Fundamentos de Administração', 4), d('LTG1001', 'Leitura e Produção de Texto', 2)],
    [d('ELC1066', 'Estruturas de Dados', 4, ['ELC1060']), d('MTM1020', 'Cálculo II', 6, ['MTM1019']),
      d('ELC1071', 'Banco de Dados I', 4, ['ELC1062']), d('ELC1074', 'Engenharia de Requisitos', 4, ['ELC1061'])],
    [d('ELC1080', 'Programação Orientada a Objetos', 4, ['ELC1066']), d('ELC1082', 'Sistemas Operacionais', 4, ['ELC1066']),
      d('ELC1085', 'Interação Humano-Computador', 4, ['ELC1074']), d('STC1010', 'Estatística', 4, ['MTM1020'])],
    [d('ELC1086', 'Banco de Dados II', 4, ['ELC1071']), d('ELC1087', 'Redes de Computadores', 4, ['ELC1082']),
      d('ELC1088', 'Análise e Projeto de Sistemas', 4, ['ELC1080', 'ELC1074']), d('CAD1010', 'Gestão de Projetos', 4, ['CAD1001'])],
    [d('ELC1091', 'Engenharia de Software', 4, ['ELC1088']), d('ELC1092', 'Segurança da Informação', 4, ['ELC1087']),
      d('ELC1093', 'Sistemas de Apoio à Decisão', 4, ['ELC1086', 'STC1010']), d('CAD1020', 'Empreendedorismo', 4, ['CAD1010'])],
    [d('ELC1094', 'Governança de TI', 4, ['ELC1091']), d('ELC1096', 'Mineração de Dados', 4, ['ELC1093']),
      d('OPT-1', 'Optativa I', 4), d('OPT-2', 'Optativa II', 4)],
    [d('ELC1097', 'Trabalho de Conclusão de Curso I', 4, ['ELC1091']), d('ELC1098', 'Ética e Legislação em Computação', 2),
      d('OPT-3', 'Optativa III', 4)],
    [d('ELC1099', 'Trabalho de Conclusão de Curso II', 4, ['ELC1097']), d('ELC1100', 'Estágio Supervisionado', 8, ['ELC1091'])],
  ],
  optativas: [d('ELC1090', 'Desenvolvimento Web', 4, ['ELC1066']), d('ELC1102', 'Computação Gráfica', 4, ['MTM1020']),
    d('ELC1103', 'Aprendizado de Máquina', 4, ['STC1010'])],
}

const cienciaDaComputacao = {
  curso: 'Ciência da Computação',
  curriculo: 'Currículo 2023',
  semestres: [
    [d('ELC1001', 'Algoritmos e Programação', 6), d('MTM1001', 'Cálculo A', 6), d('ELC1002', 'Matemática Discreta', 4),
      d('ELC1003', 'Introdução à Computação', 4), d('MTM1002', 'Geometria Analítica', 4)],
    [d('ELC1010', 'Estruturas de Dados', 6, ['ELC1001']), d('MTM1010', 'Cálculo B', 6, ['MTM1001']), d('ELC1011', 'Lógica Matemática', 4, ['ELC1002']),
      d('ELC1012', 'Circuitos Digitais', 4, ['ELC1003']), d('MTM1011', 'Álgebra Linear', 4, ['MTM1002'])],
    [d('ELC1020', 'Programação Orientada a Objetos', 4, ['ELC1010']), d('ELC1021', 'Arquitetura de Computadores', 4, ['ELC1012']),
      d('ELC1022', 'Banco de Dados', 4, ['ELC1010']), d('STC1001', 'Probabilidade e Estatística', 4, ['MTM1010']),
      d('ELC1023', 'Teoria da Computação', 4, ['ELC1011'])],
    [d('ELC1030', 'Sistemas Operacionais', 4, ['ELC1021']), d('ELC1031', 'Engenharia de Software', 4, ['ELC1020']),
      d('ELC1032', 'Projeto e Análise de Algoritmos', 4, ['ELC1010', 'ELC1023']), d('ELC1033', 'Linguagens Formais', 4, ['ELC1023']),
      d('MTM1030', 'Cálculo Numérico', 4, ['MTM1010'])],
    [d('ELC1040', 'Redes de Computadores', 4, ['ELC1030']), d('ELC1041', 'Computação Gráfica', 4, ['MTM1011']),
      d('ELC1042', 'Inteligência Artificial', 4, ['ELC1032']), d('ELC1043', 'Paradigmas de Programação', 4, ['ELC1020'])],
    [d('ELC1050', 'Programação Paralela', 4, ['ELC1030']), d('ELC1051', 'Interação Humano-Computador', 4, ['ELC1031']),
      d('ELC1052', 'Metodologia Científica', 2), d('ELC1053', 'Otimização', 4, ['MTM1030'])],
    [d('ELC1095', 'Sistemas Distribuídos', 4, ['ELC1040', 'ELC1050']), d('ELC1101', 'Compiladores', 4, ['ELC1033']),
      d('ELC1110', 'Trabalho de Conclusão de Curso I', 2, ['ELC1052']), d('ELC1104', 'Segurança da Informação', 4, ['ELC1040'])],
    [d('ELC1111', 'Trabalho de Conclusão de Curso II', 4, ['ELC1110']), d('OPT-1', 'Optativa I', 4), d('OPT-2', 'Optativa II', 4)],
  ],
  optativas: [d('ELC1120', 'Computação em Nuvem', 4, ['ELC1040']), d('ELC1125', 'Aprendizado de Máquina', 4, ['ELC1042']),
    d('ELC1130', 'Empreendedorismo em Informática', 2)],
}

export const matrizes = {
  ana: { ...sistemasDeInformacao, cursados: ['2026/1'] },
  rafael: { ...cienciaDaComputacao, cursados: ['2023/2', '2024/1', '2024/2', '2025/1', '2025/2', '2026/1'] },
}

// Nota final fictícia e estável (não muda a cada abertura), entre 6,5 e 9,7.
export function notaFinal(codigo) {
  let h = 0
  for (const ch of codigo) h = (h * 31 + ch.charCodeAt(0)) % 997
  return Math.round((6.5 + (h % 33) / 10) * 10) / 10
}
