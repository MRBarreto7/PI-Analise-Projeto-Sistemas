# Plano de testes — Central do TCC
UNISC · Análise e Projeto de Sistemas · 2026/2
Wilhelm Niemeyer Bock, Bruno Comassetto e Matheus Rocha Barreto

## Objetivo e escopo
Verificar os requisitos do MVP e as regras de negócio: RF01–RF24 da PI4 e os requisitos acrescentados na PI5 (RF30–RF35). RF25–RF29 estão fora do escopo. Os testes do protótipo verificam o fluxo e as regras; os testes de segurança, integridade e recuperação de servidor pertencem à arquitetura-alvo.

## Estratégia
| Nível | Objeto | Técnica/ferramenta | Situação |
|---|---|---|---|
| Unidade | Notas, médias, progresso, prazos | Vitest | Planejado para a arquitetura-alvo |
| Integração | API, banco e permissões | Vitest | Planejado para a arquitetura-alvo |
| Sistema | Fluxos por perfil, permissões e regras | Playwright | 12 cenários automatizados (E35–E46), todos aprovados |
| Aceitação | Fluxo do cadastro ao encerramento, pelos quatro perfis | Roteiro manual | 34 cenários executados (E01–E34) |

## Ambiente e responsáveis
Protótipo publicado em central-do-tcc.vercel.app e cópia local da branch `prototipo-site` para os testes automatizados, sempre com os dados fictícios de exemplo restaurados antes de cada execução. Na arquitetura-alvo, homologação com banco separado.

| Responsável | Atividades |
|---|---|
| Wilhelm Niemeyer Bock | Execução manual do roteiro de aceitação e registro dos resultados |
| Bruno Comassetto | Correção de defeitos e manutenção dos testes automatizados (Playwright) |
| Matheus Rocha Barreto | Catálogo de casos de teste, rastreabilidade e critérios de cobertura |
| Grupo | Revisão dos resultados e aceite final |

## Critérios de cobertura e aprovação
- Cada RF Must Have deve possuir ao menos um caso vinculado e aprovado; medir RF Must aprovados / RF Must totais.
- Cada RN deve possuir ao menos um caso vinculado; medir RN cobertas / RN totais.
- Pelo menos 40% do catálogo deve ser exclusivamente negativo; casos mistos ficam fora do numerador.
- Cobrir quatro perfis, permissões por vínculo, limites de notas, prazos, transições e persistência.
- Registrar pré-condições, entradas, resultado esperado, obtido, executor, versão e evidência por execução.
- Critério de aprovação: nenhum defeito crítico aberto e todos os RF Must Have com caso aprovado.

## Defeitos e regressão
Cada defeito é registrado com caso, passos, dados, resultado esperado e obtido, versão e evidência, em issues do GitHub. Depois da correção, o caso é retestado e a nova execução é acrescentada aos resultados, sem apagar a anterior. Os defeitos DEF01–DEF06 seguiram esse ciclo ([defeitos](DEFEITOS_CONHECIDOS.md)).

## Cobertura atual
- 66 casos especificados; 28 exclusivamente negativos (42,42%).
- Todos os RF no escopo têm ao menos um caso associado ([rastreabilidade](RASTREABILIDADE.md)).
- 46 execuções registradas: 45 aprovadas e 1 não executada (compartilhamento entre computadores, limitação do protótipo sem servidor).
