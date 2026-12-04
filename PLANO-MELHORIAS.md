# Plano da Etapa 2 — Portal do Aluno UFSM

Plano para as atividades 5 e 6 do trabalho de IHC, conforme `Projeto_IHC_2026.pdf`:

| Atividade | Peso | Entrega |
|---|---|---|
| 5. Design físico: protótipos de baixa e alta fidelidade | 1,5 | Protótipos + seção no relatório |
| 6. Planejamento e execução da avaliação com as personas | 1,0 | Avaliação + seção no relatório |

**Prazo na especificação:** 24 de novembro. Confirmar com a professora se há novo prazo.

**Ponto de partida:** o relatório da Etapa 1 (`Relatorio.pdf`). A especificação exige que os protótipos sigam "todos os modelos criados e requisitos estabelecidos". Por isso, o escopo é definido pelos **cenários de interação e diagramas MoLIC** da Etapa 1, e não por ideias novas.

**Princípio conservador:** construir o que os cenários descrevem, com os nomes de funções que o portal real já usa. Nada além disso entra como obrigatório.

---

## 1. O que a Etapa 1 definiu

### Requisitos de IHC

| Req | Nome |
|---|---|
| 01 | Organização das funcionalidades em categorias claras |
| 02 | Priorização: destacar matrícula, frequência, horários e notas |
| 03 | Simplificação da navegação: menos etapas |
| 04 | Clareza dos elementos de navegação |
| 05 | Adaptação a dispositivos móveis |
| 06 | Feedback das ações e orientação diante de erros |
| 07 | Orientação contextual durante o uso |
| 08 | Acessibilidade e legibilidade |

### Personas

- **Ana Souza**, 19 anos, primeiros semestres. Pouca familiaridade com o portal; usa celular e notebook.
- **Rafael Martins**, 24 anos, etapa avançada. Usuário frequente; usa principalmente o celular.

### Cenários de interação e MoLIC

**Cenário 1 — Ana faz a solicitação de matrícula (web, notebook).** Atende Req 01, 02, 03, 04, 06 e 07.

| Cena MoLIC | O que a tela precisa ter |
|---|---|
| Cena 1 — Painel inicial | Aviso "Período de Matrícula Aberto" e botão "Realizar Matrícula" |
| Cena 2 — Selecionar disciplinas (etapa 1 de 3) | Guia de etapas (Seleção → Revisão → Confirmação); lista de turmas com professor, dias, horário e sala ("Prédio 07 – Sala 214"); grade semanal que se preenche ao escolher turmas |
| Processamento 1 — Validar horários | Alerta de choque de horário na grade, sugerindo outra turma |
| Cena 3 — Revisar grade (etapa 2 de 3) | Resumo com prédios, salas e horários; opção de voltar e alterar |
| Processamento 2 — Registrar matrícula | — |
| Cena 4 — Confirmação (etapa 3 de 3) | Mensagem verde "Sua solicitação de matrícula foi registrada com sucesso!", número de protocolo e botão para baixar o comprovante |
| Acesso ubíquo | Menu global por categorias leva direto à Matrícula |

**Cenário 2 — Rafael consulta faltas e notas pelo celular.** Atende Req 02, 03, 05, 06 e 08.

| Cena MoLIC | O que a tela precisa ter |
|---|---|
| Cena 1 — Resumo do semestre atual | Seção "Meu Semestre Atual" com um cartão por disciplina: barra de frequência ("85% — 6 faltas de 15 permitidas") e "Última nota lançada: Prova 1 — 8,5"; barra inferior fixa com Início, Horários, Notas e Frequência, Matrícula |
| Processamento — Carregar detalhes | Indicador de carregamento; em caso de falha, mensagem com opção de tentar de novo |
| Cena 2 — Detalhe da disciplina | Painel que expande na mesma tela: todas as notas parciais, presenças e faltas por data, margem de faltas restante; tudo em lista vertical, sem rolagem horizontal |
| Saída rápida | O usuário pode encerrar já na Cena 1, só com o resumo |

---

## 2. Situação do protótipo atual

Arquivos: `src/main.jsx` e `src/style.css`.

### O que já serve

- Painel inicial com cartões de disciplina que mostram frequência e nota. É a base da Cena 1 do Cenário 2.
- Grade do dia (horários) e tabela de notas.
- Estrutura em React com estado, suficiente para simular os fluxos sem servidor.

### O que falta para os cenários

| Cenário | Falta |
|---|---|
| 1 | Aviso de período de matrícula e botão "Realizar Matrícula" no painel |
| 1 | **Todo o fluxo de matrícula:** as 4 cenas, a grade semanal, o alerta de conflito, a revisão, a confirmação com protocolo e o comprovante |
| 1 | Sala e prédio junto de cada turma |
| 2 | Barra de navegação inferior no celular. Hoje há uma barra lateral só com símbolos (⌘ ▣ ♜ ⌁), sem texto, com nomes que só aparecem ao passar o mouse |
| 2 | Cartão no formato do cenário: faltas sobre o limite permitido e última nota lançada |
| 2 | Painel de detalhes que expande ao tocar, com notas parciais e presenças por data |
| 2 | Estados de carregamento e de erro com "tentar de novo" |

### O que corrigir ou retirar

- **Dados fictícios diferentes das personas.** O protótipo mostra "Ana Carolina Melo, Engenharia Elétrica". Trocar pelos dados das personas: Ana Souza no fluxo web e Rafael Martins no celular.
- **Botões sem ação:** "Ver todas", "Grade", "Ver boletim", "Entrar em contato". Ou ganham destino, ou saem.
- **Itens que nenhum cenário ou o portal real preveem:** "Recarregar saldo" do RU e o QR code. Retirar ou deixar só como informação.
- **"Histórico" aponta para a seção de Notas,** porque usa o mesmo destino no código.
- **Busca e perfil somem no celular** abaixo de 800px.

---

## 3. Atividade 5 — Protótipos

### 3.1 Baixa fidelidade

Wireframes em papel ou em ferramenta simples (Figma, Balsamiq), sem cor e sem dados reais. Uma tela por cena MoLIC:

| # | Tela | Cena |
|---|---|---|
| B1 | Painel inicial web com aviso de matrícula | C1 · Cena 1 |
| B2 | Matrícula — seleção com lista de turmas e grade | C1 · Cena 2 |
| B3 | Matrícula — estado com conflito de horário | C1 · Processamento 1 |
| B4 | Matrícula — revisão | C1 · Cena 3 |
| B5 | Matrícula — confirmação com protocolo | C1 · Cena 4 |
| B6 | Celular — Meu Semestre Atual com barra inferior | C2 · Cena 1 |
| B7 | Celular — disciplina com detalhe expandido | C2 · Cena 2 |
| B8 | Celular — estado de erro ao carregar | C2 · Processamento |

**No relatório:** as imagens dos wireframes e, para cada uma, a cena MoLIC e os requisitos que ela atende.

### 3.2 Alta fidelidade

Evoluir o protótipo React existente. A especificação não exige tudo funcionando, mas os dois cenários precisam ser **simuláveis de ponta a ponta**.

**Prioridade 1 — Cenário 2, celular (aproveita o que existe):**

1. Barra inferior fixa abaixo de 800px, com texto: Início, Horários, Notas e Frequência, Matrícula. Substitui a barra lateral só com símbolos.
2. Seção "Meu Semestre Atual" com cartões no formato do cenário: frequência em barra, "X faltas de Y permitidas" e última nota lançada.
3. Toque no cartão abre o detalhe na mesma tela: notas parciais, presenças por data e margem restante.
4. Carregamento simulado com indicador. Um caso de erro com botão "Tentar novamente" para demonstrar o Req 06.

**Prioridade 2 — Cenário 1, matrícula na web (o maior trabalho):**

1. Aviso "Período de Matrícula Aberto" com botão "Realizar Matrícula" no painel.
2. Tela de matrícula com guia de 3 etapas no topo.
3. Etapa 1: lista de turmas com professor, dias, horário e sala, ao lado de uma grade semanal que se preenche a cada seleção.
4. Uma turma com choque de horário programado, para disparar o alerta com a sugestão de outra turma.
5. Etapa 2: resumo com prédios, salas e horários e botão "Voltar e alterar".
6. Etapa 3: mensagem de sucesso, número de protocolo e botão "Baixar comprovante".
7. "Matrícula" acessível pelo menu global (acesso ubíquo).

**Prioridade 3 — Acabamento transversal:**

- **Req 01 e 04:** menu por categorias com nomes claros: Início · Disciplinas · Horários · Matrícula · Documentos · Solicitações.
- **Req 07:** uma dica curta no início da matrícula explicando as 3 etapas.
- **Req 08:**
  - contraste mínimo AA;
  - texto legível no celular;
  - alvos de toque de pelo menos 44px;
  - ícones com rótulo de texto;
  - foco visível ao navegar pelo teclado;
  - layout íntegro com zoom de 200%.
- **Limpeza:** os itens da seção 2.

**Opcional (fora dos cenários; só se sobrar tempo):**

- Busca de funcionalidades. Por exemplo, "declaração" leva a "Declaração de Estudante Regular".
- Acesso direto ao Histórico em Documentos.

**No relatório:** capturas das telas na sequência de cada cenário, nas duas larguras (desktop e celular), indicando a cena MoLIC e os requisitos de cada uma.

---

## 4. Atividade 6 — Avaliação

A especificação pede: planejamento, execução, resultados e análise, **com os usuários investigados no início** (estudantes com o perfil da pesquisa). Inspeção por especialista é opcional.

### 4.1 Método

**Principal — teste de usabilidade com tarefas, com o participante pensando em voz alta, mais o questionário SUS.**
É simples de aplicar, gera números comparáveis e envolve usuários reais, como a especificação exige.

**Alternativa — Método de Avaliação de Comunicabilidade (MAC).**
Faz par natural com o MoLIC usado na Etapa 1, já que os dois vêm da Engenharia Semiótica. Os momentos de dificuldade são etiquetados com expressões como "Cadê?", "E agora?" e "Ué, o que houve?". Vale perguntar à professora se ela prefere este.

**Complemento opcional — avaliação heurística (Nielsen)** feita pelo grupo antes do teste, para corrigir problemas óbvios.

### 4.2 Participantes

- **Quantidade:** 5 a 6 estudantes da UFSM.
- **Perfis:** de preferência metade parecida com a Ana (primeiros semestres) e metade com o Rafael (usuários frequentes).
- **Origem:** se possível, participantes da pesquisa inicial ou dos mesmos grupos de divulgação.

### 4.3 Tarefas

Tiradas dos cenários de interação:

| # | Tarefa | Cenário | Dispositivo |
|---|---|---|---|
| T1 | "Faça sua solicitação de matrícula nas disciplinas X, Y e Z." A Z tem conflito de horário | C1 | Notebook |
| T2 | "Descubra em que sala será a aula de Y." | C1 | Notebook |
| T3 | "Verifique quantas faltas você ainda pode ter em uma disciplina." | C2 | Celular |
| T4 | "Veja a nota da última avaliação de uma disciplina e todas as notas dela." | C2 | Celular |

### 4.4 Medidas

| Medida | Como coletar |
|---|---|
| Sucesso na tarefa sem ajuda | Observação: sim, com dica ou não |
| Tempo por tarefa | Cronômetro |
| Número de cliques ou toques | Observação ou gravação de tela |
| Erros e hesitações | Anotações; com MAC, as etiquetas de comunicabilidade |
| Satisfação | Questionário SUS ao final (10 itens, nota de 0 a 100) |
| Comentários | Duas perguntas abertas: o que foi mais fácil e o que foi mais difícil |

**Comparação com o portal atual (recomendada):** fazer T2 e T3 também no portal real. O argumento ganha força. Referência da pesquisa: 18 de 23 estudantes já precisaram de ajuda.

### 4.5 Materiais

- **Roteiro do moderador:** apresentação, explicação do pensar em voz alta e a ordem das tarefas.
- **Termo de consentimento:** participação voluntária, anônima, com gravação de tela opcional.
- **Ficha de observação:** uma linha por tarefa.
- **Questionário SUS** em português.

### 4.6 No relatório

1. **Planejamento:** objetivo, método escolhido e justificativa, perfil dos participantes, tarefas e medidas.
2. **Execução:** datas, local, duração, dispositivos usados e quantos participantes.
3. **Resultados:**
   - tabela de sucesso, tempo e cliques por tarefa;
   - nota SUS média;
   - principais problemas observados, classificados por gravidade.
4. **Análise:**
   - quais requisitos foram confirmados;
   - quais problemas apareceram;
   - que ajustes no protótipo os resultados sugerem.

---

## 5. Fora do escopo

Devem constar como limitações no relatório, como a Etapa 1 já antecipa:

| Problema | Por quê |
|---|---|
| Lentidão e instabilidade (52,2% das respostas) | Dependem de servidor; o protótipo só simula o carregamento |
| Registrar atividade de extensão sem projeto vinculado | É regra acadêmica |
| Portal de Documentos, Estágios e Projetos | São sistemas separados |
| Regra real do limite de faltas | O protótipo usa dados fictícios; confirmar nas normas da UFSM antes de afirmar no relatório |

---

## 6. Divisão de tarefas

Grupo de 5 integrantes. Onde está **[ESCOLHER]**, o grupo define quem assume a frente. Nas seções abaixo, as frentes ainda sem dono são citadas pelo nome da frente (Matrícula, Baixa fidelidade, Testes, Análise).

### Visão geral

| Integrante | Frente | O que faz | Atividade |
|---|---|---|---|
| **Guilherme M** | Base e Cenário 2 | Protótipo de alta fidelidade — base, layout e Cenário 2 (celular) | 5 |
| **[ESCOLHER]** | Matrícula | Protótipo de alta fidelidade — Cenário 1 (fluxo de matrícula) | 5 |
| **[ESCOLHER]** | Baixa fidelidade | Protótipo de baixa fidelidade, avaliação heurística e seção 5 do relatório | 5 e 6 |
| **[ESCOLHER]** | Testes | Planejamento da avaliação, recrutamento e moderação dos testes | 6 |
| **[ESCOLHER]** | Análise | Observação dos testes, análise dos resultados, seção 6 do relatório e montagem final | 6 |

### Fases e dependências

| Fase | O que acontece | Quem | Depende de |
|---|---|---|---|
| 1 | Wireframes; base do código; materiais do teste; recrutamento | Baixa fidelidade; Guilherme M; Testes e Análise | — |
| 2 | Telas de alta fidelidade dos dois cenários | Guilherme M e Matrícula | Wireframes (como referência) e base do código |
| 3 | Avaliação heurística e correções | Baixa fidelidade avalia; Guilherme M e Matrícula corrigem | Fase 2 pronta |
| 4 | Teste piloto e testes com participantes | Testes modera; Análise observa | Fase 3 e materiais prontos |
| 5 | Análise e redação do relatório | Análise e Baixa fidelidade; revisão de todos | Fase 4 |

**Regra para não haver conflito no código:** cada pessoa mexe só nos seus arquivos.
- **Guilherme M** é dono de `src/main.jsx`, do layout e de `src/style.css`.
- **[ESCOLHER]** (Matrícula) trabalha em arquivos próprios da matrícula, por exemplo `src/matricula/Matricula.jsx` e `src/matricula/matricula.css`.
- A integração entre os dois é um ponto só: o botão "Realizar Matrícula" e o item de menu chamam a tela de matrícula. Combinem o nome do componente no início.

---

### Guilherme M — Base do protótipo e Cenário 2 (celular)

**Tarefas**

1. **Separar `src/main.jsx` em componentes** (Sidebar, Header, cartões, Notas, Horários) e criar a navegação entre telas: Início, Disciplinas, Horários, Notas e Frequência, Matrícula, Documentos. Fazer isso **primeiro** e avisar o responsável pela Matrícula quando estiver pronto.
2. **Trocar os dados fictícios pelos das personas.** Rafael Martins no celular e Ana Souza na web, com curso, semestre e disciplinas coerentes.
3. **Barra de navegação inferior fixa abaixo de 800px,** com texto: Início, Horários, Notas e Frequência, Matrícula. Ela substitui a barra lateral só com símbolos.
4. **Seção "Meu Semestre Atual",** com um cartão por disciplina mostrando:
   - a barra de frequência;
   - "X faltas de Y permitidas";
   - "Última nota lançada: Prova 1 — 8,5".
5. **Detalhe que abre ao tocar no cartão,** na mesma tela: notas parciais, presenças e faltas por data e margem restante, tudo em lista vertical.
6. **Estados de carregamento e de erro.** Um indicador de carregamento ao abrir o detalhe e um caso de falha com o botão "Tentar novamente".
7. **Limpeza:**
   - corrigir o item "Histórico", que hoje aponta para Notas;
   - retirar "Recarregar saldo" e o QR do RU;
   - dar destino aos botões "Ver todas", "Grade", "Ver boletim" e "Entrar em contato", ou removê-los.
8. **Corrigir** os problemas apontados pela avaliação heurística nas telas dele.

**Entregável:** Cenário 2 simulável de ponta a ponta numa largura de 375px.

**Pronto quando:** alguém, sem ajuda, consegue sair do Início e ver as faltas e todas as notas de uma disciplina com um toque.

---

### [ESCOLHER] — Cenário 1 (fluxo de matrícula na web)

**Tarefas**

1. **Aviso "Período de Matrícula Aberto"** com botão "Realizar Matrícula", em um componente que o Guilherme M coloca no Início.
2. **Tela de matrícula com guia de 3 etapas** no topo: Seleção → Revisão → Confirmação.
3. **Etapa 1 — Seleção:**
   - lista de turmas com professor, dias, horário e sala ("Prédio 07 – Sala 214");
   - grade semanal ao lado, que se preenche a cada turma escolhida.
4. **Conflito de horário programado:** uma turma que choca com outra, mostrando um alerta na grade e sugerindo outra turma da mesma disciplina.
5. **Etapa 2 — Revisão:** resumo com disciplinas, prédios, salas e horários, e um botão "Voltar e alterar".
6. **Etapa 3 — Confirmação:**
   - mensagem verde "Sua solicitação de matrícula foi registrada com sucesso!";
   - número de protocolo;
   - botão "Baixar comprovante" (pode gerar um arquivo simples ou só simular).
7. **Dica contextual curta** no início, explicando as 3 etapas (Req 07).
8. **Corrigir** os problemas apontados pela avaliação heurística nas telas dele.

**Entregável:** Cenário 1 simulável de ponta a ponta no desktop. A tela também deve funcionar no celular, mesmo que de forma simplificada.

**Pronto quando:** dá para escolher 3 turmas, ver o conflito, trocar a turma, revisar e receber o protocolo, sem tela quebrada nem botão sem ação.

---

### [ESCOLHER] — Baixa fidelidade, avaliação heurística e seção 5

**Tarefas**

1. **Wireframes B1–B8** (seção 3.1), em papel ou Figma, sem cor. Uma tela por cena MoLIC. Entregar **no início**, para o Guilherme M e o responsável pela Matrícula usarem como referência.
2. **Legenda de cada wireframe:** cena MoLIC e requisitos atendidos.
3. **Avaliação heurística (Nielsen) do protótipo de alta fidelidade** quando a Fase 2 terminar. O resultado é uma lista de problemas com:
   - a tela;
   - a heurística violada;
   - a gravidade (de 0 a 4);
   - a correção sugerida.
   
   Repassar ao Guilherme M e ao responsável pela Matrícula.
4. **Verificação de acessibilidade (Req 08):**
   - contraste AA;
   - alvos de toque de pelo menos 44px;
   - rótulos de texto nos ícones;
   - foco visível pelo teclado;
   - zoom de 200%.
   
   Os problemas entram na mesma lista.
5. **Seção 5 do relatório (Design físico):**
   - baixa fidelidade, com os wireframes e legendas;
   - alta fidelidade, com capturas na sequência de cada cenário em desktop e celular, indicando cena MoLIC e requisitos;
   - a ligação de tudo com os requisitos da Etapa 1.

**Entregáveis:** 8 wireframes, a lista de problemas da heurística e a seção 5 escrita.

**Pronto quando:** cada cena MoLIC dos dois cenários tem um wireframe e uma captura de alta fidelidade no relatório.

---

### [ESCOLHER] — Planejamento e condução dos testes

**Tarefas**

1. **Fechar o método com o grupo:** teste de usabilidade com pensar em voz alta e SUS, ou MAC. Se for preciso, confirmar com a professora.
2. **Preparar os materiais** (seção 4.5):
   - roteiro do moderador;
   - termo de consentimento;
   - questionário SUS em português.
   
   A ficha de observação é feita junto com o responsável pela Análise.
3. **Escrever o enunciado das tarefas T1–T4** de forma neutra, sem usar as palavras dos botões. Definir os dados que o participante recebe, como quais disciplinas escolher.
4. **Recrutar 5 a 6 estudantes,** metade com perfil parecido com a Ana e metade com o Rafael, de preferência entre quem respondeu a pesquisa. Agendar data, local e dispositivos (notebook e celular).
5. **Fazer um teste piloto** com 1 pessoa de fora do grupo, ajustar o roteiro e avisar os desenvolvedores de bloqueios.
6. **Moderar todas as sessões.** Opcional: fazer T2 e T3 também no portal real para comparar.

**Entregáveis:** materiais prontos, agenda dos participantes e sessões realizadas.

**Pronto quando:** todas as sessões foram feitas, com termo assinado e SUS respondido por todos.

---

### [ESCOLHER] — Observação, análise e seção 6

**Tarefas**

1. **Montar a ficha de observação** com o responsável pelos Testes: uma linha por tarefa com sucesso (sim, com dica ou não), tempo, cliques, erros e comentários.
2. **Ajudar no recrutamento** e no agendamento com o responsável pelos Testes.
3. **Observar e anotar todas as sessões,** cronometrando as tarefas e, se houver consentimento, gravando a tela.
4. **Tabular os resultados:**
   - taxa de sucesso, tempo médio e cliques por tarefa;
   - nota SUS média;
   - lista de problemas observados, com frequência e gravidade.
5. **Seção 6 do relatório (Avaliação):**
   - planejamento: objetivo, método e justificativa, participantes, tarefas e medidas;
   - execução;
   - resultados em tabelas;
   - análise: requisitos confirmados, problemas encontrados e ajustes sugeridos;
   - os resultados da heurística (responsável pela Baixa fidelidade), como complemento.
6. **Montagem final do relatório completo:**
   - juntar as seções 5 e 6 ao relatório da Etapa 1;
   - aplicar correções pedidas na Etapa 1, se houver;
   - revisar formatação, figuras e referências;
   - incluir a seção de limitações (seção 5 deste plano).

**Entregáveis:** planilha de resultados, seção 6 escrita e relatório completo pronto para envio.

**Pronto quando:** o relatório tem as seções 5 e 6 completas e foi revisado por pelo menos mais um integrante.

---

### Tarefas de todos

- **Início:** combinar o prazo real com a professora e marcar as datas de cada fase.
- **Fim da Fase 2:** cada um testa rapidamente o protótipo nos dois cenários.
- **Antes do envio:** revisar o relatório final, dividido por seção:
  - quem escreveu a seção 5 revisa a 6;
  - quem escreveu a seção 6 revisa a 5.
