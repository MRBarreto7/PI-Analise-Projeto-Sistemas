# Permissões e navegação — especificação-alvo
Base: REQUISITOS.md, seção 2, e INTERFACES.md. A = aluno; O = orientador; C = coordenação; B = banca. — = não autorizado para a operação indicada. Vínculos são obrigatórios onde indicados; não constituem prova de autorização no servidor.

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

Limitação histórica DEF02: código revisado contém filtros por vínculo; correção aguarda reteste. Agendamento e registro de defesa divergem da matriz-alvo (DEF04 e DEF05). Acesso de aluno a TCC alheio bloqueado conforme relato E25; não prova segurança de API. Permissões esperadas aprovadas pelo grupo em 10/12/2026; isolamento de banca aguarda reteste.

## Mapa de navegação
Mapa derivado da especificação, não de rotas verificadas. As setas representam destinos funcionais, inclusive abas.

- UI01 → UI02 (aluno) → UI15 → UI08 (entregas), UI11 (banca), UI20 (histórico); UI19 (agenda), UI21 (biblioteca), UI22 (chat).
- UI01 → UI16 (orientador) → UI15 → UI07 (orientações), UI09 (avaliação), UI10 (parecer), UI11 (sugestão), UI12 (defesa); UI19 (agenda).
- UI01 → UI03 (coordenação) → UI04 (usuários), UI05 (TCCs), UI06 (prazos), UI11 (banca), UI12 (defesa; alvo), UI19 (agenda), UI20 (histórico).
- UI01 → UI17 (banca) → UI09 (avaliação), UI18 (defesas) → UI13 (avaliação final), conforme atribuição e situação.
- UI14 (notificações): destino contextual conforme evento e permissão; disponibilidade por perfil a confirmar.
- Sair → UI01; acesso indevido → mensagem sem permissão, sem exibir dados restritos.
