'use strict';
/* Esboço: os dados ficam no navegador e o login é simulado. Nada aqui vale como autenticação real. */
const CHAVE = 'central-tcc-v5', SESSAO = 'central-tcc-sessao', SENHA = '1234';
const MESES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const PAPEL = { aluno: 'Aluno', orientador: 'Orientação', coordenador: 'Coordenação', banca: 'Banca' };
const NAV = {
  aluno: [['inicio','Início','casa'],['tcc','Meu TCC','capelo'],['entregas','Entregas','arquivo'],['agenda','Agenda','calendario'],['chat','Bate-papo','balao'],['biblioteca','Biblioteca','livro']],
  orientador: [['inicio','Início','casa'],['entregas','Entregas','arquivo'],['agenda','Agenda','calendario'],['chat','Bate-papo','balao'],['biblioteca','Biblioteca','livro']],
  coordenador: [['painel','Painel','grafico'],['tccs','TCCs','arquivo'],['banca','Bancas','selo'],['prazos','Prazos','relogio'],['usuarios','Usuários','pessoas'],['agenda','Agenda','calendario'],['historico','Histórico','historico'],['chat','Bate-papo','balao'],['biblioteca','Biblioteca','livro']],
  banca: [['entregas','Avaliações','arquivo'],['defesas','Defesas','capelo'],['agenda','Agenda','calendario'],['chat','Bate-papo','balao'],['biblioteca','Biblioteca','livro']]
};
/* Telas fora do menu: a ficha do TCC abre a partir das listas. A chave do menu acende junto. */
const EXTRA = { orientador: { tcc: 'inicio' }, coordenador: { tcc: 'tccs', entregas: 'tccs' }, banca: { tcc: 'defesas' }, aluno: {} };
const ICONES = {
  casa: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  arquivo: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5"/>',
  calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  balao: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  livro: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  pessoas: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.4a6.5 6.5 0 0 1 3.5 5.6"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  sair: '<path d="M9 21H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h4M16 17l5-5-5-5M21 12H9"/>',
  busca: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  subir: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
  olho: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  mais: '<path d="M12 5v14M5 12h14"/>',
  fechar: '<path d="M6 6l12 12M18 6 6 18"/>',
  esquerda: '<path d="m15 6-6 6 6 6"/>',
  direita: '<path d="m9 6 6 6-6 6"/>',
  baixo: '<path d="m6 9 6 6 6-6"/>',
  salvar: '<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/>',
  clipe: '<path d="m21 11-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.9-8.9a3.7 3.7 0 0 1 5.2 5.2l-8.9 8.9a1.8 1.8 0 0 1-2.6-2.6l8.1-8.1"/>',
  copiar: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
  filtro: '<path d="M3 6h18M7 12h10M10 18h4"/>',
  capelo: '<path d="M2 9.5 12 5l10 4.5L12 14z"/><path d="M6 11.5V16c3.5 2.5 8.5 2.5 12 0v-4.5M22 9.5V15"/>',
  grafico: '<path d="M3 21h18"/><path d="M6 17v-5M11 17V6M16 17v-8M21 17v-3"/>',
  selo: '<circle cx="12" cy="9" r="6"/><path d="m8.5 13.8-1.5 7.2 5-3 5 3-1.5-7.2"/>',
  historico: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',
  sino: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  baixar: '<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
  alerta: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>',
  cadeado: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  externo: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  imprimir: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="1"/><path d="M6 14h12v7H6z"/>'
};
const ic = (n, s) => `<svg class="ic" width="${s || 18}" height="${s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[n]}</svg>`;
const esc = s => String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const novoId = () => Math.random().toString(36).slice(2, 10);
/* Texto sem acento e em minúsculas: "visao" encontra "Visão". */
const norm = s => String(s === undefined || s === null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function marcar(txt, q) {
  const s = String(txt), termos = norm(q).split(/\s+/).filter(t => t.length > 1), base = Array.from(s, c => norm(c) || c).join('');
  if (!termos.length || base.length !== s.length) return esc(s);
  const trechos = [];
  termos.forEach(t => { for (let i = base.indexOf(t); i >= 0; i = base.indexOf(t, i + 1)) trechos.push([i, i + t.length]); });
  trechos.sort((a, b) => a[0] - b[0]);
  let out = '', pos = 0;
  trechos.forEach(([a, b]) => { if (a < pos) return; out += `${esc(s.slice(pos, a))}<mark>${esc(s.slice(a, b))}</mark>`; pos = b; });
  return out + esc(s.slice(pos));
}

/* Datas */
const hoje = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const paraIso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const emDias = n => { const d = hoje(); d.setDate(d.getDate() + n); return paraIso(d); };
const deIso = s => new Date(s + 'T12:00:00');
const diasAte = s => Math.round((deIso(s) - new Date(hoje().getTime() + 432e5)) / 864e5);
const dia = s => { const d = deIso(s); return `${d.getDate()} ${MESES[d.getMonth()].slice(0, 3)}`; };
const quando = s => { const n = diasAte(s); return n === 0 ? 'hoje' : n === 1 ? 'amanhã' : n === -1 ? 'ontem' : n > 0 ? `em ${n} dias` : `há ${-n} dias`; };
const diaDe = ms => dia(paraIso(new Date(ms)));
const horaDe = ms => { const d = new Date(ms); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
const momento = ms => paraIso(new Date(ms)) === paraIso(new Date()) ? horaDe(ms) : `${diaDe(ms)}, ${horaDe(ms)}`;
const dataHora = ms => `${diaDe(ms)} ${new Date(ms).getFullYear()}, ${horaDe(ms)}`;
const nota = n => n === null || n === undefined ? '–' : Number(n).toFixed(1).replace('.', ',');
const tamanho = b => b > 1048576 ? `${(b / 1048576).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(b / 1024))} KB`;
const jaPassou = (data, h) => new Date(`${data}T${h || '00:00'}:00`).getTime() <= Date.now();

/* Arquivos enviados ficam no IndexedDB do navegador, que aguenta PDFs grandes. */
const arquivos = {
  abrir() {
    return new Promise((ok, erro) => {
      const pedido = indexedDB.open('central-tcc-arquivos', 1);
      pedido.onupgradeneeded = () => pedido.result.createObjectStore('arquivos');
      pedido.onsuccess = () => ok(pedido.result);
      pedido.onerror = () => erro(pedido.error);
    });
  },
  guardar(id, blob) {
    return this.abrir().then(base => new Promise(ok => {
      const tx = base.transaction('arquivos', 'readwrite');
      tx.objectStore('arquivos').put(blob, id);
      tx.oncomplete = () => ok(true);
      tx.onerror = () => ok(false);
    })).catch(() => false);
  },
  ler(id) {
    return this.abrir().then(base => new Promise(ok => {
      const pedido = base.transaction('arquivos').objectStore('arquivos').get(id);
      pedido.onsuccess = () => ok(pedido.result || null);
      pedido.onerror = () => ok(null);
    })).catch(() => null);
  }
};
function salvarArquivo(blob, nome) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = nome;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}
function copiar(texto) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(texto).catch(() => copiarAntigo(texto));
  return Promise.resolve(copiarAntigo(texto));
}
function copiarAntigo(texto) {
  const t = document.createElement('textarea');
  t.value = texto; document.body.appendChild(t); t.select();
  document.execCommand('copy'); t.remove();
}
/* PDF de uma página para os trabalhos de exemplo, que não têm arquivo de verdade. */
function pdfSimples(blocos) {
  const hex = t => `<${Array.from(t, c => { const n = c.charCodeAt(0); return (n < 256 ? n : 45).toString(16).padStart(2, '0'); }).join('')}>`;
  const quebrar = (t, max) => t.split(' ').reduce((l, p) => { const u = l[l.length - 1]; if ((u + ' ' + p).trim().length > max) l.push(p); else l[l.length - 1] = (u + ' ' + p).trim(); return l; }, ['']);
  let y = 770, c = 'BT\n';
  blocos.forEach(b => {
    quebrar(b.t, Math.floor(475 / (b.s * 0.52))).forEach(l => { c += `/${b.b ? 'F2' : 'F1'} ${b.s} Tf 1 0 0 1 60 ${y} Tm ${hex(l)} Tj\n`; y -= b.s * 1.45; });
    y -= b.m || 0;
  });
  c += 'ET';
  const objs = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    `<< /Length ${c.length} >>\nstream\n${c}\nendstream`];
  let out = '%PDF-1.4\n';
  const pos = objs.map((o, i) => { const p = out.length; out += `${i + 1} 0 obj\n${o}\nendobj\n`; return p; });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${pos.map(p => `${String(p).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Blob([out], { type: 'application/pdf' });
}

/* Armazenamento */
function ler() { try { const s = localStorage.getItem(CHAVE); if (s) { const d = JSON.parse(s); if (d && d.param && d.log) return d; } } catch (e) {} return exemplo(); }
function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(db)); return true; }
  catch (e) { aviso('Não foi possível salvar no navegador. Libere espaço e tente de novo.'); return false; }
}
let sessaoMemoria = null;
function sessao(id) {
  if (id !== undefined) {
    sessaoMemoria = id;
    try { id ? sessionStorage.setItem(SESSAO, id) : sessionStorage.removeItem(SESSAO); } catch (e) {}
    return id;
  }
  try { return sessionStorage.getItem(SESSAO) || sessaoMemoria; } catch (e) { return sessaoMemoria; }
}
let db = ler();
const estado = { mes: new Date(hoje().getFullYear(), hoje().getMonth(), 1), ft: { q: '', orientador: '', situacao: '', fase: '', atraso: false, semOrientacao: false }, uf: { papel: '', q: '' }, hf: { q: '', tid: '' }, bf: 'todos' };

/* Consultas que dependem da sessão */
const eu = () => pessoa(sessao());
const reunioesDe = u => { if (u.papel === 'coordenador' || u.papel === 'banca') return []; const ids = visiveis(u).map(t => t.id); return db.reunioes.filter(r => ids.includes(r.tid) && (u.papel !== 'orientador' || (r.orientadorId || trabalho(r.tid).orientadorId) === u.id)); };
const paraAceitar = u => reunioesDe(u).filter(r => r.status === 'pendente').sort((a, b) => a.data.localeCompare(b.data));

/* Partes reutilizadas */
const status = s => `<span class="st ${s.cor}">${esc(s.txt)}</span>`;
const cabeca = (titulo, sub, acao) => `<div class="cabeca"><div><h1>${esc(titulo)}</h1>${sub ? `<p class="sub">${esc(sub)}</p>` : ''}</div>${acao || ''}</div>`;
const barra = (feitos, total) => `<div class="barra" aria-hidden="true"><i style="width:${total ? Math.round(feitos / total * 100) : 0}%"></i></div>`;
const faseTag = f => `<span class="fase" title="Fase ${f}">${f}</span>`;
const obr = rot => `<span>${esc(rot)} <span class="obr" aria-hidden="true">*</span></span>`;
const notaObr = '<p class="ajuda">Campos com <span class="obr">*</span> são obrigatórios.</p>';
const erroP = '<p class="erro" role="alert" hidden></p>';
const vazioCard = txt => `<div class="lista"><p class="vazio">${esc(txt)}</p></div>`;
const semPermissao = txt => `<div class="estado">${ic('cadeado', 28)}<h1>Acesso restrito</h1><p>${esc(txt || 'Seu perfil não tem permissão para ver esta página.')}</p><a class="btn sec" href="#/">Voltar ao início</a></div>`;
const estadoErro = (titulo, txt) => `<div class="estado">${ic('alerta', 28)}<h1>${esc(titulo)}</h1><p>${esc(txt)}</p><a class="btn sec" href="#/">Voltar ao início</a></div>`;
function erroForm(f, msg) {
  const p = f.querySelector('.erro');
  if (!p) return aviso(msg);
  p.textContent = msg; p.hidden = false; p.scrollIntoView({ block: 'nearest' });
}
const linkExterno = (href, txt, cls) => `<a class="${cls || 'btn sec peq'}" href="${esc(href)}" target="_blank" rel="noopener">${esc(txt)}${ic('externo', 14)}</a>`;
/* Campo do link do Google Meet, usado ao pedir, aceitar e remarcar reunião. */
const campoLink = (valor, dica) => `<label class="campo">Link do Google Meet<input type="url" name="link" value="${esc(valor || '')}" placeholder="https://meet.google.com/..."><span class="ajuda">Opcional${dica ? '. ' + dica : ''}. ${linkExterno('https://meet.google.com/new', 'Criar sala no Google Meet', 'link')}</span></label>`;
const linkInvalido = link => link && !/^https?:\/\/\S+\.\S+/.test(link);

/* Início */
function vInicio() { return eu().papel === 'aluno' ? inicioAluno() : inicioOrientador(); }

function resumoTcc(t) {
  const ps = passos(t), sit = situacaoTcc(t), pct = progresso(t), feitas = ps.filter(p => p.st === 'concluida').length;
  return `<section class="card resumo-tcc">
    <div class="fase grande" title="Fase atual">${faseDe(t)}</div>
    <div><p class="rot">Situação do TCC</p><p class="grande">${status(sit)}</p><p class="sub">${ativo(t) ? (faseDe(t) === 'TC1' ? 'Primeira fase: Proposta e TCI.' : 'Segunda fase: desenvolvimento, parecer e defesa.') : `Encerrado em ${diaDe(t.encerradoEm)}, média final ${nota2(t.media)}.`}</p></div>
    <div class="resumo-prog"><p class="rot">Progresso</p><strong>${pct}%</strong>${barra(pct, 100)}<span>${feitas} de ${ps.length} etapas concluídas</span></div>
  </section>`;
}

function inicioAluno() {
  const me = eu(), t = doAluno(me.id);
  if (!t) return cabeca(`Olá, ${primeiro(me.nome)}`) + vazioCard('Seu TCC ainda não foi cadastrado pela coordenação. Quando for, ele aparece aqui.');
  const ps = passos(t);
  const prox = ps.find(p => !p.fixo && (p.st === 'aberta' || p.st === 'reelaboracao') && !liberaEnvio(t, p.item));
  const ult = db.envios.filter(e => e.tid === t.id && e.decisao).sort((a, b) => b.decisao.em - a.decisao.em)[0];
  const reu = db.reunioes.filter(r => r.tid === t.id && r.status === 'aceita' && diasAte(r.data) >= 0).sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora))[0];
  const pend = pendencias(me);
  return cabeca(`Olá, ${primeiro(me.nome)}`, t.tema) + resumoTcc(t) + `<div class="grade">
    <section class="card"><p class="rot">Próximo prazo</p>${prox
      ? `<p class="grande">${esc(prox.titulo)}</p><p class="sub">${prox.st === 'reelaboracao' ? 'Reelaboração até ' : ''}${dia(prox.prazo)}, ${quando(prox.prazo)}</p><a class="btn" href="#/entregas/${t.id}/${prox.id}">${prox.st === 'reelaboracao' ? 'Reenviar documento' : 'Enviar entrega'}</a>`
      : `<p class="grande">${ativo(t) ? 'Nada para entregar agora' : 'TCC encerrado'}</p><p class="sub">${ativo(t) ? 'A próxima etapa abre depois da avaliação.' : ''}</p>`}</section>
    <section class="card"><p class="rot">Última avaliação</p>${ult
      ? `<p class="grande">${esc(item(ult.iid).titulo)}: ${ult.decisao.ok ? 'aprovada' : 'reelaboração'}</p><p class="sub">${item(ult.iid).avaliador === 'banca' ? 'Média da banca' : 'Nota da orientação'} ${nota2(ult.decisao.media)}, ${diaDe(ult.decisao.em)}</p><a class="vermais" href="#/entregas/${t.id}/${ult.iid}">Ver as notas por critério</a>`
      : '<p class="sub">Nenhuma avaliação concluída ainda.</p>'}</section>
    <section class="card"><p class="rot">Avisos e pendências</p>${pend.length
      ? `<div class="mini-lista">${pend.slice(0, 4).map(p => `<a href="${p.link}"><i class="ponto ${p.cor}"></i>${esc(p.txt)}</a>`).join('')}</div>`
      : '<p class="sub">Nenhuma pendência.</p>'}<button class="link vermais" data-acao="avisos">Ver todas as notificações</button></section>
    <section class="card"><p class="rot">Próxima reunião</p>${reu
      ? `<p class="grande">${dia(reu.data)}, ${esc(reu.hora)}</p><p class="sub">${esc(reu.assunto)}</p>${reu.link ? `<p>${linkExterno(reu.link, 'Entrar no Meet', 'link')}</p>` : ''}`
      : '<p class="sub">Nenhuma reunião marcada.</p>'}<a class="vermais" href="#/agenda">Abrir agenda</a></section>
  </div>`;
}

function inicioOrientador() {
  const me = eu(), meus = visiveis(me).slice().sort((a, b) => ativo(b) - ativo(a) || alunoDe(a).nome.localeCompare(alunoDe(b).nome));
  const pend = pendentesDeAvaliar(me);
  const atrasos = meus.filter(ativo).reduce((s, t) => s + passos(t).filter(p => atrasada(p) && !liberaEnvio(t, p.item)).length, 0);
  const rows = meus.map(t => {
    const ps = passos(t), espera = pend.filter(x => x.t === t).length, atr = ps.filter(p => atrasada(p) && !liberaEnvio(t, p.item)).length, pct = progresso(t);
    const sinal = !ativo(t) ? { txt: 'Encerrado', cor: 'cinza' } : atr ? { txt: pl(atr, 'atrasada', 'atrasadas'), cor: 'vermelho' } : espera ? { txt: espera === 1 ? '1 para avaliar' : `${espera} para avaliar`, cor: 'ambar' } : { txt: 'Em dia', cor: 'verde' };
    return `<a class="linha c-orientandos" href="#/tcc/${t.id}">
      <div class="t">${esc(alunoDe(t).nome)}<small>${esc(t.tema)}</small></div>
      <div>${faseTag(faseDe(t))}</div>
      <div>${status(situacaoTcc(t))}</div>
      <div class="mini">${barra(pct, 100)}<span>${pct}%</span></div>
      <div>${status(sinal)}</div></a>`;
  }).join('');
  return cabeca(`Olá, ${primeiro(me.nome)}`) + `<div class="numeros quatro">
    <a href="#/entregas"><strong>${pend.length}</strong><span>Avaliações pendentes</span></a>
    <a href="#/entregas"><strong>${atrasos}</strong><span>Entregas atrasadas</span></a>
    <a href="#/agenda"><strong>${paraAceitar(me).length}</strong><span>Reuniões para aceitar</span></a>
    <a href="#/chat"><strong>${qtdNaoLidas(me)}</strong><span>Mensagens novas</span></a>
  </div><h2 class="titulo-sec">Orientandos</h2>
  <div class="lista"><div class="cab c-orientandos"><div>Aluno</div><div>Fase</div><div>Situação</div><div>Progresso</div><div>Pendências</div></div>${rows || '<p class="vazio">Nenhum orientando ainda.</p>'}</div>
  <p class="ajuda rodape">Clique no aluno para abrir a ficha completa: etapas, banca, orientações, parecer, defesa e histórico.</p>`;
}

/* Entregas */
function vEntregas(r) {
  const me = eu();
  if (r[1] && r[2]) return detalheEntrega(r[1], r[2]);
  return me.papel === 'aluno' ? entregasAluno(r[1]) : entregasRevisao(r[1]);
}

function entregasAluno(faseEscolhida) {
  const t = doAluno(eu().id);
  if (!t) return cabeca('Entregas') + vazioCard('Seu TCC ainda não foi cadastrado pela coordenação.');
  const fase = faseEscolhida === 'TC1' || faseEscolhida === 'TC2' ? faseEscolhida : faseDe(t);
  const ps = passos(t).filter(p => p.fase === fase);
  const abas = `<nav class="abas" aria-label="Fase">${['TC1', 'TC2'].map(f => `<a href="#/entregas/${f}" aria-current="${f === fase}">${f === 'TC1' ? 'TC1: Proposta e TCI' : 'TC2: desenvolvimento e defesa'}</a>`).join('')}</nav>`;
  const rows = ps.map(p => {
    const href = p.fixo ? `#/tcc/${t.id}/defesa` : `#/entregas/${t.id}/${p.id}`, envs = p.fixo ? [] : enviosDe(t.id, p.id);
    const nt = p.st === 'concluida' && typeof p.media === 'number' ? nota2(p.media) : '–';
    return `<a class="linha c-entregas" href="${href}">
      <div class="t">${esc(p.titulo)}<small>${p.fixo ? (p.id === 'parecer' ? 'Emitido pela orientação' : p.id === 'defesa' ? 'Agendada pela orientação' : 'Notas da banca após a defesa') : `${p.st === 'reelaboracao' ? 'Reelaborar até' : 'Prazo'} ${dia(p.prazo)} · ${p.avaliador === 'banca' ? 'avaliada pela banca' : p.avaliador === 'orientador' ? 'avaliada pela orientação' : 'sem avaliação'}`}</small></div>
      <div>${status(statusEtapa(p))}</div>
      <div data-r="Nota"${nt === '–' ? ' class="sem-nota"' : ''}>${nt}</div>
      <div data-r="Versões"${envs.length ? '' : ' class="sem-nota"'}>${envs.length || '–'}</div></a>`;
  }).join('');
  const fim = tc1Concluido(t), m1 = mediaFase(t, 'TC1');
  const faixa = fase === 'TC1' && fim ? `<div class="alerta ok">${ic('capelo')}<div><strong>TC1 concluído em ${diaDe(fim)}</strong><span>Média das etapas do TC1: ${nota2(m1)}. Os registros continuam aqui para consulta.</span></div></div>`
    : fase === 'TC2' && faseDe(t) === 'TC1' ? `<div class="alerta">${ic('cadeado')}<div><strong>O TC2 abre quando o TC1 for concluído</strong><span>Proposta e TCI precisam ser aprovados pela banca.</span></div></div>` : '';
  return cabeca('Entregas', `${alunoDe(t).nome} · ${t.tema}`) + abas + faixa + `<div class="lista"><div class="cab c-entregas"><div>Etapa</div><div>Situação</div><div>Nota</div><div>Versões</div></div>${rows}</div>`;
}

function entregasRevisao(filtro) {
  const me = eu(), banca = me.papel === 'banca', meus = visiveis(me).filter(ativo);
  if (!meus.length) return cabeca(banca ? 'Avaliações' : 'Entregas') + vazioCard(banca ? 'Nenhum trabalho em que você está na banca confirmada.' : 'Nenhum orientando com TCC ativo.');
  const alvo = meus.find(t => t.id === filtro);
  const abas = `<nav class="abas" aria-label="Filtrar por aluno"><a href="#/entregas" aria-current="${!alvo}">Todos</a>${meus.map(t => `<a href="#/entregas/${t.id}" aria-current="${!!alvo && alvo.id === t.id}">${esc(alunoDe(t).nome)}</a>`).join('')}</nav>`;
  const pares = [];
  (alvo ? [alvo] : meus).forEach(t => itens().forEach(i => { if (podeVerEtapa(me, t, i) && (alvo || enviosDe(t.id, i.id).length)) pares.push({ t, i, p: passoDe(t, i.id), env: enviosDe(t.id, i.id)[0] }); }));
  pares.sort((a, b) => (podeAvaliar(me, b.t, b.i) - podeAvaliar(me, a.t, a.i)) || ((b.env ? b.env.data : 0) - (a.env ? a.env.data : 0)));
  const rows = pares.map(({ t, i, p, env }) => {
    const minha = podeAvaliar(me, t, i), ate = p.st === 'avaliacao' && env ? prazoAval(env) : null;
    const s = minha ? { txt: 'Aguardando sua avaliação', cor: 'ambar' } : statusEtapa(p);
    const nt = env && env.decisao ? nota2(env.decisao.media) : '–';
    return `<a class="linha c-revisao" href="#/entregas/${t.id}/${i.id}">
      <div class="t">${esc(i.titulo)}<small>${esc(alunoDe(t).nome)} · ${i.fase}</small></div>
      <div data-r="Enviada">${env ? `${diaDe(env.data)}, v${versaoDe(env)}` : '–'}</div>
      <div data-r="Avaliar até"${ate ? (diasAte(ate) < 0 ? ' class="txt-vermelho"' : '') : ' class="sem-nota"'}>${ate ? dia(ate) : '–'}</div>
      <div>${status(s)}</div>
      <div data-r="Nota"${nt === '–' ? ' class="sem-nota"' : ''}>${nt}</div></a>`;
  }).join('');
  const sub = banca ? 'Você avalia a Proposta e o TCI dos trabalhos em que está na banca confirmada.' : 'Você avalia as etapas do TC2. A Proposta e o TCI são avaliados pela banca; nelas você pode comentar.';
  return cabeca(banca ? 'Avaliações' : 'Entregas', sub) + abas + `<div class="lista"><div class="cab c-revisao"><div>Entrega</div><div>Enviada</div><div>Avaliar até</div><div>Situação</div><div>Nota</div></div>${rows || '<p class="vazio">Nenhuma entrega enviada ainda.</p>'}</div>`;
}

function cartaoAvaliacao(t, a, e) {
  const autor = pessoa(a.autorId), ficha = FICHAS[a.ficha];
  const papel = autor.papel === 'banca' ? papelNaBanca(t, a.autorId) : autor.papel === 'orientador' ? 'Orientação' : PAPEL[autor.papel];
  const dias = e ? Math.max(0, Math.floor((a.data - e.data) / 864e5)) : null;
  const tempo = dias === null ? '' : `, avaliou em ${dias === 0 ? 'menos de 1 dia' : pl(dias, 'dia', 'dias')}`;
  return `<article class="aval-card"><div class="fb-topo"><strong>${esc(autor.nome)}</strong><span>${esc(papel)}, ${diaDe(a.data)}${tempo}</span><b title="Nota desta avaliação">${nota(a.nota)}</b></div>
    <table class="tabela"><thead><tr><th>Critério</th><th>Máximo</th><th>Pontos</th></tr></thead><tbody>${ficha.criterios.map((c, k) => `<tr><td>${esc(c[0])}</td><td>${c[1]}</td><td>${nota(a.criterios[k])}</td></tr>`).join('')}</tbody></table>
    ${a.texto ? `<p class="obs"><span>${a.tipo === 'final' ? 'Parecer' : 'Observações'}</span>${esc(a.texto)}</p>` : ''}</article>`;
}

/* Notas individuais ficam ocultas até a decisão (RN05.10): cada avaliador vê só a própria. */
function blocoAvaliacoes(me, t, i, e, atual) {
  const avs = avaliacoesDe(e.id), d = e.decisao, visivel = a => !!d || a.autorId === me.id;
  const req = i.avaliador === 'banca' ? membrosIds(t) : [t.orientadorId].filter(Boolean);
  const total = Math.max(req.length, i.avaliador === 'banca' ? prm().minBanca : 1), faltam = d ? [] : req.filter(id => !avs.some(a => a.autorId === id));
  const ocultas = avs.filter(a => !visivel(a)).length;
  const resumo = d ? `<span>${i.avaliador === 'banca' ? 'Média da banca' : 'Nota da orientação'} <b>${nota2(d.media)}</b></span>${status(d.ok ? { txt: 'Aprovada', cor: 'verde' } : { txt: 'Reelaboração', cor: 'ambar' })}` : `<span>${avs.length} de ${total} ${total === 1 ? 'avaliação' : 'avaliações'}</span>`;
  const espera = d ? '' : `<p class="sub espera">${ocultas ? 'As notas aparecem quando todos avaliarem. ' : ''}${faltam.length ? `Falta: ${esc(faltam.map(nomeDe).join(', '))}. ` : ''}${i.avaliador === 'banca' && !bancaCompleta(t) ? 'A banca ainda não foi confirmada pela coordenação. ' : ''}Prazo de avaliação: ${dia(prazoAval(e))}.</p>`;
  const corpo = avs.filter(visivel).map(a => cartaoAvaliacao(t, a, e)).join('') + espera;
  if (atual) return `<div class="aval-versao"><div class="aval-topo"><strong>Versão ${versaoDe(e)}</strong>${resumo}</div>${corpo}</div>`;
  return `<details class="aval-versao antiga"><summary><strong>Versão ${versaoDe(e)}</strong>${resumo}</summary>${corpo}</details>`;
}

function formFicha(tipo, attrs, extra) {
  const f = FICHAS[tipo];
  return `<form class="form-fb form-aval" data-form="avaliacao" data-ficha="${tipo}" ${attrs}>
    <p class="ficha-nome">${esc(f.nome)}</p>
    <div class="crits">${f.criterios.map((c, k) => `<label class="crit"><span>${esc(c[0])} <small>0 a ${c[1]}</small></span><input name="c${k}" type="number" min="0" max="${c[1]}" step="0.1" inputmode="decimal" required></label>`).join('')}</div>
    <div class="calc"><span>Nota (soma dos critérios)</span><strong data-calc>–</strong><span class="ajuda" data-res></span></div>
    ${extra || ''}
    <label class="campo">${tipo === 'final' ? obr('Parecer') : 'Observações'}<textarea name="texto" placeholder="O que está bom e o que precisa melhorar"${tipo === 'final' ? ' required' : ''}></textarea><span class="ajuda">${tipo === 'final' ? 'O parecer é obrigatório na avaliação final.' : 'Obrigatório quando a nota fica abaixo de 7.'}</span></label>
    ${erroP}
    <div class="fim"><span class="ajuda">Cada critério vai de 0 até a pontuação indicada, com uma casa decimal. A nota é a soma, de 0 a 10. A avaliação não pode ser editada depois.</span><button class="btn">Registrar avaliação</button></div></form>`;
}

function detalheEntrega(tid, iid) {
  const me = eu(), t = trabalho(tid), i = item(iid);
  if (!t || !i) return estadoErro('Entrega não encontrada', 'O endereço pode estar errado ou a etapa foi removida.');
  if (!podeVerEtapa(me, t, i)) return semPermissao('Você não tem acesso a esta entrega.');
  const aluno = me.papel === 'aluno', p = passoDe(t, iid), envs = enviosDe(tid, iid);
  const bloqueio = aluno ? liberaEnvio(t, i) : '';
  const versoes = envs.map((e, k) => {
    const d = e.decisao;
    const res = d ? status(d.ok ? { txt: `Aprovada, ${nota2(d.media)}`, cor: 'verde' } : { txt: `Reelaboração, ${nota2(d.media)}`, cor: 'ambar' }) : i.avaliador === 'nenhum' ? status({ txt: 'Entregue', cor: 'verde' }) : k === 0 ? status(statusEtapa(p)) : '';
    return `<div class="versao"><div><strong>${esc(e.nome)}</strong><span>Versão ${versaoDe(e)} · ${dataHora(e.data)} · ${tamanho(e.tam)}${e.fora ? ' · <b class="fora">Fora do prazo</b>' : ''}</span>${res}</div><button class="btn sec peq" data-acao="baixar" data-id="${e.id}" data-nome="${esc(e.nome)}">Baixar</button></div>`;
  }).join('');
  const envio = !aluno ? '' : bloqueio
    ? (p.st === 'concluida' ? '' : `<p class="bloq">${ic('cadeado', 16)}${esc(bloqueio)}</p>`)
    : `<label class="envio" data-envio="${tid}/${iid}">${ic('subir', 22)}<strong>${p.st === 'reelaboracao' ? 'Enviar a versão reelaborada' : envs.length ? 'Enviar nova versão' : 'Escolher arquivo'}</strong><span>PDF, DOCX ou ZIP, até 25 MB. Arraste o arquivo ou clique.</span><input type="file" accept=".pdf,.docx,.zip" data-arquivo="${tid}/${iid}" aria-label="Arquivo da entrega"></label>`;
  const mudaPrazo = me.papel === 'orientador' && t.orientadorId === me.id && ativo(t);
  const banner = p.st === 'reelaboracao' ? `<div class="alerta${diasAte(p.prazo) < 0 ? ' vermelho' : ''}">${ic('alerta')}<div><strong>${p.pelo === 'parecer' ? 'Reelaboração pedida no parecer de admissibilidade' : 'Reelaboração pedida na avaliação'}</strong><span>Prazo: ${dia(p.prazo)} (${quando(p.prazo)}).${aluno ? ' Leia as observações e envie a versão corrigida.' : ''}</span></div>${mudaPrazo ? `<button class="btn sec peq" data-acao="prazoReelab" data-t="${tid}" data-i="${iid}">Alterar prazo</button>` : ''}</div>` : '';
  let avals = '';
  if (i.avaliador !== 'nenhum') {
    avals = envs.map((e, k) => blocoAvaliacoes(me, t, i, e, k === 0)).join('');
    if (podeAvaliar(me, t, i)) avals += formFicha(i.avaliador, `data-t="${tid}" data-i="${iid}" data-tipo="etapa"`, i.avaliador === 'orientador'
      ? `<label class="campo prazo-reelab" hidden>Prazo da reelaboração<input type="date" name="prazo" value="${emDias(prm().prazoReelaboracao)}" min="${emDias(1)}" max="${emDias(30)}"><span class="ajuda">Vale se a nota ficar abaixo de 7. Padrão: ${prm().prazoReelaboracao} dias.</span></label>` : '');
    else if (me.papel === 'banca' && p.st === 'avaliacao' && !bancaCompleta(t)) avals += '<p class="bloq">A avaliação abre quando a coordenação confirmar a banca.</p>';
    if (!avals) avals = '<p class="sub">Nenhuma versão enviada ainda.</p>';
  }
  const coms = comentariosDe(tid, iid).map(f => { const a = pessoa(f.autorId); return `<article class="fb"><div class="fb-topo"><strong>${esc(a.nome)}</strong><span>${PAPEL[a.papel]}, ${diaDe(f.data)}</span></div><p>${esc(f.texto)}</p></article>`; }).join('');
  const podeComentar = ativo(t) && (me.papel === 'orientador' && t.orientadorId === me.id || me.papel === 'banca' && membrosIds(t).includes(me.id));
  const formCom = podeComentar ? `<form class="form-fb" data-form="comentario" data-t="${tid}" data-i="${iid}"><label class="campo">Comentário para o aluno<textarea name="texto" required placeholder="Orientação, dúvida ou observação"></textarea></label>${erroP}<div class="fim"><span class="ajuda">${i.avaliador === 'banca' && me.papel === 'orientador' ? 'A nota desta etapa é da banca. O comentário não altera a nota.' : 'Comentário não tem nota.'}</span><button class="btn sec">Enviar comentário</button></div></form>` : '';
  const quem = i.avaliador === 'banca' ? 'avaliada pela banca' : i.avaliador === 'orientador' ? 'avaliada pela orientação' : 'sem avaliação';
  const voltar = aluno ? `#/entregas/${i.fase}` : me.papel === 'banca' ? '#/entregas' : `#/entregas/${tid}`;
  return `<a class="voltar" href="${voltar}">${ic('esquerda', 16)}${aluno ? 'Entregas' : esc(alunoDe(t).nome)}</a>` + cabeca(i.titulo, `${i.fase} · prazo ${dia(p.prazo || i.prazo)} · ${quem}. ${i.descricao}`, `<div>${status(statusEtapa(p))}</div>`) + banner + `
    <div class="det">
      <section class="card"><h2>Versões entregues</h2>${versoes || (aluno ? '' : '<p class="sub">O aluno ainda não enviou.</p>')}${envio}</section>
      ${i.avaliador !== 'nenhum' ? `<section class="card"><h2>Avaliações</h2>${avals}</section>` : ''}
      ${coms || formCom ? `<section class="card"><h2>Comentários</h2>${coms}${formCom}</section>` : ''}
    </div>`;
}

/* Agenda: reuniões, prazos de entrega, prazos de avaliação e defesas, cada um com cor própria. */
function eventosAgenda(me) {
  const out = [], aluno = me.papel === 'aluno', t = aluno ? doAluno(me.id) : null;
  if (aluno && t) passos(t).forEach(p => { if (!p.fixo && p.prazo && p.st !== 'concluida') out.push({ data: p.prazo, tipo: 'prazo', txt: p.titulo, titulo: `${p.st === 'reelaboracao' ? 'Prazo de reelaboração' : 'Prazo de entrega'}: ${p.titulo}`, info: [['Fase', p.fase], ['Situação', statusEtapa(p).txt]], ir: `#/entregas/${t.id}/${p.id}` }); });
  if (me.papel === 'orientador' || me.papel === 'coordenador') db.itens.forEach(i => out.push({ data: i.prazo, tipo: 'prazo', txt: i.titulo, titulo: `Prazo de entrega: ${i.titulo}`, info: [['Fase', i.fase], ['Vale para', 'todos os alunos']] }));
  const avs = me.papel === 'coordenador' ? avaliacoesAbertas().map(a => ({ t: a.t, i: a.i, envio: a.e, faltam: a.faltam })) : me.papel === 'aluno' ? [] : pendentesDeAvaliar(me);
  avs.forEach(a => out.push({ data: prazoAval(a.envio), tipo: 'aval', txt: `Avaliar ${a.i.titulo}`, titulo: `Prazo de avaliação: ${a.i.titulo}`, info: [['Aluno', alunoDe(a.t).nome], ['Entregue em', diaDe(a.envio.data)]].concat(a.faltam ? [['Falta', a.faltam.map(nomeDe).join(', ')]] : []), ir: `#/entregas/${a.t.id}/${a.i.id}` }));
  reunioesDe(me).filter(r => r.status !== 'recusada').forEach(r => {
    const tt = trabalho(r.tid);
    out.push({ data: r.data, hora: r.hora, dur: 60, tipo: r.status === 'aceita' ? 'reuniao' : 'pendente', txt: `${r.hora} ${aluno ? 'Reunião' : primeiro(alunoDe(tt).nome)}`, titulo: 'Reunião de orientação',
      info: [['Aluno', alunoDe(tt).nome], ['Orientação', nomeDe(r.orientadorId || tt.orientadorId)], ['Assunto', r.assunto], ['Situação', r.status === 'aceita' ? 'Confirmada' : 'Aguardando resposta']].concat(r.remarcada ? [['Remarcada', `antes era ${r.remarcada}`]] : []), link: r.link, reuniao: r });
  });
  visiveis(me).forEach(tt => {
    const d = tt.defesa;
    if (d) out.push({ data: d.data, hora: d.hora, dur: 120, tipo: 'defesa', txt: `${d.hora} Defesa${aluno ? '' : ' ' + primeiro(alunoDe(tt).nome)}`, titulo: `Defesa de ${alunoDe(tt).nome}`,
      info: [['Trabalho', tt.tema], ['Local', d.local], ['Banca', membros(tt).map(m => nomeDe(m.id) + (m.presidente ? ' (presidente)' : '')).join(', ')], ['Situação', d.status === 'realizada' ? 'Realizada' : 'Agendada']], link: d.link, ir: `#/tcc/${tt.id}/defesa`, local: d.local });
  });
  return out;
}

function vAgenda() {
  const me = eu(), aluno = me.papel === 'aluno', t = aluno ? doAluno(me.id) : null;
  const ano = estado.mes.getFullYear(), mes = estado.mes.getMonth();
  const vazios = (new Date(ano, mes, 1).getDay() + 6) % 7, total = new Date(ano, mes + 1, 0).getDate();
  const evs = eventosAgenda(me), hojeIso = paraIso(new Date()), porDia = {};
  evs.forEach(e => (porDia[e.data] = porDia[e.data] || []).push(e));
  const pode = aluno && t && t.orientadorId && ativo(t);
  let cel = '<div class="dia fora"></div>'.repeat(vazios);
  for (let d = 1; d <= total; d++) {
    const data = `${ano}-${String(mes + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`, lista = (porDia[data] || []).sort((a, b) => (a.hora || '').localeCompare(b.hora || ''));
    cel += `<button class="dia${data === hojeIso ? ' hoje' : ''}" data-acao="verDia" data-data="${data}" aria-label="${d} de ${MESES[mes]}${lista.length ? `, ${pl(lista.length, 'evento', 'eventos')}` : ''}"><b>${d}</b>${lista.map(e => `<span class="ev ${e.tipo}">${esc(e.txt)}</span>`).join('')}</button>`;
  }
  cel += '<div class="dia fora"></div>'.repeat((7 - (vazios + total) % 7) % 7);
  const reu = r => {
    const tt = trabalho(r.tid), quem = aluno ? '' : `${alunoDe(tt).nome}, `;
    const st = { aceita: { txt: 'Confirmada', cor: 'verde' }, pendente: { txt: 'Aguardando resposta', cor: 'ambar' }, recusada: { txt: 'Recusada', cor: 'vermelho' } }[r.status];
    const acoes = !aluno && r.status === 'pendente' ? `<div class="acoes"><button class="btn peq" data-acao="responderReuniao" data-id="${r.id}" data-status="aceita">Aceitar</button><button class="btn sec peq" data-acao="remarcarReuniao" data-id="${r.id}">Remarcar</button><button class="btn sec peq" data-acao="responderReuniao" data-id="${r.id}" data-status="recusada">Recusar</button></div>`
      : !aluno && r.status === 'aceita' && diasAte(r.data) >= 0 ? `${status(st)}<div class="acoes"><button class="btn sec peq" data-acao="remarcarReuniao" data-id="${r.id}">Remarcar</button></div>` : status(st);
    return `<div class="reu"><strong>${esc(quem)}${dia(r.data)}, ${esc(r.hora)}</strong><p>${esc(r.assunto)}${r.remarcada ? ` · remarcada (antes ${esc(r.remarcada)})` : ''}</p>${acoes}</div>`;
  };
  const futuras = reunioesDe(me).filter(r => diasAte(r.data) >= 0).sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora));
  const proxEv = tipos => evs.filter(e => tipos.includes(e.tipo) && diasAte(e.data) >= 0).sort((a, b) => (a.data + (a.hora || '')).localeCompare(b.data + (b.hora || ''))).slice(0, 5)
    .map(e => `<div class="prazo-lado"><span class="ev-ponto ${e.tipo}"></span>${esc(e.titulo.replace(/^Prazo de (entrega|avaliação|reelaboração): /, ''))}<span>${dia(e.data)}${e.hora ? ', ' + e.hora : ''}</span></div>`).join('');
  const sem = txt => `<p class="vazio">${txt}</p>`;
  const passadas = me.papel === 'orientador' ? reunioesDe(me).filter(r => r.status === 'aceita' && jaPassou(r.data, r.hora) && diasAte(r.data) >= -30 && !db.orientacoes.some(o => o.tid === r.tid && o.data === r.data)) : [];
  const lado = {
    aluno: () => `<section class="card"><h2>Reuniões</h2>${futuras.map(reu).join('') || sem('Nenhuma solicitação.')}</section><section class="card"><h2>Próximos prazos e defesa</h2>${proxEv(['prazo', 'defesa']) || sem('Nenhum prazo em aberto.')}</section>`,
    orientador: () => `<section class="card"><h2>Para aceitar</h2>${paraAceitar(me).map(reu).join('') || sem('Nenhum pedido novo.')}</section>
      <section class="card"><h2>Próximas reuniões</h2>${futuras.filter(r => r.status === 'aceita').map(reu).join('') || sem('Nenhuma reunião marcada.')}</section>
      ${passadas.length ? `<section class="card"><h2>Registrar orientação</h2>${passadas.map(r => `<div class="reu"><strong>${esc(alunoDe(trabalho(r.tid)).nome)}, ${dia(r.data)}</strong><p>${esc(r.assunto)}</p><div class="acoes"><button class="btn sec peq" data-acao="registrarOrientacao" data-t="${r.tid}" data-data="${r.data}" data-assunto="${esc(r.assunto)}">Registrar</button></div></div>`).join('')}</section>` : ''}
      <section class="card"><h2>Prazos de avaliação e defesas</h2>${proxEv(['aval', 'defesa']) || sem('Nada nos próximos dias.')}</section>`,
    banca: () => `<section class="card"><h2>Prazos de avaliação</h2>${proxEv(['aval']) || sem('Nenhuma avaliação pendente.')}</section><section class="card"><h2>Próximas defesas</h2>${proxEv(['defesa']) || sem('Nenhuma defesa marcada.')}</section>`,
    coordenador: () => `<section class="card"><h2>Próximas defesas</h2>${proxEv(['defesa']) || sem('Nenhuma defesa marcada.')}</section><section class="card"><h2>Prazos</h2>${proxEv(['prazo', 'aval']) || sem('Nenhum prazo em aberto.')}</section>`
  }[me.papel]();
  const acao = aluno ? `<button class="btn" data-acao="pedirReuniao" ${pode ? '' : 'disabled'}>${ic('mais', 16)}Solicitar reunião</button>` : '';
  const legenda = [['prazo', 'Prazo de entrega'], ['aval', 'Prazo de avaliação'], ['reuniao', 'Reunião'], ['pendente', 'Reunião aguardando resposta'], ['defesa', 'Defesa']]
    .filter(([k]) => !(me.papel === 'banca' && (k === 'prazo' || k === 'reuniao' || k === 'pendente')) && !(aluno && k === 'aval') && !(me.papel === 'coordenador' && (k === 'reuniao' || k === 'pendente')));
  return cabeca('Agenda', aluno && !pode ? 'A reunião abre quando a coordenação definir a orientação.' : 'Clique em um dia para ver os detalhes e adicionar ao Google Agenda.', acao) + `<div class="agenda">
    <section class="card">
      <div class="mes"><strong>${MESES[mes][0].toUpperCase() + MESES[mes].slice(1)} ${ano}</strong>
        <button class="seta" data-acao="mudarMes" data-n="-1" aria-label="Mês anterior">${ic('esquerda', 16)}</button>
        <button class="seta" data-acao="mudarMes" data-n="1" aria-label="Próximo mês">${ic('direita', 16)}</button></div>
      <div class="cal">${['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'].map(d => `<div class="sem">${d}</div>`).join('')}${cel}</div>
      <div class="legenda">${legenda.map(([k, n]) => `<span><i class="ev-ponto ${k}"></i>${n}</span>`).join('')}</div>
    </section>
    <div class="lado">${lado}</div>
  </div>`;
}

function detalheDia(data) {
  const me = eu(), evs = eventosAgenda(me).filter(e => e.data === data).sort((a, b) => (a.hora || '').localeCompare(b.hora || ''));
  const t = me.papel === 'aluno' ? doAluno(me.id) : null, pode = t && t.orientadorId && ativo(t) && data >= paraIso(new Date());
  const NOMES = { prazo: 'Prazo de entrega', aval: 'Prazo de avaliação', reuniao: 'Reunião de orientação', pendente: 'Reunião aguardando resposta', defesa: 'Defesa' };
  const html = evs.map(e => {
    const r = e.reuniao, acoes = [];
    if (e.ir) acoes.push(`<a class="btn sec peq" href="${e.ir}" data-acao="fecharModal">Abrir</a>`);
    if (e.link) acoes.push(linkExterno(e.link, 'Entrar na chamada'));
    acoes.push(linkExterno(linkGoogle(e.titulo, e.data, e.hora, e.dur || 60, e.info.map(x => `${x[0]}: ${x[1]}`).join('\n'), e.local), 'Adicionar ao Google Agenda'));
    if (r && me.papel === 'orientador' && r.status !== 'recusada' && diasAte(r.data) >= 0) acoes.push(`<button class="btn sec peq" data-acao="remarcarReuniao" data-id="${r.id}">Remarcar</button>`);
    if (r && me.papel === 'orientador' && r.status === 'aceita' && jaPassou(r.data, r.hora)) acoes.push(`<button class="btn sec peq" data-acao="registrarOrientacao" data-t="${r.tid}" data-data="${r.data}" data-assunto="${esc(r.assunto)}">Registrar orientação</button>`);
    return `<article class="evento"><p class="ev-rot"><i class="ev-ponto ${e.tipo}"></i>${NOMES[e.tipo]}</p><strong>${esc(e.titulo)}</strong><p class="sub">${dia(e.data)}${e.hora ? `, ${e.hora}` : ''}</p>
      <dl class="tc-dados">${e.info.map(x => `<div><dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl><div class="acoes">${acoes.join('')}</div></article>`;
  }).join('');
  abrirModal(`${dia(data)} de ${deIso(data).getFullYear()}`, `${html || '<p class="vazio">Nada marcado neste dia.</p>'}${pode ? `<button class="btn" data-acao="pedirReuniao" data-data="${data}">${ic('mais', 16)}Solicitar reunião neste dia</button>` : ''}
    <p class="ajuda">O botão do Google Agenda abre o evento preenchido na sua conta. O esboço não sincroniza a agenda sozinho.</p>`);
}

/* Telas */
const TELAS = { inicio: vInicio, tcc: r => vTcc(r), entregas: vEntregas, agenda: vAgenda, chat: r => vChat(r), biblioteca: r => vBiblioteca(r),
  painel: () => vPainel(), tccs: r => vTccs(r), banca: () => vBancas(), prazos: () => vPrazos(), usuarios: () => vUsuarios(), historico: () => vHistorico(), defesas: () => vDefesas() };

/* Selo decorativo da tela de login: polígono de n pontas com o miolo arredondado. */
function selo(n, r1, r2) {
  const p = [];
  for (let k = 0; k < n * 2; k++) {
    const r = k % 2 ? r2 : r1, a = Math.PI * k / n - Math.PI / 2;
    p.push(`${(100 + r * Math.cos(a)).toFixed(1)},${(100 + r * Math.sin(a)).toFixed(1)}`);
  }
  return `<svg class="login-selo" viewBox="0 0 200 200"><polygon points="${p.join(' ')}"/></svg>`;
}

function telaLogin() {
  return `<main class="login">
    <div class="login-deco" aria-hidden="true">${selo(12, 98, 80)}<span class="login-sigla"></span></div>
    <div class="login-marca"><strong>Central do TCC</strong><span>Protótipo acadêmico</span></div>
    <form class="login-card" data-form="login" novalidate>
      <label class="campo">Login<input name="login" id="f-login" autocomplete="username" required></label>
      <label class="campo">Senha<span class="senha"><input name="senha" id="f-senha" type="password" autocomplete="current-password" required><button type="button" data-acao="verSenha" aria-label="Mostrar senha">${ic('olho')}</button></span></label>
      <p class="erro" id="erro" hidden></p>
      <button class="btn">Entrar</button>
      <button type="button" class="link" data-acao="esqueci">Esqueci minha senha</button>
    </form>
    <div class="demo"><p>Protótipo com dados fictícios. Não use senha real.</p><p>Contas de teste</p><div>${['aluno', 'orientador', 'coordenador', 'banca'].map(l => `<button type="button" data-acao="preencher" data-login="${l}">${l[0].toUpperCase() + l.slice(1)}</button>`).join('')}</div>
    <button type="button" class="link" data-acao="restaurar">Restaurar dados de exemplo</button></div>
  </main>`;
}

function badge(chave, me) {
  const n = chave === 'chat' ? qtdNaoLidas(me)
    : chave === 'agenda' && me.papel === 'orientador' ? paraAceitar(me).length
    : chave === 'entregas' && me.papel !== 'aluno' ? pendentesDeAvaliar(me).length
    : chave === 'defesas' ? visiveis(me).filter(t => podeAvaliarFinal(me, t)).length
    : chave === 'banca' ? db.trabalhos.filter(t => ativo(t) && t.sugestoes.some(s => s.status === 'pendente')).length
    : chave === 'tccs' ? db.trabalhos.filter(t => ativo(t) && !t.orientadorId).length : 0;
  return n ? `<span class="qtd" aria-label="${n} pendente${n > 1 ? 's' : ''}">${n}</span>` : '';
}
function sino(me) {
  const n = naoVistos(me) + pendencias(me).length;
  return `<button class="sino" data-acao="avisos" aria-label="Notificações${n ? `: ${n}` : ''}" title="Notificações">${ic('sino', 19)}${n ? `<span class="qtd">${n > 99 ? '99+' : n}</span>` : ''}</button>`;
}

function render() {
  const app = document.getElementById('app'), me = eu();
  if (!me) { document.title = 'Central do TCC'; app.innerHTML = telaLogin(); return; }
  const nav = NAV[me.papel], extra = EXTRA[me.papel] || {};
  let r = location.hash.replace(/^#\/?/, '').split('/');
  let corpo, ativa = r[0];
  if (!r[0] || !TELAS[r[0]]) { r = [nav[0][0]]; ativa = r[0]; history.replaceState(null, '', `#/${r[0]}`); }
  if (nav.some(n => n[0] === r[0])) corpo = TELAS[r[0]](r);
  else if (extra[r[0]]) { corpo = TELAS[r[0]](r); ativa = extra[r[0]]; }
  else corpo = semPermissao();
  const rotulo = (nav.find(n => n[0] === r[0]) || [0, r[0] === 'tcc' ? 'Ficha do TCC' : 'Acesso restrito'])[1];
  document.title = `${rotulo} · Central do TCC`;
  app.innerHTML = `<div class="shell">
    <aside class="lateral"><div class="marca"><div>Central do TCC<span>Protótipo acadêmico</span></div>${sino(me)}</div>
      <nav class="nav" aria-label="Principal">${nav.map(n => `<a href="#/${n[0]}" ${n[0] === ativa ? 'aria-current="page"' : ''}>${ic(n[2], 19)}<span>${n[1]}</span>${badge(n[0], me)}</a>`).join('')}</nav>
      <div class="quem"><div><strong>${esc(me.nome)}</strong><span>${PAPEL[me.papel]}</span></div><button class="sair" data-acao="trocarSenha" aria-label="Trocar senha" title="Trocar senha">${ic('cadeado')}</button><button class="sair" data-acao="sair" aria-label="Sair" title="Sair">${ic('sair')}</button></div>
    </aside>
    <div><div class="topo"><strong>Central do TCC</strong><div>${PAPEL[me.papel]}${sino(me)}<button class="sair" data-acao="trocarSenha" aria-label="Trocar senha">${ic('cadeado')}</button><button class="sair" data-acao="sair" aria-label="Sair">${ic('sair')}</button></div></div>
    <main class="corpo">${corpo}</main></div></div>`;
  const m = document.getElementById('msgs');
  if (m) m.scrollTop = m.scrollHeight;
}

/* Modal e aviso */
const modal = document.getElementById('modal');
function abrirModal(titulo, corpo, largo) {
  modal.classList.toggle('largo', !!largo);
  modal.innerHTML = `<div class="m-topo"><h2 id="modal-titulo">${esc(titulo)}</h2><button class="sair" data-acao="fecharModal" aria-label="Fechar">${ic('fechar')}</button></div><div class="m-corpo">${corpo}</div>`;
  if (!modal.open) modal.showModal();
}
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
let tempoAviso;
function aviso(txt) {
  const a = document.getElementById('aviso');
  a.textContent = txt; a.classList.add('on');
  clearTimeout(tempoAviso); tempoAviso = setTimeout(() => a.classList.remove('on'), 3200);
}
const formModal = (dados, campos, botao) => `<form class="m-corpo" style="padding:0" ${dados}>${campos}${erroP}<div class="m-fim"><button type="button" class="btn sec" data-acao="fecharModal">Cancelar</button><button class="btn">${botao}</button></div></form>`;

/* Ações */
const acoes = {
  preencher(b) {
    document.getElementById('f-login').value = b.dataset.login;
    document.getElementById('f-senha').value = SENHA;
    document.getElementById('erro').hidden = true;
  },
  verSenha(b) {
    const i = document.getElementById('f-senha'), ver = i.type === 'password';
    i.type = ver ? 'text' : 'password';
    b.setAttribute('aria-label', ver ? 'Esconder senha' : 'Mostrar senha');
  },
  /* Recuperar e trocar senha: telas demonstrativas. Sem servidor, não há envio de e-mail nem gravação da senha nova. */
  esqueci() {
    abrirModal('Recuperar senha', formModal('data-form="recuperarSenha"', `<p class="ajuda">Informe o login ou o e-mail cadastrado. O sistema envia um link para criar uma senha nova.</p>
      <label class="campo">${obr('Login ou e-mail')}<input name="quem" autocomplete="username" required></label>
      <p class="ajuda">Protótipo: o envio do e-mail depende de um servidor, que ainda não existe. As contas de teste usam a senha 1234.</p>`, 'Enviar link'));
  },
  trocarSenha() {
    abrirModal('Trocar senha', formModal('data-form="trocarSenha"', `${notaObr}
      <label class="campo">${obr('Senha atual')}<input type="password" name="atual" autocomplete="current-password" required></label>
      <label class="campo">${obr('Nova senha')}<input type="password" name="nova" autocomplete="new-password" required><span class="ajuda">Pelo menos 8 caracteres, com letras e números.</span></label>
      <label class="campo">${obr('Repita a nova senha')}<input type="password" name="repete" autocomplete="new-password" required></label>
      <p class="ajuda">Protótipo: a troca é só demonstrativa. Sem servidor, a senha das contas de teste continua 1234.</p>`, 'Trocar senha'));
  },
  restaurar() { db = exemplo(); salvar(); aviso('Dados de exemplo restaurados.'); },
  sair() { limparChat(); limparBib(); sessao(null); history.replaceState(null, '', location.pathname); render(); },
  fecharModal() { modal.close(); },
  avisos() {
    const me = eu(), pend = pendencias(me), avs = avisosDe(me).slice(0, 40), visto = db.vistos[me.id] || 0;
    abrirModal('Notificações', `<div class="notif">
      <h3>Pendências</h3>${pend.map(p => `<a class="notif-item" href="${p.link}" data-acao="fecharModal"><i class="ponto ${p.cor}"></i><span>${esc(p.txt)}</span></a>`).join('') || '<p class="ajuda">Nada pendente.</p>'}
      <h3>Avisos</h3>${avs.map(a => `<a class="notif-item${a.data > visto ? ' novo' : ''}" href="${a.link || '#/'}" data-acao="fecharModal"><i class="ponto azul"></i><span>${esc(a.txt)}<small>${momento(a.data)}${a.data > visto ? ' · novo' : ''}</small></span></a>`).join('') || '<p class="ajuda">Nenhum aviso ainda.</p>'}
      <p class="ajuda">No sistema real os avisos também iriam por e-mail. No esboço eles ficam só aqui.</p></div>`);
    db.vistos[me.id] = Date.now(); salvar(); render();
  },
  baixar(b) {
    arquivos.ler(b.dataset.id).then(blob => {
      if (blob) return salvarArquivo(blob, b.dataset.nome);
      salvarArquivo(pdfSimples([{ t: b.dataset.nome, s: 16, b: true, m: 12 }, { t: 'Arquivo de exemplo do esboço da Central do TCC.', s: 12 }]), b.dataset.nome.replace(/\.\w+$/, '.pdf'));
    });
  },
  mudarMes(b) { estado.mes = new Date(estado.mes.getFullYear(), estado.mes.getMonth() + Number(b.dataset.n), 1); render(); },
  verDia(b) { detalheDia(b.dataset.data); },
  pedirReuniao(b) {
    const min = paraIso(new Date());
    abrirModal('Solicitar reunião', formModal('data-form="reuniao"', `${notaObr}
      <div class="duas"><label class="campo">${obr('Data')}<input type="date" name="data" min="${min}" value="${b.dataset.data || ''}" required></label>
      <label class="campo">${obr('Horário')}<input type="time" name="hora" min="07:00" max="22:00" required></label></div>
      <label class="campo">${obr('Assunto')}<input name="assunto" maxlength="120" required></label>
      ${campoLink('', 'Se ficar em branco, a orientação informa ao aceitar.')}
      <p class="ajuda">O sistema confere se a orientação já tem compromisso nesse horário.</p>`, 'Solicitar'));
  },
  responderReuniao(b) {
    const r = db.reunioes.find(x => x.id === b.dataset.id), t = trabalho(r.tid);
    if (b.dataset.status === 'aceita') {
      const c = conflito([r.orientadorId || t.orientadorId, t.alunoId], r.data, r.hora, 60, r.id);
      if (c) return aviso(`Conflito de horário: ${c} Use Remarcar para propor outro horário.`);
      return abrirModal('Aceitar reunião', formModal(`data-form="aceitarReuniao" data-id="${r.id}"`, `<p class="ajuda">${esc(alunoDe(t).nome)} · ${esc(r.assunto)}. ${dia(r.data)}, ${esc(r.hora)}.</p>
        ${campoLink(r.link, r.link ? 'O aluno enviou este link. Pode manter ou trocar.' : 'O aluno recebe o link junto com a confirmação.')}`, 'Aceitar'));
    }
    r.status = b.dataset.status;
    registrar(t.id, `Reunião de ${dia(r.data)}, ${r.hora}, ${r.status === 'aceita' ? 'aceita' : 'recusada'}`);
    notificar([t.alunoId], `Reunião de ${dia(r.data)}, ${r.hora}, ${r.status === 'aceita' ? 'aceita' : 'recusada'} pela orientação.`, '#/agenda');
    salvar(); render(); aviso(r.status === 'aceita' ? 'Reunião aceita.' : 'Reunião recusada.');
  },
  remarcarReuniao(b) {
    const r = db.reunioes.find(x => x.id === b.dataset.id);
    abrirModal('Remarcar reunião', formModal(`data-form="remarcar" data-id="${r.id}"`, `<p class="ajuda">${esc(alunoDe(trabalho(r.tid)).nome)} · ${esc(r.assunto)}. Hoje: ${dia(r.data)}, ${esc(r.hora)}.</p>
      <div class="duas"><label class="campo">${obr('Nova data')}<input type="date" name="data" min="${paraIso(new Date())}" value="${r.data}" required></label>
      <label class="campo">${obr('Horário')}<input type="time" name="hora" value="${r.hora}" required></label></div>
      ${campoLink(r.link)}`, 'Remarcar'));
  },
  prazoReelab(b) {
    const t = trabalho(b.dataset.t), i = item(b.dataset.i), p = passoDe(t, i.id);
    abrirModal('Alterar prazo da reelaboração', formModal(`data-form="prazoReelab" data-t="${t.id}" data-i="${i.id}"`, `<p class="ajuda">${esc(alunoDe(t).nome)} · ${esc(i.titulo)}. Prazo atual: ${dia(p.prazo)}.</p>
      <label class="campo">${obr('Novo prazo')}<input type="date" name="prazo" value="${p.prazo}" min="${emDias(1)}" max="${emDias(30)}" required><span class="ajuda">Entre amanhã e 30 dias. O aluno recebe um aviso.</span></label>`, 'Salvar prazo'));
  }
};

/* Formulários */
const forms = {
  recuperarSenha(f, d) {
    if (!String(d.get('quem') || '').trim()) return erroForm(f, 'Informe o login ou o e-mail.');
    abrirModal('Recuperar senha', `<p>Se o cadastro existir, um link para criar uma senha nova vai para o e-mail cadastrado.</p>
      <p class="ajuda">Protótipo: nenhum e-mail é enviado. As contas de teste usam a senha 1234.</p>
      <div class="m-fim"><button type="button" class="btn" data-acao="fecharModal">Entendi</button></div>`);
  },
  trocarSenha(f, d) {
    const nova = String(d.get('nova') || '');
    if (d.get('atual') !== SENHA) return erroForm(f, 'A senha atual não confere.');
    if (nova.length < 8 || !/[a-zA-Z]/.test(nova) || !/\d/.test(nova)) return erroForm(f, 'A nova senha precisa de pelo menos 8 caracteres, com letras e números.');
    if (nova !== d.get('repete')) return erroForm(f, 'As duas senhas novas não são iguais.');
    modal.close(); aviso('Senha validada. No protótipo, a troca não é gravada: a senha continua 1234.');
  },
  login(f, d) {
    const login = String(d.get('login')).trim().toLowerCase();
    const u = db.usuarios.find(x => x.login === login);
    if (!u || d.get('senha') !== SENHA) {
      const e = document.getElementById('erro');
      e.textContent = login && d.get('senha') ? 'Login ou senha incorretos.' : 'Preencha o login e a senha.'; e.hidden = false;
      return;
    }
    sessao(u.id);
    location.hash = `#/${NAV[u.papel][0][0]}`;
    render();
  },
  avaliacao(f, d) {
    const me = eu(), t = trabalho(f.dataset.t), tipo = f.dataset.ficha, crits = FICHAS[tipo].criterios.map((c, k) => String(d.get('c' + k)).replace(',', '.').trim());
    const fc = FICHAS[tipo].criterios;
    const ruim = crits.findIndex((v, k) => v === '' || isNaN(Number(v)) || Number(v) < 0 || Number(v) > fc[k][1] + 1e-9 || Math.abs(Number(v) * 10 - Math.round(Number(v) * 10)) > 1e-6);
    if (ruim >= 0) return erroForm(f, `${fc[ruim][0]}: dê de 0 a ${String(fc[ruim][1])} pontos, com no máximo uma casa decimal.`);
    const notas = crits.map(Number), n = notaFicha(tipo, notas), texto = String(d.get('texto')).trim();
    if (n < prm().notaMinima && !texto) return erroForm(f, 'Nota abaixo de 7: escreva nas observações o que o aluno precisa ajustar.');
    if (f.dataset.tipo === 'final') {
      if (!texto) return erroForm(f, 'Escreva o parecer da avaliação final.');
      if (!podeAvaliarFinal(me, t)) return erroForm(f, 'Esta avaliação não está disponível para você.');
      db.feedbacks.push({ id: novoId(), tid: t.id, iid: 'final', envioId: null, autorId: me.id, tipo: 'final', ficha: 'final', criterios: notas, nota: n, texto, data: Date.now() });
      comSituacao(t, () => { registrar(t.id, `${me.nome} registrou a avaliação final`); verificarFinal(t); });
      salvar(); render(); return aviso(t.resultado ? `Avaliação registrada. Resultado final: ${t.resultado === 'aprovado' ? 'Aprovado' : 'Reprovado'}.` : 'Avaliação final registrada. Falta a nota dos outros membros.');
    }
    const i = item(f.dataset.i);
    if (!podeAvaliar(me, t, i)) return erroForm(f, 'Esta avaliação não está disponível para você.');
    let prazo = null;
    if (i.avaliador === 'orientador' && n < prm().notaMinima) {
      prazo = d.get('prazo');
      if (!prazo || prazo < emDias(1) || prazo > emDias(30)) return erroForm(f, 'Escolha um prazo de reelaboração entre amanhã e 30 dias.');
    }
    const e = enviosDe(t.id, i.id)[0];
    db.feedbacks.push({ id: novoId(), tid: t.id, iid: i.id, envioId: e.id, autorId: me.id, tipo: 'avaliacao', ficha: i.avaliador, criterios: notas, nota: n, texto, data: Date.now() });
    comSituacao(t, () => { registrar(t.id, `${me.nome} avaliou ${i.titulo} (versão ${versaoDe(e)})`); verificarDecisao(t, i, prazo); });
    salvar(); render();
    aviso(!e.decisao ? 'Avaliação registrada. A nota aparece para o aluno quando todos da banca avaliarem.' : e.decisao.ok ? 'Avaliação registrada. Etapa aprovada.' : 'Avaliação registrada. A etapa voltou para reelaboração.');
  },
  comentario(f, d) {
    const me = eu(), t = trabalho(f.dataset.t), i = item(f.dataset.i), texto = String(d.get('texto')).trim();
    if (!texto) return erroForm(f, 'Escreva o comentário.');
    db.feedbacks.push({ id: novoId(), tid: t.id, iid: i.id, envioId: null, autorId: me.id, tipo: 'comentario', ficha: null, criterios: null, nota: null, texto, data: Date.now() });
    registrar(t.id, `${me.nome} comentou em ${i.titulo}`);
    notificar([t.alunoId], `${me.nome} comentou em ${i.titulo}.`, `#/entregas/${t.id}/${i.id}`);
    salvar(); render(); aviso('Comentário enviado.');
  },
  reuniao(f, d) {
    const t = doAluno(eu().id), data = d.get('data'), hora = d.get('hora'), assunto = String(d.get('assunto')).trim(), link = String(d.get('link') || '').trim();
    if (!data || !hora || !assunto) return erroForm(f, 'Preencha data, horário e assunto.');
    if (jaPassou(data, hora)) return erroForm(f, 'Escolha uma data e um horário que ainda não passaram.');
    if (linkInvalido(link)) return erroForm(f, 'Informe um link válido, começando com https://.');
    if (conflito([t.orientadorId, t.alunoId], data, hora, 60)) return erroForm(f, 'Esse horário já está ocupado na agenda da orientação ou na sua. Escolha outro.');
    db.reunioes.push({ id: novoId(), tid: t.id, orientadorId: t.orientadorId, data, hora, assunto, status: 'pendente', link });
    registrar(t.id, `Pediu reunião para ${dia(data)}, ${hora}`);
    notificar([t.orientadorId], `${eu().nome} pediu reunião para ${dia(data)}, ${hora}.`, '#/agenda');
    salvar(); modal.close(); render(); aviso('Pedido enviado para a orientação.');
  },
  remarcar(f, d) {
    const r = db.reunioes.find(x => x.id === f.dataset.id), t = trabalho(r.tid), data = d.get('data'), hora = d.get('hora'), link = String(d.get('link') || '').trim();
    if (!data || !hora) return erroForm(f, 'Preencha a nova data e o horário.');
    if (jaPassou(data, hora)) return erroForm(f, 'Escolha uma data e um horário que ainda não passaram.');
    if (linkInvalido(link)) return erroForm(f, 'Informe um link válido, começando com https://.');
    const c = conflito([r.orientadorId || t.orientadorId, t.alunoId], data, hora, 60, r.id);
    if (c) return erroForm(f, `Conflito de horário: ${c}`);
    const antes = `${dia(r.data)}, ${r.hora}`;
    Object.assign(r, { data, hora, link, status: 'aceita', remarcada: antes });
    registrar(t.id, `Reunião remarcada: ${antes} → ${dia(data)}, ${hora}`);
    notificar([t.alunoId], `Reunião remarcada pela orientação: ${antes} → ${dia(data)}, ${hora}.`, '#/agenda');
    salvar(); modal.close(); render(); aviso('Reunião remarcada. O aluno foi avisado.');
  },
  aceitarReuniao(f, d) {
    const r = db.reunioes.find(x => x.id === f.dataset.id), t = trabalho(r.tid), link = String(d.get('link') || '').trim();
    if (linkInvalido(link)) return erroForm(f, 'Informe um link válido, começando com https://.');
    Object.assign(r, { link, status: 'aceita' });
    registrar(t.id, `Reunião de ${dia(r.data)}, ${r.hora}, aceita`);
    notificar([t.alunoId], `Reunião de ${dia(r.data)}, ${r.hora}, aceita pela orientação.${link ? ' O link do Meet está na agenda.' : ''}`, '#/agenda');
    salvar(); modal.close(); render(); aviso('Reunião aceita. O aluno foi avisado.');
  },
  prazoReelab(f, d) {
    const t = trabalho(f.dataset.t), i = item(f.dataset.i), prazo = d.get('prazo');
    if (!(eu().papel === 'orientador' && t.orientadorId === eu().id)) return erroForm(f, 'Só a orientação do TCC muda este prazo.');
    if (!prazo || prazo < emDias(1) || prazo > emDias(30)) return erroForm(f, 'Escolha um prazo entre amanhã e 30 dias.');
    const antes = passoDe(t, i.id).prazo;
    t.reelab[i.id] = { prazo, em: Date.now() };
    registrar(t.id, `Prazo da reelaboração de ${i.titulo}: ${dia(antes)} → ${dia(prazo)}`);
    notificar([t.alunoId], `Novo prazo para reelaborar ${i.titulo}: ${dia(prazo)}.`, `#/entregas/${t.id}/${i.id}`);
    salvar(); modal.close(); render(); aviso('Prazo atualizado. O aluno foi avisado.');
  }
};

function receberArquivo(file, alvo, zona) {
  if (!file) return;
  const [tid, iid] = alvo.split('/'), t = trabalho(tid), i = item(iid);
  const ext = file.name.split('.').pop().toLowerCase();
  if (!['pdf', 'docx', 'zip'].includes(ext)) return aviso('Formato não aceito. Use PDF, DOCX ou ZIP.');
  if (file.size > 25 * 1048576) return aviso('O arquivo passa de 25 MB.');
  if (!file.size) return aviso('O arquivo está vazio.');
  const bloqueio = liberaEnvio(t, i);
  if (bloqueio) return aviso(bloqueio);
  if (zona) { zona.classList.add('carregando'); zona.querySelector('strong').textContent = 'Enviando…'; }
  const id = novoId();
  arquivos.guardar(id, file).then(ok => {
    if (!ok) { render(); return aviso('Não foi possível guardar o arquivo. Tente de novo.'); }
    const p = passoDe(t, iid), fora = !!p.prazo && diasAte(p.prazo) < 0;
    comSituacao(t, () => {
      db.envios.push({ id, tid, iid, nome: file.name, tam: file.size, data: Date.now(), fora, decisao: null });
      const v = enviosDe(tid, iid).length, nm = alunoDe(t).nome;
      registrar(tid, `Entregou ${i.titulo} (versão ${v})${fora ? ', fora do prazo' : ''}`);
      const para = i.avaliador === 'banca' ? [t.orientadorId, ...membrosIds(t)] : [t.orientadorId].concat(i.avaliador === 'nenhum' ? membrosIds(t) : []);
      notificar(para, `${nm} entregou ${i.titulo} (versão ${v})${i.avaliador === 'nenhum' ? '. O documento da defesa está disponível.' : '.'}`, `#/entregas/${tid}/${iid}`);
    });
    salvar(); render(); aviso(fora ? 'Entrega enviada fora do prazo. Ela fica marcada no histórico.' : 'Entrega enviada.');
  });
}

/* Nota calculada ao vivo na ficha de avaliação */
function calcularFicha(form) {
  const ins = [...form.querySelectorAll('.crit input')], tipo = form.dataset.ficha, vals = ins.map(x => x.value.replace(',', '.'));
  const out = form.querySelector('[data-calc]'), res = form.querySelector('[data-res]'), prazo = form.querySelector('.prazo-reelab');
  if (vals.some(v => v === '' || isNaN(Number(v)))) { out.textContent = '–'; out.className = ''; res.textContent = ''; if (prazo) prazo.hidden = true; return; }
  const acima = vals.findIndex((v, k) => Number(v) > FICHAS[tipo].criterios[k][1] + 1e-9 || Number(v) < 0);
  if (acima >= 0) { const c = FICHAS[tipo].criterios[acima]; out.textContent = '–'; out.className = ''; res.textContent = `${c[0]} vai de 0 a ${c[1]}.`; if (prazo) prazo.hidden = true; return; }
  const n = notaFicha(tipo, vals.map(Number)), baixa = n < prm().notaMinima;
  out.textContent = nota(n);
  out.className = baixa ? 'txt-vermelho' : 'txt-verde';
  res.textContent = tipo === 'banca' ? 'Sua nota entra na média da banca.' : tipo === 'final' ? 'Sua nota entra na média final da banca.' : baixa ? 'Abaixo de 7: a etapa volta para reelaboração.' : 'A etapa fica aprovada.';
  if (prazo) prazo.hidden = !baixa;
  form.querySelector('textarea[name=texto]').required = baixa || tipo === 'final';
}

/* Eventos */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-acao]');
  if (b && acoes[b.dataset.acao]) acoes[b.dataset.acao](b);
});
document.addEventListener('submit', e => {
  const f = e.target.closest('form[data-form]');
  if (!f) return;
  e.preventDefault();
  const p = f.querySelector('.erro');
  if (p && f.dataset.form !== 'login') p.hidden = true;
  forms[f.dataset.form](f, new FormData(f));
});
document.addEventListener('input', e => {
  const f = e.target.closest && e.target.closest('.form-aval');
  if (f) calcularFicha(f);
  if (e.target.dataset && e.target.dataset.filtroTexto) filtrarTexto(e.target);
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.arquivo) receberArquivo(el.files[0], el.dataset.arquivo, el.closest('.envio'));
  if (el.dataset.prazo && el.value) mudarPrazoGeral(el);
  if (el.dataset.filtro) filtrar(el);
});
['dragover', 'dragleave', 'drop'].forEach(tipo => document.addEventListener(tipo, e => {
  const z = e.target.closest && e.target.closest('[data-envio]');
  if (!z) return;
  e.preventDefault();
  z.classList.toggle('sobre', tipo === 'dragover');
  if (tipo === 'drop') receberArquivo(e.dataTransfer.files[0], z.dataset.envio, z);
}));
window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
/* Com o site aberto em duas abas, uma como aluno e outra como orientador, a outra aba acompanha as mudanças. */
window.addEventListener('storage', e => {
  if (e.key !== CHAVE) return;
  const foco = document.activeElement, rascunho = document.getElementById('msg');
  const digitando = foco && /INPUT|TEXTAREA|SELECT/.test(foco.tagName) && foco !== rascunho;
  db = ler();
  if (modal.open || digitando || !eu()) return;
  const texto = rascunho ? rascunho.value : '', tinhaFoco = foco === rascunho;
  render();
  const novo = document.getElementById('msg');
  if (novo) { novo.value = texto; if (tinhaFoco) novo.focus(); }
});
