'use strict';
/* Regras do processo do TCC, seguindo a Parte 4: etapas, situação, avaliação, banca, avisos, conflitos de agenda e histórico. */
const prm = () => db.param || PARAM_PADRAO;
const somaDias = (ms, n) => { const d = new Date(ms); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return paraIso(d); };
const nota2 = n => n === null || n === undefined ? '–' : Number(n).toFixed(2).replace('.', ',');
const pl = (n, um, varios) => n === 1 ? `1 ${um}` : `${n} ${varios}`;
const primeiro = nome => String(nome).split(' ')[0];

/* Consultas básicas */
const pessoa = id => db.usuarios.find(u => u.id === id);
const nomeDe = id => { const p = pessoa(id); return p ? p.nome : ''; };
const item = id => db.itens.find(i => i.id === id);
const trabalho = id => db.trabalhos.find(t => t.id === id);
const alunoDe = t => pessoa(t.alunoId);
const itens = () => db.itens.slice().sort((a, b) => a.fase.localeCompare(b.fase) || a.prazo.localeCompare(b.prazo));

/* Banca: só os membros ativos (sem data de saída) têm acesso e avaliam. */
const membros = t => (t.banca || []).filter(m => !m.ate);
const membrosIds = t => membros(t).map(m => m.id);
const presidenteDe = t => { const m = membros(t).find(x => x.presidente); return m ? m.id : null; };
const bancaCompleta = t => membros(t).length >= prm().minBanca && membros(t).filter(m => m.presidente).length === 1;
const papelNaBanca = (t, id) => { const m = (t.banca || []).find(x => x.id === id); return m ? (m.presidente ? 'Presidente da banca' : 'Membro da banca') : ''; };

/* TCC e acesso por vínculo (RN01.3) */
const ativo = t => !t.resultado;
const doAluno = id => { const ts = db.trabalhos.filter(t => t.alunoId === id); return ts.find(ativo) || ts[ts.length - 1]; };
function visiveis(u) {
  if (u.papel === 'aluno') return db.trabalhos.filter(t => t.alunoId === u.id);
  if (u.papel === 'orientador') return db.trabalhos.filter(t => t.orientadorId === u.id);
  if (u.papel === 'banca') return db.trabalhos.filter(t => membrosIds(t).includes(u.id));
  return db.trabalhos;
}
/* A banca só vê as etapas que avalia e o documento que vai para a defesa. */
const etapaDaBanca = i => i.avaliador === 'banca' || i.avaliador === 'nenhum';
const podeVerEtapa = (u, t, i) => visiveis(u).includes(t) && (u.papel !== 'banca' || etapaDaBanca(i));

/* Entregas e avaliações */
const enviosDe = (tid, iid) => db.envios.filter(e => e.tid === tid && e.iid === iid).sort((a, b) => b.data - a.data);
const versaoDe = e => db.envios.filter(x => x.tid === e.tid && x.iid === e.iid && x.data <= e.data).length;
const avaliacoesDe = envioId => db.feedbacks.filter(f => f.envioId === envioId && f.tipo === 'avaliacao').sort((a, b) => a.data - b.data);
const comentariosDe = (tid, iid) => db.feedbacks.filter(f => f.tid === tid && f.iid === iid && f.tipo === 'comentario').sort((a, b) => b.data - a.data);
const finaisDe = t => db.feedbacks.filter(f => f.tid === t.id && f.tipo === 'final').sort((a, b) => a.data - b.data);
const parecerVigente = t => (t.pareceres || []).slice().sort((a, b) => b.data - a.data)[0] || null;
const itemFinal = () => { const l = itens().filter(i => i.fase === 'TC2' && i.avaliador !== 'nenhum'); return l[l.length - 1] || null; };
const prazoAval = e => somaDias(e.data, prm().prazoAvaliacao);

/* Estado de uma etapa com entrega. A decisão fica gravada na versão, então trocar a banca não apaga resultado. */
function estadoEtapa(t, i) {
  const ult = enviosDe(t.id, i.id)[0];
  if (!ult) return { st: 'aberta', prazo: i.prazo };
  if (i.avaliador === 'nenhum') return { st: 'concluida', em: ult.data, prazo: i.prazo };
  if (!ult.decisao) {
    const req = i.avaliador === 'banca' ? membrosIds(t) : [];
    const feitas = avaliacoesDe(ult.id).filter(a => i.avaliador !== 'banca' || req.includes(a.autorId)).length;
    return { st: 'avaliacao', feitas, total: i.avaliador === 'banca' ? Math.max(req.length, prm().minBanca) : 1, desde: ult.data, prazo: i.prazo,
      semBanca: i.avaliador === 'banca' && !bancaCompleta(t), semOrientador: i.avaliador === 'orientador' && !t.orientadorId };
  }
  const d = ult.decisao, re = (t.reelab || {})[i.id];
  const prazoRe = desde => re && re.em >= desde - 6e4 ? re.prazo : somaDias(desde, prm().prazoReelaboracao);
  if (!d.ok) return { st: 'reelaboracao', media: d.media, em: d.em, prazo: prazoRe(d.em) };
  const p = parecerVigente(t), f = itemFinal();
  if (f && i.id === f.id && p && p.resultado === 'nao' && p.data > ult.data) return { st: 'reelaboracao', media: d.media, em: p.data, pelo: 'parecer', prazo: prazoRe(p.data) };
  return { st: 'concluida', media: d.media, em: d.em, prazo: i.prazo };
}
function estadoFixo(t, id) {
  const d = t.defesa;
  if (id === 'parecer') { const p = parecerVigente(t); return p && p.resultado === 'apto' ? { st: 'concluida', em: p.data } : { st: 'aberta' }; }
  if (id === 'defesa') return d && d.status === 'realizada' ? { st: 'concluida', em: d.realizadaEm } : d ? { st: 'agendada', prazo: d.data } : { st: 'aberta' };
  if (t.resultado) return { st: 'concluida', em: t.encerradoEm, media: t.media };
  if (d && d.status === 'realizada') { const req = membrosIds(t); return { st: 'avaliacao', feitas: finaisDe(t).filter(f => req.includes(f.autorId)).length, total: req.length }; }
  return { st: 'aberta' };
}
/* Sequência do processo (Parte 4, etapas padrão): entregas do TC1, entregas avaliadas do TC2, parecer, entrega para a banca, defesa e avaliação final. */
function passos(t) {
  const its = itens(), tc2 = its.filter(i => i.fase === 'TC2');
  const fixo = (id, titulo) => ({ id, titulo, fase: 'TC2', fixo: true });
  const seq = [...its.filter(i => i.fase === 'TC1'), ...tc2.filter(i => i.avaliador !== 'nenhum'), fixo('parecer', 'Parecer de admissibilidade'),
    ...tc2.filter(i => i.avaliador === 'nenhum'), fixo('defesa', 'Apresentação e defesa'), fixo('final', 'Avaliação final')];
  return seq.map(p => Object.assign({ item: p.fixo ? null : p }, p, p.fixo ? estadoFixo(t, p.id) : estadoEtapa(t, p)));
}
const passoDe = (t, id) => passos(t).find(p => p.id === id);
const etapaAtual = t => passos(t).find(p => p.st !== 'concluida') || null;
const faseDe = t => passos(t).some(p => p.fase === 'TC1' && p.st !== 'concluida') ? 'TC1' : 'TC2';
/* RN03.6: etapas concluídas ÷ total × 100. */
const progresso = t => { const ps = passos(t); return Math.round(ps.filter(p => p.st === 'concluida').length / ps.length * 100); };
function tc1Concluido(t) { const ps = passos(t).filter(p => p.fase === 'TC1'); return ps.length && ps.every(p => p.st === 'concluida') ? Math.max(...ps.map(p => p.em || 0)) : null; }
function mediaFase(t, fase) { const ps = passos(t).filter(p => p.fase === fase && !p.fixo && p.st === 'concluida' && typeof p.media === 'number'); return ps.length ? ps.reduce((a, p) => a + p.media, 0) / ps.length : null; }
const atrasada = p => !p.fixo && (p.st === 'aberta' || p.st === 'reelaboracao') && !!p.prazo && diasAte(p.prazo) < 0;

/* Situação acadêmica, derivada dos eventos (RN11.2) */
function situacaoTcc(t) {
  if (t.resultado === 'aprovado') return { txt: 'Aprovado', cor: 'verde' };
  if (t.resultado === 'reprovado') return { txt: 'Reprovado', cor: 'vermelho' };
  const d = t.defesa;
  if (d && d.status === 'realizada') return { txt: 'Defendido', cor: 'azul' };
  if (d) return { txt: 'Defesa agendada', cor: 'azul' };
  const ps = passos(t);
  if (ps.some(p => p.st === 'reelaboracao')) return { txt: 'Em reelaboração', cor: 'ambar' };
  const at = ps.find(p => p.st !== 'concluida');
  if (!at || at.id === 'defesa' || at.id === 'final' || at.avaliador === 'nenhum' && at.fase === 'TC2') return { txt: 'Aguardando defesa', cor: 'azul' };
  if (at.id === 'parecer') return { txt: 'Aguardando parecer', cor: 'azul' };
  if (at.fase === 'TC1') return at.st === 'avaliacao' ? { txt: `${at.titulo} em avaliação`, cor: 'azul' } : { txt: `${at.titulo} em elaboração`, cor: 'cinza' };
  return { txt: 'TC2 em desenvolvimento', cor: 'cinza' };
}

/* Texto curto do estado de uma etapa, usado nas listas */
function statusEtapa(p) {
  if (p.st === 'concluida') return { txt: p.id === 'parecer' ? 'Apto para defesa' : p.id === 'defesa' ? 'Realizada' : p.id === 'final' ? (p.media >= prm().notaMinima ? 'Aprovado' : 'Reprovado') : p.avaliador === 'nenhum' ? 'Entregue' : 'Aprovada', cor: p.id === 'final' && p.media < prm().notaMinima ? 'vermelho' : 'verde' };
  if (p.st === 'avaliacao') return p.semBanca ? { txt: 'Aguardando a banca', cor: 'ambar' } : p.semOrientador ? { txt: 'Aguardando orientação', cor: 'ambar' } : { txt: p.total > 1 ? `Em avaliação (${p.feitas} de ${p.total})` : 'Em avaliação', cor: 'azul' };
  if (p.st === 'agendada') return { txt: `Marcada para ${dia(p.prazo)}`, cor: 'azul' };
  const n = p.prazo ? diasAte(p.prazo) : null;
  if (p.st === 'reelaboracao') return n < 0 ? { txt: 'Reelaboração atrasada', cor: 'vermelho' } : { txt: `Reelaborar até ${dia(p.prazo)}`, cor: 'ambar' };
  if (p.fixo || n === null) return { txt: 'A seguir', cor: 'cinza' };
  if (n < 0) return { txt: 'Atrasada', cor: 'vermelho' };
  if (n <= 7) return { txt: n === 0 ? 'Vence hoje' : n === 1 ? 'Vence amanhã' : `Vence em ${n} dias`, cor: 'ambar' };
  return { txt: 'A entregar', cor: 'cinza' };
}

/* RN04.4 e RN04.8: o aluno entrega na etapa atual ou na que voltou para reelaboração, uma versão por vez. Devolve o motivo do bloqueio. */
function liberaEnvio(t, i) {
  if (!ativo(t)) return 'O TCC está encerrado.';
  const p = passoDe(t, i.id);
  if (p.st === 'reelaboracao') return '';
  if (p.st === 'avaliacao') return 'Aguarde a avaliação da versão enviada para mandar outra.';
  if (p.st === 'concluida') return 'Etapa concluída.';
  if (i.avaliador === 'nenhum' && i.fase === 'TC2') { const pv = parecerVigente(t); return pv && pv.resultado === 'apto' ? '' : 'Abre depois do parecer de admissibilidade.'; }
  const at = etapaAtual(t);
  return !at || at.id === i.id ? '' : `Abre depois de concluir: ${at.titulo}.`;
}
/* RN05.1: a banca avalia as etapas da banca; a orientação avalia as suas. Uma avaliação por versão (RN05.8). */
function podeAvaliar(u, t, i) {
  if (!i || !ativo(t) || (u.papel !== 'banca' && u.papel !== 'orientador')) return false;
  const p = passoDe(t, i.id);
  if (!p || p.st !== 'avaliacao') return false;
  if (avaliacoesDe(enviosDe(t.id, i.id)[0].id).some(a => a.autorId === u.id)) return false;
  if (i.avaliador === 'banca') return u.papel === 'banca' && membrosIds(t).includes(u.id) && bancaCompleta(t);
  return i.avaliador === 'orientador' && u.papel === 'orientador' && t.orientadorId === u.id;
}
const podeAvaliarFinal = (u, t) => u.papel === 'banca' && ativo(t) && !!t.defesa && t.defesa.status === 'realizada' && membrosIds(t).includes(u.id) && !finaisDe(t).some(f => f.autorId === u.id);
function pendentesDeAvaliar(u) {
  const out = [];
  visiveis(u).forEach(t => itens().forEach(i => { if (podeAvaliar(u, t, i)) out.push({ t, i, envio: enviosDe(t.id, i.id)[0] }); }));
  return out.sort((a, b) => a.envio.data - b.envio.data);
}
/* Entregas esperando decisão, com o prazo de avaliação (RN05.9). */
function avaliacoesAbertas() {
  const out = [];
  db.trabalhos.filter(ativo).forEach(t => passos(t).forEach(p => {
    if (p.fixo || p.st !== 'avaliacao') return;
    const e = enviosDe(t.id, p.id)[0], ja = avaliacoesDe(e.id).map(a => a.autorId);
    const req = p.avaliador === 'banca' ? membrosIds(t) : [t.orientadorId];
    out.push({ t, i: p.item, e, p, ate: prazoAval(e), faltam: req.filter(id => id && !ja.includes(id)) });
  }));
  return out;
}

/* Decisão da etapa quando todos os avaliadores registram (RN05.3, RN05.4, RN05.6) */
function verificarDecisao(t, i, prazoPedido) {
  const ult = enviosDe(t.id, i.id)[0];
  if (!ult || ult.decisao || i.avaliador === 'nenhum') return;
  let validas = avaliacoesDe(ult.id);
  if (i.avaliador === 'banca') {
    if (!bancaCompleta(t)) return;
    const req = membrosIds(t);
    validas = validas.filter(a => req.includes(a.autorId));
    if (validas.length < req.length) return;
  } else if (!validas.length) return;
  else validas = validas.slice(-1);
  const media = validas.reduce((s, a) => s + a.nota, 0) / validas.length, ok = media >= prm().notaMinima;
  ult.decisao = { media, em: Math.max(...validas.map(a => a.data)), ok };
  const link = `#/entregas/${t.id}/${i.id}`, nm = alunoDe(t).nome;
  if (ok) {
    registrar(t.id, `${i.titulo} aprovada, média ${nota2(media)}`);
    notificar([t.alunoId, t.orientadorId], `${i.titulo} de ${nm} aprovada, média ${nota2(media)}.`, link);
    if (i.fase === 'TC1' && tc1Concluido(t)) { registrar(t.id, 'TC1 concluído. O trabalho passa para o TC2 e os registros do TC1 ficam guardados.'); notificar([t.alunoId, t.orientadorId], `${nm} concluiu o TC1 e passou para o TC2.`, `#/tcc/${t.id}`); }
    const f = itemFinal();
    if (f && f.id === i.id) notificar([t.orientadorId], `Documento final de ${nm} aprovado. Falta o parecer de admissibilidade.`, `#/tcc/${t.id}/defesa`);
  } else {
    const prazo = prazoPedido || somaDias(Date.now(), prm().prazoReelaboracao);
    t.reelab = t.reelab || {};
    t.reelab[i.id] = { prazo, em: Date.now() };
    registrar(t.id, `${i.titulo} voltou para reelaboração, média ${nota2(media)}. Novo prazo: ${dia(prazo)}`);
    notificar([t.alunoId, t.orientadorId], `${i.titulo} de ${nm} voltou para reelaboração. Novo prazo: ${dia(prazo)}.`, link);
  }
}
/* Resultado final com todas as notas da banca (RN07.5, RN07.7) */
function verificarFinal(t) {
  if (t.resultado || !t.defesa || t.defesa.status !== 'realizada') return;
  const req = membrosIds(t), fs = finaisDe(t).filter(f => req.includes(f.autorId));
  if (!req.length || fs.length < req.length) return;
  const media = fs.reduce((s, f) => s + f.nota, 0) / fs.length;
  Object.assign(t, { resultado: media >= prm().notaMinima ? 'aprovado' : 'reprovado', media, encerradoEm: Date.now() });
  const txt = `${t.resultado === 'aprovado' ? 'Aprovado' : 'Reprovado'}, média ${nota2(media)}`;
  registrar(t.id, `Resultado final: ${txt}. TCC encerrado.`);
  notificar([t.alunoId, t.orientadorId, ...coordenacao()], `Resultado final de ${alunoDe(t).nome}: ${txt}.`, `#/tcc/${t.id}/defesa`);
}

/* Avisos guardados (eventos) e pendências calculadas na hora */
const coordenacao = () => db.usuarios.filter(u => u.papel === 'coordenador').map(u => u.id);
function notificar(para, txt, link) {
  const me = eu(), ids = [...new Set(para.filter(Boolean))].filter(id => !me || id !== me.id);
  if (!ids.length) return;
  db.avisos.unshift({ id: novoId(), para: ids, txt, link: link || '', data: Date.now() });
  db.avisos = db.avisos.slice(0, 400);
}
const avisosDe = u => db.avisos.filter(a => a.para.includes(u.id)).sort((a, b) => b.data - a.data);
const naoVistos = u => { const v = (db.vistos || {})[u.id] || 0; return avisosDe(u).filter(a => a.data > v).length; };
function pendencias(u) {
  const out = [], add = (txt, link, cor) => out.push({ txt, link, cor: cor || 'ambar' });
  const prazoAv = (t, i, envio) => { const ate = prazoAval(envio), n = diasAte(ate); add(`Avaliar ${i.titulo} de ${alunoDe(t).nome}: ${n < 0 ? `prazo venceu ${quando(ate)}` : `até ${dia(ate)}`}.`, `#/entregas/${t.id}/${i.id}`, n < 0 ? 'vermelho' : 'ambar'); };
  if (u.papel === 'aluno') {
    const t = doAluno(u.id);
    if (!t || !ativo(t)) return out;
    if (!t.orientadorId) add('A coordenação ainda não definiu a sua orientação.', `#/tcc/${t.id}`, 'cinza');
    if (!bancaCompleta(t)) add(t.sugestoes.some(s => s.porId === u.id) ? 'Banca aguardando a confirmação da coordenação.' : 'Sugira professores para compor a sua banca.', `#/tcc/${t.id}/banca`, 'cinza');
    passos(t).forEach(p => {
      if (p.fixo || liberaEnvio(t, p.item)) return;
      const n = diasAte(p.prazo), link = `#/entregas/${t.id}/${p.id}`;
      if (p.st === 'reelaboracao') add(`${p.titulo}: reelaboração ${n < 0 ? `atrasada desde ${dia(p.prazo)}` : `até ${dia(p.prazo)}`}.`, link, n < 0 ? 'vermelho' : 'ambar');
      else if (n < 0) add(`${p.titulo} atrasada desde ${dia(p.prazo)}.`, link, 'vermelho');
      else if (n <= 7) add(`${p.titulo} vence ${quando(p.prazo)}.`, link);
    });
    if (t.defesa && t.defesa.status === 'agendada' && diasAte(t.defesa.data) <= 7) add(`Defesa ${quando(t.defesa.data)}, às ${t.defesa.hora}.`, `#/tcc/${t.id}/defesa`, 'azul');
  }
  if (u.papel === 'orientador') {
    pendentesDeAvaliar(u).forEach(x => prazoAv(x.t, x.i, x.envio));
    paraAceitar(u).forEach(r => add(`Responder o pedido de reunião de ${alunoDe(trabalho(r.tid)).nome}.`, '#/agenda'));
    visiveis(u).filter(ativo).forEach(t => {
      const nm = alunoDe(t).nome, at = etapaAtual(t), pv = parecerVigente(t), base = `#/tcc/${t.id}`;
      if (at && at.id === 'parecer' && !passos(t).some(p => p.st === 'reelaboracao')) add(`Emitir o parecer de admissibilidade de ${nm}.`, `${base}/defesa`);
      if (pv && pv.resultado === 'apto' && !t.defesa) add(`Agendar a defesa de ${nm}.`, `${base}/defesa`);
      if (t.defesa && t.defesa.status === 'agendada' && diasAte(t.defesa.data) <= 0) add(`Registrar a realização da defesa de ${nm}.`, `${base}/defesa`);
      const atr = passos(t).filter(p => atrasada(p) && !liberaEnvio(t, p.item)).length;
      if (atr) add(`${nm} tem ${pl(atr, 'entrega atrasada', 'entregas atrasadas')}.`, base, 'vermelho');
    });
  }
  if (u.papel === 'banca') {
    pendentesDeAvaliar(u).forEach(x => prazoAv(x.t, x.i, x.envio));
    visiveis(u).forEach(t => {
      const nm = alunoDe(t).nome, d = t.defesa, link = `#/tcc/${t.id}/defesa`;
      if (podeAvaliarFinal(u, t)) add(`Registrar a avaliação final de ${nm}.`, link);
      if (d && d.status === 'agendada' && presidenteDe(t) === u.id && diasAte(d.data) <= 0) add(`Registrar a realização da defesa de ${nm}.`, link);
      else if (d && d.status === 'agendada' && diasAte(d.data) >= 0 && diasAte(d.data) <= 7) add(`Defesa de ${nm} ${quando(d.data)}, às ${d.hora}.`, link, 'azul');
    });
  }
  if (u.papel === 'coordenador') {
    const at = db.trabalhos.filter(ativo);
    const sem = at.filter(t => !t.orientadorId).length, sug = at.filter(t => t.sugestoes.some(s => s.status === 'pendente')).length;
    const inc = at.filter(t => !bancaCompleta(t)).length, atr = avaliacoesAbertas().filter(a => diasAte(a.ate) < 0).length;
    const bibl = db.biblioteca.filter(b => b.status === 'pendente').length;
    if (sem) add(`${pl(sem, 'aluno sem orientação', 'alunos sem orientação')}.`, '#/tccs/sem-orientacao', 'vermelho');
    if (sug) add(`${pl(sug, 'TCC com sugestões de banca para analisar', 'TCCs com sugestões de banca para analisar')}.`, '#/banca');
    if (inc) add(`${pl(inc, 'TCC sem banca completa', 'TCCs sem banca completa')}.`, '#/banca');
    if (atr) add(`${pl(atr, 'avaliação com prazo vencido', 'avaliações com prazo vencido')}.`, '#/prazos', 'vermelho');
    if (bibl) add(`${pl(bibl, 'TC aguardando aprovação', 'TCs aguardando aprovação')} na biblioteca.`, '#/biblioteca', 'cinza');
  }
  return out;
}

/* Histórico das alterações (RN11.4 e RN14.1) */
function registrar(tid, txt) { const me = eu(); db.log.unshift({ id: novoId(), tid: tid || null, autorId: me ? me.id : null, data: Date.now(), txt }); }
function comSituacao(t, fn) {
  const antes = situacaoTcc(t).txt;
  fn();
  const depois = situacaoTcc(t).txt;
  if (antes !== depois) registrar(t.id, `Situação: ${antes} → ${depois}`);
}

/* Conflitos de horário entre reuniões (1 h) e defesas (2 h) das mesmas pessoas */
const minutos = h => { const [a, b] = String(h).split(':').map(Number); return a * 60 + b; };
function compromissos(ids, ignorar) {
  const out = [];
  db.reunioes.forEach(r => {
    if (r.status === 'recusada' || r.id === ignorar) return;
    const t = trabalho(r.tid), pess = [t.alunoId, r.orientadorId || t.orientadorId];
    if (pess.some(p => ids.includes(p))) out.push({ data: r.data, ini: minutos(r.hora), fim: minutos(r.hora) + 60, txt: `reunião às ${r.hora}`, pess });
  });
  db.trabalhos.forEach(t => {
    const d = t.defesa;
    if (!d || d.status !== 'agendada' || t.id === ignorar) return;
    const pess = [t.alunoId, t.orientadorId, ...membrosIds(t)];
    if (pess.some(p => ids.includes(p))) out.push({ data: d.data, ini: minutos(d.hora), fim: minutos(d.hora) + 120, txt: `defesa às ${d.hora}`, pess });
  });
  return out;
}
function conflito(ids, data, hora, dur, ignorar) {
  const ini = minutos(hora), fim = ini + dur;
  const c = compromissos(ids, ignorar).find(x => x.data === data && x.ini < fim && ini < x.fim);
  return c ? `${nomeDe(c.pess.find(p => ids.includes(p)))} já tem ${c.txt} nesse dia.` : '';
}

/* Link que abre o evento já preenchido no Google Agenda, sem integração por API */
function linkGoogle(titulo, data, horaIni, dur, detalhes, local) {
  const d = data.replace(/-/g, ''), f = m => `${String(Math.floor(m / 60)).padStart(2, '0')}${String(m % 60).padStart(2, '0')}00`;
  let datas;
  if (horaIni) { const ini = minutos(horaIni); datas = `${d}T${f(ini)}/${d}T${f(Math.min(ini + dur, 1439))}`; }
  else { const n = deIso(data); n.setDate(n.getDate() + 1); datas = `${d}/${paraIso(n).replace(/-/g, '')}`; }
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: 'TEMPLATE', text: titulo, dates: datas, ctz: 'America/Sao_Paulo', details: detalhes || '', location: local || '' })}`;
}

/* Exportação em CSV (abre no Excel com acentos e separador ;) */
function baixarCsv(nome, linhas) {
  const txt = linhas.map(l => l.map(c => `"${String(c === null || c === undefined ? '' : c).replace(/"/g, '""')}"`).join(';')).join('\r\n');
  salvarArquivo(new Blob(['﻿' + txt], { type: 'text/csv;charset=utf-8' }), nome);
}
