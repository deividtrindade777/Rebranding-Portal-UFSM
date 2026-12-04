// Telas do protótipo. A barra inferior do celular mostra só as marcadas com `celular`.
export const telas = [
  { id: 'inicio', icone: 'inicio', rotulo: 'Início', celular: true },
  { id: 'notas', icone: 'notas', rotulo: 'Notas e Frequência', celular: true },
  { id: 'horarios', icone: 'horarios', rotulo: 'Horários', celular: true },
  { id: 'matricula', icone: 'matricula', rotulo: 'Matrícula', celular: true },
  { id: 'documentos', icone: 'documentos', rotulo: 'Documentos' },
  // No celular, Serviços também dá acesso a Documentos (a barra inferior comporta 5 itens).
  { id: 'servicos', icone: 'servicos', rotulo: 'Serviços', celular: true },
]
