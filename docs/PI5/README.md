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
Fontes PlantUML em [`diagramas/`](diagramas/). Os links "UML" abrem a renderização oficial no servidor do PlantUML; as imagens SVG ao lado são versões simplificadas para leitura rápida no GitHub.

| Diagrama | UML (PlantUML) | Fonte | Imagem |
|---|---|---|---|
| Casos de uso | [abrir](https://www.plantuml.com/plantuml/svg/NPHBRjim48RtFCKWgtQH8FGZSNQHXQ3eoa2T760gZXK24YcGL52aAD13z0915pr0Z-2Rz2GTYQHXPgKX-Srm7hzuxmEwCFQT23fq13MPuB03PU6nhk7Vpr_GeBSU5C7ehUZe421OSBfz3g2qeoPeQmGsmJgekj5OG0zLsjWvpG5HiScxkxHRM-iK6MnmXkli_OATpkmsRLxijG_K8tnmDcZ39pW6sn_VWkR4FbvCx5vCQQ1fkO0Jpmb_8X-El-raSZ4Ny5sCdjYBgQVwMaAD2ZsNwxYqyVZcj9t3FSc2MvnnKqy8NhHfnWvTf1S5lUHR7Pb6Cqq11oO81eUlraTyMU0h-4AjZi5jRDRn3-SSsLN1hi_OQKpKOiJM1NQJ6laEkYcWMtZeTT0E1kJUaPjwXAhNtkklkjCA5KMtsy9j0_kn9ST-18qr1-rwlkShcYRTiYdmkxECSKvgBWuEFCWkEjoTEyXhg1hR3sYUOxFJFAuBI4BLab5JWU1EyHKToASiP351kU2Ew2JYUHI9AYOdb_3PA1OL2v3y7Bh3SFpBgaYJayNev0eU7Hglmvogd3g9R2mINCnEhg4Q0y-3uoVPoBNu8Mgul9pq5hyBiPk_oxHUflLALFDtdTOtOfk-SNsRpZTflKd-cyJTfNFkuouRTJQsxuvoCcpiex78xZa_DXAppCmg7wtoKKvQvgpPgBEnpOQnWT9ZOWzpvabLKIW3pu255f-BUKkW2JmUXOMWU3auErX-pQu4QmEckE-3SqKFttHBKQyd_R8ldNw3QWZsIjJdDvuqnWRV-1ftpwwvPsjwGVy3) | [.puml](diagramas/08_casos_de_uso_revisado.puml) | [SVG](diagramas/08_casos_de_uso_revisado_visao.svg) |
| Componentes (arquitetura-alvo) | [abrir](https://www.plantuml.com/plantuml/svg/VLRDZXD93BxtKrWv3OSCqkvjWOYPBCi6yJDBPiJPwNP23PrsKrKTyIEaVGXU0750GkA4U8Ay2K-2NQvE9b6BKxhihrpszxbSkHyY-jYjwoAwM1ES-TUTYnGxZsEiDmm___y89QzRRgY958gQbX4YWtUhbn4gvwcCZfiYl79DYnxNU_GylfM84lkF0il87aPdTTSmt8PdteaVAx7TXYcphwZ1xPVjPtMUOrFY2330LI1VxCB1Q2OP-2MM12zeaH3oMxHOli8LmUXSFgYfKifhRhXsakUQgwv63q-vejFh8F4Vl6azXJ22zmN0ZUXd5pFuz_BoGY1dRUrAIoWT8wuZR1VbjyS00NPIe7jtSqyNNnvkUaWXAheIKaAt_UGTXrsTuH1xEPrAL8hOec74S8Xuq4HFA_4GR6JxzWSPKEo7m4osP2OGJNM3jSjBotI3XpkI0WgjQ4d1j13R4GKR5xWFu8xIVqurnkttNOMoFW9mT0s2wDPKMDaHZtXn2BgGkfnmzhKf7UOuBH-bKM5hdIIqedRl9f_vZwlfTzXqjEMVFWLxSakQJCHErfcfRhOiRucSVQPkSbw53dULpdenaqjKCwl9bsozSEOmkUoG94p9MPQPwP9SfeYPJOcyOwV1B8kGx8b-tkTaz6TNoy4bP-zBb5gyc_pDCe7csRELluiFHOKH5nZawbrmY2jFy_yU9yZVvqLPSrT9yoskANA0rhkDC1_WPFvdaaJQuzk6wbi9FvTyH8z-qqFcbKoEATPwaCw89qGn8SrLACam7azq0C1VwThE2xt0ux7fflhOGeLAcgIbgQEtIrUgYWYGlbK8OTms2VD2S_fMkfNRx12IXSsqK5QLlRmG6fMnj4hK6K-spoZJR4zF9ob5IVlktIxGP98IDxDcFM2t_0SSMiY0MMiQ2Y_b3PYrqa6q6pnJoz-RvT8EmxMKZ1UAzWwhPSYZnGpPjPeXkvOpPDTwXl5k-62jwBS79rq73iWAtuoKsc4YDq2iSXsaToyVp_l6cFITlk_PlaSckRLxZxwIgNSRZWGBZf7NmCly53sJYoglYSV3XqT6jemMhxDRXmoijz_bzUDmAbkcss--r0NS0zS_f06Mx1igNONXZe0gQYKV6xW197v9rpAUTKyNqijLiaIMuI8nzQtLx8hxygL_8Nu1) | [.puml](diagramas/05_componentes_UML.puml) | [SVG](diagramas/05_componentes_UML_visao.svg) |
| Implantação (arquitetura-alvo) | [abrir](https://www.plantuml.com/plantuml/svg/VLJ1RjD04BtxAqOvjK8f5Js1KDMGbfOgRKmSmONBn9wcszexPdTi2gWI7y4FL1oGa7hg9_XF-19cxIGDBUBYs9cPzsRUlDqzB-YaAl98ZEG40_UnCa9IEUnZNZFy_lOTJ57cQ0MRdyqFZd8w4n06P-Rd0fbnb8fX6_bBOqjqM43AHScMh2JoMJ4L_LbaEIFexHjViZTY53bZg7pLt3Z3FNZvCgFQfBIx2-XXc1kjXgyHG5TtYZNDCMC7xsaMikcAqYhG7jZQEBQ5vdUrhnn_ykIYwmNb4VkICfnJ0UIbkH6J8XnDft7omMwy8vTIlXaGjQOcrs4eYPPr3QWyvWnJWTvhvH6ocLQVZE0f39D4dyT9BvIqmHLfec0cjAiVMEPAsMgdZAccDR-C9GTSGOoOF68VbEMAVJ6-FhSkF8ocWV7WgdJa_Vzbc5HMJ44joFeGW_WDJ0wIAJo1ehdBgfnzQ3BZehcrOHD1Gaml7vHDM8p5TfpQUFPjtZ7F7g9dM4gxfo7cAXKwxVU4IDhyDggh0RZ-frAPLdeedQdrvQ4g-_ShoL1mXbwhO_rhxYXvEse9uaF5JNEkCct55VY5B0P9EA3px8Ba7bztaUoqLaLfRklM1GenrgnKZSjEBRF4EcIUgv5NCmKHr-Rgmj72UT3lhmpqedFQUcYvc4MeTT3uL7-AAXUZ1qYYPOfcnuUQgEDfV3gCGxim7IMmKSutrzF-wdh5kj0x92mck2ST3oevrnq8mOn559VFbivJYH_T0nk3_Kb_UtjdSqkZOnMHfRdJVXbGAioxiwLsrGi1vte986m_tuh2QGaSqPw-XLlc3m00) | [.puml](diagramas/06_implantacao_UML.puml) | [SVG](diagramas/06_implantacao_UML_visao.svg) |
| Pacotes | [abrir](https://www.plantuml.com/plantuml/svg/PPDHQiCm38RVSmhJ0-G8escNGM6aeMkxPzNLWbbc1zlP7iPWXzW9Tv99oUm8-X3uy2VqMp9PXmW-Zczz4KtiKRMWNSIWVhz_rCMNepL1bnrIbOjQ5mFeL-XGhMxTIdqMAliFlAmK1FLSRyGf3BtHeC5DhcfRwSQ8DafzEWezXX6ySM5IfwUJK5CudHwtMt6A4GQOo-jZ9OMD7hka6XdYl25BAy3PxWyxUSDtwCqYgxFiUW6h_tjkgaQ8AxvWW4dSrmz2M1VD2y-R6ZPxUHUFFKINHpxKZq8Ew8C9j31jvjPjVH3Qs8YTNphlQCglWjv2bUNTj7VwPgOb9-Qj9kPT9kRrPMwMUjvExdDUQdZ-n3noOfulCOz3sHFptIaxCsLdfko5cwMUiZDJTcRApapPcIaxCsNVzEGDfNhcDTeh_nL_) | [.puml](diagramas/07_pacotes_UML.puml) | [SVG](diagramas/07_pacotes_UML_visao.svg) |
| Implantação do protótipo | [abrir](https://www.plantuml.com/plantuml/svg/LL71IiD04BtlLpnoKh1wxq6AYZIb1Y6bzsbsMXUJdRWxAQBuCSM37-0dvCVSH8iAop3CU_DcvkqiAWNjcjf0dTQCl6bhyahzH_yki88sYFQVwbeny68PsPf3nJLE7YIsR6d73JXgVr1NqMa6YbZZrI3fkYrLYco-kblY0jTbcUA2zbHMmRKwKcyDtex2Dows4fsw_JYvYrr_24woGUsRKT2UTsGbZBt5_p6vLmufvJC4teL4ODIoSnxHDLsTsiQkXO4bfGt595XBHNMf4j8P8xhyY-RUyZFRcwiHoWqMc4mkiSGqaQp4Oo5F1GfFNLeyZlUaLoGa6J75VBMwBuS3bB4HLMaWMnG6PJ9kGzKZUmlfqfA-2kBTou_tx3KmxAydyTnWu0vA1hEK3l_s1G00) | [.puml](diagramas/09_implantacao_prototipo.puml) | [SVG](diagramas/09_implantacao_prototipo.svg) |
| Componentes do protótipo | — | — | [SVG](diagramas/10_componentes_prototipo.svg) |
| Classes (Parte 4) | — | — | [PNG](diagramas/02_classes_PI4.png) |

## Protótipo × arquitetura-alvo
O protótipo é um site estático (HTML, CSS e JavaScript, publicado na Vercel) que demonstra o fluxo completo pelos quatro perfis, com dados no navegador. A arquitetura-alvo (Node.js/Express, PostgreSQL e armazenamento de arquivos privado) está definida no [ADR-003](arquitetura/ADR-003-stack-tecnologica.md). Testes automatizados de interface: [`testes/e2e`](../../testes/e2e/).
