# Central do TCC — Gestão de Trabalho de Conclusão de Curso
UNISC · Análise e Projeto de Sistemas · 2026/2 · Projeto Integrador, Parte 5 (G3)

Wilhelm Niemeyer Bock, Bruno Comassetto e Matheus Rocha Barreto.

**Protótipo:** https://central-do-tcc.vercel.app/ (contas de teste no [README do site](../../site/README.md)).

## Documentação
| Documento | Conteúdo |
|---|---|
| [Visão](VISAO.md) | Problema, atores, escopo e fora do escopo |
| [Requisitos](REQUISITOS.md) | RF priorizados (MoSCoW), Product Backlog com story points, histórias com critérios de aceitação e casos de uso UC01–UC15 |
| [Regras de negócio](REGRAS_DE_NEGOCIO.md) | RN01–RN35 com tipo, origem, RF, UC e casos de teste |
| [Arquitetura](ARQUITETURA.md) | Monolito modular em camadas, diagramas UML, RNFs com métricas e verificação |
| [ADRs](arquitetura/) | ADR-001 camadas · ADR-002 acesso e rastreabilidade · ADR-003 stack |
| [Interfaces](INTERFACES.md) | 22 telas: campos, ações, navegação, estados e catálogo de mensagens |
| [Permissões e navegação](PERMISSOES_E_NAVEGACAO.md) | Matriz perfil × operação |
| [Plano de testes](PLANO_DE_TESTES.md) | Estratégia, responsáveis e critérios de cobertura |
| [Casos de teste](CASOS_DE_TESTE.md) | CT01–CT66, com pré-condições e dados de entrada |
| [Resultados de testes](RESULTADOS_DE_TESTES.md) | Execução manual (E01–E34) e retestes automatizados (E35–E46) |
| [Defeitos conhecidos](DEFEITOS_CONHECIDOS.md) | Defeitos corrigidos e limitações do protótipo |
| [Rastreabilidade](RASTREABILIDADE.md) | RF → UC → US → RN → UI → CT |

## Diagramas
Fontes PlantUML em [`diagramas/`](diagramas/): [componentes](diagramas/05_componentes_UML_visao.svg), [implantação](diagramas/06_implantacao_UML_visao.svg), [pacotes](diagramas/07_pacotes_UML_visao.svg) e [casos de uso](diagramas/08_casos_de_uso_revisado_visao.svg) da arquitetura-alvo; [componentes](diagramas/10_componentes_prototipo.svg) e [implantação](diagramas/09_implantacao_prototipo.svg) do protótipo. [Diagrama de classes](diagramas/02_classes_PI4.png) da Parte 4.

## Protótipo × arquitetura-alvo
O protótipo é um site estático (HTML, CSS e JavaScript, publicado na Vercel) que demonstra o fluxo completo pelos quatro perfis, com dados no navegador. A arquitetura-alvo (Node.js/Express, PostgreSQL e armazenamento de arquivos privado) está definida no [ADR-003](arquitetura/ADR-003-stack-tecnologica.md). Testes automatizados de interface: [`testes/e2e`](../../testes/e2e/).
