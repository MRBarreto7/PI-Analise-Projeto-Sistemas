# Permissões e navegação
Base: REQUISITOS.md, seção 2, e INTERFACES.md. A = aluno; O = orientador; C = coordenação; B = banca. — = não autorizado para a operação indicada. Onde a célula indica um vínculo (próprio, orientandos, atribuídos), a operação só vale para os TCCs desse vínculo.

| Operação | A | O | C | B |
|---|---|---|---|---|
| Consultar TCC | Próprio | Orientandos | Todos | Atribuídos |
| Cadastrar usuários/TCC e vincular | — | — | Sim | — |
| Configurar calendário do período | — | — | Sim | — |
| Gerenciar prazos do trabalho | — | Orientandos | Gestão | — |
| Entregar/reentregar | Próprio | — | — | — |
| Registrar orientação | — | Orientandos | — | — |
| Sugerir banca | Próprio | Orientandos | — | — |
| Confirmar/substituir banca | — | — | Sim | — |
| Avaliar por critérios | — | Desenvolvimento TC2 dos orientandos | — | Proposta, TCI e avaliação final dos atribuídos |
| Emitir parecer | — | Orientandos | — | — |
| Organizar defesa | — | Orientandos aptos | Sim | — |
| Registrar realização da defesa | — | — | Sim | — |
| Biblioteca e bate-papo | Sim | Sim | Sim | Sim |
| Consultar indicadores gerais | — | — | Sim | — |

A matriz foi verificada no protótipo: acesso do aluno a TCC alheio (E25), isolamento da banca (E43), agendamento pela orientação e pela coordenação (E37, E38) e registro da defesa exclusivo da coordenação (E40–E42). Na arquitetura-alvo, as mesmas regras são validadas no servidor (ADR-002).

## Mapa de navegação
As setas representam os destinos de cada tela, inclusive abas.

- UI01 → UI02 (aluno) → UI15 → UI08 (entregas), UI11 (banca), UI20 (histórico); UI19 (agenda), UI21 (biblioteca), UI22 (chat).
- UI01 → UI16 (orientador) → UI15 → UI07 (orientações), UI09 (avaliação), UI10 (parecer), UI11 (sugestão), UI12 (defesa); UI19 (agenda).
- UI01 → UI03 (coordenação) → UI04 (usuários), UI05 (TCCs), UI06 (prazos), UI11 (banca), UI12 (defesa), UI19 (agenda), UI20 (histórico).
- UI01 → UI17 (banca) → UI09 (avaliação), UI18 (defesas) → UI13 (avaliação final), conforme atribuição e situação.
- UI14 (notificações): destino contextual conforme evento e permissão; disponível aos quatro perfis.
- Sair → UI01; acesso indevido → mensagem sem permissão, sem exibir dados restritos.
