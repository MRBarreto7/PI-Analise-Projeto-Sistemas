# Catálogo de casos de teste — PI5

CT01–CT50 vêm da Parte 4; CT51–CT66 foram acrescentados na Parte 5 para cobrir as regras novas e elevar a proporção de casos negativos. Os dados A, B, C e D se referem a registros fictícios da base de exemplo. Casos mistos (positivo e negativo) não entram na contagem de negativos. As execuções estão em [RESULTADOS_DE_TESTES.md](RESULTADOS_DE_TESTES.md).

| ID | Caso | Pré-condições | Dados de entrada | Passos | Resultado esperado | RF | RN | Tipo |
|---|---|---|---|---|---|---|---|---|
| CT01 | Acesso sem login | Sessão encerrada | URL de um TCC de teste; sessão encerrada | Abrir um TCC sem estar autenticado | Redireciona ao login | RF34 | RN01 | Negativo |
| CT02 | Acesso sem vínculo | Orientador autenticado; TCC de terceiro | Orientador A; TCC vinculado ao orientador B | Orientador abre TCC de outro orientador | Acesso bloqueado | RF10, RF34 | RN01 | Negativo |
| CT03 | Cadastrar usuário | Coordenação autenticada | Nome Aluno Teste; aluno.teste@example.com; matrícula TESTE001; papel Aluno | Coordenação preenche os dados e salva | Usuário aparece na lista | RF01 | RN02 | Positivo |
| CT04 | E-mail repetido | Usuário existente; coordenação autenticada | E-mail de usuário já cadastrado; demais campos válidos | Cadastrar usuário com e-mail já existente | Recusa e informa o motivo | RF01 | RN02 | Negativo |
| CT05 | Cadastrar TCC | Aluno e orientador cadastrados | Título Projeto Teste; tema Gestão acadêmica; aluno A; orientador A | Informar título, tema, aluno e orientador | TCC criado em "Proposta em elaboração", com as etapas | RF02, RF03, RF04 | RN04 | Positivo |
| CT06 | Aluno com TCC ativo | Aluno com TCC ativo | Aluno A com TCC ativo; novo título Projeto B | Cadastrar novo TCC para o mesmo aluno | Recusa o vínculo | RF03 | RN03 | Negativo |
| CT07 | Título em branco | Coordenação autenticada | Título vazio; demais campos válidos | Confirmar o TCC sem título | Não salva e indica o campo | RF02 | RN04 | Negativo |
| CT08 | Trocar orientador | TCC com orientador | Orientador atual A; novo orientador B | Coordenação seleciona outro orientador | Vínculo atualizado e histórico mantido | RF04 | RN05 | Positivo |
| CT09 | Definir prazo | Etapa anterior com prazo definido | Prazo anterior D; novo prazo D+1 dia | Informar prazo posterior ao da etapa anterior | Salva e atualiza os próximos prazos | RF05, RF06 | RN06 | Positivo |
| CT10 | Prazo fora de ordem | Etapa anterior com prazo definido | Prazo anterior D; novo prazo D e D−1 dia (execuções separadas) | Informar prazo igual ou anterior ao da etapa anterior | Não salva e alerta a inconsistência | RF06 | RN06 | Negativo |
| CT11 | Calcular progresso | TCC com nove etapas | Concluir 3 de 9 etapas | Concluir 3 de 9 etapas | Progresso de 33% | RF18 | RN07 | Positivo |
| CT12 | Próximos prazos | Painel com prazo vencido | Prazo D−1 dia; outro prazo D+1 dia; D = data de execução | Abrir o painel com um prazo vencido | Lista por data, com "Atrasada" no vencido | RF17 | RN08 | Positivo |
| CT13 | Registrar orientação | Orientador vinculado | Data de execução; assunto Revisão da proposta | Informar data de hoje e assuntos | Salva no histórico, visível ao aluno | RF09, RF11 | RN09 | Positivo |
| CT14 | Orientação com data futura | Orientador vinculado | Data de execução + 1 dia; assunto Revisão | Informar a data de amanhã | Não salva | RF11 | RN09 | Negativo |
| CT15 | Aluno ausente | Orientação disponível | Registro de orientação existente; presença = ausente | Marcar que o aluno não compareceu | Registra a ausência e aparece no histórico | RF11, RF15 | RN09 | Positivo |
| CT16 | Entrega no prazo | Aluno vinculado; etapa aberta | Anexar PDF na etapa atual | Anexar PDF na etapa atual | Registra data, hora e versão 1 | RF07 | RN10, RN11 | Positivo |
| CT17 | Entrega sem material | Etapa aberta | Arquivo ausente; link vazio | Confirmar sem arquivo e sem link | Não registra e pede o material | RF07 | RN10 | Negativo |
| CT18 | Arquivo fora do limite | Etapa aberta | Enviar .exe, depois PDF de 25 MB e de 25 MB + 1 byte | Enviar .exe, depois PDF de 25 MB e de 25 MB + 1 byte | Aceita só o PDF de 25 MB | RF07 | RN10 | Misto |
| CT19 | Etapa que não é a atual | Etapa futura bloqueada | Etapa futura bloqueada; PDF de teste válido | Tentar entregar em etapa futura | Recusa a entrega | RF07 | RN11 | Negativo |
| CT20 | Limite do prazo | Prazo definido; relógio controlável | Entregar às 23:59:59 do prazo e às 00:00:00 do dia seguinte | Entregar às 23:59:59 do prazo e às 00:00:00 do dia seguinte | A segunda fica como "Fora do prazo" | RF07 | RN12 | Misto |
| CT21 | Nova versão | Reelaboração aberta; versão 1 existente | Versão 1 existente; PDF revisado distinto | Enviar outro arquivo depois de reelaboração | Cria a versão 2 e mantém a 1 | RF16 | RN13 | Positivo |
| CT22 | Aprovar etapa | Entrega aguardando avaliação | Orientador registra nota 8,0 | Orientador registra nota 8,0 | Conclui a etapa e atualiza o progresso | RF08, RF09 | RN14, RN16 | Positivo |
| CT23 | Limite da nota mínima | Dois cenários independentes de avaliação | Registrar 7,0 e, em outro caso, 6,9 | Registrar 7,0 e, em outro caso, 6,9 | 7,0 aprova; 6,9 vai para reelaboração | RF08 | RN16 | Misto |
| CT24 | Nota fora da escala | Avaliação aberta | Informar -0,1 e 10,1 | Informar -0,1 e 10,1 | Recusa as duas | RF08 | RN15 | Negativo |
| CT25 | Nota baixa sem observações | Avaliação aberta | Informar 6,5 sem observações | Informar 6,5 sem observações | Exige as observações | RF09 | RN17 | Negativo |
| CT26 | Reelaboração | Avaliação aberta | Registrar 6,5 em 04/11, com observações | Registrar 6,5 em 04/11, com observações | TCC "Em reelaboração" e novo prazo 11/11 | RF08 | RN18 | Positivo |
| CT27 | Média da banca | Banca com dois membros; proposta entregue | Membros registram 8,0 e 6,0 na Proposta | Membros registram 8,0 e 6,0 na Proposta | Média 7,0: aprova | RF08 | RN14, RN16 | Positivo |
| CT28 | Consultar avaliações | Aluno vinculado; avaliações existentes | Aluno A; avaliação registrada com nota, autor, data e observações | Aluno abre as avaliações do TCC | Mostra nota, observações, autor e data | RF20 | RN01 | Positivo |
| CT29 | Parecer apto | Documento final aprovado | Parecer Apto; justificativa Documento final aprovado | Orientador emite "Apto para defesa", com justificativa | Situação "Aguardando defesa" e agendamento liberado | RF12 | RN19, RN20 | Positivo |
| CT30 | Parecer inválido | Orientador vinculado | Parecer sem justificativa; em execução separada, documento final não aprovado | Emitir sem justificativa ou sem Documento final aprovado | Não registra | RF12 | RN19 | Negativo |
| CT31 | Parecer não apto | Orientador vinculado; parecer disponível | Parecer Não apto; justificativa Revisar conclusão | Orientador emite "Não apto" e descreve os ajustes | TCC volta para reelaboração | RF12 | RN18, RN20 | Negativo |
| CT32 | Compor banca | TCC cadastrado | TCC A; professor A presidente; professor B membro | Escolher presidente e membro logo após o cadastro | Banca registrada, sem exigir parecer | RF13 | RN21 | Positivo |
| CT33 | Banca incompleta | Coordenação autenticada | Confirmar com 1 avaliador ou sem presidente | Confirmar com 1 avaliador ou sem presidente | Não confirma | RF13 | RN21 | Negativo |
| CT34 | Substituir avaliador | Coordenação autenticada; banca confirmada; defesa futura | Membro B substituído por professor C; defesa futura | Coordenação confirma a substituição de um membro antes da defesa | Novo membro recebe acesso; anterior perde acesso; histórico preservado | RF13, RF34 | RN22 | Positivo |
| CT35 | Agendar/remarcar defesa | Parecer Apto; banca confirmada | Data com antecedência mínima de 7 dias; 14h; Sala Teste | Agendar e remarcar em execuções separadas como orientador vinculado e coordenação | Situação "Defesa agendada" e agenda atualizada em ambos os perfis | RF13, RF17, RF30 | RN23, RN20 | Positivo |
| CT36 | Agendamento inválido | Dois cenários de agendamento | Agendar sem parecer ou com 6 dias de antecedência | Agendar sem parecer ou com 6 dias de antecedência | Recusa | RF13, RF30 | RN23, RN20 | Negativo |
| CT37 | Conflito de agenda | Membro com defesa no horário | Professor A ocupado na data D às 14h; nova defesa no mesmo horário | Agendar quando um membro já tem defesa no horário | Recusa e cita o avaliador | RF13, RF30 | RN24 | Negativo |
| CT38 | Registrar defesa | Defesa agendada; data passada | Defesa agendada em D−1 dia; coordenador autenticado | Coordenação registra a realização depois da data | Situação "Defendido" | RF13, RF30, RF10 | RN25 | Positivo |
| CT39 | Avaliação final pendente | Defesa realizada; dois membros | Banca A e B; somente A registra nota 8,0 | Só um membro registra a nota | Segue "Defendido" e indica quem falta | RF14 | RN26 | Positivo |
| CT40 | Avaliador não designado | Avaliador sem vínculo; defesa realizada | Professor C não designado; TCC A defendido; nota 8,0 | Avaliador de fora tenta registrar a nota | O TCC não aparece e o registro é bloqueado | RF14, RF34 | RN01, RN26 | Negativo |
| CT41 | Resultado aprovado | Defesa realizada; dois membros | Membros registram 8,0 e 6,0 | Membros registram 8,0 e 6,0 | Média 7,0: "Aprovado" e TCC encerrado | RF08, RF14 | RN27 | Positivo |
| CT42 | Resultado reprovado | Defesa realizada; dois membros | Membros registram 6,5 e 7,4 | Membros registram 6,5 e 7,4 | Média 6,95: "Reprovado" | RF14 | RN27 | Negativo |
| CT43 | Painel do aluno | Aluno autenticado | Aluno A com TCC, etapas, prazos e histórico | Aluno entra no sistema | Mostra situação, progresso, prazos e históricos | RF10, RF15, RF16, RF17, RF18 | RN01 | Positivo |
| CT44 | Visão geral | Coordenação autenticada | Coordenação; dois TCCs com situações distintas | Coordenação abre o painel | Lista todos os TCCs, com situação, orientador, progresso e prazo | RF19 | RN01 | Positivo |
| CT45 | Corrigir situação | Orientador vinculado; situação anterior existente | Situação anterior válida; justificativa Correção de registro; depois situação Aprovado | Orientador volta à situação anterior com justificativa e tenta definir Aprovado | Aceita a primeira, recusa a segunda e registra no histórico | RF10 | RN28 | Misto |
| CT46 | Aviso de prazo | Rotina de avisos disponível | Rodar a rotina com prazos a 7 e a 1 dia, duas vezes | Rodar a rotina com prazos a 7 e a 1 dia, duas vezes | Avisa aluno e orientador uma única vez | RF21 | RN29 | Positivo |
| CT47 | Indicadores | TCCs em situações distintas | TCC A aprovado; TCC B atrasado; TCC C em andamento | Abrir a visão geral com TCCs em situações diferentes | Mostra totais, atrasos e taxa de aprovação | RF22 | RN30 | Positivo |
| CT48 | Filtros | TCCs com diferentes filtros | Orientador A; fase TC2; atraso = sim | Filtrar por orientador, fase e atraso | Lista só os que atendem aos três | RF23 | RN30 | Positivo |
| CT49 | Exportar relatório | Lista filtrada | Exportar a lista filtrada em CSV e PDF | Exportar a lista filtrada em CSV e PDF | Os arquivos têm as mesmas linhas da tela | RF24 | RN30 | Positivo |
| CT50 | Processo completo | Ambiente com usuários e dados fictícios | Aluno A, orientador A, banca A/B; documentos fictícios; uma reelaboração; notas finais válidas ≥ 7 | Do cadastro à avaliação final, com uma reelaboração | TCC termina "Aprovado", com progresso de 100% | RF01, RF02, RF03, RF04, RF05, RF06, RF07, RF08, RF09, RF10, RF11, RF12, RF13, RF14 | RN16, RN27, RN07 | Positivo |
| CT51 | Campo obrigatório ausente | Coordenação autenticada | Nome vazio; demais campos válidos | Salvar usuário | Não salvar e indicar campo | RF01 | RN02 | Negativo |
| CT52 | Modelo do período | Modelo de etapas cadastrado | Aluno e orientador válidos | Criar TCC e conferir etapas | Instanciar etapas padrão sem duplicidade | RF02, RF03, RF04, RF05, RF35 | RN04, RN35 | Positivo |
| CT53 | Alteração sem permissão | Orientador autenticado | Outro orientador ou composição de banca | Tentar confirmar alteração | Bloquear alteração; manter histórico | RF04, RF13, RF15, RF34 | RN05, RN22 | Negativo |
| CT54 | Entrega alheia | Aluno autenticado | TCC de terceiro; PDF válido | Tentar enviar | Bloquear | RF07, RF34 | RN11 | Negativo |
| CT55 | Avaliação de acompanhamento | Avaliador autenticado | Etapa de acompanhamento TC2; nota válida | Tentar avaliar | Bloquear, mesmo se consulta permitida | RF08, RF34 | RN14 | Negativo |
| CT56 | Limite de critério | Avaliação aberta | Máximo do critério + 0,1 | Tentar salvar | Recusar avaliação | RF08, RF14, RF20, RF32 | RN15, RN32 | Negativo |
| CT57 | Sugestão e confirmação | Aluno e orientador vinculados; coordenação autenticada | Professor elegível | Sugerir pelos dois perfis em cenários separados; confirmar como coordenação | Acesso concedido após confirmação | RF13, RF34 | RN21 | Positivo |
| CT58 | Confirmação indevida | Aluno ou orientador autenticado | Sugestão pendente | Tentar confirmar diretamente | Bloquear confirmação | RF13, RF34 | RN21 | Negativo |
| CT59 | Realização antecipada | Defesa agendada para o futuro | Data/hora anterior à defesa | Tentar registrar realização | Bloquear | RF10, RF30 | RN25 | Negativo |
| CT60 | Avaliação final indevida | Defesa não realizada ou avaliação já registrada | Nota válida | Tentar avaliar antes da defesa e repetir avaliação após registro | Bloquear | RF08, RF14, RF34 | RN26 | Negativo |
| CT61 | Aviso duplicado | Prazo vencido; rotina disponível | Mesmo evento e destinatário | Executar rotina duas vezes | Aviso único por evento e destinatário | RF21 | RN29 | Positivo |
| CT62 | Transição TC2 | Proposta e TCI pendentes | Notas suficientes em ambas | Aprovar e conferir histórico | Habilitar TC2 com dados/histórico preservados | RF05, RF10, RF31 | RN31 | Positivo |
| CT63 | Transição prematura | TCI não aprovado | Solicitação de avanço | Tentar avançar | Bloquear avanço | RF05, RF10, RF31 | RN31 | Negativo |
| CT64 | Rubrica válida | Dois avaliadores designados | Critérios dentro dos limites | Registrar notas e conferir soma e autoria | Nota individual igual à soma; preservar avaliação por autor | RF08, RF14, RF20, RF32 | RN32 | Positivo |
| CT65 | Tempo de avaliação | Entrega disponível ao avaliador | A=10h; B=12h | Concluir avaliação e conferir duração de 2h | Tempo decorrido B − A | RF08, RF14, RF33 | RN33 | Positivo |
| CT66 | Falha de agenda externa | Integração habilitada | Falha controlada do provedor | Tentar criar evento | Informar falha sem simular convite enviado | RF30 | RN34 | Negativo |

**Cobertura de desenho:** 28/66 exclusivamente negativos (42.42%). Execuções em [RESULTADOS_DE_TESTES.md](RESULTADOS_DE_TESTES.md).
