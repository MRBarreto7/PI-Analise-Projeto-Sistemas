# Especificação de requisitos — Sistema de Gestão de TCC

Projeto Integrador — Análise e Projeto de Sistemas — UNISC — 2026/2  
Versão final da Parte 5 • 10/12/2026

## 1. Objetivo e escopo
Centralizar a gestão de TC1 (proposta e TCI) e TC2 (desenvolvimento até a defesa), preservando os vínculos, documentos, avaliações individuais, orientações e histórico. O sistema completo é especificado abaixo; o protótipo demonstra o fluxo pelos quatro perfis, sem servidor.

### Fontes e decisões
- Visão TCC e G3 - Visão TCC (comentários do professor); PI Parte 2; Entrega4; feedback das entregas 2, 3 e 4.
- Calendário TC 1 (2016), fichas de avaliação de proposta e TCI e controle de orientação/admissibilidade do curso, usados como referência. As datas históricas não são datas vigentes. O calendário contém referência a 22h para entregas impressas/EAD; o horário de corte deverá ser configurável, com 23:59:59 como exemplo da RN12 da PI4.
- Mantém-se a decisão da PI4, elogiada pelo professor: banca constituída antes da avaliação da proposta, e parecer de admissibilidade libera agendamento, não composição. Atribuição de avaliadores é exclusiva da coordenação, conforme comentário da PI1; aluno e orientador sugerem.
- Os valores 2 avaliadores (incluindo presidente), 25 MB, antecedência de 7 dias, avisos de 7 e 1 dias e prazo de reelaboração de 7 dias são parâmetros do projeto aprovados pelo grupo e configuráveis pela coordenação. O grupo aprovou os mesmos critérios de TCI para avaliação final de TC2.
- RF01–RF29 e UC01–UC10 preservam identificadores históricos. RF21–RF24 passam a constar também na especificação detalhada; RF25–RF29 são limites de escopo da visão original, não funcionalidades obrigatórias. RF25 é revisado para admitir a integração de agenda solicitada; RF30–RF35 foram acrescentados na Parte 5, sem reutilizar identificadores. UC11–UC13 já citados na PI4 são formalizados; UC14 trata a transição TC1–TC2 e UC15 formaliza autenticação. US14 em diante detalham atores e lacunas.

## 2. Atores e permissões
| Ator | Responsabilidades |
|---|---|
| Aluno | Consulta seu próprio TCC, sugere banca, registra entregas e consulta avaliações. |
| Orientador | Consulta orientandos, sugere banca, gerencia prazos, registra orientações, avalia etapas sob sua responsabilidade, emite parecer e organiza defesa. |
| Coordenação | Cadastra usuários e TCCs, vincula orientador, confirma/substitui banca, consulta todos os trabalhos e acompanha indicadores. |
| Avaliador/banca | Acessa exclusivamente TCCs e avaliações para os quais foi designado; avalia proposta, TCI e avaliação final, conforme atribuição. |

Professor pode atuar como orientador ou avaliador, conforme vínculo. Permissões do sistema definitivo são verificadas no servidor; o protótipo não substitui esse controle.

## 3. Requisitos priorizados (MoSCoW)
| ID | Requisito | Prioridade | UC |
|---|---|---|---|
| RF01 | Cadastrar e editar usuários com perfil definido. | Must | UC01 |
| RF02 | Cadastrar TCC com título e tema. | Must | UC02 |
| RF03 | Associar aluno ao TCC, impedindo mais de um TCC ativo. | Must | UC02 |
| RF04 | Associar e substituir orientador preservando histórico. | Must | UC02 |
| RF05 | Criar automaticamente etapas padronizadas de TC1/TC2 e acompanhar seu estado; não exigir recadastro por TCC. | Must | UC02, UC03 |
| RF06 | Definir prazos e horários de entrega e reelaboração. | Must | UC03, UC06 |
| RF07 | Registrar entrega de documentos ou link válido com data e hora. | Must | UC05 |
| RF08 | Registrar avaliação individual por entrega e avaliador, com notas por critério. | Must | UC06, UC09 |
| RF09 | Registrar observações e feedbacks. | Must | UC04, UC06, UC09 |
| RF10 | Consultar situação e histórico de mudanças do TCC. | Must | UC10 |
| RF11 | Registrar orientações e ausências. | Must | UC04 |
| RF12 | Registrar parecer de admissibilidade justificado. | Must | UC07 |
| RF13 | Sugerir banca e permitir confirmação/substituição exclusivamente pela coordenação. | Must | UC08 |
| RF14 | Registrar avaliação final individual e consolidar resultado após todas as notas. | Must | UC09 |
| RF15 | Consultar histórico de orientações. | Should | UC04, UC10 |
| RF16 | Consultar histórico de entregas e versões. | Should | UC05, UC10 |
| RF17 | Consultar próximos prazos, inclusive atrasos. | Should | UC03, UC10, UC11 |
| RF18 | Consultar progresso do TCC. | Should | UC10 |
| RF19 | Coordenação consulta todos os TCCs. | Should | UC10, UC13 |
| RF20 | Consultar avaliações realizadas, discriminadas por avaliador e critério. | Should | UC06, UC09, UC10 |
| RF21 | Avisar sobre prazos próximos e atrasos, sem duplicar o mesmo evento. | Must (ajustado após feedback da PI1) | UC12 |
| RF22 | Apresentar gráficos e indicadores. | Could | UC13 |
| RF23 | Filtrar consultas por situação, orientador, fase e atraso. | Could | UC13 |
| RF24 | Exportar relatório filtrado em CSV/PDF. | Could | UC13 |
| RF25 | Não integrar sistemas acadêmicos externos no MVP, exceto integração de agenda explicitamente prevista em RF30. | Won't | — |
| RF26 | Não realizar detecção automática de plágio. | Won't | — |
| RF27 | Não realizar avaliação por IA. | Won't | — |
| RF28 | Não desenvolver aplicativo mobile nativo. | Won't | — |
| RF29 | Não desenvolver videoconferência própria; usar link do Meet na defesa. | Won't | — |
| RF30 | Permitir ao orientador vinculado e à coordenação agendar/remarcar defesa após parecer Apto e verificar agenda comum; somente a coordenação registra realização. Integração Google Calendar/Meet é alvo; protótipo utiliza links externos. | Must (sistema proposto) | UC11 |
| RF31 | Transitar TC1 aprovado para TC2, preservando dados e histórico. | Must | UC14 |
| RF32 | Configurar rubricas por tipo de entrega e registrar nota por critério, inclusive reelaborações. | Must | UC06, UC09 |
| RF33 | Registrar datas de disponibilização e conclusão de cada avaliação e calcular tempo decorrido individual. | Must | UC06, UC09, UC13 |
| RF34 | Autenticar usuário e aplicar acesso por papel e vínculo. | Must | UC15 e todos os demais |
| RF35 | Configurar calendário/modelos de etapas padronizadas por período, sem criar etapas manualmente por TCC. | Must | UC02, UC03 |

Atributos de qualidade: segurança, integridade, rastreabilidade, manutenibilidade, disponibilidade e usabilidade permanecem no documento de arquitetura; metas e métodos de verificação propostos estão na seção 7 de ARQUITETURA.md (RNF01–RNF06). RF30–RF35 e a promoção de RF21 serão submetidos à validação do grupo. Integração real com Google não está comprovada no protótipo.

## 4. Fluxo acadêmico
1. Coordenação cadastra usuários/TCC, vincula aluno e orientador e instancia etapas padronizadas.
2. Aluno/orientador sugerem banca; coordenação confirma antes da avaliação da proposta.
3. TC1: entrega da proposta → avaliação individual da banca → aprovação ou reelaboração → entrega do TCI → avaliação individual → aprovação ou reelaboração.
4. TC1 concluído: transição para TC2 com preservação dos vínculos, histórico, avaliações e documentos.
5. TC2: desenvolvimento, orientações, testes e validações, documento final e avaliação, com reelaboração se necessária.
6. Parecer de admissibilidade: apto libera agenda; não apto devolve para ajustes.
7. Agendamento com agenda comum, data/hora, local ou link Meet; disponibilização do documento à banca; defesa e registro de realização.
8. Avaliação final individual após defesa, consolidação do resultado e encerramento.

## 5. Product Backlog priorizado
Estimativas iniciais propostas pela escala Fibonacci (1, 2, 3, 5, 8, 13); representam esforço/complexidade/incerteza, não horas. Validar coletivamente conforme prática da aula. Ordem considera dependências e valor; Must antes dos Should/Could, ressalvadas dependências. US10 foi desdobrada por ator sem apagar o ID original.

| Ordem | ID | UC | História (Como / quero / para que) | MoSCoW | SP |
|---:|---|---|---|---|---:|
| 1 | US17 | UC15 | Como aluno, quero entrar com minhas credenciais, para que eu possa acessar somente meus dados. | Must | 5 |
| 2 | US25 | UC15 | Como orientador, quero entrar com minhas credenciais, para que eu possa acessar meu painel autorizado. | Must | 2 |
| 3 | US26 | UC15 | Como coordenador, quero entrar com minhas credenciais, para que eu possa gerenciar o sistema com permissão adequada. | Must | 2 |
| 4 | US27 | UC15 | Como avaliador, quero entrar com minhas credenciais, para que eu possa acessar as bancas atribuídas. | Must | 2 |
| 5 | US01 | UC01 | Como coordenador, quero cadastrar e editar participantes, para que eu possa atribuir acesso conforme o papel. | Must | 5 |
| 6 | US20 | UC03 | Como coordenador, quero configurar o calendário e modelo de etapas do período, para que eu possa evitar cadastrar etapas para cada TCC. | Must | 5 |
| 7 | US02 | UC02 | Como coordenador, quero cadastrar TCC e vincular aluno e orientador, para que eu possa iniciar acompanhamento com etapas padrão. | Must | 5 |
| 8 | US08 | UC08 | Como orientador, quero sugerir avaliadores, para que eu possa viabilizar a avaliação desde a proposta. | Must | 5 |
| 9 | US18 | UC08 | Como aluno, quero sugerir avaliadores, para que eu possa participar da definição da banca. | Must | 3 |
| 10 | US19 | UC08 | Como coordenador, quero confirmar ou substituir membros da banca, para que eu possa controlar a atribuição dos avaliadores. | Must | 5 |
| 11 | US03 | UC03 | Como orientador, quero definir prazos das etapas padronizadas, para que eu possa organizar as atividades do aluno. | Must | 5 |
| 12 | US05 | UC05 | Como aluno, quero enviar material e novas versões, para que eu possa cumprir as entregas e reelaborações. | Must | 8 |
| 13 | US04 | UC04 | Como orientador, quero registrar orientações, para que eu possa manter histórico dos encontros. | Must | 3 |
| 14 | US06 | UC06 | Como avaliador, quero avaliar proposta e TCI por critérios, para que eu possa fornecer nota individual e feedback. | Must | 13 |
| 15 | US21 | UC06 | Como orientador, quero avaliar entregas de acompanhamento sob minha responsabilidade, para que eu possa orientar correções e avanço do TC2. | Must | 8 |
| 16 | US16 | UC14 | Como orientador, quero acompanhar a passagem do TC1 para o TC2, para que eu possa dar continuidade sem perder dados. | Must | 8 |
| 17 | US07 | UC07 | Como orientador, quero emitir parecer de admissibilidade, para que eu possa definir se o TCC pode seguir à defesa. | Must | 5 |
| 18 | US11 | UC11 | Como orientador vinculado ou coordenador, quero agendar e remarcar a defesa em horário comum, para que eu possa organizar a participação da banca. | Must | 13 |
| 19 | US22 | UC11 | Como coordenador, quero registrar que a defesa ocorreu, para que eu possa habilitar a avaliação final. | Must | 3 |
| 20 | US09 | UC09 | Como avaliador, quero registrar avaliação final individual, para que eu possa consolidar o resultado acadêmico. | Must | 8 |
| 21 | US12 | UC12 | Como aluno, quero receber avisos de prazos e atrasos, para que eu possa evitar perder entregas. | Must | 5 |
| 22 | US24 | UC12 | Como orientador, quero receber avisos sobre prazos e atrasos de orientandos, para que eu possa acompanhar pendências. | Must | 3 |
| 23 | US10 | UC10 | Como aluno, quero consultar situação, progresso, prazos e históricos do meu TCC, para que eu possa acompanhar minhas responsabilidades. | Should | 5 |
| 24 | US14 | UC10 | Como orientador, quero acompanhar meus orientandos, para que eu possa identificar entregas e avaliações pendentes. | Should | 5 |
| 25 | US15 | UC10 | Como coordenador, quero consultar todos os TCCs, para que eu possa acompanhar o andamento do curso. | Should | 5 |
| 26 | US23 | UC10 | Como avaliador, quero consultar os TCCs da minha banca, para que eu possa acessar somente as entregas atribuídas. | Should | 3 |
| 27 | US13 | UC13 | Como coordenador, quero consultar indicadores, filtrar e exportar relatórios, para que eu possa acompanhar resultados e atrasos. | Could | 8 |

**Total: 147 Story Points** (estimativa do backlog ampliado; não representa trabalho restante nem nota).

## 6. Critérios de aceitação

### US17 — Entrar com minhas credenciais
- CA01: **Dado** credenciais válidas, **Quando** entrar, **Então** o sistema abre meu painel.
- CA02: **Dado** credenciais inválidas, **Quando** entrar, **Então** o sistema recusa o acesso sem revelar qual credencial está errada.

### US25 — Entrar com minhas credenciais
- CA01: **Dado** credenciais válidas, **Quando** entrar, **Então** o painel de orientador é exibido.
- CA02: **Dado** credenciais inválidas, **Quando** entrar, **Então** o acesso é recusado.

### US26 — Entrar com minhas credenciais
- CA01: **Dado** credenciais válidas, **Quando** entrar, **Então** o painel da coordenação é exibido.
- CA02: **Dado** credenciais inválidas, **Quando** entrar, **Então** o acesso é recusado.

### US27 — Entrar com minhas credenciais
- CA01: **Dado** credenciais válidas, **Quando** entrar, **Então** o painel do avaliador é exibido.
- CA02: **Dado** credenciais inválidas, **Quando** entrar, **Então** o acesso é recusado.

### US01 — Cadastrar e editar participantes
- CA01: **Dado** dados obrigatórios válidos e e-mail único, **Quando** confirmar, **Então** o usuário é salvo.
- CA02: **Dado** e-mail repetido ou campo obrigatório ausente, **Quando** confirmar, **Então** o cadastro é recusado com mensagem.

### US20 — Configurar o calendário e modelo de etapas do período
- CA01: **Dado** modelo válido, **Quando** publicar o calendário, **Então** novos TCCs recebem as etapas padrão.
- CA02: **Dado** calendário com datas inconsistentes, **Quando** publicar, **Então** o sistema bloqueia e indica o erro.

### US02 — Cadastrar TCC e vincular aluno e orientador
- CA01: **Dado** título, tema e vínculos válidos, **Quando** confirmar, **Então** o sistema cria o TCC em Proposta em elaboração com etapas padronizadas.
- CA02: **Dado** aluno com TCC ativo ou título vazio, **Quando** confirmar, **Então** o sistema não salva.
- CA03: **Dado** TCC com orientações existentes, **Quando** trocar orientador, **Então** o histórico é preservado.

### US08 — Sugerir avaliadores
- CA01: **Dado** TCC cadastrado e avaliadores disponíveis, **Quando** enviar sugestão, **Então** a proposta fica pendente de confirmação.
- CA02: **Dado** sugestão incompleta, **Quando** enviar, **Então** o sistema indica a pendência.

### US18 — Sugerir avaliadores
- CA01: **Dado** TCC próprio cadastrado, **Quando** enviar nomes disponíveis, **Então** a sugestão é registrada.
- CA02: **Dado** TCC de outro aluno, **Quando** tentar sugerir, **Então** o acesso é bloqueado.

### US19 — Confirmar ou substituir membros da banca
- CA01: **Dado** sugestão válida com composição mínima e presidente, **Quando** confirmar, **Então** os membros recebem acesso.
- CA02: **Dado** composição abaixo do mínimo ou sem presidente, **Quando** confirmar, **Então** o sistema recusa.
- CA03: **Dado** banca confirmada antes da defesa, **Quando** substituir membro, **Então** o acesso anterior é revogado e a alteração registrada.

### US03 — Definir prazos das etapas padronizadas
- CA01: **Dado** TCC vinculado e prazo em ordem cronológica, **Quando** salvar, **Então** o prazo e a lista de próximos prazos são atualizados.
- CA02: **Dado** prazo igual ou anterior ao anterior, **Quando** salvar, **Então** o sistema recusa.

### US05 — Enviar material e novas versões
- CA01: **Dado** etapa atual com prazo e arquivo válido, **Quando** confirmar entrega, **Então** o sistema registra versão e horário.
- CA02: **Dado** prazo expirado, **Quando** confirmar material válido, **Então** a entrega é aceita e marcada fora do prazo.
- CA03: **Dado** sem material ou arquivo inválido, **Quando** confirmar, **Então** o sistema não registra.
- CA04: **Dado** etapa devolvida, **Quando** enviar nova versão, **Então** as anteriores são preservadas.

### US04 — Registrar orientações
- CA01: **Dado** data não futura e assuntos preenchidos, **Quando** confirmar, **Então** a orientação fica visível ao aluno.
- CA02: **Dado** aluno ausente, **Quando** registrar ausência, **Então** o sistema permite salvar sem assuntos.
- CA03: **Dado** data futura ou presença com assuntos vazios, **Quando** confirmar, **Então** o sistema recusa.

### US06 — Avaliar proposta e TCI por critérios
- CA01: **Dado** entrega atribuída e critérios dentro das faixas, **Quando** confirmar, **Então** o sistema salva autor, notas, feedback e tempo decorrido.
- CA02: **Dado** todos os membros avaliaram, **Quando** confirmar a última nota, **Então** o sistema calcula a média e aprova ou abre reelaboração conforme regra.
- CA03: **Dado** critério fora da faixa ou nota baixa sem observações, **Quando** confirmar, **Então** o sistema recusa.

### US21 — Avaliar entregas de acompanhamento sob minha responsabilidade
- CA01: **Dado** entrega vinculada e rubrica válida, **Quando** confirmar avaliação, **Então** o resultado e tempo decorrido são registrados.
- CA02: **Dado** nota inferior a 7 com observações, **Quando** confirmar, **Então** a etapa é reaberta para reelaboração.
- CA03: **Dado** TCC não vinculado, **Quando** tentar avaliar, **Então** o sistema bloqueia.

### US16 — Acompanhar a passagem do TC1 para o TC2
- CA01: **Dado** proposta e TCI aprovados, **Quando** o sistema concluir TC1, **Então** os vínculos e registros são preservados e TC2 fica disponível.
- CA02: **Dado** TC1 pendente, **Quando** tentar avançar, **Então** o sistema bloqueia.

### US07 — Emitir parecer de admissibilidade
- CA01: **Dado** documento final aprovado e justificativa preenchida, **Quando** emitir Apto, **Então** a situação muda para Aguardando defesa.
- CA02: **Dado** documento final aprovado e ajustes justificados, **Quando** emitir Não apto, **Então** o trabalho retorna à reelaboração.
- CA03: **Dado** documento não aprovado ou justificativa vazia, **Quando** confirmar, **Então** o parecer não é salvo.

### US11 — Agendar a defesa em horário comum
- CA01: **Dado** orientador vinculado ou coordenação, parecer apto, banca confirmada e horário disponível, **Quando** agendar ou remarcar, **Então** a defesa é registrada, com evento de calendário e link Meet quando integração disponível.
- CA02: **Dado** parecer ausente ou conflito de horário, **Quando** agendar, **Então** o sistema recusa e informa o motivo.
- CA03: **Dado** falha da integração, **Quando** tentar confirmar, **Então** o sistema informa falha e não apresenta convite como enviado.

### US22 — Registrar que a defesa ocorreu
- CA01: **Dado** coordenação autenticada, defesa agendada e horário já transcorrido, **Quando** confirmar realização, **Então** a situação muda para Defendido.
- CA02: **Dado** data futura, **Quando** confirmar realização, **Então** o sistema bloqueia.

### US09 — Registrar avaliação final individual
- CA01: **Dado** defesa realizada, vínculo e notas válidas, **Quando** confirmar, **Então** a avaliação individual fica registrada.
- CA02: **Dado** todas as avaliações concluídas, **Quando** confirmar última nota, **Então** o sistema calcula a média sem arredondar antes da comparação e encerra o TCC.
- CA03: **Dado** avaliador sem vínculo ou avaliação duplicada, **Quando** confirmar, **Então** o sistema recusa.

### US12 — Receber avisos de prazos e atrasos
- CA01: **Dado** prazo próximo ou vencido conforme configuração, **Quando** executar a rotina de avisos, **Então** o sistema registra aviso.
- CA02: **Dado** aviso do mesmo evento já registrado, **Quando** reexecutar a rotina, **Então** o sistema não duplica.

### US24 — Receber avisos sobre prazos e atrasos de orientandos
- CA01: **Dado** orientando com prazo vencido, **Quando** executar a rotina, **Então** o sistema apresenta aviso ao orientador.
- CA02: **Dado** TCC sem vínculo, **Quando** executar a rotina, **Então** o orientador não recebe seus dados.

### US10 — Consultar situação, progresso, prazos e históricos do meu TCC
- CA01: **Dado** TCC próprio vinculado, **Quando** abrir painel, **Então** o sistema exibe dados e avaliações individuais autorizadas.
- CA02: **Dado** TCC alheio, **Quando** tentar acessar, **Então** o sistema bloqueia.

### US14 — Acompanhar meus orientandos
- CA01: **Dado** orientandos vinculados, **Quando** abrir painel, **Então** o sistema lista os trabalhos autorizados.
- CA02: **Dado** trabalho não vinculado, **Quando** tentar acessar, **Então** o sistema bloqueia.

### US15 — Consultar todos os TCCs
- CA01: **Dado** coordenação autenticada, **Quando** abrir painel, **Então** o sistema lista situação, orientador, progresso e prazo.
- CA02: **Dado** nenhum TCC cadastrado, **Quando** abrir painel, **Então** o sistema apresenta estado vazio.

### US23 — Consultar os TCCs da minha banca
- CA01: **Dado** banca confirmada e vínculo ativo, **Quando** abrir painel, **Então** o sistema mostra os TCCs atribuídos.
- CA02: **Dado** vínculo removido, **Quando** tentar acessar, **Então** o acesso é recusado.

### US13 — Consultar indicadores, filtrar e exportar relatórios
- CA01: **Dado** TCCs cadastrados, **Quando** filtrar por fase, orientador e atraso, **Então** somente registros compatíveis são listados.
- CA02: **Dado** lista filtrada, **Quando** exportar CSV ou PDF, **Então** as mesmas linhas são exportadas.
- CA03: **Dado** nenhum registro atende ao filtro, **Quando** aplicar filtro, **Então** o sistema apresenta estado vazio.

## 7. Especificação dos casos de uso
Diagrama editável: [08_casos_de_uso_revisado.puml](diagramas/08_casos_de_uso_revisado.puml). FA = fluxo alternativo; FE = fluxo de exceção.

### UC01 — Cadastrar usuário

**Atores:** Coordenação.  
**Objetivo:** Cadastrar usuário.  
**Requisitos:** RF01, RF34.  
**Pré-condições:** Coordenação autenticada.

**Fluxo principal**

1. Acessar usuários.
2. Selecionar novo cadastro.
3. Preencher nome, e-mail, matrícula/registro e papel.
4. Confirmar.
5. Validar e salvar.

**Fluxos alternativos**

- FA01 — Passo 2: editar cadastro existente.

**Exceções**

- FE01 — Passo 5: rejeitar campos obrigatórios vazios ou e-mail duplicado.

**Pós-condições:** Usuário cadastrado com permissões do papel.

### UC02 — Cadastrar TCC e associar participantes

**Atores:** Coordenação.  
**Objetivo:** Cadastrar TCC e associar participantes.  
**Requisitos:** RF02–RF05, RF35.  
**Pré-condições:** Aluno e orientador cadastrados; coordenação autenticada.

**Fluxo principal**

1. Abrir TCCs.
2. Informar título e tema.
3. Selecionar aluno e orientador.
4. Confirmar.
5. Validar, criar etapas padrão e situação Proposta em elaboração.

**Fluxos alternativos**

- FA01 — Passo 3: trocar orientador em TCC existente, preservando histórico.

**Exceções**

- FE01 — Passo 5: bloquear segundo TCC ativo ou dados ausentes.

**Pós-condições:** TCC vinculado e disponível para composição da banca.

### UC03 — Gerenciar etapas e prazos

**Atores:** Orientador; coordenação (modelo do período).  
**Objetivo:** Gerenciar etapas e prazos.  
**Requisitos:** RF05, RF06, RF17, RF35.  
**Pré-condições:** TCC cadastrado; ator autorizado.

**Fluxo principal**

1. Abrir etapas padronizadas.
2. Consultar datas e estados.
3. Informar ou alterar prazo autorizado.
4. Confirmar.
5. Validar ordem e atualizar próximos prazos.

**Fluxos alternativos**

- FA01 — Passo 1: coordenação configura modelo/calendário do período, sem recadastrar etapas por TCC.

**Exceções**

- FE01 — Passo 5: bloquear prazo igual/anterior ao da etapa anterior ou alteração sem autorização.

**Pós-condições:** Prazos disponíveis; etapas do TCC seguem o modelo.

### UC04 — Registrar orientação

**Atores:** Orientador.  
**Objetivo:** Registrar orientação.  
**Requisitos:** RF09, RF11, RF15.  
**Pré-condições:** Orientador vinculado ao TCC.

**Fluxo principal**

1. Abrir orientações.
2. Consultar histórico.
3. Selecionar novo registro.
4. Informar data, presença, assuntos e encaminhamentos.
5. Confirmar.
6. Validar e salvar.

**Fluxos alternativos**

- FA01 — Passo 4: registrar ausência sem assuntos.

**Exceções**

- FE01 — Passo 6: rejeitar data futura ou assuntos vazios se presente.

**Pós-condições:** Histórico acessível ao aluno, orientador e coordenação.

### UC05 — Registrar entrega

**Atores:** Aluno.  
**Objetivo:** Registrar entrega.  
**Requisitos:** RF07, RF16.  
**Pré-condições:** Aluno vinculado; etapa atual possui prazo.

**Fluxo principal**

1. Abrir TCC.
2. Selecionar etapa atual.
3. Anexar arquivo ou informar link e descrição opcional.
4. Confirmar.
5. Validar e registrar data, hora, versão e responsável pela avaliação.

**Fluxos alternativos**

- FA01 — Passo 5: aceitar entrega atrasada com marcação.
- FA02 — Passo 3: enviar versão nova após reelaboração, preservando anteriores.

**Exceções**

- FE01 — Passo 5: recusar etapa futura, material ausente, formato/tamanho inválido ou link inválido.

**Pós-condições:** Entrega aguardando avaliação por ator autorizado.

### UC06 — Avaliar entrega e registrar feedback

**Atores:** Banca (proposta e TCI); orientador (acompanhamento TC2).  
**Objetivo:** Avaliar entrega e registrar feedback.  
**Requisitos:** RF08, RF09, RF20, RF32, RF33.  
**Pré-condições:** Entrega existente; avaliador ou orientador autorizado.

**Fluxo principal**

1. Abrir entrega pendente.
2. Consultar material, data e rubrica.
3. Preencher notas por critério e observações.
4. Confirmar avaliação individual.
5. Validar e gravar autor, data e tempo decorrido.
6. Quando todas as avaliações exigidas forem registradas, calcular resultado e atualizar etapa.

**Fluxos alternativos**

- FA01 — Passo 6: aguardar notas restantes da banca.
- FA02 — Passo 6: se média inferior a 7, abrir reelaboração e novo prazo conforme regra.

**Exceções**

- FE01 — Passo 5: bloquear nota fora da escala, avaliação repetida, acesso indevido ou nota baixa sem observações.

**Pós-condições:** Avaliação individual consultável; etapa aprovada ou em reelaboração.

### UC07 — Emitir parecer de admissibilidade

**Atores:** Orientador.  
**Objetivo:** Emitir parecer de admissibilidade.  
**Requisitos:** RF12.  
**Pré-condições:** Orientador vinculado; documento final aprovado.

**Fluxo principal**

1. Abrir área de parecer.
2. Consultar documento final e avaliações.
3. Selecionar Apto e informar justificativa.
4. Confirmar.
5. Registrar parecer e alterar para Aguardando defesa; liberar UC11.

**Fluxos alternativos**

- FA01 — Passo 3: selecionar Não apto, justificar ajustes e reabrir etapa conforme RN18.

**Exceções**

- FE01 — Passo 4: bloquear justificativa ausente.
- FE02 — Passo 2: bloquear documento final não aprovado.

**Pós-condições:** Parecer registrado; não cria nem altera banca.

### UC08 — Sugerir e confirmar banca avaliadora

**Atores:** Aluno, orientador e coordenação.  
**Objetivo:** Sugerir e confirmar banca avaliadora.  
**Requisitos:** RF13, RF34.  
**Pré-condições:** TCC cadastrado (UC02), avaliadores cadastrados (UC01). Não exige parecer.

**Fluxo principal**

1. Aluno/orientador acessa área de banca.
2. Sugere avaliadores.
3. Sistema registra sugestão pendente.
4. Coordenação revisa integrantes e papéis.
5. Coordenação confirma composição.
6. Sistema valida e atribui acesso antes da avaliação da proposta.

**Fluxos alternativos**

- FA01 — Passo 4: devolver sugestão para ajuste.
- FA02 — Passo 5: substituir membro antes da defesa, revogar acesso anterior e preservar histórico.

**Exceções**

- FE01 — Passo 6: bloquear composição incompleta, sem presidente ou confirmação por outro papel.

**Pós-condições:** Banca confirmada; data da defesa será registrada exclusivamente no UC11.

### UC09 — Registrar avaliação final

**Atores:** Avaliador/banca.  
**Objetivo:** Registrar avaliação final.  
**Requisitos:** RF08, RF14, RF20, RF32, RF33.  
**Pré-condições:** Defesa registrada como realizada; avaliador designado.

**Fluxo principal**

1. Abrir TCC atribuído.
2. Consultar dados e rubrica final.
3. Informar notas e parecer.
4. Confirmar.
5. Validar e registrar avaliação individual.
6. Após todas as notas, calcular média e definir aprovado/reprovado.

**Fluxos alternativos**

- FA01 — Passo 6: enquanto faltam notas, manter Defendido.

**Exceções**

- FE01 — Passo 5: recusar notas inválidas, avaliador sem vínculo ou registro duplicado.

**Pós-condições:** Resultado final registrado e TCC encerrado após todas as avaliações.

### UC10 — Acompanhar situação do TCC

**Atores:** Aluno, orientador, coordenação e avaliador.  
**Objetivo:** Acompanhar situação do TCC.  
**Requisitos:** RF10, RF15–RF20, RF34.  
**Pré-condições:** Usuário autenticado.

**Fluxo principal**

1. Abrir painel.
2. Listar TCCs conforme papel e vínculo.
3. Selecionar trabalho.
4. Exibir situação, progresso, prazos e históricos autorizados.

**Fluxos alternativos**

- FA01 — Passo 2: visão geral da coordenação.
- FA02 — Passo 4: orientador corrige situação anterior com justificativa e histórico (RN28).
- FA03 — Passo 2: mostrar estado vazio quando sem TCC.

**Exceções**

- FE01 — Passo 3: impedir acesso sem vínculo.
- FE02 — Passo 4: bloquear transição arbitrária de situação.

**Pós-condições:** Consulta concluída; alterações excepcionais auditadas.

### UC11 — Agendar e registrar defesa

**Atores:** Orientador e coordenação (agendamento); coordenação (registro de realização).  
**Objetivo:** Agendar e registrar defesa.  
**Requisitos:** RF13, RF17, RF30.  
**Pré-condições:** Banca confirmada e parecer Apto.

**Fluxo principal**

1. Consultar disponibilidade comum dos participantes.
2. Informar data, hora, local/modalidade.
3. Validar antecedência e conflitos.
4. Confirmar agendamento.
5. Registrar evento e link Meet quando integração disponível; atualizar situação.
6. Após horário marcado, coordenação confirma realização.

**Fluxos alternativos**

- FA01 — Passo 2: remarcar seguindo as mesmas validações e atualizar evento.
- FA02 — Passo 5: no protótipo, abrir formulário externo do Google Agenda e link Meet informado manualmente; não declarar evento criado ou convite enviado.

**Exceções**

- FE01 — Passo 3: recusar parecer ausente, banca incompleta, conflito ou antecedência insuficiente.
- FE02 — Passo 5: informar falha de integração e não declarar convite enviado.
- FE03 — Passo 6: impedir confirmação antes do horário.

**Pós-condições:** Defesa agendada e, após realização, Defendido; UC09 liberado.

### UC12 — Emitir avisos de prazo

**Atores:** Sistema; aluno e orientador como destinatários.  
**Objetivo:** Emitir avisos de prazo.  
**Requisitos:** RF21.  
**Pré-condições:** Prazos registrados e rotina disponível.

**Fluxo principal**

1. Identificar prazos próximos e vencidos.
2. Determinar destinatários por vínculo.
3. Verificar se o aviso do evento já existe.
4. Registrar avisos não duplicados.
5. Exibir notificações e permitir marcar como lidas.

**Fluxos alternativos**

- FA01 — Passo 1: nenhum prazo elegível, não gerar aviso.

**Exceções**

- FE01 — Passo 3: evitar duplicidade.
- FE02 — Passo 2: impedir vazamento de informações a usuários sem vínculo.

**Pós-condições:** Avisos disponíveis a seus destinatários.

### UC13 — Consultar indicadores e relatórios

**Atores:** Coordenação.  
**Objetivo:** Consultar indicadores e relatórios.  
**Requisitos:** RF19, RF22–RF24, RF33.  
**Pré-condições:** Coordenação autenticada.

**Fluxo principal**

1. Abrir visão geral.
2. Calcular indicadores, inclusive tempo de avaliação.
3. Selecionar filtros.
4. Exibir lista compatível.
5. Solicitar exportação CSV/PDF.
6. Gerar arquivo com as linhas exibidas.

**Fluxos alternativos**

- FA01 — Passo 4: mostrar estado vazio.
- FA02 — Passo 5: consultar sem exportar.

**Exceções**

- FE01 — Passo 1: bloquear acesso não autorizado.
- FE02 — Passo 6: informar erro de geração.

**Pós-condições:** Indicadores consultados e relatório gerado se solicitado.

### UC14 — Transitar TC1 para TC2

**Atores:** Sistema; orientador e coordenação acompanham.  
**Objetivo:** Transitar TC1 para TC2.  
**Requisitos:** RF31, RF05, RF10.  
**Pré-condições:** Proposta e TCI avaliados e aprovados.

**Fluxo principal**

1. Verificar resultado de ambas as etapas.
2. Confirmar conclusão do TC1 automaticamente.
3. Preservar dados, vínculos e históricos.
4. Habilitar etapas padronizadas do TC2.
5. Atualizar situação e registrar a transição.

**Fluxos alternativos**

- FA01 — Passo 1: se etapa exige reelaboração, manter TC1.

**Exceções**

- FE01 — Passo 2: bloquear tentativa de avançar com pendências.
- FE02 — Passo 5: não duplicar transição já registrada.

**Pós-condições:** TC2 disponível no mesmo TCC, sem perda de dados.

### UC15 — Autenticar

**Atores:** Aluno, orientador, coordenação e avaliador.  
**Objetivo:** Autenticar.  
**Requisitos:** RF34.  
**Pré-condições:** Usuário cadastrado.

**Fluxo principal**

1. Acessar login.
2. Informar credenciais.
3. Confirmar.
4. Validar credenciais e iniciar sessão.
5. Abrir painel do papel autorizado.

**Fluxos alternativos**

- FA01 — Passo 5: encerrar sessão ao sair.

**Exceções**

- FE01 — Passo 4: recusar credenciais inválidas sem revelar dados.
- FE02 — Passo 5: impedir acesso a rota sem permissão.

**Pós-condições:** Sessão autenticada ou acesso recusado.

## 8. Rubricas de avaliação
As fichas de Proposta e TCI fornecidas têm os mesmos seis itens de pontuação e máximos, agrupados em quatro dimensões. Na Proposta, o atendimento às normas da UNISC ainda não é obrigatório; na ficha TCI, essa ressalva não aparece. Fontes: Ficha_Avaliacao_Proposta_TC.pdf, p. 1–2, e Ficha_Avaliacao_TCI.docx. Para avaliação final do TC2, utilizar a mesma rubrica do TCI, conforme validação do grupo.

| Critério | Faixa |
|---|---:|
| Introdução | 0–2 |
| Definição dos objetivos | 0–1 |
| Revisão bibliográfica: fundamentação | 0–2 |
| Revisão bibliográfica: organização | 0–1 |
| Orientação metodológica: procedimentos | 0–2 |
| Orientação metodológica: coerência | 0–2 |
| Total | 0–10 |

A nota individual é a soma dos critérios; a média de avaliadores é calculada quando todas as notas exigidas forem registradas. Na PI4, o limite é 7 e o CT42 exige que 6,95 seja reprovado: comparar sem arredondamento prévio; arredondamento de exibição deve deixar claro o valor utilizado. Registrar tempo desde a disponibilização da entrega ao avaliador até a confirmação de sua avaliação (definição proposta).

## 9. Controle de revisão e validação
- Regras, interfaces, testes, arquitetura e rastreabilidade estão consolidados nos respectivos documentos; consultar o README.
- Atores, rubrica final e parâmetros de prazo foram aprovados pelo grupo em 10/12; estimativas permanecem de planejamento. Integração Google por API é alvo, não implementação atual. Divergências e retestes constam na inspeção técnica.
- O formulário Controle_Orientacao_Parecer_Admissibilidade.pdf, p. 1–2, contempla TCI e TCII e registra parecer do orientador à coordenação para entrega aos avaliadores, com identificação do trabalho, data e assinaturas do orientador e aluno. A liberação do agendamento por parecer Apto é regra do projeto, não uma determinação expressa nesse formulário.

## Requisitos não funcionais — referência normativa da revisão

As metas RNF01–RNF06 estão centralizadas em [Arquitetura, seção 7](ARQUITETURA.md#7-atributos-de-qualidade-métricas-e-verificação). Segurança, integridade, rastreabilidade, manutenibilidade, disponibilidade/recuperação e usabilidade são metas propostas, não resultados medidos. DEF01 e DEF02 impedem declarar conformidade integral com RNF01 e RNF02.

## Validação funcional de 10/12/2026
Parecer utilizado apenas no TC2; sugestões de banca continuam possíveis após confirmação, sem alterar a competência da coordenação. Biblioteca e bate-papo integram o escopo complementar e são acessíveis aos quatro perfis. Recuperação e troca de senha disponíveis no protótipo, sem envio de e-mail.
