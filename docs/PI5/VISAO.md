# Documento de visão — Central do TCC

UNISC — Análise e Projeto de Sistemas — 2026/2 — PI5

Integrantes: Wilhelm Niemeyer Bock, Bruno Comassetto e Matheus Rocha Barreto.

Versão final da Parte 5 • 10/12/2026. Base: Documento de Visão da Parte 1, comentários do professor e especificação de requisitos revisada.

## 1. Problema e oportunidade
O processo de Trabalho de Conclusão de Curso envolve diferentes participantes, etapas, entregas, orientações e avaliações. A Central do TCC centraliza essas informações para facilitar o acompanhamento dos trabalhos e a organização de alunos, orientadores, coordenação e avaliadores.

## 2. Stakeholders e papéis
Aluno desenvolve o trabalho, entrega documentos e acompanha resultados; orientador acompanha, orienta, avalia suas etapas e emite parecer; coordenação administra cadastros, prazos e composição oficial da banca; avaliadores consultam e avaliam os trabalhos atribuídos. Aluno e orientador sugerem integrantes da banca, sem substituir a confirmação da coordenação.

## 3. Visão geral da solução
Sistema web para acompanhar TC1 e TC2 de forma contínua, com etapas padronizadas por período, entregas versionadas, avaliações individuais por critério e histórico. A defesa deve ser organizada em agenda comum, com integração externa de calendário e Meet prevista no sistema-alvo.

## 4. Principais funcionalidades
Cadastros e vínculos; calendário e etapas; orientações; entregas e reelaborações; avaliações e feedback; composição da banca; transição TC1–TC2; parecer de admissibilidade; agendamento e registro da defesa; avaliação final; acompanhamento de prazos, atrasos e tempo de avaliação; consultas e relatórios.

## 5. Restrições e premissas
Projeto acadêmico com protótipo funcional, não substituto de plataforma institucional. Cada trabalho tem aluno e orientador vinculados. As permissões devem considerar papel e vínculo. Rubricas, prazos e demais parâmetros estão em REGRAS_DE_NEGOCIO.md e são configuráveis pela coordenação. O protótipo é um site estático, com dados no navegador e links externos para Agenda e Meet; a arquitetura-alvo com servidor está em ARQUITETURA.md.

## 6. Escopo
O MVP prioriza o fluxo acadêmico, desde o cadastro até o encerramento, e a consulta do histórico. Biblioteca e bate-papo são complementos observados, sem formalização no backlog atual.

## 7. Fora do escopo
Integração com sistemas acadêmicos institucionais (exceto agenda externa prevista), aplicativo nativo, detecção automática de plágio, avaliação por IA, videoconferência própria e atividades alheias ao TCC.

## 8. Lista de requisitos priorizados
A lista abaixo resume os requisitos de [REQUISITOS.md](REQUISITOS.md). RF30–RF35 foram acrescentados na Parte 5, e o RF21 passou a Must Have após o feedback da Parte 1.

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

## 9. Fluxo principal
Coordenação cadastra o TCC e vincula participantes; aluno e orientador sugerem banca e coordenação confirma antes da avaliação da proposta. TC1 compreende proposta e TCI, com entregas, avaliações individuais e reelaborações quando necessárias. A aprovação permite transição ao TC2 preservando histórico. No TC2, o orientador acompanha desenvolvimento, testes e documento final, emite parecer e, se Apto, habilita agendamento da defesa. O encaminhamento de material à banca e a defesa antecedem a avaliação final. A média das avaliações finais determina o encerramento. A ordem detalhada entre encaminhamento e agendamento permanece para validação.

## 10. Considerações finais
A solução organiza o processo acadêmico e torna visíveis responsabilidades, prazos e resultados. O relatório de testes registra os resultados manuais informados, sem presumir cobertura integral. A documentação de arquitetura distingue solução-alvo e implementação inspecionada.
