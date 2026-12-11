# Documento de Arquitetura — Sistema de Gestão de TCC

**Projeto Integrador — Análise e Projeto de Sistemas — UNISC — 2026/2**  
**Integrantes:** Wilhelm Niemeyer Bock, Bruno Comassetto e Matheus Rocha Barreto.

**Versão final da Parte 5 — 10/12/2026.** As seções 1–9 descrevem a arquitetura-alvo; a seção 10 descreve a implementação do protótipo.

## 1. Visão geral
O Sistema de Gestão de Trabalho de Conclusão de Curso centraliza TC1 e TC2, usuários, vínculos, etapas e prazos padronizados, orientações, entregas versionadas, avaliações por critérios, admissibilidade, banca, defesa e histórico acadêmico. A revisão considera RF01–RF35 e UC01–UC15 da [especificação revisada](REQUISITOS.md).

A banca é composta no início: aluno e orientador sugerem membros, coordenação confirma. O parecer Apto libera o agendamento, não a composição da banca. A transição TC1 → TC2 preserva os dados e vínculos. A documentação da PI 4 é a referência para o modelo de classes aprovado; não se substitui esse modelo pelo diagrama de classes antigo da PI 3.

## 2. Padrão arquitetural
Preserva-se o **monolito modular em três camadas**: apresentação web, serviços de aplicação/domínio e persistência. Um backend único organiza módulos coesos, expõe operações HTTP/JSON e centraliza autorização, regras e transações. Serviços externos são acessados por adaptadores, sem introduzir microserviços. Ver [ADR-001](arquitetura/ADR-001-arquitetura-em-camadas.md) e [ADR-002](arquitetura/ADR-002-acesso-e-rastreabilidade.md).

## 3. Stack tecnológica e justificativa
| Elemento | Tecnologia-alvo | Justificativa e limite |
| --- | --- | --- |
| Apresentação | HTML, CSS, JavaScript | Aproveita o protótipo original, reduz aprendizagem e dependências; componentes de interface organizados por perfil. |
| Aplicação | Node.js (versão LTS suportada a fixar) + Express | Mantém JavaScript entre frontend e backend; facilita uma API modular e middleware de autorização. Não implica que exista backend no protótipo. |
| Contrato | REST/JSON sobre HTTPS | Separa UI e lógica; operações verificáveis por testes HTTP. Upload de arquivo por multipart/form-data ou URL temporária autorizada. |
| Persistência | PostgreSQL + driver pg + migrações SQL versionadas | Preserva escolha PI 3; transações, chaves estrangeiras, restrições e consultas relacionais. |
| Autenticação | Sessão de servidor, cookie HttpOnly/Secure/SameSite, bcrypt para hash de senhas | Evita armazenar senha em texto puro; protege sessão; autorização por papel e vínculo em cada operação; proteção CSRF em operações de alteração. |
| Arquivos | Armazenamento de objetos privado compatível com S3 | Guarda versões sem inflar banco; metadados no PostgreSQL e acesso temporário autorizado. |
| Agenda externa | Adaptador Google Calendar API, evento com conferência Meet quando disponível | Isola dependência externa; requer autorização OAuth, calendário e permissões válidas. Falhas não são tratadas como convite enviado. |
| Avisos | Tarefa agendada em Node.js + registro de eventos no banco | Permite verificação periódica de prazos e deduplicação persistente. |
| Relatórios | Consultas SQL, exportador CSV e gerador PDF no backend | Usa mesmos filtros e permissões da consulta de origem. Bibliotecas específicas a escolher. |
| Testes | Vitest, Playwright e roteiro de aceitação manual | Preserva ferramentas previstas na PI 4; cobre domínio, API e fluxos de interface. |
| Versionamento/modelagem | Git, GitHub, Markdown e PlantUML | Preserva organização elogiada pelo professor; fontes dos diagramas rastreáveis. |
| Implantação-alvo | Frontend estático HTTPS (Vercel), servidor Node.js em contêiner ou PaaS, PostgreSQL e armazenamento privado | Separa publicação estática da API persistente. Provedores definitivos, versões e custos ainda não definidos. |

Ver [ADR-003 — Stack tecnológica](arquitetura/ADR-003-stack-tecnologica.md). Não se afirma que dependências acima estejam instaladas ou que integrações externas já operem.

## 4. Diagrama de componentes
Fonte editável: [05_componentes_UML.puml](diagramas/05_componentes_UML.puml). A revisão representa interfaces fornecidas por círculos (lollipop) conectados ao componente provedor; consumidores têm dependências UML de uso para a interface. Não são apenas nomes escritos sobre setas entre módulos.

| Interface | Provedor | Consumidor / responsabilidade |
| --- | --- | --- |
| IAPI | API HTTP | Interface Web: comandos e consultas HTTP |
| IAutorizacao | Autenticação e autorização | API e módulos: identidade, papel, vínculo e sessão |
| IUsuarios | Gestão de usuários | API: cadastro/consulta de participantes |
| ITCC | Gestão de TCC e etapas | API, avaliações e bancas: situação, etapas, transição, prazos |
| IEntregas | Entregas e versões | API e avaliações: material e versão avaliável |
| IAvaliacoes | Orientações e avaliações | API e bancas: registros, resultados, parecer de admissibilidade |
| IBancas | Bancas e defesa | API e avaliações: membros autorizados, defesa e realização |
| IAvisos | Avisos de prazo | API e rotina agendada: gerar, consultar e marcar lidos |
| IRelatorios | Consultas e relatórios | API: indicadores e exportação |
| IRepositorio | Persistência | Módulos: transações, consultas e registros autorizados |
| IArquivos | Adaptador de arquivos | Entregas: salvar/recuperar versões privadas |
| IAgenda | Adaptador de agenda | Bancas e defesa: disponibilidade e evento externo |

Todos os módulos operam no mesmo backend. As dependências cruzadas são resolvidas na camada de aplicação; serviços não chamam uns aos outros de forma circular (por exemplo, avaliação recebe os dados da banca via orquestração da API/aplicação). Os contratos indicam responsabilidades, não assinaturas de código já implementadas.

## 5. Diagrama de implantação
Fonte editável: [06_implantacao_UML.puml](diagramas/06_implantacao_UML.puml). Representa navegador, frontend estático, ambiente Node.js/Express, PostgreSQL, armazenamento de objetos, tarefa agendada e API externa de agenda; artefatos e tecnologias são identificados nos respectivos nós. Banco e armazenamento privados não são acessados diretamente pelo navegador, salvo URL temporária autorizada para arquivo.

### Protótipo de demonstração versus sistema-alvo
| Aspecto | Protótipo observado | Arquitetura-alvo |
| --- | --- | --- |
| Publicação | URL informada: https://central-do-tcc.vercel.app/ | Frontend HTTPS; backend separado |
| Interface | Capturas dos quatro perfis confirmam telas navegáveis visualmente | Interface com os fluxos e estados especificados |
| Código | HTML/CSS/JavaScript puro, sem framework ou build, conforme desenvolvedor | HTML/CSS/JS + Node/Express |
| Dados e segurança | localStorage para dados; IndexedDB para arquivos; login simulado; sem backend ou sincronização | PostgreSQL, sessão e autorização no servidor |
| Agenda | Google Agenda via URL TEMPLATE; Meet por link manual, sem API | Calendar API/Meet via adaptador |

O protótipo cobre a camada de apresentação e as regras de domínio; autenticação no servidor, banco compartilhado e integração por API ficam para a arquitetura-alvo.

## 6. Organização lógica
Fonte editável: [07_pacotes_UML.puml](diagramas/07_pacotes_UML.puml). Mantém os pacotes originais e acrescenta `defesa`, `notificacoes`, `relatorios`, `integracoes` e `aplicacao`. A apresentação consome contratos da aplicação; a aplicação orquestra domínio, autorização e adaptadores; persistência não depende de apresentação. O código de domínio não depende de detalhes de fornecedor externo.

## 7. Atributos de qualidade: métricas e verificação
Cada atributo de qualidade (ISO/IEC 25010) tem uma meta mensurável e uma forma de verificação. Os IDs RNF01–RNF06 entram na matriz de rastreabilidade.

| ID / atributo | Meta mensurável | Tratamento arquitetural | Verificação / evidência |
| --- | --- | --- | --- |
| RNF01 Segurança | 100% dos cenários negativos da matriz papel × vínculo negados; nenhum arquivo privado acessível sem autorização; 100% das conexões públicas em HTTPS | Middleware, sessão segura, autorização no servidor, arquivos privados | Vitest/HTTP e Playwright: testar 4 perfis, vínculos próprios e alheios, sessão ausente, revogação e URL de arquivo; registrar resposta 401/403 ou redirecionamento de UI e logs sem segredos. CT01, CT02, CT40. |
| RNF02 Integridade | Zero gravações parciais em cenários de falha de transação; 100% dos casos de limites de nota, prazo e vínculo aprovados | Chaves estrangeiras, unicidade, validação de domínio, transações | Testes de integração com PostgreSQL de homologação; provocar erro durante transição/avaliação e conferir rollback; CT06, CT10, CT18, CT23, CT24, CT27, CT41, CT42. |
| RNF03 Rastreabilidade | 100% das operações auditáveis selecionadas (entrega, avaliação, orientação, banca, parecer e situação) registram autor, data/hora e referência ao registro; zero perda de versões anteriores nos testes | Histórico versionado, log de eventos e vínculo com entidade | Comparar registros antes/depois de reenvio, substituição e mudança de situação; CT08, CT21, CT34, CT45 e casos adicionais de transição. |
| RNF04 Manutenibilidade | Zero ciclos de dependência entre camadas; cobertura de linhas ≥80% nos módulos de regras de domínio implementados no sistema-alvo | Contratos de serviço, regras centralizadas e módulos independentes | Revisão de imports e relatório de dependências; Vitest coverage nos módulos de domínio, excluindo apenas artefatos gerados e configuração justificada. Registrar escopo e relatório. |
| RNF05 Disponibilidade/recuperação | RPO ≤24 h e RTO ≤4 h no ambiente-alvo; 100% dos dados do conjunto de recuperação conferidos | Backup diário de banco e arquivos, processo documentado de restauração | Simular restauração em ambiente isolado; medir tempo de recuperação e idade do último backup; comparar registros, vínculos e checksums de arquivos. Não aplicável ao protótipo sem infraestrutura de backup. |
| RNF06 Usabilidade | ≥90% de sucesso sem auxílio nas tarefas principais avaliadas (mínimo de 4 participantes, um por perfil, 10 tentativas distribuídas); 100% das interfaces catalogadas com estados carregando, vazio, erro e sem permissão quando aplicáveis | Navegação por papel, feedback de ação e validação acessível | Roteiro manual: cadastro/vínculo, entrega, orientação, avaliação e agendamento; registrar tentativas, erros, duração e estados; Playwright para fluxos representados. |

As metas são verificadas na homologação da arquitetura-alvo. No protótipo, os cenários de permissão (RNF01) e de limites de nota (RNF02) já foram verificados pelos testes automatizados E40, E41, E43 e E44.

## 8. Rastreabilidade UC → módulo → RF
| UC | RF (especificação revisada) | Módulo principal / suporte |
| --- | --- | --- |
| UC01 | RF01, RF34 | Usuários / autorização |
| UC02 | RF02, RF03, RF04, RF35 | TCC / usuários / etapas |
| UC03 | RF05, RF06, RF17, RF35 | TCC e etapas / avisos |
| UC04 | RF09, RF11, RF15 | Orientações / persistência |
| UC05 | RF07, RF16 | Entregas / arquivos |
| UC06 | RF08, RF09, RF20, RF32, RF33 | Avaliações / entregas / TCC / bancas |
| UC07 | RF12 | Orientações e avaliações / TCC |
| UC08 | RF13 | Bancas / usuários / autorização |
| UC09 | RF08, RF14, RF20, RF32, RF33 | Avaliações / bancas / TCC |
| UC10 | RF10, RF15, RF16, RF17, RF18, RF19, RF20 | TCC / consultas / autorização |
| UC11 | RF13, RF17, RF30 | Bancas e defesa / adaptador de agenda |
| UC12 | RF21 | Avisos / rotina agendada |
| UC13 | RF19, RF22, RF23, RF24, RF33 | Relatórios / persistência |
| UC14 | RF05, RF10, RF31 | TCC e etapas / transação |
| UC15 | RF34 | Autenticação e autorização |

RF34 é transversal a todos os UCs com acesso autenticado; RF25–RF29 delimitam o que está fora do escopo e não recebem módulos de implementação. Bate-papo e biblioteca são funções complementares do protótipo, disponíveis aos quatro perfis.

## 9. Decisões arquiteturais (ADRs)
- [ADR-001 — Arquitetura em camadas](arquitetura/ADR-001-arquitetura-em-camadas.md)
- [ADR-002 — Controle de acesso e rastreabilidade](arquitetura/ADR-002-acesso-e-rastreabilidade.md)
- [ADR-003 — Stack tecnológica e implantação](arquitetura/ADR-003-stack-tecnologica.md)

## 10. Implementação do protótipo
Site estático na Vercel, em HTML, CSS e JavaScript, sem etapa de build. O login é simulado no navegador; os dados ficam em localStorage e os arquivos em IndexedDB, no mesmo navegador. Google Agenda e Meet são abertos por link. As regras de negócio e as permissões estão implementadas no JavaScript e foram verificadas pelos testes automatizados de 10/12 ([resultados](RESULTADOS_DE_TESTES.md)). [Implantação do protótipo](diagramas/09_implantacao_prototipo.puml).

![Implantação real do protótipo](diagramas/09_implantacao_prototipo.svg)

Os diagramas 05–08 representam o sistema-alvo; o diagrama 09 representa a implementação estática.
