# ADR-001 — Arquitetura em camadas para o Sistema de Gestão de TCC

**Status:** Aceito  
**Data:** Outubro de 2026

## Contexto
O sistema precisa registrar usuários com perfis diferentes (aluno, orientador, coordenação e banca), TCCs, etapas, entregas versionadas, orientações, pareceres e avaliações. É importante garantir controle de acesso por vínculo, rastreabilidade e facilidade de manutenção. O trabalho está na fase de projeto; a infraestrutura ainda não foi implementada.

## Alternativas consideradas
- **Monolito modular em camadas:** menor custo de desenvolvimento e deploy; atende às funcionalidades atuais.
- **Microserviços:** permitiria implantação independente, mas aumenta custos de comunicação, observabilidade e operação sem demanda demonstrada neste escopo.
- **Event-driven:** útil para notificações futuras, mas acrescenta complexidade desnecessária para o fluxo central.

## Decisão
Adotar **aplicação web monolítica modular, em três camadas**: apresentação web, serviços de aplicação e domínio, persistência de dados. Organizar o backend por módulos de negócio (usuários, TCCs, etapas, entregas, avaliações e banca), com validação de acesso em operações de consulta e alteração. Como referência de implementação, o desenho considera frontend web, API HTTP e banco relacional PostgreSQL; são **propostas técnicas**, não funcionalidades já implementadas.

## Consequências
**Positivas:** simplicidade operacional, regras de negócio centralizadas, transações consistentes, testes e manutenção mais diretos.  
**Negativas:** implantação conjunta dos módulos, possível gargalo único do backend, necessidade de refatoração caso a escala aumente muito.

## Decisões relacionadas
O acesso a um TCC só será concedido a usuários autorizados por perfil e vínculo. Arquivos de entregas ficam em armazenamento de objetos, com metadados e histórico de versões no banco. Na revisão PI 5, a banca é constituída no início, após sugestões do aluno/orientador e confirmação pela coordenação; parecer Apto libera o agendamento de defesa. A stack proposta está no ADR-003.

**Nota de revisão PI 5 (07/12/2026):** preservada a decisão original; esclarecido o fluxo de banca.
