# Especificação de interfaces — Central do TCC

UNISC • Análise e Projeto de Sistemas • PI5 • 10/12/2026

Especificação das 22 telas do sistema: objetivo, perfil, campos (tipo, obrigatoriedade, formato e validação), ações, navegação, estados e mensagens. UI01–UI14 vêm da PI4; UI15–UI22 completam as telas do protótipo. O [catálogo de mensagens](#catálogo-de-mensagens) traz o texto exato de cada mensagem e a regra associada.

## Convenções

Pré-condição geral: sessão válida e papel/vínculo autorizado, exceto UI01. Categorias de mensagem usadas nas tabelas de campos: M01 campo obrigatório; M02 formato ou valor inválido; M03 sem permissão; M04 falha ao carregar ou salvar; M05 operação concluída; M06 nenhum registro; M07 conflito ou duplicidade; M08 etapa indisponível. O texto exato de cada mensagem está no catálogo ao final. Mensagens de sucesso só aparecem depois da gravação; em caso de erro, o formulário mantém o que foi digitado (exceto senhas) e o erro aparece junto do campo. Campos obrigatórios têm asterisco. Dois estados valem para todas as telas e não se repetem abaixo: **carregando** (espaço reservado no lugar do conteúdo e botões de envio desabilitados até a resposta) e **sem permissão** (a tela não é exibida e o usuário volta ao seu painel, MSG-049).

## UI01 — Login

**Objetivo:** Identificar a pessoa e abrir o painel do seu perfil. **Perfil/pré-condição específica:** Todos.

**Rastreabilidade:** RF34 | RN01 | UC15 | CT01, CT02.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Login | texto | Sim | login cadastrado (3 a 20 caracteres: letras minúsculas, números, ponto, hífen ou sublinhado) | M01/M02 |
| Senha | texto protegido | Sim | não vazia | M01/M02 |

**Ações:** Entrar; mostrar senha; recuperar senha (MSG-003). Sair pertence à sessão autenticada.

**Navegação:** UI01 → UI02 (aluno), UI03 (coordenação), UI16 (orientador) ou UI17 (banca), conforme perfil.

**Estados da tela:**

- **Inicial:** Campos de login e senha vazios; link "Esqueci minha senha" disponível.
- **Enviando:** Botão Entrar desabilitado até a resposta, para evitar duplo envio.
- **Erro:** Campos em branco: MSG-001. Login ou senha errados: MSG-002, sem indicar qual dos dois está errado; o login digitado é mantido e a senha é apagada.
- **Recuperar senha:** Formulário em janela; após enviar, MSG-003 aparece mesmo se o login não existir, para não revelar cadastros.

## UI02 — Painel do aluno

**Objetivo:** Mostrar ao aluno, em uma tela, a situação do TCC, o progresso, o próximo prazo, a última avaliação e os avisos. **Perfil/pré-condição específica:** Aluno vinculado.

**Rastreabilidade:** RF10, RF17, RF18, RF20 | RN01, RN07, RN08 | UC10 | CT11, CT12, CT50.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Progresso | percentual | Leitura | 0–100 | — |
| situação | enum | Leitura | estado do TCC | — |
| próximo prazo | data | Leitura | ordem cronológica | — |

**Ações:** Consultar; abrir entregas.

**Navegação:** menu/painel autorizado → UI02 → UI15, UI08, UI19; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Carregando:** Cartões com espaço reservado até os dados chegarem.
- **Vazio:** Aluno sem TCC cadastrado: mensagem "Você ainda não tem TCC cadastrado. Procure a coordenação." e nenhum cartão de prazo.
- **Prazo vencido:** O cartão "Próximo prazo" mostra a etapa como "Atrasada", em vermelho e com o texto, não só pela cor (RN08).
- **Encerrado:** TCC Aprovado ou Reprovado: mostra o resultado e a média final; o botão "Enviar entrega" some.

## UI03 — Visão geral da coordenação

**Objetivo:** Dar à coordenação a visão de todos os TCCs ativos: indicadores, gráfico por situação, filtros e exportação. **Perfil/pré-condição específica:** Coordenação.

**Rastreabilidade:** RF19, RF22, RF23, RF24, RF33 | RN30, RN33 | UC13 | CT47–49, CT65.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Indicadores | número | Leitura | contagem coerente | — |
| filtros | seleção | Não | valores cadastrados | M01/M02; M07 se conflito |

**Ações:** Filtrar; exportar conforme formato disponível.

**Navegação:** menu/painel autorizado → UI03 → UI05, UI06, UI11; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Carregando:** Indicadores com espaço reservado; filtros desabilitados.
- **Vazio:** Filtro sem resultado: "Nenhum TCC atende aos filtros." e botão para limpar filtros.
- **Erro:** Falha ao exportar: MSG de falha (M04) e o filtro aplicado é mantido.
- **Sem permissão:** Perfil diferente de coordenação é levado ao próprio painel (MSG-049).

## UI04 — Usuários

**Objetivo:** Cadastrar, editar e consultar os usuários e seus perfis. **Perfil/pré-condição específica:** Coordenação.

**Rastreabilidade:** RF01 | RN02 | UC01 | CT03, CT04, CT51.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Nome | texto | Sim | não vazio | M01/M02; M07 se conflito |
| e-mail | e-mail | Sim | único | M01/M02; M07 se conflito |
| matrícula/registro | texto | Sim | não vazio | M01/M02; M07 se conflito |
| papel | enum | Sim | perfil válido | M01/M02; M07 se conflito |

**Ações:** Cadastrar; editar; preservar histórico.

**Navegação:** menu/painel autorizado → UI04 → UI03, UI05; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Lista vazia:** Busca sem resultado: "Nenhum usuário encontrado."
- **Cadastro com erro:** MSG-006 a MSG-009 junto do campo; o formulário mantém o que foi digitado.
- **Edição bloqueada:** Perfil de usuário com vínculo ativo fica desabilitado, com MSG-010 ao tentar mudar.
- **Sucesso:** Janela fecha e aparece "Usuário cadastrado. Login: {login}, senha 1234."

## UI05 — TCCs

**Objetivo:** Cadastrar TCCs, vincular aluno e orientador e trocar a orientação. **Perfil/pré-condição específica:** Coordenação.

**Rastreabilidade:** RF02, RF03, RF04, RF35 | RN03–05, RN35 | UC02 | CT05–08, CT52, CT53.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Título | texto | Sim | não vazio | M01/M02; M07 se conflito |
| tema | texto | Sim | não vazio | M01/M02; M07 se conflito |
| aluno | referência | Sim | sem outro TCC ativo | M01/M02; M07 se conflito |
| orientador | referência | Sim | professor válido | M01/M02; M07 se conflito |

**Ações:** Cadastrar; trocar orientador; consultar ficha.

**Navegação:** menu/painel autorizado → UI05 → UI03, UI11, UI20; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Lista vazia:** Filtro sem resultado: "Nenhum TCC encontrado."
- **Cadastro com erro:** Aluno com TCC ativo: MSG-011. Campos faltando: MSG-012.
- **Troca bloqueada:** TCC defendido ou encerrado: botão de trocar orientação desabilitado, com MSG-013.
- **Sucesso:** Abre a ficha do TCC criado, na situação "Proposta em elaboração", e aluno e orientador são avisados.

## UI06 — Etapas e prazos

**Objetivo:** Definir e ajustar os prazos das etapas do TC1 e do TC2. **Perfil/pré-condição específica:** Coordenação; orientador nos ajustes autorizados.

**Rastreabilidade:** RF05, RF06, RF17, RF18, RF35 | RN06–08, RN18, RN35 | UC03 | CT09–12, CT52.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Etapa | referência | Sim | modelo padrão | M01/M02; M07 se conflito |
| prazo | data/hora | Sim | ordem cronológica | M01/M02; M07 se conflito |
| prazo de avaliação/reelaboração | inteiro em dias | Sim | positivo, padrão 7 proposto | M01/M02; M07 se conflito |

**Ações:** Salvar calendário; ajustar prazo autorizado.

**Navegação:** menu/painel autorizado → UI06 → UI03, UI05, UI19; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Vazio:** Período sem etapas: "Nenhuma etapa configurada." e botão "Incluir etapa".
- **Erro de ordem:** Prazo fora da sequência TC1 → TC2: MSG-014; o prazo anterior é mantido.
- **Etapa com envios:** Fase e avaliador da etapa ficam bloqueados ("Esta entrega já tem envios").
- **Somente leitura:** Aluno vê os prazos, sem botões de edição.

## UI07 — Orientações

**Objetivo:** Registrar os encontros de orientação e manter o histórico visível ao aluno. **Perfil/pré-condição específica:** Orientador vinculado; aluno consulta.

**Rastreabilidade:** RF09, RF11, RF15 | RN09 | UC04 | CT13–15.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Data | data | Sim | não futura | M01/M02; M07 se conflito |
| presença | booleano | Sim | presente/ausente | M01/M02; M07 se conflito |
| assuntos | texto | Condicional | obrigatório se presente | M01/M02; M07 se conflito |
| encaminhamentos | texto | Não | texto livre, sem limite | M01/M02; M07 se conflito |

**Ações:** Registrar; consultar histórico.

**Navegação:** menu/painel autorizado → UI07 → UI15, UI16, UI20; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Vazio:** "Nenhuma orientação registrada." e, para a orientação, o botão "Registrar orientação".
- **Erro:** Data futura: MSG-016. Assuntos em branco com aluno presente: MSG-017.
- **Aluno ausente:** Ao marcar ausência, o campo de assuntos deixa de ser obrigatório e o registro aparece como "Ausente".
- **Somente leitura:** Aluno e coordenação consultam o histórico sem botão de registro; orientador anterior perde o botão (MSG-018).

## UI08 — Entregas

**Objetivo:** Enviar o material de cada etapa e consultar o histórico de versões. **Perfil/pré-condição específica:** Aluno vinculado; consulta autorizada.

**Rastreabilidade:** RF07, RF16 | RN10–13 | UC05 | CT16–21, CT54.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Arquivo | arquivo | Condicional | PDF, DOCX ou ZIP até 25 MB | M01/M02; M07 se conflito |
| link | URL | Condicional | válido, arquivo ou link exigido | M01/M02; M07 se conflito |
| descrição | texto | Não | até 160 caracteres | M01/M02; M07 se conflito |
| versão | inteiro | Leitura | incremental | — |

**Ações:** Enviar; consultar versões; baixar.

**Navegação:** menu/painel autorizado → UI08 → UI02, UI15, UI09; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Aberta:** Área "Escolher arquivo" com os formatos e o limite (PDF, DOCX ou ZIP, até 25 MB).
- **Bloqueada:** Etapa futura: área de envio oculta e o texto "Abre depois de concluir: {etapa atual}."
- **Em avaliação:** Mostra a versão enviada e "Aguardando avaliação"; não aceita novo envio até a decisão.
- **Reelaboração:** Mostra as observações da avaliação, o novo prazo e o botão "Enviar a versão reelaborada".
- **Erro:** Formato ou tamanho inválido: MSG-019 ou MSG-020; nada é gravado.

## UI09 — Avaliar entrega

**Objetivo:** Avaliar a entrega por critérios da rubrica e registrar observações. **Perfil/pré-condição específica:** Banca ou orientador conforme etapa.

**Rastreabilidade:** RF08, RF09, RF20, RF32, RF33 | RN14–18, RN32, RN33 | UC06 | CT22–27, CT55, CT56, CT64, CT65.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Critério | decimal | Sim | 0 até máximo da rubrica | M01/M02; M07 se conflito |
| nota | decimal | Leitura | soma 0–10 | — |
| observações | texto | Condicional | obrigatórias abaixo de 7 | M01/M02; M07 se conflito |

**Ações:** Registrar avaliação individual; consultar resultado.

**Navegação:** menu/painel autorizado → UI09 → UI16, UI17, UI08; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Pendente:** Ficha com os critérios e o máximo de cada um; a nota é a soma calculada na hora.
- **Erro:** Critério acima do máximo: MSG-024. Nota abaixo de 7 sem observações: MSG-025.
- **Aguardando banca:** Depois de avaliar, o membro vê "Falta a nota de {nome}"; o aluno só vê as notas quando todos avaliarem (MSG-028).
- **Sem permissão:** Quem não avalia aquela etapa não vê a ficha (MSG-027).

## UI10 — Parecer de Admissibilidade do Orientador

**Objetivo:** Emitir o parecer de admissibilidade (Apto ou Não apto) com justificativa. **Perfil/pré-condição específica:** Orientador vinculado.

**Rastreabilidade:** RF12 | RN19, RN20 | UC07 | CT29–31.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Parecer | enum | Sim | Apto/Não apto | M01/M02; M07 se conflito |
| justificativa | texto | Sim | não vazia | M01/M02; M07 se conflito |

**Ações:** Registrar após documento final aprovado.

**Navegação:** menu/painel autorizado → UI10 → UI15, UI16, UI12; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Bloqueado:** Documento final ainda não aprovado: formulário oculto e MSG-031.
- **Erro:** Sem resultado escolhido ou sem justificativa: MSG-030.
- **Emitido:** Mostra o parecer vigente em destaque e os anteriores logo abaixo.
- **Somente leitura:** Aluno, banca e coordenação consultam; só a orientação do TCC emite (MSG-032).

## UI11 — Banca

**Objetivo:** Receber sugestões de banca e confirmar ou substituir os membros. **Perfil/pré-condição específica:** Coordenação confirma; aluno/orientador sugerem.

**Rastreabilidade:** RF13, RF34 | RN21, RN22 | UC08 | CT32–34, CT53, CT57, CT58.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Professor | referência | Sim | sem duplicidade | M01/M02; M07 se conflito |
| papel | enum | Sim na confirmação | presidente/membro | M01/M02; M07 se conflito |
| composição | lista | Sim | mínimo proposto de dois incluindo presidente | M01/M02; M07 se conflito |

**Ações:** Sugerir; confirmar/substituir somente coordenação.

**Navegação:** menu/painel autorizado → UI11 → UI05, UI15, UI16; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Sem banca:** "Banca ainda não confirmada" e a lista de sugestões pendentes para a coordenação.
- **Erro:** Menos de 2 avaliadores: MSG-035. Sem presidente: MSG-036. Professor repetido: MSG-037.
- **Confirmada:** Lista dos membros com o presidente indicado; quem sai perde o acesso.
- **Bloqueada:** Depois da defesa, a banca não muda (MSG-038).

## UI12 — Agendar defesa

**Objetivo:** Agendar, remarcar e registrar a realização da defesa. **Perfil/pré-condição específica:** Orientador vinculado ou coordenação; parecer Apto e banca confirmada.

**Rastreabilidade:** RF30, RF17 | RN23–25, RN34 | UC11 | CT35–38, CT59, CT66.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Data | data | Sim | antecedência mínima de 7 dias | M01/M02; M07 se conflito |
| hora | hora | Sim | sem conflito | M01/M02; M07 se conflito |
| local/link | texto/URL | Sim | conforme modalidade | M01/M02; M07 se conflito |

**Ações:** Agendar após Apto e banca confirmada; remarcar; registrar realização pela coordenação.

**Navegação:** menu/painel autorizado → UI12 → UI10, UI18, UI19; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Bloqueado:** Sem parecer Apto: "A defesa é agendada depois do parecer Apto." Banca incompleta: botão Agendar desabilitado (MSG-040).
- **Erro:** Menos de 7 dias de antecedência: MSG-041. Conflito de agenda: MSG-042, citando a pessoa.
- **Agendada:** Data, local, banca e remarcações anteriores; orientação e coordenação podem remarcar.
- **Registro:** O botão "Registrar realização" só aparece para a coordenação e só libera depois do horário da defesa; para os demais aparece "A coordenação registra a realização depois da defesa."

## UI13 — Avaliação final

**Objetivo:** Registrar a avaliação final de cada membro da banca depois da defesa. **Perfil/pré-condição específica:** Membro confirmado da banca.

**Rastreabilidade:** RF08, RF14, RF20, RF32 | RN26, RN27, RN32 | UC09 | CT39–42, CT60, CT64.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Nota | decimal | Sim | 0–10 | M01/M02; M07 se conflito |
| parecer | texto | Sim | não vazio | M01/M02; M07 se conflito |
| média | decimal | Leitura | após todas as notas | — |

**Ações:** Avaliar uma vez após Defendido; consolidar resultado.

**Navegação:** menu/painel autorizado → UI13 → UI18, UI20; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Bloqueado:** Antes do registro da defesa, a ficha não aparece.
- **Parcial:** "{n} de {total} avaliações registradas. Falta: {nome}." As notas ficam ocultas até todos avaliarem.
- **Erro:** Critério acima do máximo (MSG-024) ou parecer em branco (MSG-046).
- **Concluído:** Média final e resultado Aprovado/Reprovado (MSG-047); o TCC é encerrado.

## UI14 — Notificações

**Objetivo:** Listar os avisos do usuário (prazos, avaliações, banca, defesa) e marcar como lidos. **Perfil/pré-condição específica:** Todos autenticados.

**Rastreabilidade:** RF21 | RN29 | UC12 | CT46, CT61.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Aviso | texto | Leitura | destinatário autorizado | — |
| lido | booleano | Leitura | estado individual | — |

**Ações:** Abrir; marcar como lido.

**Navegação:** menu/painel autorizado → UI14 → Tela de origem; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Vazio:** "Nenhum aviso por enquanto."
- **Não lidos:** Contador no sino e destaque nos avisos novos.
- **Aviso clicado:** Abre a tela de origem (entrega, banca, defesa) e marca o aviso como lido.

## UI15 — Meu TCC

**Objetivo:** Reunir a ficha do TCC em abas: resumo, banca, orientações, parecer e defesa, histórico. **Perfil/pré-condição específica:** Aluno vinculado.

**Rastreabilidade:** RF10, RF13, RF15, RF20, RF31 | RN01, RN21, RN28, RN31 | UC08, UC10, UC14 | CT32, CT45, CT62, CT63.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Título | texto | Leitura | TCC próprio | — |
| fase | enum | Leitura | TC1/TC2 | — |
| banca | lista | Leitura | membros confirmados | — |

**Ações:** Consultar abas; sugerir professor via UI11.

**Navegação:** menu/painel autorizado → UI15 → UI02, UI07, UI10, UI11, UI20; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Vazio:** Aluno sem TCC: "Você ainda não tem TCC cadastrado. Procure a coordenação."
- **TC1 → TC2:** Com Proposta e TCI aprovados, a fase muda para TC2 e os dados do TC1 continuam visíveis.
- **Encerrado:** Todas as abas em modo de consulta, com o resultado final no topo.
- **Sem permissão:** TCC de outra pessoa: a ficha não abre (MSG-049).

## UI16 — Painel do orientador

**Objetivo:** Mostrar à orientação os seus orientandos, com fase, situação, progresso e pendências. **Perfil/pré-condição específica:** Orientador.

**Rastreabilidade:** RF10, RF17, RF20 | RN01, RN08, RN14 | UC10 | CT12, CT28.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Orientandos | lista | Leitura | vínculos autorizados | — |
| pendências | inteiro | Leitura | contagem | — |

**Ações:** Abrir orientando; consultar pendências.

**Navegação:** menu/painel autorizado → UI16 → UI07, UI09, UI10, UI19; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Vazio:** "Você ainda não tem orientandos."
- **Pendências:** Lista do que depende da orientação: avaliar etapa, emitir parecer, agendar defesa.
- **Atraso:** Orientando com entrega atrasada aparece em vermelho, com o texto "entrega atrasada".

## UI17 — Avaliações atribuídas

**Objetivo:** Listar para o avaliador as entregas das bancas de que participa. **Perfil/pré-condição específica:** Banca.

**Rastreabilidade:** RF08, RF20 | RN01, RN14 | UC06 | CT22, CT27, CT55.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Trabalho | referência | Leitura | designado | — |
| etapa | enum | Leitura | atribuição válida | — |
| versão | inteiro | Leitura | versão registrada | — |

**Ações:** Abrir avaliação; consultar material.

**Navegação:** menu/painel autorizado → UI17 → UI09, UI18; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Vazio:** "Nenhuma avaliação pendente."
- **Prazo de avaliação:** Avaliação perto do prazo ou vencida aparece destacada, com a data.
- **Isolamento:** Só aparecem TCCs das bancas em que o avaliador está ativo (RN01).

## UI18 — Defesas

**Objetivo:** Mostrar ao avaliador as próximas defesas e as avaliações finais pendentes. **Perfil/pré-condição específica:** Banca.

**Rastreabilidade:** RF30, RF14 | RN25–27 | UC11, UC09 | CT38–42.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Defesa | referência | Leitura | designada | — |
| data/hora | data/hora | Leitura | agendamento | — |
| situação | enum | Leitura | estado registrado | — |

**Ações:** Consultar; avaliar após realização.

**Navegação:** menu/painel autorizado → UI18 → UI12, UI13, UI19; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Vazio:** "Nenhuma defesa marcada."
- **Defesa realizada:** Libera o botão da avaliação final (UI13).
- **Remarcada:** Mostra a data nova e a anterior riscada no histórico.

## UI19 — Agenda

**Objetivo:** Mostrar reuniões, prazos de entrega e de avaliação e defesas em calendário mensal. **Perfil/pré-condição específica:** Perfis autorizados.

**Rastreabilidade:** RF17, RF30 | RN08, RN24, RN34 | UC03, UC11 | CT12, CT37, CT66.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Evento | referência | Leitura | autorizado | — |
| data/hora | data/hora | Leitura | evento registrado | — |

**Ações:** Consultar; abrir agenda externa quando disponível.

**Navegação:** menu/painel autorizado → UI19 → UI12, painel do perfil; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Vazio:** Mês sem eventos: "Nada marcado neste mês."
- **Erro:** Reunião em horário ocupado: MSG-048. Data passada: "Escolha uma data e um horário que ainda não passaram."
- **Evento externo:** Botão "Adicionar ao Google Agenda" abre o evento preenchido no Google.

## UI20 — Histórico

**Objetivo:** Mostrar tudo o que aconteceu no TCC, do mais recente para o mais antigo, sem edição. **Perfil/pré-condição específica:** Perfis autorizados.

**Rastreabilidade:** RF10, RF15, RF16 | RN01, RN13, RN28 | UC10 | CT21, CT45, CT63.

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Evento | texto | Leitura | registro autorizado | — |
| data/hora | data/hora | Leitura | registro | — |
| autor | referência | Leitura | quando aplicável | — |

**Ações:** Consultar registros.

**Navegação:** menu/painel autorizado → UI20 → UI15, UI05; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Vazio:** "Nada registrado ainda."
- **Consulta:** Cada linha traz data e hora, o que aconteceu e quem fez; nenhuma ação de edição ou exclusão.

## UI21 — Biblioteca

**Objetivo:** Consultar TCCs concluídos publicados pela coordenação. **Perfil/pré-condição específica:** quatro perfis autenticados (escopo aprovado pelo grupo).

**Rastreabilidade:** funcionalidade complementar do protótipo, disponível aos quatro perfis; fica fora do backlog priorizado (sem RF próprio).

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Busca | texto | Não | texto livre (título, autor ou palavra-chave) | M01/M02; M07 se conflito |
| filtro | seleção | Não | opções da própria lista | M01/M02; M07 se conflito |

**Ações:** Pesquisar; consultar autorizados.

**Navegação:** menu/painel autorizado → UI21 → Painel do perfil; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Vazio:** Busca sem resultado: "Nada encontrado."
- **Aguardando aprovação:** TC enviado pela orientação aparece só para quem enviou e para a coordenação, até ser publicado.

## UI22 — Bate-papo

**Objetivo:** Trocar mensagens entre os participantes do TCC. **Perfil/pré-condição específica:** quatro perfis autenticados (escopo aprovado pelo grupo).

**Rastreabilidade:** funcionalidade complementar do protótipo, disponível aos quatro perfis; fica fora do backlog priorizado (sem RF próprio).

| Campo | Tipo/formato | Obrigatoriedade | Validação/limite | Mensagem |
|---|---|---|---|---|
| Mensagem | texto | Condicional | não vazia se sem anexo | M01/M02; M07 se conflito |
| destinatário | referência | Sim | autorizado | M01/M02; M07 se conflito |

**Ações:** Enviar; consultar conversa.

**Navegação:** menu/painel autorizado → UI22 → Painel do perfil; voltar à origem sem salvar alterações não confirmadas.

**Estados da tela:**

- **Vazio:** Sem conversas: "Nenhuma conversa ainda."
- **Erro:** Mensagem vazia não é enviada.
- **Não lidas:** Contador no menu Bate-papo.

## Catálogo de mensagens

Texto exato exibido pelo protótipo (commit `784f226`), com a tela, o tipo e a regra de negócio associada. A categoria (M01–M08) liga cada mensagem às tabelas de campos.

| Código | Tela | Tipo | Categoria | Texto exibido | Regra |
|---|---|---|---|---|---|
| MSG-001 | UI01 | Erro | M01 | Preencha o login e a senha. | RN01 |
| MSG-002 | UI01 | Erro | M02 | Login ou senha incorretos. | RN01 |
| MSG-003 | UI01 | Informação | M05 | Se o cadastro existir, um link para criar uma senha nova vai para o e-mail cadastrado. | RN01 |
| MSG-004 | UI01 | Erro | M02 | A nova senha precisa de pelo menos 8 caracteres, com letras e números. | RN01 |
| MSG-005 | UI01 | Erro | M02 | As duas senhas novas não são iguais. | RN01 |
| MSG-006 | UI04 | Erro | M07 | Já existe um usuário com este e-mail. | RN02 |
| MSG-007 | UI04 | Erro | M07 | Matrícula ou registro já cadastrado. | RN02 |
| MSG-008 | UI04 | Erro | M02 | Informe um e-mail válido. | RN02 |
| MSG-009 | UI04 | Erro | M01 | Preencha todos os campos obrigatórios. | RN02 |
| MSG-010 | UI04 | Erro | M03 | Usuário com vínculo ativo não pode mudar de perfil. | RN01 |
| MSG-011 | UI05 | Erro | M07 | Este aluno já tem um TCC ativo. | RN03 |
| MSG-012 | UI05 | Erro | M01 | Preencha aluno, título e área. | RN04 |
| MSG-013 | UI05 | Erro | M08 | A orientação não pode ser alterada nesta situação. | RN05 |
| MSG-014 | UI06 | Erro | M02 | O prazo de uma entrega do TC2 precisa ser depois dos prazos do TC1. | RN06 |
| MSG-015 | UI06 | Erro | M02 | Escolha um prazo entre amanhã e 30 dias. | RN18 |
| MSG-016 | UI07 | Erro | M02 | A data não pode ser futura. | RN09 |
| MSG-017 | UI07 | Erro | M01 | Informe os assuntos tratados. | RN09 |
| MSG-018 | UI07 | Erro | M03 | Só a orientação atual registra orientações em TCC ativo. | RN09 |
| MSG-019 | UI08 | Erro | M02 | Formato não aceito. Use PDF, DOCX ou ZIP. | RN10 |
| MSG-020 | UI08 | Erro | M02 | O arquivo passa de 25 MB. | RN10 |
| MSG-021 | UI08 | Erro | M04 | Não foi possível guardar o arquivo. Tente de novo. | RN10 |
| MSG-022 | UI08 | Sucesso | M05 | Entrega enviada. | RN11, RN13 |
| MSG-023 | UI08 | Aviso | M05 | Entrega enviada fora do prazo. Ela fica marcada no histórico. | RN12 |
| MSG-024 | UI09, UI13 | Erro | M02 | {critério}: dê de 0 a {máximo} pontos, com no máximo uma casa decimal. | RN15, RN32 |
| MSG-025 | UI09, UI13 | Erro | M01 | Nota abaixo de 7: escreva nas observações o que o aluno precisa ajustar. | RN17 |
| MSG-026 | UI09 | Erro | M02 | Escolha um prazo de reelaboração entre amanhã e 30 dias. | RN18 |
| MSG-027 | UI09, UI13 | Erro | M03 | Esta avaliação não está disponível para você. | RN14, RN26 |
| MSG-028 | UI09 | Sucesso | M05 | Avaliação registrada. A nota aparece para o aluno quando todos da banca avaliarem. | RN16 |
| MSG-029 | UI09 | Sucesso | M05 | Avaliação registrada. A etapa voltou para reelaboração. | RN16, RN18 |
| MSG-030 | UI10 | Erro | M01 | Informe a justificativa. | RN19 |
| MSG-031 | UI10 | Erro | M08 | O Documento final ainda não foi aprovado. | RN19 |
| MSG-032 | UI10 | Erro | M03 | Só a orientação do TCC emite o parecer. | RN19 |
| MSG-033 | UI10 | Sucesso | M05 | Parecer emitido. A defesa já pode ser agendada. | RN20 |
| MSG-034 | UI10 | Sucesso | M05 | Parecer emitido. O Documento final voltou para reelaboração. | RN20 |
| MSG-035 | UI11 | Erro | M02 | A banca precisa de pelo menos 2 avaliadores. | RN21 |
| MSG-036 | UI11 | Erro | M01 | Defina um presidente para a banca. | RN21 |
| MSG-037 | UI11 | Erro | M07 | Esse professor já está na banca ou já foi sugerido por você. | RN21 |
| MSG-038 | UI11 | Erro | M08 | A banca não muda depois da defesa. | RN22 |
| MSG-039 | UI12 | Erro | M08 | O agendamento exige o parecer Apto para defesa. | RN23 |
| MSG-040 | UI12 | Erro | M08 | A banca precisa estar completa para marcar a defesa. | RN23 |
| MSG-041 | UI12 | Erro | M02 | A defesa precisa de 7 dias de antecedência. | RN23 |
| MSG-042 | UI12 | Erro | M07 | Conflito de horário: {pessoa} já tem compromisso nesse horário. | RN24 |
| MSG-043 | UI12 | Erro | M03 | Só a orientação ou a coordenação agendam a defesa. | RN23 |
| MSG-044 | UI12 | Erro | M03 | Só a coordenação registra a realização da defesa. | RN25 |
| MSG-045 | UI12 | Sucesso | M05 | Defesa agendada. Os envolvidos foram avisados. | RN23 |
| MSG-046 | UI13 | Erro | M01 | Escreva o parecer da avaliação final. | RN26 |
| MSG-047 | UI13 | Sucesso | M05 | Avaliação registrada. Resultado final: Aprovado / Reprovado. | RN27 |
| MSG-048 | UI19 | Erro | M07 | Esse horário já está ocupado na agenda da orientação ou na sua. Escolha outro. | RN24 |
| MSG-049 | Todas | Erro | M03 | Acesso bloqueado: a tela não é exibida e o usuário volta ao seu painel. | RN01 |

## Questões em aberto

Decisões que dependem da coordenação do curso e ficam parametrizadas no sistema: horário de corte das entregas (o protótipo usa 23:59:59), duração padrão da defesa (2 horas no protótipo) e a ficha oficial das etapas do TC2 (a ficha atual é provisória).
