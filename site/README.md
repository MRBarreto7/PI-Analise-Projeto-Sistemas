# Central do TCC: protótipo navegável

Protótipo do sistema de gestão de TCC, com dados fictícios. A intenção é evoluir para um sistema funcional.

- **Online:** https://mrbarreto7.github.io/PI-Analise-Projeto-Sistemas/site/
- **No computador:** baixe a pasta `site/` e abra o `index.html`. Não precisa instalar nada.

## Contas de teste

A tela de login é igual para todos, e o login define o painel. A senha de todas as contas é `1234`.

| Login | Pessoa (fictícia) | Painel |
|---|---|---|
| `aluno` | Ana Lima | Início, Meu TCC, Entregas, Agenda, Bate-papo, Biblioteca |
| `orientador` | Paula Mendes | Início (orientandos), Entregas, Agenda, Bate-papo, Biblioteca |
| `coordenador` | Marta Vieira | Painel, TCCs, Bancas, Prazos, Usuários, Agenda, Histórico, Bate-papo, Biblioteca |
| `banca` | Davi Antunes | Avaliações, Defesas, Agenda, Bate-papo, Biblioteca |

Outras contas, cada uma num ponto do processo:

| Login | Situação |
|---|---|
| `caio` | TC2, entrega aguardando a nota da orientadora |
| `marina` | TC1, TCI em reelaboração (entregou fora do prazo); banca teve um membro trocado |
| `pedro` | TC1, sem orientador e sem banca; tem sugestões de banca para a coordenação analisar |
| `lucas` | TC1, Proposta com uma das duas notas da banca; trocou de orientador |
| `julia` | TC2, defendeu; falta uma avaliação final da banca |
| `bianca` | Aprovada e encerrada |
| `tomas` | Parecer "Não apto", reenviou e virou "Apto"; defesa agendada e remarcada uma vez |
| `gustavo` | Documento final entregue, aguardando o parecer de admissibilidade |
| `aluno2` | Laura Becker, TC2, Proposta e TCI aprovados; Desenvolvimento ainda não entregue |
| `orientador2` | Henrique Lopes, orienta a Laura |
| `coordenador2` | Cláudia Brandt, segunda conta da coordenação, com os mesmos acessos |
| `banca2` | Sérgio Hahn, presidente da banca da Laura |
| `rafael`, `sonia` | Orientadores |
| `lia`, `otavio`, `fabio`, `renata` | Banca |

## O que cada perfil faz

- **Aluno:** vê a fase (TC1 ou TC2), a situação e o progresso do TCC. Em "Meu TCC" consulta dados, orientador, banca,
  orientações, parecer, defesa e histórico, e sugere professores para a banca. Envia e reenvia as entregas (separadas
  em TC1 e TC2), vê o histórico de versões e as notas de cada avaliador por critério, com média e feedback. Recebe
  avisos de prazo, atraso, avaliação e pendência pelo sino.
- **Orientador:** vê fase, situação, progresso e pendências de cada orientando e abre a ficha completa. Avalia só as
  etapas do TC2 (as da banca ficam fechadas para ele), define o prazo da reelaboração, sugere banca, registra as
  orientações (data, presença, assuntos e encaminhamentos), remarca reuniões com aviso de conflito, emite o parecer
  de admissibilidade e agenda e remarca a defesa.
- **Coordenação:** painel com indicadores e filtros por orientador, situação e fase. Cadastra usuários e TCCs (um TCC
  ativo por aluno), troca o orientador sem perder o histórico, analisa as sugestões e confirma a banca (mínimo 2
  avaliadores e um presidente; quem sai perde o acesso), agenda e remarca defesas e é a única que registra que a defesa
  aconteceu, define prazos e parâmetros, vê quem não entregou cada etapa,
  exporta relatórios em CSV e consulta o histórico de alterações.
- **Banca:** vê só os trabalhos em que está e só as etapas que avalia. Avalia pela rubrica: cada critério tem a sua
  pontuação máxima, e a nota é a soma, de 0 a 10; observação obrigatória abaixo de 7. O resultado só aparece quando todos avaliam. Tem prazo
  e tempo de avaliação de cada avaliador, a lista das próximas defesas e a avaliação final depois da defesa.

Todos os perfis usam o bate-papo, a biblioteca e a agenda (reuniões, prazos de entrega, prazos de avaliação e defesas).

## Fluxo do TCC

Cadastro do aluno e do TCC → orientador → sugestão e confirmação da banca → Proposta → avaliação → reelaboração
(se a nota ficar abaixo de 7) → TCI → TC1 concluído → TC2 (desenvolvimento, testes e orientações) → documento final →
parecer de admissibilidade → agendamento da defesa → entrega para a banca → defesa → avaliação final → aprovado ou
reprovado e encerrado. Os dados do TC1 continuam visíveis no TC2.

## Limites do protótipo

- Não há servidor. O login é simulado e os dados ficam no navegador de quem abre.
- Cada pessoa vê só o que fez no próprio navegador. Uma entrega enviada em um computador não aparece em outro.
  Para ver dois perfis interagindo, abra duas abas no mesmo navegador e entre com uma conta em cada uma.
- **Google Agenda:** o botão "Adicionar ao Google Agenda" abre o evento já preenchido no Google, e a pessoa salva.
  Não há sincronização automática nos dois sentidos, que exigiria login com o Google e um servidor.
- **Google Meet:** o link da reunião é colado à mão. O aluno pode informar ao pedir a reunião, e a orientação
  confirma ou troca ao aceitar ou remarcar. O botão "Criar sala" abre o Meet para gerar um link novo.
- **Avisos:** ficam só dentro do site, no sino. Não há envio de e-mail.
- **Fichas de avaliação:** a banca e a avaliação final usam a rubrica das fichas de Proposta e TCI (seis critérios, e a
  nota é a soma dos pontos). A ficha da orientação nas etapas do TC2 é provisória, porque não há ficha oficial.
- **Senha:** recuperar e trocar a senha aparecem nas telas, mas são demonstrativos. Sem servidor, não há envio de e-mail
  nem gravação da senha nova.
- "Restaurar dados de exemplo", na tela de login, volta tudo ao início.
- Pessoas, trabalhos e TCs são fictícios. Não use senha real.

## Arquivos

- `index.html`: a página.
- `estilo.css`: o visual.
- `js/dados.js`: dados de exemplo, fichas de avaliação e parâmetros.
- `js/regras.js`: regras do processo (situação, progresso, decisões, permissões, avisos, histórico, conflitos).
- `js/app.js`: login, menu, início, entregas, avaliações e agenda.
- `js/tcc.js`: ficha do TCC (banca, orientações, parecer, defesa e histórico).
- `js/coord.js`: telas da coordenação (painel, TCCs, bancas, prazos, usuários, histórico e relatórios).
- `js/chat.js`: bate-papo.
- `js/biblioteca.js`: biblioteca.
