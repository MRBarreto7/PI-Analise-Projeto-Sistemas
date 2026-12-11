# Relatório de execução manual — PI5
E01–E34: execução manual relatada por Wilhelm Niemeyer Bock. E35–E46: retestes automatizados de 10/12/2026, com evidência por cenário. Os IDs E identificam execuções; o CT relacionado indica o caso do catálogo.

| ID | Cenário | Resultado informado | Status | CT relacionado |
|---|---|---|---|---|
| E01 | Cadastrar aluno | Cadastro realizado | Aprovado conforme relato | CT03 |
| E02 | Cadastro duplicado | Bloqueado | Aprovado conforme relato | CT04 |
| E03 | Cadastrar TCC | Criado | Aprovado conforme relato | CT05 |
| E04 | Vincular orientador | Vínculo visível | Aprovado conforme relato | CT05 |
| E05 | Sugestão aluno | Disponível à coordenação | Aprovado conforme relato | CT57 |
| E06 | Sugestão orientador | Disponível à coordenação | Aprovado conforme relato | CT57 |
| E07 | Confirmar banca | Composição atualizada | Aprovado conforme relato | CT32/57 |
| E08 | Enviar documento | Entrega registrada | Aprovado conforme relato | CT16 |
| E09 | Consultar documento | Disponível | Aprovado conforme relato | A conferir |
| E10 | Avaliar critérios | Nota calculada | Aprovado conforme relato | CT64 |
| E11 | Dois avaliadores | Avaliações preservadas | Aprovado conforme relato | CT64/27 |
| E12 | Média inferior a 7 | Reelaboração | Aprovado conforme relato | CT23/26 |
| E13 | Reenviar | Nova versão | Aprovado conforme relato | CT21 |
| E14 | Versão anterior | Histórico preservado | Aprovado conforme relato | CT21 |
| E15 | Aprovar Proposta e TCI | TC2 liberado | Aprovado conforme relato | CT62 |
| E16 | Orientação | Histórico disponível | Aprovado conforme relato | CT13 |
| E17 | Não apto | Agendamento bloqueado | Aprovado conforme relato | CT31/36 |
| E18 | Apto | Agendamento liberado | Aprovado conforme relato | CT29 |
| E19 | Agendar defesa | Disponível nas agendas | Aprovado conforme relato | CT35 |
| E20 | Avaliar antes da defesa | Bloqueado | Aprovado conforme relato | CT60 |
| E21 | Registrar defesa | Situação atualizada | Aprovado conforme relato | CT38 |
| E22 | Avaliações finais | Média calculada | Aprovado conforme relato | CT41 |
| E23 | TCC encerrado | Histórico preservado | Aprovado conforme relato | CT50 |
| E24 | Recarregar página | Dados preservados | Aprovado conforme relato | A conferir |
| E25 | Aluno acessar TCC alheio | Não consegue | Aprovado conforme relato | RN01 |
| E26 | Avaliador sem vínculo | Usuário geral; restrição não implementada | Não implementado | CT40 |
| E27 | Sugestão duplicada | Não é possível | Aprovado conforme relato | RN21 |
| E28 | Média 7,00 | Aprovada | Aprovado conforme relato | CT23 |
| E29 | Nota acima do máximo | Total 10,7 | Reprovado | CT56 |
| E30 | Critérios incompletos | Não é possível salvar | Aprovado conforme relato | RN32 |
| E31 | Formato inválido | Não é possível enviar | Aprovado conforme relato | CT18 |
| E32 | Banca incompleta | Não é possível confirmar | Aprovado conforme relato | CT33 |
| E33 | Novo login após envio | Documento salvo | Aprovado conforme relato | A conferir |
| E34 | Outro navegador | Não testado | Não executado | A conferir |

## Síntese da execução manual (E01–E34)
34 cenários registrados: 31 aprovados conforme relato, 1 reprovado, 1 não implementado e 1 não executado. Entre 32 cenários com resultado de execução, 31/32 = 96,88%. Não representa cobertura integral nem aprovação do sistema.

## Retestes automatizados — 10/12/2026
Versão testada: branch `prototipo-site`, commit `784f226` ("Corrige defesa, rubrica e senha conforme a revisão do PI5"). O site publicado em central-do-tcc.vercel.app foi conferido e contém as mesmas correções.
Execução: script Playwright em Chrome headless ([`testes/e2e/retestes_pi5.py`](../../testes/e2e/retestes_pi5.py)), com os dados de exemplo restaurados antes de cada bloco. As capturas estão em [`evidencias/retestes-2026-12-10`](evidencias/retestes-2026-12-10/).

| ID | CT / DEF | Cenário | Esperado | Obtido | Status | Evidência |
|---|---|---|---|---|---|---|
| E35 | DEF03 | Abrir "Esqueci minha senha" no login | Formulário de recuperação | Formulário aberto | Aprovado | [captura](evidencias/retestes-2026-12-10/DEF03_recuperar_senha.png) |
| E36 | DEF03 | Trocar senha por "abc" | Recusa | "A nova senha precisa de pelo menos 8 caracteres, com letras e números." | Aprovado | [captura](evidencias/retestes-2026-12-10/DEF03_trocar_senha_fraca.png) |
| E37 | CT35 / DEF04 | Coordenação remarca a defesa do Tomás | Defesa remarcada | Nova data e horário gravados; envolvidos avisados | Aprovado | [captura](evidencias/retestes-2026-12-10/CT35_coordenacao_remarca.png) |
| E38 | CT35 / DEF04 | Orientadora vinculada abre a defesa | Botão Remarcar disponível | Disponível | Aprovado | [captura](evidencias/retestes-2026-12-10/CT35_orientador_remarca.png) |
| E39 | CT36 | Agendar com 6 dias de antecedência | Recusa | "A defesa precisa de 7 dias de antecedência." | Aprovado | [captura](evidencias/retestes-2026-12-10/CT36_antecedencia.png) |
| E40 | CT38 / DEF05 | Orientadora tenta registrar a realização | Bloqueio | Botão ausente; chamada direta recusada; situação segue "agendada" | Aprovado | [captura](evidencias/retestes-2026-12-10/CT38_orientador_bloqueado.png) |
| E41 | CT38 / DEF05 | Presidente da banca tenta registrar a realização | Bloqueio | Botão ausente; chamada direta recusada | Aprovado | [captura](evidencias/retestes-2026-12-10/CT38_presidente_bloqueado.png) |
| E42 | CT38 | Coordenação registra a realização após a data | Situação "Defendido" | "Defendido" | Aprovado | [captura](evidencias/retestes-2026-12-10/CT38_coordenacao_registra.png) |
| E43 | CT40 / DEF02 | Davi abre o TCC da Laura (não é da sua banca) | TCC não aparece, conteúdo bloqueado | Visíveis só t1, t2, t5, t6, t7 e t8; conteúdo do t10 não exibido | Aprovado | [captura](evidencias/retestes-2026-12-10/CT40_isolamento_banca.png) |
| E44 | CT56 / DEF01 | 2,5 pontos em Introdução (máximo 2) | Recusa | "Introdução: dê de 0 a 2 pontos, com no máximo uma casa decimal." | Aprovado | [captura](evidencias/retestes-2026-12-10/CT56_ponto_acima_maximo.png) |
| E45 | CT64 / DEF06 | Rubrica de 6 critérios: 1,5 + 1 + 2 + 1 + 2 + 1,5 | Nota 9,0 | Nota gravada 9,0 | Aprovado | [captura](evidencias/retestes-2026-12-10/CT64_soma_rubrica.png) |
| E46 | CT41 | Última avaliação final da Júlia (9,5; a outra é 9,3) | Média 9,4, Aprovado, TCC encerrado | Média 9,4; Aprovado | Aprovado | [captura](evidencias/retestes-2026-12-10/CT41_resultado_final.png) |

Nenhum erro de JavaScript foi registrado durante a execução.

## Síntese atualizada
46 cenários registrados. Os 12 retestes automatizados (E35–E46) foram aprovados e substituem os resultados históricos de E26 (CT40) e E29 (CT56), que ficam mantidos acima como registro. Situação atual: 45 cenários aprovados e 1 não executado (E34, outro navegador), que é uma limitação conhecida do protótipo, porque os dados ficam no navegador.
