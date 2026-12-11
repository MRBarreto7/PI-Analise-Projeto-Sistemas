# Defeitos e limitações conhecidos

## Defeitos corrigidos
Correções no commit `784f226` da branch `prototipo-site`, confirmadas pelos retestes de 10/12/2026 ([resultados](RESULTADOS_DE_TESTES.md)).

| ID | Origem | Problema encontrado | Correção | Reteste | Status |
|---|---|---|---|---|---|
| DEF01 | E29 / CT56 | Nota total 10,7 | Cada critério limitado ao seu máximo; nota de 0 a 10 | E44 | Corrigido |
| DEF02 | E26 / CT40 | Avaliador via TCCs fora da sua banca | Consulta e avaliação filtradas por vínculo com a banca | E43 | Corrigido |
| DEF03 | RF / UC01 | Recuperação de senha inoperante | Telas de recuperar e trocar senha, com validação da senha nova | E35, E36 | Corrigido no protótipo (sem envio de e-mail, que depende de servidor) |
| DEF04 | RF30 / UC11 | Só o orientador agendava e remarcava | Orientador vinculado ou coordenação agendam e remarcam | E37, E38 | Corrigido |
| DEF05 | RF30 / UC11 | Orientador ou presidente registravam a realização | Só a coordenação registra a realização | E40, E41, E42 | Corrigido |
| DEF06 | RF32 / RN32 | Média ponderada de notas 0–10 por critério | Rubrica de seis critérios das fichas de Proposta e TCI; nota = soma dos pontos | E45 | Corrigido |

## Limitações do protótipo
Estas limitações vêm da arquitetura do protótipo (site estático) e estão resolvidas na arquitetura-alvo ([ADR-003](arquitetura/ADR-003-stack-tecnologica.md)):

- **Sem servidor:** os dados ficam no navegador (localStorage e IndexedDB). Uma entrega feita em um computador não aparece em outro (E34).
- **Login simulado:** as permissões são verificadas no JavaScript do navegador; na arquitetura-alvo, a autorização fica no servidor (ADR-002).
- **E-mail:** a recuperação de senha e os avisos não enviam e-mail.
- **Google Agenda e Meet:** funcionam por links externos, sem integração por API.
- **Ficha das etapas do TC2:** provisória, até haver ficha oficial do curso.
