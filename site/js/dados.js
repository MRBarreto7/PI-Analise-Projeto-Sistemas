'use strict';
/* Dados de exemplo. Pessoas, trabalhos e TCs são fictícios. */

const ACERVO = [
  ['Aprendizado de máquina na previsão de safra no Vale do Rio Pardo', 'Luísa Hartmann', 'Rafael Dias', 'Ciência da Computação', 'Inteligência Artificial', 2025, 68, ['aprendizado de máquina', 'agricultura', 'regressão'], 'Compara modelos de regressão para estimar a produção de pequenas propriedades a partir de dados climáticos e do histórico de colheitas.', 412],
  ['Chatbots no atendimento ao estudante: estudo de caso', 'Fernanda Moraes', 'Paula Mendes', 'Ciência da Computação', 'Inteligência Artificial', 2025, 54, ['chatbot', 'atendimento', 'processamento de linguagem natural'], 'Avalia um assistente virtual na secretaria de um curso de graduação e mede a redução de chamados repetidos.', 287],
  ['Detecção de fraudes em cartões com florestas aleatórias', 'Eduardo Silveira', 'Rafael Dias', 'Ciência da Computação', 'Inteligência Artificial', 2024, 61, ['aprendizado de máquina', 'fraude', 'classificação'], 'Treina classificadores com bases desbalanceadas e compara técnicas de reamostragem.', 198],
  ['Visão computacional para classificação de grãos', 'Henrique Kunz', 'Rafael Dias', 'Engenharia de Computação', 'Inteligência Artificial', 2022, 73, ['visão computacional', 'agricultura', 'redes convolucionais'], 'Classifica amostras de grãos por imagem com redes convolucionais e compara o resultado com a inspeção manual.', 356],
  ['Reconhecimento de placas de trânsito em tempo real', 'Natália Fontana', 'Sônia Krause', 'Engenharia de Computação', 'Inteligência Artificial', 2023, 66, ['visão computacional', 'tempo real'], 'Implementa um detector em placa embarcada e mede a taxa de acerto em diferentes condições de luz.', 241],
  ['Plataforma web para gestão de estágios', 'Gabriel Schmitt', 'Paula Mendes', 'Ciência da Computação', 'Engenharia de Software', 2024, 59, ['web', 'gestão', 'estágio'], 'Descreve o desenvolvimento de um sistema para acompanhar contratos de estágio, do cadastro ao relatório final.', 523],
  ['Migração de monólito para microsserviços em uma cooperativa', 'Vinícius Rech', 'Paula Mendes', 'Ciência da Computação', 'Engenharia de Software', 2025, 72, ['microsserviços', 'arquitetura', 'migração'], 'Relata a migração gradual de um sistema legado e compara desempenho e custo antes e depois.', 339],
  ['Testes automatizados em aplicações móveis híbridas', 'Carolina Dutra', 'Sônia Krause', 'Ciência da Computação', 'Engenharia de Software', 2023, 48, ['testes', 'mobile', 'qualidade de software'], 'Compara ferramentas de teste e propõe um fluxo de integração contínua para equipes pequenas.', 176],
  ['Métricas de qualidade de código em projetos acadêmicos', 'Rodrigo Azevedo', 'Paula Mendes', 'Ciência da Computação', 'Engenharia de Software', 2022, 51, ['qualidade de software', 'métricas'], 'Analisa repositórios de disciplinas de programação e relaciona métricas de código com as notas dos alunos.', 122],
  ['Aplicativo móvel para acompanhamento de pacientes com diabetes', 'Tiago Becker', 'Paula Mendes', 'Ciência da Computação', 'Interação Humano-Computador', 2024, 63, ['mobile', 'saúde', 'usabilidade'], 'Apresenta um aplicativo de registro de glicemia e o teste de usabilidade com doze usuários.', 268],
  ['Acessibilidade em portais de universidades do Rio Grande do Sul', 'Mariana Lenz', 'Sônia Krause', 'Ciência da Computação', 'Interação Humano-Computador', 2025, 57, ['acessibilidade', 'web', 'avaliação'], 'Avalia a conformidade de portais acadêmicos com as diretrizes de acessibilidade e lista as falhas mais comuns.', 301],
  ['Gamificação no ensino de lógica de programação', 'Jéssica Thomas', 'Sônia Krause', 'Ciência da Computação', 'Interação Humano-Computador', 2023, 55, ['gamificação', 'educação', 'programação'], 'Aplica um jogo educativo em uma turma de primeiro semestre e compara o desempenho com a turma anterior.', 214],
  ['Detecção de intrusão em redes IoT com redes neurais', 'Júlia Kern', 'Rafael Dias', 'Engenharia de Computação', 'Redes e Segurança', 2024, 70, ['segurança', 'IoT', 'redes neurais'], 'Treina e compara classificadores com tráfego capturado de dispositivos domésticos.', 389],
  ['Análise de vulnerabilidades em sistemas web de pequenas empresas', 'Bruna Oliveira', 'Rafael Dias', 'Ciência da Computação', 'Redes e Segurança', 2025, 58, ['segurança', 'web', 'pentest'], 'Aplica testes de invasão autorizados em cinco sistemas e propõe um checklist de correção.', 445],
  ['Adequação à LGPD em clínicas de pequeno porte', 'Igor Marques', 'Sônia Krause', 'Ciência da Computação', 'Redes e Segurança', 2024, 52, ['LGPD', 'privacidade', 'segurança'], 'Propõe um roteiro de adequação e o aplica em duas clínicas da região.', 278],
  ['Redes definidas por software em laboratórios de ensino', 'Alex Reichert', 'Rafael Dias', 'Engenharia de Computação', 'Redes e Segurança', 2022, 64, ['redes', 'SDN'], 'Monta um ambiente de testes com controladores abertos para aulas práticas de redes.', 97],
  ['Automação residencial de baixo custo com ESP32', 'Mateus Lopes', 'Paula Mendes', 'Engenharia de Computação', 'Sistemas Embarcados e IoT', 2023, 60, ['automação', 'ESP32', 'IoT'], 'Monta um protótipo de controle de iluminação e mede a economia de energia em um mês de uso.', 634],
  ['Monitoramento de umidade do solo com LoRa', 'Patrícia Ruschel', 'Sônia Krause', 'Engenharia de Computação', 'Sistemas Embarcados e IoT', 2025, 67, ['IoT', 'agricultura', 'LoRa'], 'Avalia o alcance e o consumo de sensores sem fio em uma propriedade rural de Vera Cruz.', 372],
  ['Sistema embarcado para controle de estufas', 'Guilherme Haas', 'Sônia Krause', 'Engenharia de Computação', 'Sistemas Embarcados e IoT', 2024, 62, ['sistemas embarcados', 'automação', 'agricultura'], 'Desenvolve um controlador de temperatura e irrigação e valida o protótipo em uma estufa de hortaliças.', 233],
  ['Sensores vestíveis para detecção de quedas em idosos', 'Amanda Vogt', 'Sônia Krause', 'Engenharia de Computação', 'Sistemas Embarcados e IoT', 2022, 69, ['IoT', 'saúde', 'acelerômetro'], 'Compara algoritmos de detecção com dados de acelerômetro coletados em voluntários.', 188],
  ['Bancos relacionais e orientados a documentos em sistemas de gestão', 'Camila Wagner', 'Rafael Dias', 'Ciência da Computação', 'Banco de Dados', 2023, 56, ['banco de dados', 'desempenho'], 'Mede o desempenho dos dois modelos em consultas típicas de um sistema de gestão.', 265],
  ['Data warehouse para indicadores de uma secretaria de saúde', 'Otto Lehmann', 'Paula Mendes', 'Ciência da Computação', 'Banco de Dados', 2024, 65, ['data warehouse', 'indicadores', 'saúde'], 'Modela e carrega um repositório analítico com dados públicos e constrói painéis de acompanhamento.', 151],
  ['Otimização de consultas em bancos com grande volume de dados', 'Sabrina Kuhn', 'Rafael Dias', 'Ciência da Computação', 'Banco de Dados', 2022, 53, ['banco de dados', 'desempenho', 'índices'], 'Compara estratégias de indexação e particionamento em uma base de vendas com cem milhões de registros.', 140],
  ['Mineração de dados na evasão de cursos de graduação', 'Felipe Assmann', 'Paula Mendes', 'Ciência da Computação', 'Banco de Dados', 2025, 71, ['mineração de dados', 'educação', 'evasão'], 'Identifica padrões de evasão em dados anonimizados e aponta os semestres de maior risco.', 318]
];

const PARES_BANCA = [['Davi Antunes', 'Lia Ferreira'], ['Lia Ferreira', 'Otávio Reis'], ['Davi Antunes', 'Otávio Reis']];

/* Fichas de avaliação (RN32). Cada critério tem a sua pontuação máxima, e a nota é a soma dos pontos, de 0 a 10.
   Banca: rubrica das fichas de Proposta e TCI. A avaliação final do TC2 usa a mesma rubrica do TCI (decisão do grupo, 10/12/2026).
   Orientação: ficha provisória, porque não há ficha oficial das etapas do TC2. */
const RUBRICA_TCI = [['Introdução', 2], ['Definição dos objetivos', 1], ['Revisão bibliográfica: fundamentação', 2],
  ['Revisão bibliográfica: organização', 1], ['Orientação metodológica: procedimentos', 2], ['Orientação metodológica: coerência', 2]];
const FICHAS = {
  banca: { nome: 'Ficha da banca (Proposta e TCI)', criterios: RUBRICA_TCI },
  orientador: { nome: 'Ficha da orientação (etapas do TC2, provisória)', criterios: [['Desenvolvimento técnico', 4], ['Cumprimento do cronograma', 2], ['Qualidade do texto', 2], ['Autonomia e participação', 2]] },
  final: { nome: 'Ficha da avaliação final (mesma rubrica do TCI)', criterios: RUBRICA_TCI }
};
/* Nota de uma avaliação: soma dos pontos dos critérios, com uma casa decimal (RN15, RN32). */
function notaFicha(tipo, notas) {
  return Math.round(notas.reduce((a, x) => a + Number(x), 0) * 10 + 1e-9) / 10;
}
/* Parâmetros do curso (Parte 4, seção 2). A coordenação muda os prazos em Prazos. */
const PARAM_PADRAO = { notaMinima: 7, prazoAvaliacao: 7, prazoReelaboracao: 7, minBanca: 2, antecedenciaDefesa: 7 };

function exemplo() {
  const agora = Date.now(), da = n => agora + n * 864e5;
  const dd = (n, h) => { const d = hoje(); d.setDate(d.getDate() + n); d.setHours(h || 10, 0, 0, 0); return d.getTime(); };
  const P = (id, login, nome, papel, curso, registro) => ({ id, login, nome, papel, curso, registro, email: `${login}@exemplo.edu.br` });
  const usuarios = [
    P('a1', 'aluno', 'Ana Lima', 'aluno', 'Ciência da Computação', '2022101'),
    P('a2', 'caio', 'Caio Souza', 'aluno', 'Engenharia de Computação', '2022114'),
    P('a3', 'marina', 'Marina Rocha', 'aluno', 'Ciência da Computação', '2022127'),
    P('a4', 'pedro', 'Pedro Nunes', 'aluno', 'Ciência da Computação', '2022133'),
    P('a5', 'julia', 'Júlia Prass', 'aluno', 'Engenharia de Computação', '2021208'),
    P('a6', 'lucas', 'Lucas Weber', 'aluno', 'Ciência da Computação', '2022145'),
    P('a7', 'bianca', 'Bianca Mallmann', 'aluno', 'Ciência da Computação', '2021190'),
    P('a8', 'tomas', 'Tomás Freitas', 'aluno', 'Ciência da Computação', '2021215'),
    P('a9', 'gustavo', 'Gustavo Rhoden', 'aluno', 'Engenharia de Computação', '2021222'),
    P('a10', 'aluno2', 'Laura Becker', 'aluno', 'Ciência da Computação', '2022152'),
    P('o1', 'orientador', 'Paula Mendes', 'orientador', 'Ciência da Computação', 'R-4021'),
    P('o2', 'rafael', 'Rafael Dias', 'orientador', 'Ciência da Computação', 'R-4087'),
    P('o3', 'sonia', 'Sônia Krause', 'orientador', 'Engenharia de Computação', 'R-4112'),
    P('o4', 'orientador2', 'Henrique Lopes', 'orientador', 'Ciência da Computação', 'R-4225'),
    P('c1', 'coordenador', 'Marta Vieira', 'coordenador', 'Ciência da Computação', 'R-3950'),
    P('c2', 'coordenador2', 'Cláudia Brandt', 'coordenador', 'Engenharia de Computação', 'R-3961'),
    P('b1', 'banca', 'Davi Antunes', 'banca', 'Ciência da Computação', 'R-4150'),
    P('b2', 'lia', 'Lia Ferreira', 'banca', 'Engenharia de Computação', 'R-4163'),
    P('b3', 'otavio', 'Otávio Reis', 'banca', 'Ciência da Computação', 'R-4178'),
    P('b4', 'fabio', 'Fábio Kist', 'banca', 'Ciência da Computação', 'R-4191'),
    P('b5', 'renata', 'Renata Scherer', 'banca', 'Engenharia de Computação', 'R-4204'),
    P('b6', 'banca2', 'Sérgio Hahn', 'banca', 'Ciência da Computação', 'R-4238')
  ];
  const nome = id => usuarios.find(u => u.id === id).nome;
  const itens = [
    { id: 'e1', titulo: 'Proposta', fase: 'TC1', prazo: emDias(-70), avaliador: 'banca', descricao: 'Tema, problema, objetivos e cronograma.' },
    { id: 'e2', titulo: 'TCI', fase: 'TC1', prazo: emDias(-35), avaliador: 'banca', descricao: 'Referencial teórico e metodologia.' },
    { id: 'e3', titulo: 'Desenvolvimento e implementação', fase: 'TC2', prazo: emDias(5), avaliador: 'orientador', descricao: 'Versão funcional do projeto e relatório de andamento.' },
    { id: 'e4', titulo: 'Testes e validações', fase: 'TC2', prazo: emDias(21), avaliador: 'orientador', descricao: 'Plano de testes e resultados.' },
    { id: 'e5', titulo: 'Documento final', fase: 'TC2', prazo: emDias(35), avaliador: 'orientador', descricao: 'Texto completo do trabalho.' },
    { id: 'e6', titulo: 'Entrega para a banca', fase: 'TC2', prazo: emDias(45), avaliador: 'nenhum', descricao: 'Versão que vai para a defesa.' }
  ];
  const tituloDe = iid => iid === 'final' ? 'Avaliação final' : itens.find(i => i.id === iid).titulo;
  const B = (ids, desde) => ids.map((id, k) => ({ id, presidente: k === 0, desde: dd(desde) }));
  const T = (id, alunoId, tema, area, palavras, orientadorId, banca, criado) => ({
    id, alunoId, tema, area, palavras, orientadorId, orientadoresAnteriores: [], banca, bancaEm: banca.length ? banca[0].desde : null,
    sugestoes: [], reelab: {}, pareceres: [], defesa: null, resultado: null, criado: dd(criado)
  });
  const trabalhos = [
    T('t1', 'a1', 'Aplicativo de monitoramento de irrigação para pequenas propriedades', 'Sistemas Embarcados e IoT', ['IoT', 'agricultura', 'aplicativo móvel'], 'o1', B(['b1', 'b2'], -88), -95),
    T('t2', 'a2', 'Detecção de falhas em esteiras industriais com visão computacional', 'Inteligência Artificial', ['visão computacional', 'indústria'], 'o1', B(['b1', 'b3'], -86), -95),
    T('t3', 'a3', 'Chatbot para triagem de chamados de TI', 'Inteligência Artificial', ['chatbot', 'atendimento'], 'o2', B(['b2', 'b5'], -86), -95),
    T('t4', 'a4', 'Rastreio de entregas para cooperativas', 'Engenharia de Software', ['logística', 'web'], null, [], -95),
    T('t5', 'a5', 'Medição de consumo de energia em prédios públicos com sensores sem fio', 'Sistemas Embarcados e IoT', ['energia', 'sensores', 'IoT'], 'o3', B(['b2', 'b1'], -104), -110),
    T('t6', 'a6', 'Sistema de reservas para laboratórios da universidade', 'Engenharia de Software', ['reservas', 'web'], 'o2', B(['b3', 'b1'], -85), -95),
    T('t7', 'a7', 'Painel de indicadores para cooperativas de leite', 'Banco de Dados', ['indicadores', 'cooperativas'], 'o1', B(['b1', 'b3'], -150), -160),
    T('t8', 'a8', 'Aplicativo de caronas para estudantes da universidade', 'Engenharia de Software', ['mobilidade', 'aplicativo móvel'], 'o1', B(['b2', 'b1'], -120), -130),
    T('t9', 'a9', 'Controle de acesso a laboratórios com RFID', 'Sistemas Embarcados e IoT', ['RFID', 'controle de acesso'], 'o1', B(['b4', 'b5'], -100), -110),
    T('t10', 'a10', 'Agendamento de consultas para unidades básicas de saúde', 'Engenharia de Software', ['saúde', 'agendamento', 'web'], 'o4', B(['b6', 'b2'], -87), -95)
  ];
  const tr = id => trabalhos.find(t => t.id === id), alunoNome = tid => nome(tr(tid).alunoId);
  const sem = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  /* Substituição na banca da Marina: Renata saiu e Otávio entrou. */
  tr('t3').banca[1].ate = dd(-50); tr('t3').banca.push({ id: 'b3', presidente: false, desde: dd(-50) });
  /* Troca de orientação do Lucas: Sônia orientou até 60 dias atrás. */
  tr('t6').orientadoresAnteriores.push({ id: 'o3', de: dd(-95), ate: dd(-60) });

  const log = [], envios = [], feedbacks = [];
  const L = (tid, autorId, data, txt) => log.push({ id: `g${log.length + 1}`, tid, autorId, data, txt });
  const env = (tid, iid, dia, fora) => {
    const n = envios.filter(e => e.tid === tid && e.iid === iid).length + 1, id = `n${envios.length + 1}`;
    envios.push({ id, tid, iid, nome: `${sem(tituloDe(iid).split(' ')[0])}_${sem(alunoNome(tid)).replace(/ /g, '_')}${n > 1 ? `_v${n}` : ''}.pdf`, tam: 520000 + (envios.length * 389117) % 2400000, data: dd(dia, 9), fora: !!fora, decisao: null });
    L(tid, tr(tid).alunoId, dd(dia, 9), `Entregou ${tituloDe(iid)} (versão ${n})${fora ? ', fora do prazo' : ''}`);
    return id;
  };
  /* As notas de exemplo abaixo estão escritas de 0 a 10 por critério, como na ficha antiga. Aqui viram pontos da rubrica,
     com a mesma nota final de antes, para manter as aprovações e reelaborações do exemplo. */
  const PESOS_ANTIGOS = { banca: [3, 2, 3, 2], orientador: [4, 2, 2, 2], final: [4, 3, 3] };
  const pontos = (ficha, notas) => {
    const max = FICHAS[ficha].criterios.map(c => c[1]), p = PESOS_ANTIGOS[ficha];
    const nota = Math.round(notas.reduce((a, x, k) => a + p[k] * x, 0) / p.reduce((a, x) => a + x, 0) * 10 + 1e-9) / 10;
    const pts = max.map(m => Math.round(m * nota) / 10);
    let dif = Math.round((nota - pts.reduce((a, x) => a + x, 0)) * 10);
    for (let k = pts.length - 1; k >= 0 && dif; k--) {
      while (dif > 0 && pts[k] + 0.1 <= max[k] + 1e-9) { pts[k] = Math.round(pts[k] * 10 + 1) / 10; dif--; }
      while (dif < 0 && pts[k] >= 0.1 - 1e-9) { pts[k] = Math.round(pts[k] * 10 - 1) / 10; dif++; }
    }
    return pts;
  };
  const av = (envioId, autorId, notas, dia, texto) => {
    const e = envios.find(x => x.id === envioId), ficha = itens.find(i => i.id === e.iid).avaliador, pts = pontos(ficha, notas);
    feedbacks.push({ id: `f${feedbacks.length + 1}`, tid: e.tid, iid: e.iid, envioId, autorId, tipo: 'avaliacao', ficha, criterios: pts, nota: notaFicha(ficha, pts), texto: texto || '', data: dd(dia, 15) });
    L(e.tid, autorId, dd(dia, 15), `${nome(autorId)} avaliou ${tituloDe(e.iid)} (versão ${envios.filter(x => x.tid === e.tid && x.iid === e.iid).indexOf(e) + 1})`);
  };
  const decide = envioId => {
    const e = envios.find(x => x.id === envioId), fs = feedbacks.filter(f => f.envioId === envioId);
    const media = fs.reduce((a, f) => a + f.nota, 0) / fs.length, em = Math.max(...fs.map(f => f.data));
    e.decisao = { media, em, ok: media >= PARAM_PADRAO.notaMinima };
    L(e.tid, null, em, `${tituloDe(e.iid)} ${e.decisao.ok ? 'aprovada' : 'voltou para reelaboração'}, média ${media.toFixed(2).replace('.', ',')}`);
  };
  const comentario = (tid, iid, autorId, dia, texto) => feedbacks.push({ id: `f${feedbacks.length + 1}`, tid, iid, envioId: null, autorId, tipo: 'comentario', ficha: null, criterios: null, nota: null, texto, data: dd(dia, 17) });
  const final = (tid, autorId, notas, dia, texto) => {
    const pts = pontos('final', notas);
    feedbacks.push({ id: `f${feedbacks.length + 1}`, tid, iid: 'final', envioId: null, autorId, tipo: 'final', ficha: 'final', criterios: pts, nota: notaFicha('final', pts), texto, data: dd(dia, 16) });
    L(tid, autorId, dd(dia, 16), `${nome(autorId)} registrou a avaliação final`);
  };
  /* Etapa entregue e aprovada de uma vez: envio, notas e decisão. */
  const etapa = (tid, iid, dia, notasPor) => { const e = env(tid, iid, dia); Object.keys(notasPor).forEach((autor, k) => av(e, autor, notasPor[autor], dia + 2 + k)); decide(e); return e; };
  const parecer = (tid, resultado, dia, justificativa) => {
    const t = tr(tid); t.pareceres.push({ id: `p${tid}${t.pareceres.length}`, resultado, justificativa, autorId: t.orientadorId, data: dd(dia, 11) });
    L(tid, t.orientadorId, dd(dia, 11), `Parecer de admissibilidade: ${resultado === 'apto' ? 'Apto' : 'Não apto'} para defesa`);
  };

  trabalhos.forEach(t => {
    L(t.id, 'c1', t.criado, 'TCC cadastrado pela coordenação');
    if (t.orientadorId) L(t.id, 'c1', t.criado + 36e5, `Orientação definida: ${nome(t.orientadoresAnteriores.length ? t.orientadoresAnteriores[0].id : t.orientadorId)}`);
  });
  L('t6', 'c1', dd(-60), 'Orientação trocada: Sônia Krause → Rafael Dias. As orientações anteriores ficam no histórico.');
  [['t1', -88], ['t2', -86], ['t3', -86], ['t5', -104], ['t6', -85], ['t7', -150], ['t8', -120], ['t9', -100], ['t10', -87]].forEach(([tid, d]) => {
    const t = tr(tid), ini = t.banca.filter(m => m.desde === dd(d));
    L(tid, 'c1', dd(d), `Banca confirmada: ${ini.map(m => nome(m.id) + (m.presidente ? ' (presidente)' : '')).join(', ')}`);
  });
  L('t3', 'c1', dd(-50), 'Banca alterada: sai Renata Scherer, que perde o acesso, e entra Otávio Reis');

  /* Ana: Proposta reelaborada e aprovada, TCI aprovado, no TC2. */
  const t1 = tr('t1');
  t1.sugestoes.push({ id: 's1', profId: 'b1', porId: 'a1', data: dd(-91), status: 'aceita' }, { id: 's2', profId: 'b2', porId: 'a1', data: dd(-91), status: 'aceita' }, { id: 's3', profId: 'b2', porId: 'o1', data: dd(-90), status: 'aceita' });
  let e = env('t1', 'e1', -75);
  av(e, 'b1', [6, 6, 7, 6], -73, 'Objetivos amplos demais. Reduzir o escopo ao monitoramento de umidade.');
  av(e, 'b2', [7, 6, 6, 7], -72, 'Faltou comparar com soluções que já existem no mercado.');
  decide(e); t1.reelab.e1 = { prazo: emDias(-65), em: dd(-72, 15) };
  comentario('t1', 'e1', 'o1', -72, 'Ana, vamos reduzir o escopo como a banca pediu. Conversamos na orientação.');
  e = env('t1', 'e1', -66);
  av(e, 'b1', [8, 8, 8, 8], -63, 'Escopo bem ajustado.');
  av(e, 'b2', [9, 8, 8, 9], -62, 'Objetivos claros. Revisar o cronograma do TC2.');
  decide(e);
  e = env('t1', 'e2', -36);
  av(e, 'b1', [9, 9, 8, 9], -31, 'Metodologia boa. Ajustar as referências para a ABNT.');
  av(e, 'b2', [9, 9, 9, 9], -30, 'Referencial completo e bem organizado.');
  decide(e);
  /* Caio: TC1 aprovado e Desenvolvimento esperando a orientação. */
  tr('t2').sugestoes.push({ id: 's4', profId: 'b3', porId: 'o1', data: dd(-88), status: 'aceita' });
  etapa('t2', 'e1', -70, { b1: [8, 7, 8, 8], b3: [8, 8, 8, 8] });
  etapa('t2', 'e2', -35, { b1: [8, 7, 8, 8], b3: [8, 9, 8, 8] });
  env('t2', 'e3', -1);
  /* Marina: TCI entregue fora do prazo e devolvido para reelaboração. */
  etapa('t3', 'e1', -72, { b2: [8, 8, 8, 8], b5: [8, 7, 8, 8] });
  e = env('t3', 'e2', -12, true);
  av(e, 'b2', [6, 6, 6, 5], -6, 'Referencial curto e sem trabalhos recentes.');
  av(e, 'b3', [6, 7, 6, 6], -3, 'A metodologia do capítulo 3 está confusa.');
  decide(e); tr('t3').reelab.e2 = { prazo: emDias(4), em: dd(-3, 15) };
  /* Pedro: sem orientação e sem banca, Proposta esperando a banca. */
  tr('t4').sugestoes.push({ id: 's5', profId: 'b4', porId: 'a4', data: dd(-5), status: 'pendente', motivo: 'Pesquisa com logística.' }, { id: 's6', profId: 'b5', porId: 'a4', data: dd(-5), status: 'pendente', motivo: '' });
  L('t4', 'a4', dd(-5), 'Sugeriu Fábio Kist e Renata Scherer para a banca');
  env('t4', 'e1', -70);
  /* Laura (contas aluno2, orientador2 e banca2): TC1 aprovado, Desenvolvimento ainda não entregue. */
  etapa('t10', 'e1', -70, { b6: [8, 8, 7, 8], b2: [8, 8, 8, 8] });
  etapa('t10', 'e2', -36, { b6: [8, 8, 8, 9], b2: [9, 8, 8, 8] });
  /* Júlia: defesa realizada, falta a avaliação final do Davi. */
  etapa('t5', 'e1', -100, { b2: [8, 8, 8, 8], b1: [8, 9, 8, 8] });
  etapa('t5', 'e2', -80, { b2: [9, 8, 8, 9], b1: [8, 8, 8, 8] });
  etapa('t5', 'e3', -60, { o3: [8, 8, 8, 8] });
  etapa('t5', 'e4', -48, { o3: [8, 9, 8, 8] });
  etapa('t5', 'e5', -35, { o3: [9, 8, 8, 9] });
  parecer('t5', 'apto', -28, 'Texto completo, testes documentados e normas aplicadas.');
  env('t5', 'e6', -22);
  tr('t5').defesa = { data: emDias(-2), hora: '10:00', local: 'Sala 305, bloco 31', link: '', status: 'realizada', agendadaEm: dd(-20), realizadaEm: dd(-2, 12), historico: [] };
  L('t5', 'o3', dd(-20), `Defesa agendada para ${dia(emDias(-2))}, 10:00, Sala 305, bloco 31`);
  L('t5', 'c1', dd(-2, 12), 'Defesa registrada como realizada');
  final('t5', 'b2', [9, 9, 10], -1, 'Apresentação segura e boas respostas na arguição.');
  /* Lucas: Proposta reenviada fora do prazo, com uma das duas notas da banca. */
  e = env('t6', 'e1', -70);
  av(e, 'b3', [6, 5, 5, 6], -64, 'O problema não está delimitado.');
  av(e, 'b1', [6, 6, 7, 6], -62, 'Falta definir quais laboratórios entram no sistema.');
  decide(e); tr('t6').reelab.e1 = { prazo: emDias(-55), em: dd(-62, 15) };
  e = env('t6', 'e1', -3, true);
  av(e, 'b3', [8, 7, 8, 8], -1, 'Agora o problema está claro.');
  /* Bianca: TCC aprovado e encerrado. */
  etapa('t7', 'e1', -140, { b1: [8, 8, 8, 8], b3: [9, 8, 8, 9] });
  etapa('t7', 'e2', -110, { b1: [9, 9, 8, 9], b3: [8, 9, 8, 8] });
  etapa('t7', 'e3', -80, { o1: [9, 8, 8, 9] });
  etapa('t7', 'e4', -65, { o1: [8, 9, 8, 8] });
  etapa('t7', 'e5', -45, { o1: [9, 9, 9, 8] });
  parecer('t7', 'apto', -40, 'Trabalho completo e pronto para a banca.');
  env('t7', 'e6', -32);
  tr('t7').defesa = { data: emDias(-12), hora: '14:00', local: 'Sala 210, bloco 31', link: '', status: 'realizada', agendadaEm: dd(-30), realizadaEm: dd(-12, 16), historico: [] };
  L('t7', 'o1', dd(-30), `Defesa agendada para ${dia(emDias(-12))}, 14:00, Sala 210, bloco 31`);
  L('t7', 'c1', dd(-12, 16), 'Defesa registrada como realizada');
  final('t7', 'b1', [9, 9, 10], -12, 'Ótimo trabalho, com resultados aplicáveis às cooperativas.');
  final('t7', 'b3', [9, 8, 9], -11, 'Boa apresentação. A conclusão poderia discutir melhor as limitações.');
  Object.assign(tr('t7'), { resultado: 'aprovado', media: 9, encerradoEm: dd(-11, 16) });
  L('t7', null, dd(-11, 16), 'Resultado final: Aprovado, média 9,00. TCC encerrado.');
  /* Tomás: parecer Não apto, Documento final refeito, defesa agendada e remarcada. */
  etapa('t8', 'e1', -110, { b2: [8, 8, 8, 8], b1: [8, 7, 8, 8] });
  etapa('t8', 'e2', -90, { b2: [8, 9, 8, 8], b1: [8, 8, 8, 8] });
  etapa('t8', 'e3', -60, { o1: [8, 8, 8, 8] });
  etapa('t8', 'e4', -45, { o1: [7, 8, 7, 8] });
  etapa('t8', 'e5', -24, { o1: [7, 8, 7, 8] });
  parecer('t8', 'nao', -20, 'Faltam os resultados dos testes de carga no capítulo 5.');
  tr('t8').reelab.e5 = { prazo: emDias(-13), em: dd(-20, 11) };
  etapa('t8', 'e5', -14, { o1: [8, 9, 8, 8] });
  parecer('t8', 'apto', -6, 'Os testes de carga foram incluídos e analisados.');
  env('t8', 'e6', -4);
  tr('t8').defesa = { data: emDias(9), hora: '14:00', local: 'Auditório do bloco 53', link: '', status: 'agendada', agendadaEm: dd(-5), historico: [{ data: emDias(7), hora: '09:00', local: 'Auditório do bloco 53', em: dd(-3) }] };
  L('t8', 'o1', dd(-5), `Defesa agendada para ${dia(emDias(7))}, 09:00, Auditório do bloco 53`);
  L('t8', 'o1', dd(-3), `Defesa remarcada: ${dia(emDias(7))}, 09:00 → ${dia(emDias(9))}, 14:00`);
  /* Gustavo: Documento final aprovado, esperando o parecer. */
  etapa('t9', 'e1', -95, { b4: [8, 8, 8, 8], b5: [8, 9, 8, 8] });
  etapa('t9', 'e2', -75, { b4: [9, 8, 8, 9], b5: [8, 8, 8, 8] });
  etapa('t9', 'e3', -50, { o1: [8, 8, 8, 8] });
  etapa('t9', 'e4', -30, { o1: [8, 9, 8, 8] });
  etapa('t9', 'e5', -8, { o1: [9, 8, 8, 9] });

  const O = (tid, autorId, n, presente, assuntos, encaminhamentos) => ({ id: `o${tid}${n}`, tid, autorId, data: emDias(n), presente, assuntos, encaminhamentos, registrado: dd(n, 18) });
  const orientacoes = [
    O('t1', 'o1', -80, true, 'Definição do tema e do problema.', 'Ler dois TCs da biblioteca sobre irrigação e trazer o recorte.'),
    O('t1', 'o1', -70, true, 'Ajustes pedidos pela banca na Proposta.', 'Reduzir o escopo e reescrever os objetivos até a nova entrega.'),
    O('t1', 'o1', -45, false, '', ''),
    O('t1', 'o1', -12, true, 'Fechamento do TCI e plano do TC2.', 'Montar a arquitetura do aplicativo.'),
    O('t1', 'o1', -5, true, 'Arquitetura do aplicativo e escolha dos sensores.', 'Enviar o diagrama de componentes antes da próxima reunião.'),
    O('t2', 'o1', -20, true, 'Conjunto de imagens e rotulagem.', 'Rotular 500 imagens de falhas antes da entrega do desenvolvimento.'),
    O('t3', 'o2', -60, true, 'Recorte do chatbot.', 'Levantar os chamados mais comuns do setor de TI.'),
    O('t3', 'o2', -20, true, 'Referencial teórico.', 'Incluir trabalhos publicados de 2023 a 2025.'),
    O('t5', 'o3', -55, true, 'Instalação dos sensores no prédio piloto.', 'Coletar duas semanas de dados.'),
    O('t6', 'o3', -75, true, 'Escolha do tema.', 'Conversar com o setor de laboratórios.'),
    O('t6', 'o2', -40, true, 'Reescrita da Proposta.', 'Delimitar o problema a um laboratório.'),
    O('t8', 'o1', -18, true, 'Testes de carga pedidos no parecer.', 'Rodar os testes com 200 usuários e incluir no capítulo 5.'),
    O('t9', 'o1', -10, true, 'Revisão final do texto.', 'Corrigir as figuras do capítulo 4.'),
    O('t10', 'o4', -15, true, 'Plano do TC2 e telas do agendamento.', 'Montar o protótipo das telas antes da entrega do desenvolvimento.')
  ];
  orientacoes.forEach(o => L(o.tid, o.autorId, o.registrado, `Orientação de ${dia(o.data)} registrada${o.presente ? '' : ' (ausência)'}`));

  const biblioteca = ACERVO.map((c, i) => ({
    id: `l${i + 1}`, titulo: c[0], autor: c[1], orientador: c[2], curso: c[3], area: c[4], ano: c[5], paginas: c[6], palavras: c[7], resumo: c[8], downloads: c[9],
    banca: PARES_BANCA[i % 3], defesa: `${c[5]}-${i % 2 ? '12' : '07'}-${String(3 + (i * 3) % 24).padStart(2, '0')}`, status: 'publicado', enviadoPor: null
  }));
  biblioteca.push({
    id: 'l25', titulo: 'Assistente de voz para consulta ao acervo de bibliotecas', autor: 'Roberta Siqueira', orientador: 'Paula Mendes', curso: 'Ciência da Computação', area: 'Inteligência Artificial', ano: 2026, paginas: 58,
    palavras: ['assistente de voz', 'bibliotecas'], resumo: 'Desenvolve um assistente que responde perguntas sobre o acervo e avalia a precisão das respostas.', downloads: 0,
    banca: ['Davi Antunes', 'Lia Ferreira'], defesa: emDias(-20), status: 'pendente', enviadoPor: 'o1'
  });
  let nv = 0;
  const A = (para, n, txt, link) => ({ id: `v${++nv}`, para, txt, link, data: dd(n, 12) });
  return {
    param: Object.assign({}, PARAM_PADRAO),
    usuarios, trabalhos, itens, envios, feedbacks, orientacoes, log,
    conversas: [
      { id: 'c1', participantes: ['a1', 'o1'] }, { id: 'c2', participantes: ['a2', 'o1'] }, { id: 'c3', participantes: ['a3', 'o2'] },
      { id: 'c4', participantes: ['a1', 'a2'] }, { id: 'c5', participantes: ['o1', 'c1'] }, { id: 'c6', participantes: ['b1', 'c1'] }, { id: 'c7', participantes: ['a4', 'c1'] }
    ],
    mensagens: [
      { id: 'm1', cid: 'c1', autorId: 'o1', texto: 'Ana, li o TCI. Pode seguir para a implementação.', data: da(-6) },
      { id: 'm2', cid: 'c1', autorId: 'a1', texto: 'Obrigada, professora! Posso mandar a arquitetura antes da entrega?', data: da(-6) + 36e5 },
      { id: 'm3', cid: 'c1', autorId: 'o1', texto: 'Pode sim. Manda por aqui e a gente fecha na reunião.', data: da(-1) },
      { id: 'm4', cid: 'c2', autorId: 'a2', texto: 'Professora, enviei o desenvolvimento ontem. Consegue olhar até sexta?', data: agora - 72e5 },
      { id: 'm5', cid: 'c3', autorId: 'o2', texto: 'Marina, vi as notas da banca no TCI. Vamos revisar juntos amanhã.', data: da(-2) },
      { id: 'm6', cid: 'c4', autorId: 'a2', texto: 'Ana, qual modelo de referência tu usou no TCI?', data: da(-3) },
      { id: 'm7', cid: 'c4', autorId: 'a1', texto: 'O da biblioteca, o TC da Fernanda Moraes ajudou bastante.', data: da(-3) + 18e5 },
      { id: 'm8', cid: 'c5', autorId: 'c1', texto: 'Paula, consegue pegar mais um orientando este semestre?', data: da(-4) },
      { id: 'm9', cid: 'c5', autorId: 'o1', texto: 'Consigo um. Qual é o tema?', data: da(-4) + 72e5 },
      { id: 'm10', cid: 'c6', autorId: 'c1', texto: 'Davi, confirmei tua participação nas bancas da Ana e do Caio.', data: da(-8) },
      { id: 'm11', cid: 'c7', autorId: 'a4', texto: 'Professora, ainda estou sem orientação definida.', data: da(-1) }
    ],
    reunioes: [
      { id: 'r1', tid: 't1', orientadorId: 'o1', data: emDias(3), hora: '14:00', assunto: 'Revisar a arquitetura do aplicativo', status: 'aceita', link: 'https://meet.google.com/exe-mplo-abc' },
      { id: 'r2', tid: 't2', orientadorId: 'o1', data: emDias(2), hora: '16:30', assunto: 'Dúvida sobre os testes', status: 'pendente', link: '' },
      { id: 'r3', tid: 't1', orientadorId: 'o1', data: emDias(-12), hora: '10:00', assunto: 'Fechamento do TCI', status: 'aceita', link: '' },
      { id: 'r4', tid: 't9', orientadorId: 'o1', data: emDias(3), hora: '14:30', assunto: 'Preparação para a defesa', status: 'pendente', link: '' },
      { id: 'r5', tid: 't3', orientadorId: 'o2', data: emDias(1), hora: '09:00', assunto: 'Reelaboração do TCI', status: 'aceita', link: '' }
    ],
    avisos: [
      A(['a1'], -30, 'TCI aprovado pela banca, média 8,85.', '#/entregas/t1/e2'),
      A(['a1'], -5, `Paula Mendes registrou a orientação de ${dia(emDias(-5))}.`, '#/tcc/t1/orientacoes'),
      A(['a1'], -2, `Reunião de ${dia(emDias(3))}, 14:00, aceita pela orientação.`, '#/agenda'),
      A(['o1'], -1, 'Caio Souza entregou Desenvolvimento e implementação (versão 1).', '#/entregas/t2/e3'),
      A(['o1'], -2, 'Documento final de Gustavo Rhoden aprovado. Falta o parecer de admissibilidade.', '#/tcc/t9/defesa'),
      A(['b1'], -2, 'Defesa de Júlia Prass registrada. Falta a sua avaliação final.', '#/tcc/t5/defesa'),
      A(['b1'], -3, 'Lucas Weber entregou a versão 2 da Proposta.', '#/entregas/t6/e1'),
      A(['c1'], -5, 'Pedro Nunes sugeriu 2 professores para a banca.', '#/banca'),
      A(['a3'], -3, `O TCI voltou para reelaboração. Novo prazo: ${dia(emDias(4))}.`, '#/entregas/t3/e2')
    ],
    vistos: {},
    biblioteca,
    salvos: { a1: ['l2', 'l6'] },
    leitura: { 'a1:c1': da(-2), 'o1:c1': agora, 'o1:c2': da(-1), 'o2:c3': agora, 'a3:c3': da(-3), 'a1:c4': agora, 'a2:c4': agora, 'o1:c5': agora, 'c1:c5': agora, 'c1:c6': agora, 'b1:c6': agora, 'a4:c7': agora }
  };
}
