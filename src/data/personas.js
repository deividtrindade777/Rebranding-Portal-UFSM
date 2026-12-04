// Dados fictícios das personas da Etapa 1 do relatório.
// Ana Souza: Cenário 1 (matrícula, web). Rafael Martins: Cenário 2 (notas e frequência, celular).
// Troque de persona pela URL: ?persona=ana (padrão) ou ?persona=rafael.
//
// Regra de faltas usada no protótipo (fictícia, confirmar nas normas da UFSM):
// faltas permitidas = 25% da carga horária; frequência = aulas assistidas / aulas dadas.

const ana = {
  id: 'ana',
  nome: 'Ana Souza',
  primeiroNome: 'Ana',
  iniciais: 'AS',
  curso: 'Sistemas de Informação',
  semestreDoCurso: '2º semestre',
  matricula: '202610451',
  indiceDesempenho: '8,12',
  creditosCursados: 24,
  creditosTotais: 128, // créditos iguais aos da matriz curricular (src/data/matriz.js)
  cadastro: { ingresso: '2026/1', centro: 'Centro de Tecnologia', email: 'ana.souza@acad.ufsm.br', celular: '(55) 99123-4567', cidade: 'Santa Maria – RS' },
  notificacoes: [
    { titulo: 'Nota lançada', texto: 'Estruturas de Dados · Trabalho 1: 8,5', destino: 'notas' },
  ],
  cursos: [
    {
      codigo: 'ELC1066', nome: 'Estruturas de Dados', professor: 'Prof. Dr. Carlos Amaral', cor: 'blue',
      cargaHoraria: 60, aulasDadas: 52, faltas: 4, proximaAula: 'Seg · 08:30', sala: 'Prédio 07 – Sala 214',
      avaliacoes: [
        { nome: 'Prova 1', data: '22/09', nota: 7.8 },
        { nome: 'Trabalho 1', data: '13/10', nota: 8.5 },
        { nome: 'Prova 2', data: '08/12', nota: null },
      ],
    },
    {
      codigo: 'MTM1020', nome: 'Cálculo II', professor: 'Profa. Dra. Marina Lopes', cor: 'green',
      cargaHoraria: 90, aulasDadas: 78, faltas: 9, proximaAula: 'Seg · 10:30', sala: 'Prédio 13 – Sala 3115',
      avaliacoes: [
        { nome: 'Prova 1', data: '29/09', nota: 6.4 },
        { nome: 'Prova 2', data: '10/12', nota: null },
      ],
    },
    {
      codigo: 'ELC1071', nome: 'Banco de Dados I', professor: 'Prof. Dr. Roberto Lima', cor: 'purple',
      cargaHoraria: 60, aulasDadas: 52, faltas: 2, proximaAula: 'Seg · 13:30', sala: 'Prédio 07 – Lab. 106',
      avaliacoes: [
        { nome: 'Prova 1', data: '01/10', nota: 9.1 },
        { nome: 'Projeto', data: '15/12', nota: null },
      ],
    },
    {
      codigo: 'ELC1074', nome: 'Engenharia de Requisitos', professor: 'Profa. Dra. Helena Ferreira', cor: 'yellow',
      cargaHoraria: 60, aulasDadas: 52, faltas: 12, proximaAula: 'Seg · 15:30', sala: 'Prédio 07 – Sala 202',
      avaliacoes: [
        { nome: 'Trabalho 1', data: '06/10', nota: 8.0 },
        { nome: 'Prova 1', data: '09/12', nota: null },
      ],
    },
  ],
  horarios: [
    { dia: 'Segunda-feira', inicio: '08:30', fim: '10:30', codigo: 'ELC1066', tipo: 'Prática', sala: 'Prédio 07 – Sala 214' },
    { dia: 'Segunda-feira', inicio: '10:30', fim: '12:30', codigo: 'MTM1020', tipo: 'Teórica', sala: 'Prédio 13 – Sala 3115' },
    { dia: 'Segunda-feira', inicio: '13:30', fim: '15:30', codigo: 'ELC1071', tipo: 'Prática', sala: 'Prédio 07 – Lab. 106', agora: true },
    { dia: 'Segunda-feira', inicio: '15:30', fim: '17:30', codigo: 'ELC1074', tipo: 'Teórica', sala: 'Prédio 07 – Sala 202' },
    { dia: 'Quarta-feira', inicio: '08:30', fim: '10:30', codigo: 'ELC1066', tipo: 'Teórica', sala: 'Prédio 07 – Sala 214' },
    { dia: 'Quarta-feira', inicio: '10:30', fim: '12:30', codigo: 'MTM1020', tipo: 'Teórica', sala: 'Prédio 13 – Sala 3115' },
    { dia: 'Quinta-feira', inicio: '10:30', fim: '12:30', codigo: 'MTM1020', tipo: 'Exercícios', sala: 'Prédio 13 – Sala 3115' },
    { dia: 'Sexta-feira', inicio: '13:30', fim: '15:30', codigo: 'ELC1074', tipo: 'Teórica', sala: 'Prédio 07 – Sala 202' },
  ],
}

const rafael = {
  id: 'rafael',
  nome: 'Rafael Martins',
  primeiroNome: 'Rafael',
  iniciais: 'RM',
  curso: 'Ciência da Computação',
  semestreDoCurso: '7º semestre',
  matricula: '202110233',
  indiceDesempenho: '7,64',
  creditosCursados: 118,
  creditosTotais: 144,
  cadastro: { ingresso: '2023/2', centro: 'Centro de Tecnologia', email: 'rafael.martins@acad.ufsm.br', celular: '(55) 99876-5432', cidade: 'Santa Maria – RS' },
  notificacoes: [
    { titulo: 'Nota lançada', texto: 'Sistemas Distribuídos · Prova 1: 8,5', destino: 'notas' },
  ],
  cursos: [
    {
      codigo: 'ELC1095', nome: 'Sistemas Distribuídos', professor: 'Prof. Dr. Paulo Mendes', cor: 'blue',
      cargaHoraria: 60, aulasDadas: 52, faltas: 6, proximaAula: 'Seg · 08:30', sala: 'Prédio 07 – Sala 214',
      avaliacoes: [
        { nome: 'Prova 1', data: '30/11', nota: 8.5 },
        { nome: 'Trabalho 1', data: '14/12', nota: null },
      ],
    },
    {
      codigo: 'ELC1101', nome: 'Compiladores', professor: 'Profa. Dra. Lúcia Ramos', cor: 'green',
      cargaHoraria: 60, aulasDadas: 52, faltas: 3, proximaAula: 'Seg · 10:30', sala: 'Prédio 07 – Sala 208',
      // Demonstra o caminho de erro do MoLIC: a 1ª tentativa de abrir os detalhes falha.
      falhaNaPrimeiraCarga: true,
      avaliacoes: [
        { nome: 'Prova 1', data: '25/09', nota: 7.2 },
        { nome: 'Trabalho 1', data: '20/10', nota: 9.0 },
        { nome: 'Prova 2', data: '11/12', nota: null },
      ],
    },
    {
      codigo: 'ELC1110', nome: 'Trabalho de Conclusão de Curso I', professor: 'Prof. Dr. André Costa', cor: 'purple',
      cargaHoraria: 30, aulasDadas: 26, faltas: 1, proximaAula: 'Ter · 14:00', sala: 'Prédio 07 – Sala 302',
      avaliacoes: [
        { nome: 'Proposta', data: '15/10', nota: 9.5 },
        { nome: 'Defesa', data: '16/12', nota: null },
      ],
    },
    {
      codigo: 'ELC1104', nome: 'Segurança da Informação', professor: 'Profa. Dra. Beatriz Nunes', cor: 'yellow',
      cargaHoraria: 60, aulasDadas: 52, faltas: 13, proximaAula: 'Qua · 16:00', sala: 'Prédio 07 – Sala 105',
      avaliacoes: [
        { nome: 'Prova 1', data: '07/10', nota: 6.8 },
        { nome: 'Prova 2', data: '09/12', nota: null },
      ],
    },
  ],
  horarios: [
    { dia: 'Segunda-feira', inicio: '08:30', fim: '10:30', codigo: 'ELC1095', tipo: 'Teórica', sala: 'Prédio 07 – Sala 214', agora: true },
    { dia: 'Segunda-feira', inicio: '10:30', fim: '12:30', codigo: 'ELC1101', tipo: 'Teórica', sala: 'Prédio 07 – Sala 208' },
    { dia: 'Terça-feira', inicio: '14:00', fim: '16:00', codigo: 'ELC1110', tipo: 'Orientação', sala: 'Prédio 07 – Sala 302' },
    { dia: 'Quarta-feira', inicio: '08:30', fim: '10:30', codigo: 'ELC1095', tipo: 'Prática', sala: 'Prédio 07 – Lab. 104' },
    { dia: 'Quarta-feira', inicio: '16:00', fim: '18:00', codigo: 'ELC1104', tipo: 'Teórica', sala: 'Prédio 07 – Sala 105' },
    { dia: 'Quinta-feira', inicio: '10:30', fim: '12:30', codigo: 'ELC1101', tipo: 'Prática', sala: 'Prédio 07 – Lab. 106' },
    { dia: 'Sexta-feira', inicio: '16:00', fim: '18:00', codigo: 'ELC1104', tipo: 'Prática', sala: 'Prédio 07 – Lab. 104' },
  ],
}

export const personas = { ana, rafael }

export function personaDaUrl() {
  const id = new URLSearchParams(window.location.search).get('persona')
  return personas[id] ?? ana
}

// Data simulada do protótipo, para que "Hoje" tenha sempre aulas, em qualquer dia do teste.
export const hoje = { iso: '2026-12-07', diaDaSemana: 'Segunda-feira', dataPorExtenso: 'Segunda-feira, 7 de dezembro de 2026' }
export const semestreAtual = '2026/2'
export const periodoMatricula = { aberto: true, ate: '12/12/2026', semestre: '2027/1' }
