// Telas do protótipo. A barra inferior do celular mostra só as marcadas com `celular`.
// Horários e Documentos saíram: o calendário do Início já mostra os horários com sala, e os documentos ficam em Serviços.
// `noMenu: false` = tela que existe, mas é aberta por outro caminho (Meu cadastro: menu do perfil e Serviços).
export const telas = [
  { id: 'inicio', icone: 'inicio', rotulo: 'Início', celular: true },
  { id: 'notas', icone: 'notas', rotulo: 'Notas e Frequência', celular: true },
  { id: 'matricula', icone: 'matricula', rotulo: 'Matrícula', celular: true },
  { id: 'matriz', icone: 'matriz', rotulo: 'Matriz Curricular', celular: true },
  { id: 'servicos', icone: 'servicos', rotulo: 'Serviços', celular: true },
  { id: 'cadastro', icone: 'cadastro', rotulo: 'Meu cadastro', noMenu: false },
]
