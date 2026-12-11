# ADR-003 — Stack tecnológica e implantação

**Status:** Aceito • 10/12/2026

## Contexto
A PI 3 definiu arquitetura em camadas e PostgreSQL, mas o professor solicitou explicitar stack e implantação. O protótipo foi construído em HTML, CSS e JavaScript e está publicado na Vercel. O plano de testes da Parte 4 já previa Vitest e Playwright, ferramentas do ecossistema JavaScript.

## Alternativas
| Alternativa | Benefício | Limitação |
| --- | --- | --- |
| Node.js + Express + PostgreSQL | Reutiliza JavaScript e mantém banco aprovado; API modular e ecossistema de testes | Requer disciplina de organização, validação e implantação do backend |
| Java + Spring Boot + PostgreSQL | Framework robusto e convenções para serviços | Segunda linguagem, maior curva de aprendizado para o projeto atual |
| Frontend estático com armazenamento local | Demonstração rápida, sem backend | Não garante autorização real, persistência compartilhada ou integridade multiusuário |

## Decisão
Para o sistema-alvo, adotar Node.js/Express, HTML/CSS/JS, PostgreSQL/pg e migrações SQL; API REST/JSON HTTPS, sessões de servidor com cookies protegidos e bcrypt, armazenamento de objetos privado compatível com S3, adaptador Google Calendar/Meet, rotina de avisos e testes Vitest/Playwright. Frontend estático e API implantada separadamente, sem decompor o monolito em microserviços. Versões suportadas e provedores serão fixados quando a implantação real for definida.

## Consequências
Positivas: reutilização de linguagem, separação de camadas, autorização central, transações, evolução modular e testabilidade. Negativas: infraestrutura adicional, configuração de sessão/CORS/CSRF, migrações, gestão de segredos, backup, credenciais OAuth e dependência de serviços externos.

## Relação com o protótipo
O protótipo usa a terceira alternativa (frontend estático com armazenamento local) para demonstrar o fluxo sem infraestrutura. Como a linguagem é a mesma da stack escolhida, as regras de negócio de `regras.js` migram para os módulos de domínio do backend, e os testes Playwright do protótipo continuam válidos para a interface.
