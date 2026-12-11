# Catálogo de regras de negócio — revisão PI 5

**Projeto Integrador — Análise e Projeto de Sistemas — UNISC — 2026/2**  
**Data:** 10/12/2026 • versão final da Parte 5.

## 1. Objetivo e método
Preservar RN01–RN30 do `Entrega4.pdf` (pp. 3–4), acrescentando tipo, origem, RF, UC e CT. A PI4 foi elogiada pelo professor pela qualidade das 30 regras; alterações de conteúdo são pontuais e identificadas. RF30–RF35/UC14–UC15 seguem a revisão PI5 de requisitos. Os CT01–CT50 são identificadores da PI4 (pp. 14–16); vínculos adicionais ou alterações em testes existentes são propostas para a próxima revisão. CT51–CT66 abaixo estão **planejados, não executados**.

**Classificação:** Restrições / Validações; Cálculos / Derivações; Definições / Termos; Condições / Acionadores, conforme Aula_Especificacao_Interfaces_Regras.pdf, seção “Quatro tipos comuns de regra de negócio”. A classificação indica o tipo predominante de cada regra.

## 2. Catálogo RN01–RN30
| ID | Regra | Descrição revisada | Tipo (Aula 12) | Origem | RF | UC | CT | Observação |
|---|---|---|---|---|---|---|---|---|
| RN01 | Acesso por papel e vínculo | Somente autenticados; aluno consulta próprio TCC, orientador seus orientandos, avaliador trabalhos da banca confirmada e coordenação todos. Validar cada operação no servidor. | Restrições / Validações | PI1 §§2,5; PI2 UC10; PI4 RN01 | RF34, RF10, RF19 | UC15, UC10 | CT01, CT02, CT28, CT40, CT43, CT44 | Mantida; segurança real depende do backend. |
| RN02 | Cadastro de usuário | Nome, e-mail, matrícula ou registro e papel obrigatórios; e-mail único. | Restrições / Validações | PI2 UC01; PI4 RN02 | RF01 | UC01 | CT03, CT04; CT51 | Mantida. |
| RN03 | Um TCC ativo por aluno | Impedir dois TCCs ativos do mesmo aluno; ativo é o TCC que não foi aprovado nem reprovado. | Restrições / Validações | PI2 UC02 FE01; PI4 RN03 | RF02, RF03 | UC02 | CT06 | Mantida. |
| RN04 | Criação do TCC | Título, tema, aluno e orientador obrigatórios; inicia em Proposta em elaboração, com etapas padronizadas TC1/TC2. | Condições / Acionadores | PI2 UC02; PI4 RN04; feedback PI1 (etapas padrão) | RF02, RF03, RF04, RF05, RF35 | UC02, UC03 | CT05, CT07; CT52 | Revisão: modelo do período explícito; verificar casos sem orientador que aparecem no protótipo. |
| RN05 | Troca de orientador | Somente coordenação troca o orientador, preservando orientações anteriores. | Restrições / Validações | PI2 UC02 FA01; PI4 RN05 | RF04, RF15, RF34 | UC02 | CT08; CT53 | Mantida. |
| RN06 | Ordem dos prazos | Prazo de uma etapa deve ser posterior ao da anterior. Coordenação configura prazos gerais; orientador ajusta os autorizados. | Restrições / Validações | PI2 UC03; PI4 RN06; revisão UC03 | RF05, RF06, RF35 | UC03 | CT09, CT10 | Complemento de permissões proposto; confirmar tratamento de reelaboração. |
| RN07 | Progresso | Progresso = etapas concluídas / total de etapas × 100, arredondado. Ex.: 3 de 9 = 33%. | Cálculos / Derivações | PI2 UC03/UC10; PI4 RN07 | RF18, RF05 | UC03, UC10 | CT11, CT50 | Mantida; não confundir envio com aprovação. |
| RN08 | Próximos prazos | Exibir etapas não concluídas em ordem de data; prazo vencido sinalizado como Atrasada. | Condições / Acionadores | PI2 UC03/UC10; PI4 RN08 | RF17, RF10 | UC03, UC10 | CT12 | Mantida. |
| RN09 | Registro de orientação | Data não futura; assuntos obrigatórios, salvo ausência do aluno; preservar histórico visível ao aluno autorizado. | Restrições / Validações | PI2 UC04; PI4 RN09 | RF09, RF11, RF15 | UC04 | CT13, CT14, CT15 | Mantida. |
| RN10 | Material da entrega | Exige PDF, DOCX ou ZIP até 25 MB, ou link válido. | Restrições / Validações | PI2 UC05; PI4 RN10 | RF07 | UC05 | CT16, CT17, CT18 | Formatos/limite conforme PI4; 25 MB aprovado pelo grupo. |
| RN11 | Etapa da entrega | Somente aluno vinculado envia na etapa atual com prazo definido. | Restrições / Validações | PI2 UC05; PI4 RN11 | RF07, RF34 | UC05 | CT16, CT19; CT54 | Mantida. |
| RN12 | Entrega fora do prazo | Após 23:59:59 da data limite, aceitar envio e sinalizar Fora do prazo. | Condições / Acionadores | PI2 UC05 FA01; PI4 RN12 | RF07, RF17 | UC05 | CT20 | Mantida; definir fuso e data de referência na implementação. |
| RN13 | Versões | Cada entrega cria uma versão; preservar as anteriores. | Condições / Acionadores | PI2 UC05 FA02; PI4 RN13 | RF07, RF16 | UC05 | CT21 | Mantida. |
| RN14 | Quem avalia | Banca avalia Proposta e TCI; orientador as demais etapas de acompanhamento. | Restrições / Validações | PI2 UC06; PI4 RN14 | RF08, RF34 | UC06 | CT22, CT27; CT55 | Mantida; consulta não equivale a permissão de avaliar. |
| RN15 | Escala de notas | Nota individual de 0 a 10, uma casa decimal; critérios respeitam seus limites. | Restrições / Validações | PI2 UC06/UC09; PI4 RN15; fichas de avaliação | RF08, RF14, RF32 | UC06, UC09 | CT24; CT56 | Complemento: rubricas por etapa; validar política de arredondamento. |
| RN16 | Nota mínima | Nota ≥7 aprova; abaixo de 7 gera reelaboração. Para banca, usar média após todos os registros. | Cálculos / Derivações | PI2 US06; PI4 RN16 | RF08, RF09, RF20 | UC06 | CT22, CT23, CT27, CT50 | Mantida; distinguir nota individual e resultado da etapa. |
| RN17 | Observações | Nota inferior a 7 exige observações. | Restrições / Validações | PI2 UC06 FE01; PI4 RN17 | RF09, RF08 | UC06 | CT25 | Mantida. |
| RN18 | Reelaboração | TCC Em reelaboração, etapa reaberta e novo prazo de 7 dias. | Condições / Acionadores | PI2 UC06; PI4 RN18 | RF06, RF07, RF08, RF12 | UC06, UC07 | CT26, CT31 | Prazo de sete dias aprovado pelo grupo, nas etapas que admitem reelaboração. |
| RN19 | Parecer de Admissibilidade do Orientador | Somente orientador vinculado, com justificativa e documento final aprovado. | Restrições / Validações | PI2 UC07; PI4 RN19 | RF12, RF34 | UC07 | CT29, CT30 | Mantida. |
| RN20 | Resultado do parecer | Apto muda para Aguardando defesa e libera agendamento; Não apto retorna à reelaboração. | Condições / Acionadores | PI4 RN20; feedback PI2 (agendamento) | RF12, RF30, RF10 | UC07, UC11 | CT29, CT31, CT35, CT36 | Mantida; não libera composição de banca. |
| RN21 | Composição da banca | Compor no início; aluno/orientador sugerem inclusive após confirmação, coordenação confirma e substitui; pelo menos dois avaliadores, incluindo presidente que também avalia. | Restrições / Validações | PI4 RN21; feedback PI1; feedback PI4 (momento resolvido) | RF13, RF34 | UC08 | CT32, CT33; CT57, CT58 | Grupo aprovou mínimo de dois, incluindo presidente avaliador, em 10/12/2026. |
| RN22 | Substituição de avaliador | Até a defesa, coordenação confirma substituição sugerida, preservando histórico e revogando acesso do removido. | Restrições / Validações | PI4 RN22; feedback PI1; revisão UC08 | RF13, RF34 | UC08 | CT34; CT53 | Revisão: PI4 atribuía substituição ao orientador; atualizar teste CT34 e validar decisão. |
| RN23 | Agendamento da defesa | Orientador vinculado ou coordenação agenda/remarca; exige parecer Apto, banca composta, data, hora e local/modalidade; antecedência mínima de sete dias. | Restrições / Validações | PI4 RN23; feedback PI2 | RF30, RF13, RF17 | UC11 | CT35, CT36 | Antecedência aprovada pelo grupo; local ou link conforme modalidade. |
| RN24 | Conflito de agenda | Membro da banca não pode ter outra defesa na mesma data e hora; validar disponibilidade comum. | Restrições / Validações | PI4 RN24; revisão UC11 | RF30 | UC11 | CT37 | Mantida; duração e sobreposição a especificar se aplicável. |
| RN25 | Realização da defesa | Depois do horário marcado, coordenação registra realização; situação Defendido. | Condições / Acionadores | PI4 RN25 | RF30, RF10 | UC11 | CT38; CT59 | Mantida. |
| RN26 | Registro da avaliação final | Somente após Defendido, membro confirmado registra nota e parecer uma vez por membro. | Restrições / Validações | PI2 UC09; PI4 RN26 | RF14, RF08, RF34 | UC09 | CT39, CT40; CT60 | Mantida. |
| RN27 | Resultado final | Após todas as notas, média ≥7 aprova; abaixo reprova; encerra TCC. | Cálculos / Derivações | PI2 UC09; PI4 RN27 e CT42 | RF14, RF08, RF10 | UC09 | CT41, CT42, CT50 | CT42 usa média exata 6,95 como reprovada; não arredondar antes da comparação, proposta consistente com teste. |
| RN28 | Situação do TCC | Eventos do processo alteram situação; orientador só retorna ao estado anterior com justificativa; registrar histórico. | Restrições / Validações | PI4 RN28 | RF10, RF34 | UC10 | CT45 | Mantida; não permitir aprovação manual fora do fluxo. |
| RN29 | Avisos de prazo | Avisar aluno e orientador a 7 e 1 dias antes do prazo, sem duplicação; incluir atraso conforme RF21 revisado. | Condições / Acionadores | PI4 RN29; feedback PI1; revisão RF21 | RF21 | UC12 | CT46; CT61 | Antecedências aprovadas pelo grupo. Atraso é extensão. |
| RN30 | Consultas e relatórios | Indicadores, filtros combinados e exportação CSV/PDF respeitam acesso do usuário. | Restrições / Validações | PI4 RN30 | RF19, RF22, RF23, RF24, RF33, RF34 | UC13 | CT47, CT48, CT49 | Mantida; extensão de tempo de avaliação em RN33. |

## 3. Regras acrescentadas na Parte 5 (RN31–RN35)
| ID | Regra | Descrição | Tipo | Origem | RF | UC | CT |
|---|---|---|---|---|---|---|---|
| RN31 | Transição TC1 → TC2 | Após aprovação da Proposta e TCI, habilitar TC2 uma única vez e preservar históricos e vínculos. | Condições / Acionadores | Feedback PI1; revisão RF31/UC14 | RF31, RF05, RF10 | UC14 | CT62, CT63 |
| RN32 | Rubrica por etapa | Validar pontos por critério da rubrica correspondente e calcular nota individual pela soma; conservar os registros por avaliador e versão. | Cálculos / Derivações | Fichas de Proposta e TCI; feedback PI1; revisão RF32 | RF08, RF14, RF20, RF32 | UC06, UC09 | CT56, CT64 |
| RN33 | Tempo de avaliação | Registrar data/hora em que material fica disponível ao avaliador e em que sua avaliação é concluída; tempo decorrido é a diferença entre esses registros. | Cálculos / Derivações | Feedback PI1; revisão RF33 | RF33, RF08, RF14 | UC06, UC09, UC13 | CT65 |
| RN34 | Agenda externa | Na integração habilitada, registrar evento externo e link Meet quando disponível; se falhar, informar estado real e não declarar envio bem-sucedido. | Condições / Acionadores | Feedback PI1; revisão RF30/UC11 | RF30 | UC11 | CT66 |
| RN35 | Etapas padronizadas | Coordenação mantém modelo e calendário do período; ao cadastrar o TCC, instanciar etapas padrão, sem recriação manual por aluno. | Condições / Acionadores | Feedback PI1; revisão RF35 | RF35, RF05, RF02 | UC02, UC03 | CT52 |

## 4. Casos de teste acrescentados (CT51–CT66)
Resumo dos casos criados para cobrir as regras novas. A especificação completa, com pré-condições e dados de entrada, está em [CASOS_DE_TESTE.md](CASOS_DE_TESTE.md).

| CT | Cenário | Tipo | Resultado esperado |
|---|---|---|---|
| CT51 | Cadastrar usuário sem campo obrigatório | Negativo | Não salvar e indicar campo |
| CT52 | Cadastrar TCC com modelo do período | Positivo | Instanciar etapas padrão sem duplicidade |
| CT53 | Orientador confirma troca de orientador ou banca sem permissão | Negativo | Bloquear alteração; manter histórico |
| CT54 | Aluno tenta enviar material para TCC alheio | Negativo | Bloquear |
| CT55 | Avaliador tenta atribuir nota em etapa de acompanhamento do TC2 | Negativo | Bloquear, mesmo se consulta permitida |
| CT56 | Nota de critério acima do máximo da rubrica | Negativo | Recusar avaliação |
| CT57 | Aluno/orientador sugere banca e coordenação confirma | Positivo | Acesso concedido após confirmação |
| CT58 | Aluno/orientador tenta confirmar banca diretamente | Negativo | Bloquear confirmação |
| CT59 | Registrar realização antes do horário marcado | Negativo | Bloquear |
| CT60 | Avaliar defesa ainda não realizada ou duplicar avaliação final | Negativo | Bloquear |
| CT61 | Executar rotina de atraso duas vezes | Positivo | Aviso único por evento e destinatário |
| CT62 | Aprovar ambas as etapas TC1 | Positivo | Habilitar TC2 com dados/histórico preservados |
| CT63 | Tentar avançar para TC2 com TCI não aprovado | Negativo | Bloquear avanço |
| CT64 | Preencher rubrica válida e somar critérios | Positivo | Nota individual igual à soma; preservar avaliação por autor |
| CT65 | Avaliação disponível em horário A e concluída em B | Positivo | Tempo decorrido B − A |
| CT66 | Provedor de agenda falha ao criar evento | Negativo | Informar falha sem simular convite enviado |

São 10 casos negativos e 6 positivos.

## 5. Decisões do grupo e questões em aberto
- **Parâmetros** (RN10, RN18, RN23, RN29): 7 dias de reelaboração, 7 dias de antecedência da defesa, avisos 7 e 1 dias antes, arquivos PDF, DOCX ou ZIP até 25 MB. São parâmetros do projeto, configuráveis pela coordenação.
- **Média final** (RN15, RN27): comparada sem arredondamento prévio; 6,95 não atinge 7. A avaliação final do TC2 usa a rubrica do TCI.
- **Banca** (RN21, RN22): mínimo de dois avaliadores, um deles presidente. Aluno e orientador sugerem; a coordenação confirma.
- **Em aberto com a coordenação:** pré-cadastro de TCC sem orientador (RN04) e exceções individuais de prazo (RN06).

## 6. Situação no protótipo
Todas as regras do catálogo estão implementadas no protótipo, com a verificação feita no navegador. As divergências encontradas em 09/12 (DEF01–DEF06) foram corrigidas e retestadas em 10/12 ([resultados](RESULTADOS_DE_TESTES.md)). A RN34 (agenda externa) funciona por link para o Google Agenda e o Meet; a integração por API pertence à arquitetura-alvo.

## Fundamentação acadêmica conferida
O formulário Controle_Orientacao_Parecer_Admissibilidade.pdf (p. 1–2) contempla TCI e TCII e destina o parecer à coordenação para entrega aos avaliadores. RN19–RN20 especificam o fluxo do projeto; justificativa obrigatória, valores Apto/Não apto e bloqueio do agendamento não são expressamente definidos pelo formulário. As fichas de Proposta e TCI confirmam os seis limites de RN32; não foi fornecida ficha específica de TCII.

## Validação do grupo — 10/12/2026
Os oito blocos funcionais foram aprovados pelo grupo: parecer somente no TC2, registro da realização da defesa exclusivo da coordenação, biblioteca e bate-papo disponíveis aos quatro perfis.
