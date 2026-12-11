# Matriz de rastreabilidade — PI5

Matriz de vínculos entre os artefatos. US e módulos são associados pelo UC; CT e RN, pelo RF. RF25–RF29 são exclusões de escopo. As execuções dos casos estão em [RESULTADOS_DE_TESTES.md](RESULTADOS_DE_TESTES.md).

| RF | UC | US (via UC) | RN | UI | CT | Módulos (via UC) |
|---|---|---|---|---|---|---|
| RF01 | UC01 | US01 | RN02 | UI04 | CT03, CT04, CT50, CT51 | Usuários / autorização |
| RF02 | UC02 | US02 | RN03, RN04, RN35 | UI05 | CT05, CT07, CT50, CT52 | TCC / usuários / etapas |
| RF03 | UC02 | US02 | RN03, RN04 | UI05 | CT05, CT06, CT50, CT52 | TCC / usuários / etapas |
| RF04 | UC02 | US02 | RN04, RN05 | UI05 | CT05, CT08, CT50, CT52, CT53 | TCC / usuários / etapas |
| RF05 | UC02, UC03 | US02, US03, US20 | RN04, RN06, RN07, RN31, RN35 | UI06 | CT09, CT50, CT52, CT62, CT63 | TCC / usuários / etapas, TCC e etapas / avisos |
| RF06 | UC03, UC06 | US03, US06, US20, US21 | RN06, RN18 | UI06 | CT09, CT10, CT50 | Avaliações / entregas / TCC / bancas, TCC e etapas / avisos |
| RF07 | UC05 | US05 | RN10, RN11, RN12, RN13, RN18 | UI08 | CT16, CT17, CT18, CT19, CT20, CT50, CT54 | Entregas / arquivos |
| RF08 | UC06, UC09 | US06, US09, US21 | RN14, RN15, RN16, RN17, RN18, RN26, RN27, RN32, RN33 | UI09, UI13, UI17 | CT22, CT23, CT24, CT26, CT27, CT41, CT50, CT55, CT56, CT60, CT64, CT65 | Avaliações / bancas / TCC, Avaliações / entregas / TCC / bancas |
| RF09 | UC04, UC06, UC09 | US04, US06, US09, US21 | RN09, RN16, RN17 | UI07, UI09 | CT13, CT22, CT25, CT50 | Avaliações / bancas / TCC, Avaliações / entregas / TCC / bancas, Orientações / persistência |
| RF10 | UC10 | US10, US14, US15, US23 | RN01, RN08, RN20, RN25, RN27, RN28, RN31 | UI02, UI15, UI16, UI20 | CT02, CT38, CT43, CT45, CT50, CT59, CT62, CT63 | TCC / consultas / autorização |
| RF11 | UC04 | US04 | RN09 | UI07 | CT13, CT14, CT15, CT50 | Orientações / persistência |
| RF12 | UC07 | US07 | RN18, RN19, RN20 | UI10 | CT29, CT30, CT31, CT50 | Orientações e avaliações / TCC |
| RF13 | UC08 | US08, US18, US19 | RN21, RN22, RN23 | UI11, UI15 | CT32, CT33, CT34, CT35, CT36, CT37, CT38, CT50, CT53, CT57, CT58 | Bancas / usuários / autorização |
| RF14 | UC09 | US09 | RN15, RN26, RN27, RN32, RN33 | UI13, UI18 | CT39, CT40, CT41, CT42, CT50, CT56, CT60, CT64, CT65 | Avaliações / bancas / TCC |
| RF15 | UC04, UC10 | US04, US10, US14, US15, US23 | RN05, RN09 | UI07, UI15, UI20 | CT15, CT43, CT53 | Orientações / persistência, TCC / consultas / autorização |
| RF16 | UC05, UC10 | US05, US10, US14, US15, US23 | RN13 | UI08, UI20 | CT21, CT43 | Entregas / arquivos, TCC / consultas / autorização |
| RF17 | UC03, UC10, UC11 | US03, US10, US11, US14, US15, US20, US22, US23 | RN08, RN12, RN23 | UI02, UI06, UI12, UI16, UI19 | CT12, CT35, CT43 | Bancas e defesa / adaptador de agenda, TCC / consultas / autorização, TCC e etapas / avisos |
| RF18 | UC10 | US10, US14, US15, US23 | RN07 | UI02, UI06 | CT11, CT43 | TCC / consultas / autorização |
| RF19 | UC10, UC13 | US10, US13, US14, US15, US23 | RN01, RN30 | UI03 | CT44 | Relatórios / persistência, TCC / consultas / autorização |
| RF20 | UC06, UC09, UC10 | US06, US09, US10, US14, US15, US21, US23 | RN16, RN32 | UI02, UI09, UI13, UI15, UI16, UI17 | CT28, CT56, CT64 | Avaliações / bancas / TCC, Avaliações / entregas / TCC / bancas, TCC / consultas / autorização |
| RF21 | UC12 | US12, US24 | RN29 | UI14 | CT46, CT61 | Avisos / rotina agendada |
| RF22 | UC13 | US13 | RN30 | UI03 | CT47 | Relatórios / persistência |
| RF23 | UC13 | US13 | RN30 | UI03 | CT48 | Relatórios / persistência |
| RF24 | UC13 | US13 | RN30 | UI03 | CT49 | Relatórios / persistência |
| RF25 | — | — | — | — | — | — |
| RF26 | — | — | — | — | — | — |
| RF27 | — | — | — | — | — | — |
| RF28 | — | — | — | — | — | — |
| RF29 | — | — | — | — | — | — |
| RF30 | UC11 | US11, US22 | RN20, RN23, RN24, RN25, RN34 | UI12, UI18, UI19 | CT35, CT36, CT37, CT38, CT59, CT66 | Bancas e defesa / adaptador de agenda |
| RF31 | UC14 | US16 | RN31 | UI15 | CT62, CT63 | TCC e etapas / transação |
| RF32 | UC06, UC09 | US06, US09, US21 | RN15, RN32 | UI09, UI13 | CT56, CT64 | Avaliações / bancas / TCC, Avaliações / entregas / TCC / bancas |
| RF33 | UC06, UC09, UC13 | US06, US09, US13, US21 | RN30, RN33 | UI03, UI09 | CT65 | Avaliações / bancas / TCC, Avaliações / entregas / TCC / bancas, Relatórios / persistência |
| RF34 | UC15 | US17, US25, US26, US27 | RN01, RN05, RN11, RN14, RN19, RN21, RN22, RN26, RN28, RN30 | UI01, UI11 | CT01, CT02, CT34, CT40, CT53, CT54, CT55, CT57, CT58, CT60 | Autenticação e autorização |
| RF35 | UC02, UC03 | US02, US03, US20 | RN04, RN06, RN35 | UI05, UI06 | CT52 | TCC / usuários / etapas, TCC e etapas / avisos |

## Complemento de implementação
RF30 / UC11 → DEF04, DEF05; RF32 / RN32 / CT56, CT64 → DEF06; RF34 / RN01 / CT40 → DEF02. Os seis defeitos foram corrigidos e retestados em 10/12 (E35–E46).

## Conferência da matriz — 10/12/2026
Conferidos os 35 RF, 35 RN, 15 UC, 27 US, 22 UI e 66 CT: todos os identificadores citados existem nos catálogos, e os vínculos RF–CT, RF–RN e RN–CT são recíprocos. Todos os 30 RF no escopo têm caso de teste associado. RF34 (autenticação e acesso por vínculo) é transversal a todos os casos de uso. UI21 (Biblioteca) e UI22 (Bate-papo) são funções complementares, sem RF próprio. CT50 é o cenário ponta a ponta e complementa os testes isolados.
