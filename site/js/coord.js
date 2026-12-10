'use strict';
/* Coordenação: painel, TCCs com filtros, bancas, prazos, usuários, histórico e relatórios. */

function vPainel() {
  const ts = db.trabalhos, at = ts.filter(ativo), aprov = ts.filter(t => t.resultado === 'aprovado'), repr = ts.filter(t => t.resultado === 'reprovado');
  const atrasos = at.reduce((s, t) => s + passos(t).filter(atrasada).length, 0), abertas = avaliacoesAbertas(), vencidas = abertas.filter(a => diasAte(a.ate) < 0).length;
  const porSit = {};
  at.forEach(t => { const s = situacaoTcc(t).txt; porSit[s] = (porSit[s] || 0) + 1; });
  const maxSit = Math.max(1, ...Object.values(porSit));
  const enc = aprov.length + repr.length, mediaFinal = enc ? ts.filter(t => t.resultado).reduce((s, t) => s + t.media, 0) / enc : null;
  const tempos = db.feedbacks.filter(f => f.tipo === 'avaliacao' && f.envioId).map(f => { const e = db.envios.find(x => x.id === f.envioId); return e ? (f.data - e.data) / 864e5 : null; }).filter(x => x !== null);
  const tempoMedio = tempos.length ? tempos.reduce((a, b) => a + b, 0) / tempos.length : null;
  const avaliadores = db.usuarios.filter(u => u.papel === 'banca' || u.papel === 'orientador').map(u => {
    const fs = db.feedbacks.filter(f => f.autorId === u.id && f.tipo === 'avaliacao' && f.envioId);
    const ds = fs.map(f => { const e = db.envios.find(x => x.id === f.envioId); return (f.data - e.data) / 864e5; });
    const pend = pendentesDeAvaliar(u), venc = pend.filter(p => diasAte(prazoAval(p.envio)) < 0).length;
    return { u, feitas: fs.length + db.feedbacks.filter(f => f.autorId === u.id && f.tipo === 'final').length, pend: pend.length, venc, tempo: ds.length ? ds.reduce((a, b) => a + b, 0) / ds.length : null };
  });
  const dias = n => n === null ? '–' : `${n.toFixed(1).replace('.', ',')} dias`;
  return cabeca('Painel', 'Visão geral dos TCCs do curso.', `<button class="btn sec" data-acao="imprimir">${ic('imprimir', 16)}Imprimir</button>`) + `
  <div class="numeros seis">
    <a href="#/tccs"><strong>${at.length}</strong><span>TCCs ativos</span></a>
    <a href="#/tccs/sem-orientacao"><strong>${at.filter(t => !t.orientadorId).length}</strong><span>Sem orientação</span></a>
    <a href="#/tccs/atraso"><strong>${atrasos}</strong><span>Entregas atrasadas</span></a>
    <a href="#/prazos"><strong>${abertas.length}</strong><span>Avaliações pendentes${vencidas ? `, ${vencidas} vencida${vencidas > 1 ? 's' : ''}` : ''}</span></a>
    <a href="#/tccs/situacao/Aprovado"><strong>${aprov.length}</strong><span>Aprovados</span></a>
    <a href="#/tccs/situacao/Reprovado"><strong>${repr.length}</strong><span>Reprovados</span></a>
  </div>
  <div class="grade">
    <section class="card"><h2>TCCs ativos por situação</h2><div class="barras">${Object.keys(porSit).sort((a, b) => porSit[b] - porSit[a]).map(s => `<a href="#/tccs/situacao/${encodeURIComponent(s)}"><span>${esc(s)}</span><i style="width:${porSit[s] / maxSit * 100}%"></i><b>${porSit[s]}</b></a>`).join('') || '<p class="vazio">Nenhum TCC ativo.</p>'}</div></section>
    <section class="card"><h2>Indicadores</h2>${dl([
      ['No TC1', `<a href="#/tccs/fase/TC1">${pl(at.filter(t => faseDe(t) === 'TC1').length, 'trabalho', 'trabalhos')}</a>`], ['No TC2', `<a href="#/tccs/fase/TC2">${pl(at.filter(t => faseDe(t) === 'TC2').length, 'trabalho', 'trabalhos')}</a>`],
      ['Taxa de aprovação', enc ? `${Math.round(aprov.length / enc * 100)}% dos encerrados` : 'Ainda sem TCC encerrado'], ['Média das notas finais', nota2(mediaFinal)],
      ['Tempo médio de avaliação', dias(tempoMedio)], ['Bancas sem confirmação', `<a href="#/banca">${pl(at.filter(t => !bancaCompleta(t)).length, 'TCC', 'TCCs')}</a>`]])}</section>
    <section class="card larga"><h2>Avaliadores</h2><p class="sub topo-sub">Tempo de avaliação contado da entrega até a nota. O prazo é de ${prm().prazoAvaliacao} dias.</p>
      <div class="lista sem-borda"><div class="cab c-avaliadores"><div>Avaliador</div><div>Feitas</div><div>Pendentes</div><div>Tempo médio</div></div>${avaliadores.map(a => `<div class="linha c-avaliadores"><div class="t">${esc(a.u.nome)}<small>${a.u.papel === 'banca' ? 'Banca' : 'Orientação'}</small></div><div data-r="Feitas:">${a.feitas}</div><div data-r="Pendentes:">${a.pend}${a.venc ? ` <span class="txt-vermelho">(${a.venc} vencida${a.venc > 1 ? 's' : ''})</span>` : ''}</div><div data-r="Tempo médio:">${dias(a.tempo)}</div></div>`).join('')}</div></section>
    <section class="card larga"><h2>Relatórios</h2><p class="sub topo-sub">Arquivos CSV que abrem no Excel. As observações das avaliações não entram, como pede a regra RN13.4.</p>
      <div class="acoes"><button class="btn sec peq" data-acao="exportar" data-qual="tccs">${ic('baixar', 16)}TCCs</button><button class="btn sec peq" data-acao="exportar" data-qual="entregas">${ic('baixar', 16)}Entregas e avaliações</button><button class="btn sec peq" data-acao="exportar" data-qual="orientacoes">${ic('baixar', 16)}Orientações</button><button class="btn sec peq" data-acao="exportar" data-qual="bancas">${ic('baixar', 16)}Bancas e defesas</button><button class="btn sec peq" data-acao="exportar" data-qual="historico">${ic('baixar', 16)}Histórico de alterações</button></div></section>
  </div>`;
}

/* Lista de TCCs com filtros combináveis (RN13.2) */
function filtrados() {
  const f = estado.ft, q = norm(f.q);
  return db.trabalhos.filter(t => {
    if (q && !norm(`${alunoDe(t).nome} ${t.tema} ${alunoDe(t).registro}`).includes(q)) return false;
    if (f.orientador && (f.orientador === 'nenhum' ? t.orientadorId : t.orientadorId !== f.orientador)) return false;
    if (f.semOrientacao && (t.orientadorId || !ativo(t))) return false;
    if (f.situacao && situacaoTcc(t).txt !== f.situacao) return false;
    if (f.fase && (faseDe(t) !== f.fase || !ativo(t))) return false;
    if (f.atraso && !passos(t).some(atrasada)) return false;
    return true;
  }).sort((a, b) => ativo(b) - ativo(a) || alunoDe(a).nome.localeCompare(alunoDe(b).nome));
}
function vTccs(r) {
  if (r[1]) {
    estado.ft = { q: '', orientador: '', situacao: '', fase: '', atraso: false, semOrientacao: false };
    if (r[1] === 'sem-orientacao') estado.ft.semOrientacao = true;
    if (r[1] === 'atraso') estado.ft.atraso = true;
    if (r[1] === 'situacao') estado.ft.situacao = decodeURIComponent(r[2] || '');
    if (r[1] === 'fase') estado.ft.fase = r[2] || '';
    history.replaceState(null, '', '#/tccs');
  }
  const f = estado.ft, lista = filtrados(), sits = [...new Set(db.trabalhos.map(t => situacaoTcc(t).txt))].sort();
  const orient = db.usuarios.filter(u => u.papel === 'orientador');
  const algum = f.q || f.orientador || f.situacao || f.fase || f.atraso || f.semOrientacao;
  const rows = lista.map(t => {
    const prox = passos(t).find(p => !p.fixo && (p.st === 'aberta' || p.st === 'reelaboracao')), pct = progresso(t);
    return `<a class="linha c-tccs" href="#/tcc/${t.id}"><div class="t">${esc(alunoDe(t).nome)}<small>${esc(t.tema)}</small></div><div>${faseTag(faseDe(t))}</div><div>${status(situacaoTcc(t))}</div>
      <div data-r="Orientação:" class="corta">${t.orientadorId ? esc(nomeDe(t.orientadorId)) : '<span class="txt-vermelho">A definir</span>'}</div><div class="mini">${barra(pct, 100)}<span>${pct}%</span></div>
      <div data-r="Próximo prazo:">${prox ? `<span class="${atrasada(prox) ? 'txt-vermelho' : ''}">${dia(prox.prazo)}</span>` : '–'}</div></a>`;
  }).join('');
  return cabeca('TCCs', `${pl(lista.length, 'trabalho', 'trabalhos')}${algum ? ' com os filtros escolhidos' : ''}.`, `<div class="acoes"><button class="btn sec" data-acao="exportar" data-qual="tccs">${ic('baixar', 16)}Exportar</button><button class="btn" data-acao="novoTcc">${ic('mais', 16)}Cadastrar TCC</button></div>`) + `
    <div class="filtros">
      <label class="campo-busca">${ic('busca')}<input id="ft-q" type="search" placeholder="Buscar aluno, título ou matrícula" value="${esc(f.q)}" data-filtro-texto="q" aria-label="Buscar"></label>
      <select data-filtro="orientador" aria-label="Orientação"><option value="">Toda orientação</option><option value="nenhum" ${f.orientador === 'nenhum' ? 'selected' : ''}>Sem orientação</option>${orient.map(o => `<option value="${o.id}" ${f.orientador === o.id ? 'selected' : ''}>${esc(o.nome)}</option>`).join('')}</select>
      <select data-filtro="situacao" aria-label="Situação"><option value="">Toda situação</option>${sits.map(s => `<option ${f.situacao === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select>
      <select data-filtro="fase" aria-label="Fase"><option value="">TC1 e TC2</option><option ${f.fase === 'TC1' ? 'selected' : ''}>TC1</option><option ${f.fase === 'TC2' ? 'selected' : ''}>TC2</option></select>
      <label class="check"><input type="checkbox" data-filtro="atraso" ${f.atraso ? 'checked' : ''}>Com atraso</label>
      ${algum ? '<button class="link" data-acao="limparFiltrosTcc">Limpar filtros</button>' : ''}
    </div>
    <div class="lista"><div class="cab c-tccs"><div>Aluno e título</div><div>Fase</div><div>Situação</div><div>Orientação</div><div>Progresso</div><div>Próximo prazo</div></div>${rows || '<p class="vazio">Nenhum TCC encontrado com esses filtros.</p>'}</div>`;
}
function filtrar(el) {
  const k = el.dataset.filtro;
  if (k === 'atraso') estado.ft.atraso = el.checked;
  else if (k === 'papel') estado.uf.papel = el.value;
  else if (k === 'htid') estado.hf.tid = el.value;
  else estado.ft[k] = el.value;
  if (k === 'orientador') estado.ft.semOrientacao = false;
  render();
}
/* Busca enquanto digita, sem perder o cursor */
function filtrarTexto(el) {
  const k = el.dataset.filtroTexto, id = el.id, pos = el.selectionStart;
  if (k === 'q') estado.ft.q = el.value; else if (k === 'uq') estado.uf.q = el.value; else if (k === 'hq') estado.hf.q = el.value;
  render();
  const novo = document.getElementById(id);
  if (novo) { novo.focus(); try { novo.setSelectionRange(pos, pos); } catch (e) {} }
}

/* Bancas: sugestões do aluno e da orientação, composição e confirmação */
function vBancas() {
  const at = db.trabalhos.filter(ativo), f = estado.bf;
  const est = t => bancaCompleta(t) ? (t.sugestoes.some(s => s.status === 'pendente') ? 'analisar' : 'ok') : membros(t).length ? 'incompleta' : t.sugestoes.some(s => s.status === 'pendente') ? 'analisar' : 'sem';
  const ROT = { ok: { txt: 'Confirmada', cor: 'verde' }, analisar: { txt: 'Sugestões para analisar', cor: 'ambar' }, incompleta: { txt: 'Incompleta', cor: 'ambar' }, sem: { txt: 'Sem banca e sem sugestão', cor: 'vermelho' } };
  const lista = at.filter(t => f === 'todos' || (f === 'ok' ? est(t) === 'ok' : est(t) !== 'ok')).sort((a, b) => (est(a) === 'ok') - (est(b) === 'ok') || alunoDe(a).nome.localeCompare(alunoDe(b).nome));
  const rows = lista.map(t => { const n = t.sugestoes.filter(s => s.status === 'pendente').length; return `<button class="linha c-bancas" data-acao="comporBanca" data-t="${t.id}"><div class="t">${esc(alunoDe(t).nome)}<small>${esc(t.tema)}</small></div>
    <div data-r="Orientação:" class="corta">${t.orientadorId ? esc(nomeDe(t.orientadorId)) : 'A definir'}</div><div class="corta" data-r="Banca:">${membros(t).length ? esc(membros(t).map(m => nomeDe(m.id) + (m.presidente ? ' (pres.)' : '')).join(', ')) : '–'}</div>
    <div data-r="Sugestões:">${n ? `<b>${n} nova${n > 1 ? 's' : ''}</b>` : '–'}</div><div>${status(ROT[est(t)])}</div></button>`; }).join('');
  const pend = at.filter(t => est(t) !== 'ok').length;
  return cabeca('Bancas', 'O aluno e a orientação sugerem; a coordenação analisa, altera se precisar e confirma. Mínimo de 2 avaliadores e um presidente.') +
    `<nav class="abas"><a href="#/banca" data-acao="filtroBanca" data-v="todos" aria-current="${f === 'todos'}">Todas</a><a href="#/banca" data-acao="filtroBanca" data-v="pendentes" aria-current="${f === 'pendentes'}">Para resolver (${pend})</a><a href="#/banca" data-acao="filtroBanca" data-v="ok" aria-current="${f === 'ok'}">Confirmadas</a></nav>
    <div class="lista"><div class="cab c-bancas"><div>Aluno</div><div>Orientação</div><div>Banca</div><div>Sugestões</div><div>Situação</div></div>${rows || '<p class="vazio">Nada por aqui.</p>'}</div>`;
}

/* Prazos gerais, prazos de avaliação e de reelaboração */
function vPrazos() {
  const at = db.trabalhos.filter(ativo), QUEM = { banca: 'Banca', orientador: 'Orientação', nenhum: 'Sem avaliação' };
  const rows = itens().map(i => {
    const n = at.filter(t => enviosDe(t.id, i.id).length).length;
    return `<div class="linha c-prazos"><div class="t">${esc(i.titulo)}<small>${i.fase} · ${QUEM[i.avaliador]}</small></div>
      <input type="date" value="${i.prazo}" data-prazo="${i.id}" aria-label="Prazo de ${esc(i.titulo)}">
      <button class="link corta" data-acao="quemFalta" data-i="${i.id}">${n} de ${at.length} entregaram</button>
      <button class="link" data-acao="editarItem" data-id="${i.id}">Editar</button></div>`;
  }).join('');
  const abertas = avaliacoesAbertas().sort((a, b) => a.ate.localeCompare(b.ate));
  const reel = [];
  at.forEach(t => passos(t).forEach(p => { if (p.st === 'reelaboracao') reel.push({ t, p }); }));
  const pm = prm();
  return cabeca('Prazos', 'Os prazos de entrega valem para todos os alunos. Quem entrega depois fica marcado como fora do prazo.', `<button class="btn" data-acao="novoItem">${ic('mais', 16)}Nova entrega</button>`) +
    `<div class="lista bloco"><div class="cab c-prazos"><div>Entrega</div><div>Prazo</div><div>Quem entregou</div><div></div></div>${rows || '<p class="vazio">Nenhuma entrega definida.</p>'}</div>
    <div class="grade">
      <section class="card"><h2>Regras de prazo</h2><form class="form-param" data-form="param">${notaObr}
        <div class="duas"><label class="campo">${obr('Prazo de avaliação (dias)')}<input type="number" name="prazoAvaliacao" min="1" max="30" value="${pm.prazoAvaliacao}" required></label>
        <label class="campo">${obr('Prazo de reelaboração (dias)')}<input type="number" name="prazoReelaboracao" min="1" max="30" value="${pm.prazoReelaboracao}" required></label></div>
        ${dl([['Nota mínima', '7,0'], ['Avaliadores na banca', `no mínimo ${pm.minBanca}, com um presidente`], ['Antecedência da defesa', `${pm.antecedenciaDefesa} dias`]])}${erroP}
        <button class="btn sec">Salvar regras</button></form></section>
      <section class="card"><h2>Avaliações em aberto</h2>${abertas.map(a => `<div class="reu"><strong>${esc(alunoDe(a.t).nome)} · ${esc(a.i.titulo)}</strong><p>Entregue ${diaDe(a.e.data)}. ${a.p.semBanca ? 'Banca não confirmada.' : `Falta: ${esc(a.faltam.map(nomeDe).join(', ') || '–')}.`}</p>${status(diasAte(a.ate) < 0 ? { txt: `Prazo venceu em ${dia(a.ate)}`, cor: 'vermelho' } : { txt: `Avaliar até ${dia(a.ate)}`, cor: 'ambar' })}</div>`).join('') || '<p class="vazio">Nenhuma avaliação pendente.</p>'}</section>
      <section class="card larga"><h2>Reelaborações em aberto</h2>${reel.map(({ t, p }) => `<div class="prazo-lado"><a href="#/entregas/${t.id}/${p.id}">${esc(alunoDe(t).nome)} · ${esc(p.titulo)}${p.pelo === 'parecer' ? ' (parecer)' : ''}</a><span class="${diasAte(p.prazo) < 0 ? 'txt-vermelho' : ''}">até ${dia(p.prazo)}</span></div>`).join('') || '<p class="vazio">Nenhuma reelaboração em aberto.</p>'}</section>
    </div>`;
}
function mudarPrazoGeral(el) {
  const i = item(el.dataset.prazo), novo = el.value, outros = db.itens.filter(x => x.id !== i.id);
  const ultTc1 = outros.filter(x => x.fase === 'TC1').map(x => x.prazo).sort().pop(), priTc2 = outros.filter(x => x.fase === 'TC2').map(x => x.prazo).sort()[0];
  if (i.fase === 'TC2' && ultTc1 && novo <= ultTc1) { render(); return aviso('Prazo do TC2 precisa ser depois dos prazos do TC1.'); }
  if (i.fase === 'TC1' && priTc2 && novo >= priTc2) { render(); return aviso('Prazo do TC1 precisa ser antes dos prazos do TC2.'); }
  const antes = i.prazo;
  i.prazo = novo;
  registrar(null, `Prazo de ${i.titulo}: ${dia(antes)} → ${dia(novo)}`);
  const at = db.trabalhos.filter(ativo);
  notificar([...at.map(t => t.alunoId), ...at.map(t => t.orientadorId)], `A coordenação mudou o prazo de ${i.titulo}: ${dia(antes)} → ${dia(novo)}.`, '#/agenda');
  salvar(); render(); aviso('Prazo atualizado. Alunos e orientação foram avisados.');
}

/* Usuários: cadastro e edição, sem exclusão (RN01.8) */
function vUsuarios() {
  const f = estado.uf, q = norm(f.q);
  const vinc = u => {
    if (u.papel === 'aluno') { const t = doAluno(u.id); return t ? `${situacaoTcc(t).txt}` : 'Sem TCC'; }
    if (u.papel === 'orientador') return pl(visiveis(u).filter(ativo).length, 'orientando', 'orientandos');
    if (u.papel === 'banca') return pl(visiveis(u).filter(ativo).length, 'banca ativa', 'bancas ativas');
    return 'Coordenação do curso';
  };
  const lista = db.usuarios.filter(u => (!f.papel || u.papel === f.papel) && (!q || norm(`${u.nome} ${u.email} ${u.login} ${u.registro}`).includes(q))).sort((a, b) => a.nome.localeCompare(b.nome));
  const PAP = { aluno: 'Aluno', orientador: 'Orientador', banca: 'Avaliador', coordenador: 'Coordenação' };
  const rows = lista.map(u => `<button class="linha c-usuarios" data-acao="editarUsuario" data-id="${u.id}"><div class="t">${esc(u.nome)}<small>${esc(u.email)} · login ${esc(u.login)}</small></div><div data-r="Perfil:">${PAP[u.papel]}</div><div data-r="Registro:">${esc(u.registro || '–')}</div><div class="corta">${esc(vinc(u))}</div></button>`).join('');
  return cabeca('Usuários', `${pl(lista.length, 'pessoa', 'pessoas')}. Usuários não são excluídos, para preservar o histórico acadêmico.`, `<button class="btn" data-acao="novoUsuario">${ic('mais', 16)}Novo usuário</button>`) + `
    <div class="filtros"><label class="campo-busca">${ic('busca')}<input id="uf-q" type="search" placeholder="Buscar nome, e-mail ou matrícula" value="${esc(f.q)}" data-filtro-texto="uq" aria-label="Buscar usuário"></label>
      <select data-filtro="papel" aria-label="Perfil"><option value="">Todos os perfis</option>${Object.keys(PAP).map(k => `<option value="${k}" ${f.papel === k ? 'selected' : ''}>${PAP[k]}</option>`).join('')}</select></div>
    <div class="lista"><div class="cab c-usuarios"><div>Nome</div><div>Perfil</div><div>Matrícula ou registro</div><div>Vínculo</div></div>${rows || '<p class="vazio">Ninguém encontrado.</p>'}</div>`;
}
function formUsuario(u) {
  const PAP = { aluno: 'Aluno', orientador: 'Orientador', banca: 'Avaliador (banca)', coordenador: 'Coordenação' };
  abrirModal(u ? 'Editar usuário' : 'Novo usuário', formModal(`data-form="usuario" data-id="${u ? u.id : ''}"`, `${notaObr}
    <label class="campo">${obr('Nome completo')}<input name="nome" value="${u ? esc(u.nome) : ''}" maxlength="80" required></label>
    <div class="duas"><label class="campo">${obr('E-mail')}<input type="email" name="email" value="${u ? esc(u.email) : ''}" required></label>
    <label class="campo">${obr('Login')}<input name="login" value="${u ? esc(u.login) : ''}" pattern="[a-z0-9._-]{3,20}" title="De 3 a 20 letras minúsculas, números, ponto, hífen ou sublinhado" required></label></div>
    <div class="duas"><label class="campo">${obr('Matrícula ou registro')}<input name="registro" value="${u ? esc(u.registro || '') : ''}" required></label>
    <label class="campo">${obr('Perfil')}<select name="papel" required>${Object.keys(PAP).map(k => `<option value="${k}" ${u && u.papel === k ? 'selected' : ''}>${PAP[k]}</option>`).join('')}</select></label></div>
    <label class="campo">${obr('Curso')}<select name="curso" required>${['Ciência da Computação', 'Engenharia de Computação'].map(c => `<option ${u && u.curso === c ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
    ${u ? '' : '<p class="ajuda">No esboço, a senha inicial é 1234. No sistema real, a pessoa recebe um link para criar a senha.</p>'}`, u ? 'Salvar' : 'Cadastrar'));
}

function vHistorico() {
  const f = estado.hf, q = norm(f.q);
  const ls = db.log.filter(l => (!f.tid || l.tid === f.tid) && (!q || norm(`${l.txt} ${nomeDe(l.autorId)} ${l.tid ? alunoDe(trabalho(l.tid)).nome : ''}`).includes(q))).sort((a, b) => b.data - a.data);
  const mostra = ls.slice(0, 200);
  return cabeca('Histórico de alterações', 'Entregas, avaliações, pareceres, bancas, defesas, prazos e cadastros, com autor, data e hora. Ninguém edita este histórico.', `<button class="btn sec" data-acao="exportar" data-qual="historico">${ic('baixar', 16)}Exportar</button>`) + `
    <div class="filtros"><label class="campo-busca">${ic('busca')}<input id="hf-q" type="search" placeholder="Buscar no histórico" value="${esc(f.q)}" data-filtro-texto="hq" aria-label="Buscar no histórico"></label>
      <select data-filtro="htid" aria-label="TCC"><option value="">Todos os TCCs</option>${db.trabalhos.map(t => `<option value="${t.id}" ${f.tid === t.id ? 'selected' : ''}>${esc(alunoDe(t).nome)}</option>`).join('')}</select></div>
    <div class="lista">${mostra.map(l => `<div class="linha c-hist"><div data-r="">${dataHora(l.data)}</div><div class="t">${esc(l.txt)}<small>${l.tid ? `<a href="#/tcc/${l.tid}/historico">${esc(alunoDe(trabalho(l.tid)).nome)}</a>` : 'Geral'}</small></div><div class="corta">${l.autorId ? esc(nomeDe(l.autorId)) : 'Sistema'}</div></div>`).join('') || '<p class="vazio">Nada encontrado.</p>'}</div>
    ${ls.length > mostra.length ? `<p class="ajuda rodape">Mostrando os 200 mais recentes de ${ls.length}. Use a busca ou exporte o histórico completo.</p>` : ''}`;
}

/* Ações da coordenação */
Object.assign(acoes, {
  imprimir() { window.print(); },
  limparFiltrosTcc() { estado.ft = { q: '', orientador: '', situacao: '', fase: '', atraso: false, semOrientacao: false }; render(); },
  filtroBanca(b) { estado.bf = b.dataset.v; render(); },
  novoItem() { formItem(null); },
  editarItem(b) { formItem(item(b.dataset.id)); },
  removerItem(b) {
    const id = b.dataset.id;
    if (db.envios.some(e => e.iid === id)) return erroForm(b.closest('form'), 'Esta entrega já tem envios e não pode ser removida, para preservar o histórico.');
    if (!b.dataset.ok) { b.dataset.ok = '1'; b.textContent = 'Confirmar remoção'; return; }
    const i = item(id);
    db.itens = db.itens.filter(x => x.id !== id);
    registrar(null, `Entrega removida: ${i.titulo}`);
    salvar(); modal.close(); render(); aviso('Entrega removida.');
  },
  quemFalta(b) {
    const i = item(b.dataset.i), falta = db.trabalhos.filter(t => ativo(t) && !enviosDe(t.id, i.id).length);
    abrirModal(`Quem ainda não entregou: ${i.titulo}`, falta.length ? `<p class="ajuda">Prazo geral: ${dia(i.prazo)} (${quando(i.prazo)}).</p><div class="lista sem-borda">${falta.map(t => { const bl = liberaEnvio(t, i); return `<div class="linha c-falta"><div class="t">${esc(alunoDe(t).nome)}<small>${esc(t.orientadorId ? nomeDe(t.orientadorId) : 'Sem orientação')}</small></div><div>${status(bl ? { txt: 'Etapa ainda não liberada', cor: 'cinza' } : diasAte(i.prazo) < 0 ? { txt: 'Atrasada', cor: 'vermelho' } : { txt: 'No prazo', cor: 'cinza' })}</div></div>`; }).join('')}</div>
      <div class="m-fim"><button class="btn" data-acao="lembrar" data-i="${i.id}">Avisar ${pl(falta.length, 'aluno', 'alunos')}</button></div>` : '<p class="vazio">Todos os alunos com TCC ativo já entregaram.</p>');
  },
  lembrar(b) {
    const i = item(b.dataset.i), falta = db.trabalhos.filter(t => ativo(t) && !enviosDe(t.id, i.id).length);
    notificar(falta.map(t => t.alunoId), `Lembrete da coordenação: ${i.titulo} tem prazo em ${dia(i.prazo)}.`, '#/entregas');
    registrar(null, `Lembrete de ${i.titulo} enviado para ${pl(falta.length, 'aluno', 'alunos')}`);
    salvar(); modal.close(); render(); aviso('Lembrete enviado.');
  },
  novoUsuario() { formUsuario(null); },
  editarUsuario(b) { formUsuario(pessoa(b.dataset.id)); },
  novoTcc() {
    const alunos = db.usuarios.filter(u => u.papel === 'aluno').sort((a, b) => a.nome.localeCompare(b.nome)), orient = db.usuarios.filter(u => u.papel === 'orientador');
    abrirModal('Cadastrar TCC', formModal('data-form="novoTcc"', `${notaObr}
      <label class="campo">${obr('Aluno')}<select name="aluno" required><option value="">Escolha</option>${alunos.map(a => `<option value="${a.id}">${esc(a.nome)} · ${esc(a.registro)}${db.trabalhos.some(t => t.alunoId === a.id && ativo(t)) ? ' (já tem TCC ativo)' : ''}</option>`).join('')}</select><span class="ajuda">O aluno não está na lista? Cadastre antes em Usuários.</span></label>
      <label class="campo">${obr('Título')}<input name="tema" maxlength="160" required></label>
      <div class="duas"><label class="campo">${obr('Área')}<input name="area" maxlength="80" required></label><label class="campo">Palavras-chave<input name="palavras" placeholder="Separadas por vírgula"></label></div>
      <label class="campo">Orientação<select name="orientador"><option value="">Definir depois</option>${orient.map(o => `<option value="${o.id}">${esc(o.nome)}</option>`).join('')}</select></label>
      <p class="ajuda">O TCC começa em "Proposta em elaboração" com as etapas padrão. A banca é formada logo depois, com as sugestões do aluno e da orientação.</p>`, 'Cadastrar'));
  },
  comporBanca(b) {
    const t = trabalho(b.dataset.t), avals = db.usuarios.filter(u => u.papel === 'banca'), ms = membros(t), pend = t.sugestoes.filter(s => s.status === 'pendente');
    const marcado = id => ms.length ? ms.some(m => m.id === id) : pend.some(s => s.profId === id);
    const pres = presidenteDe(t);
    const quem = id => t.sugestoes.filter(s => s.profId === id && s.status !== 'recusada').map(s => `${primeiro(nomeDe(s.porId))} (${pessoa(s.porId).papel === 'aluno' ? 'aluno' : 'orientação'})`);
    const bloqueada = !ativo(t) || situacaoTcc(t).txt === 'Defendido';
    abrirModal(`Banca de ${alunoDe(t).nome}`, `<form class="m-corpo" style="padding:0" data-form="banca" data-t="${t.id}">
      <p class="ajuda">${esc(t.tema)} · orientação: ${esc(t.orientadorId ? nomeDe(t.orientadorId) : 'a definir')}</p>
      ${pend.length ? `<div class="sug-box"><strong>Sugestões para analisar</strong>${pend.map(s => `<p>${esc(nomeDe(s.profId))}, por ${esc(nomeDe(s.porId))} em ${diaDe(s.data)}${s.motivo ? `: “${esc(s.motivo)}”` : ''}</p>`).join('')}</div>` : ''}
      <table class="tabela compor"><thead><tr><th>Avaliador</th><th>Na banca</th><th>Presidente</th></tr></thead><tbody>${avals.map(u => { const q = quem(u.id); return `<tr><td>${esc(u.nome)}${q.length ? `<small>Sugerido por ${esc(q.join(', '))}</small>` : ''}</td><td><input type="checkbox" name="membro" value="${u.id}" ${marcado(u.id) ? 'checked' : ''} aria-label="${esc(u.nome)} na banca" ${bloqueada ? 'disabled' : ''}></td><td><input type="radio" name="presidente" value="${u.id}" ${pres === u.id ? 'checked' : ''} aria-label="${esc(u.nome)} presidente" ${bloqueada ? 'disabled' : ''}></td></tr>`; }).join('')}</tbody></table>
      <p class="ajuda">${bloqueada ? 'A banca não muda depois da defesa.' : `Mínimo de ${prm().minBanca} avaliadores e exatamente um presidente. Quem sair perde o acesso ao trabalho; as avaliações já feitas ficam no histórico. ${ms.length ? '' : 'As sugestões já vêm marcadas.'}`}</p>
      ${erroP}<div class="m-fim"><button type="button" class="btn sec" data-acao="fecharModal">${bloqueada ? 'Fechar' : 'Cancelar'}</button>${bloqueada ? '' : `<button class="btn">${ms.length ? 'Salvar banca' : 'Confirmar banca'}</button>`}</div></form>`);
  },
  exportar(b) {
    const q = b.dataset.qual, hojeTxt = paraIso(new Date()), fmt = ms => ms ? `${paraIso(new Date(ms))} ${horaDe(ms)}` : '';
    if (q === 'tccs') baixarCsv(`tccs-${hojeTxt}.csv`, [['Aluno', 'Matrícula', 'Título', 'Fase', 'Situação', 'Orientação', 'Banca', 'Progresso (%)', 'Próximo prazo', 'Entregas atrasadas']].concat(filtrados().map(t => {
      const prox = passos(t).find(p => !p.fixo && (p.st === 'aberta' || p.st === 'reelaboracao'));
      return [alunoDe(t).nome, alunoDe(t).registro, t.tema, faseDe(t), situacaoTcc(t).txt, nomeDe(t.orientadorId), membros(t).map(m => nomeDe(m.id) + (m.presidente ? ' (presidente)' : '')).join(', '), progresso(t), prox ? prox.prazo : '', passos(t).filter(atrasada).length];
    })));
    if (q === 'entregas') baixarCsv(`entregas-${hojeTxt}.csv`, [['Aluno', 'Etapa', 'Fase', 'Versão', 'Enviada em', 'Fora do prazo', 'Avaliador', 'Nota do avaliador', 'Avaliada em', 'Média da etapa', 'Resultado']].concat(
      db.envios.slice().sort((a, b) => a.data - b.data).flatMap(e => { const t = trabalho(e.tid), i = item(e.iid); if (!t || !i) return []; const avs = avaliacoesDe(e.id), base = [alunoDe(t).nome, i.titulo, i.fase, versaoDe(e), fmt(e.data), e.fora ? 'sim' : 'não'];
        const fim = [e.decisao ? nota2(e.decisao.media) : '', e.decisao ? (e.decisao.ok ? 'Aprovada' : 'Reelaboração') : (i.avaliador === 'nenhum' ? 'Entregue' : 'Em avaliação')];
        return avs.length ? avs.map(a => base.concat([nomeDe(a.autorId), e.decisao ? nota(a.nota) : 'oculta até a decisão', fmt(a.data)], fim)) : [base.concat(['', '', ''], fim)]; })));
    if (q === 'orientacoes') baixarCsv(`orientacoes-${hojeTxt}.csv`, [['Aluno', 'Orientação', 'Data', 'Presença', 'Assuntos', 'Encaminhamentos']].concat(db.orientacoes.slice().sort((a, b) => a.data.localeCompare(b.data)).map(o => [alunoDe(trabalho(o.tid)).nome, nomeDe(o.autorId), o.data, o.presente ? 'presente' : 'ausente', o.assuntos, o.encaminhamentos])));
    if (q === 'bancas') baixarCsv(`bancas-${hojeTxt}.csv`, [['Aluno', 'Título', 'Presidente', 'Membros', 'Parecer', 'Defesa', 'Local', 'Situação', 'Média final']].concat(db.trabalhos.map(t => { const pv = parecerVigente(t), d = t.defesa;
      return [alunoDe(t).nome, t.tema, nomeDe(presidenteDe(t)), membros(t).filter(m => !m.presidente).map(m => nomeDe(m.id)).join(', '), pv ? (pv.resultado === 'apto' ? 'Apto' : 'Não apto') : '', d ? `${d.data} ${d.hora}` : '', d ? d.local : '', situacaoTcc(t).txt, t.resultado ? nota2(t.media) : '']; })));
    if (q === 'historico') baixarCsv(`historico-${hojeTxt}.csv`, [['Data e hora', 'TCC', 'Autor', 'Alteração']].concat(db.log.slice().sort((a, b) => a.data - b.data).map(l => [fmt(l.data), l.tid ? alunoDe(trabalho(l.tid)).nome : 'Geral', l.autorId ? nomeDe(l.autorId) : 'Sistema', l.txt])));
    aviso('Relatório baixado.');
  }
});

function formItem(i) {
  abrirModal(i ? 'Editar entrega' : 'Nova entrega', formModal(`data-form="item" data-id="${i ? i.id : ''}"`, `${notaObr}
    <label class="campo">${obr('Nome')}<input name="titulo" value="${i ? esc(i.titulo) : ''}" maxlength="80" required></label>
    <div class="duas"><label class="campo">${obr('Fase')}<select name="fase"><option ${i && i.fase === 'TC1' ? 'selected' : ''}>TC1</option><option ${!i || i.fase === 'TC2' ? 'selected' : ''}>TC2</option></select></label>
    <label class="campo">${obr('Prazo')}<input type="date" name="prazo" value="${i ? i.prazo : ''}" required></label></div>
    <label class="campo">${obr('Quem avalia')}<select name="avaliador"><option value="orientador" ${!i || i.avaliador === 'orientador' ? 'selected' : ''}>Orientação</option><option value="banca" ${i && i.avaliador === 'banca' ? 'selected' : ''}>Banca</option><option value="nenhum" ${i && i.avaliador === 'nenhum' ? 'selected' : ''}>Sem avaliação (entrega registrada)</option></select></label>
    <label class="campo">O que entregar<input name="descricao" value="${i ? esc(i.descricao) : ''}" maxlength="160"></label>
    ${i ? `<button type="button" class="btn perigo" data-acao="removerItem" data-id="${i.id}">Remover entrega</button>` : ''}`, 'Salvar'));
}

Object.assign(forms, {
  item(f, d) {
    const dados = { titulo: String(d.get('titulo')).trim(), fase: d.get('fase'), prazo: d.get('prazo'), descricao: String(d.get('descricao') || '').trim(), avaliador: d.get('avaliador') };
    if (!dados.titulo || !dados.prazo) return erroForm(f, 'Preencha o nome e o prazo.');
    const i = item(f.dataset.id), outros = db.itens.filter(x => !i || x.id !== i.id);
    if (outros.some(x => norm(x.titulo) === norm(dados.titulo))) return erroForm(f, 'Já existe uma entrega com esse nome.');
    const ultTc1 = outros.filter(x => x.fase === 'TC1').map(x => x.prazo).sort().pop(), priTc2 = outros.filter(x => x.fase === 'TC2').map(x => x.prazo).sort()[0];
    if (dados.fase === 'TC2' && ultTc1 && dados.prazo <= ultTc1) return erroForm(f, 'O prazo de uma entrega do TC2 precisa ser depois dos prazos do TC1.');
    if (dados.fase === 'TC1' && priTc2 && dados.prazo >= priTc2) return erroForm(f, 'O prazo de uma entrega do TC1 precisa ser antes dos prazos do TC2.');
    if (i && db.envios.some(e => e.iid === i.id) && (i.avaliador !== dados.avaliador || i.fase !== dados.fase)) return erroForm(f, 'Esta entrega já tem envios: a fase e quem avalia não podem mudar.');
    if (i) Object.assign(i, dados); else db.itens.push(Object.assign({ id: novoId() }, dados));
    registrar(null, i ? `Entrega editada: ${dados.titulo}` : `Entrega criada: ${dados.titulo} (${dados.fase}, prazo ${dia(dados.prazo)})`);
    if (!i) { const at = db.trabalhos.filter(ativo); notificar([...at.map(t => t.alunoId), ...at.map(t => t.orientadorId)], `Nova entrega: ${dados.titulo}, prazo ${dia(dados.prazo)}.`, '#/entregas'); }
    salvar(); modal.close(); render(); aviso(i ? 'Entrega atualizada.' : 'Entrega criada para todos os alunos.');
  },
  param(f, d) {
    const pa = Number(d.get('prazoAvaliacao')), pr = Number(d.get('prazoReelaboracao'));
    if (![pa, pr].every(n => Number.isInteger(n) && n >= 1 && n <= 30)) return erroForm(f, 'Use um número inteiro de 1 a 30 dias.');
    registrar(null, `Regras de prazo: avaliação ${prm().prazoAvaliacao} → ${pa} dias, reelaboração ${prm().prazoReelaboracao} → ${pr} dias`);
    Object.assign(db.param, { prazoAvaliacao: pa, prazoReelaboracao: pr });
    salvar(); render(); aviso('Regras de prazo salvas.');
  },
  usuario(f, d) {
    const u = pessoa(f.dataset.id), v = k => String(d.get(k) || '').trim();
    const dados = { nome: v('nome'), email: v('email').toLowerCase(), login: v('login').toLowerCase(), registro: v('registro'), papel: v('papel'), curso: v('curso') };
    if (Object.values(dados).some(x => !x)) return erroForm(f, 'Preencha todos os campos obrigatórios.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email)) return erroForm(f, 'Informe um e-mail válido.');
    if (!/^[a-z0-9._-]{3,20}$/.test(dados.login)) return erroForm(f, 'O login deve ter de 3 a 20 letras minúsculas, números, ponto, hífen ou sublinhado.');
    const outros = db.usuarios.filter(x => !u || x.id !== u.id);
    if (outros.some(x => x.email.toLowerCase() === dados.email)) return erroForm(f, 'Já existe um usuário com este e-mail.');
    if (outros.some(x => x.login === dados.login)) return erroForm(f, 'Já existe um usuário com este login.');
    if (outros.some(x => norm(x.registro) === norm(dados.registro))) return erroForm(f, 'Matrícula ou registro já cadastrado.');
    if (u && u.papel !== dados.papel) {
      const vinc = u.papel === 'aluno' ? db.trabalhos.some(t => t.alunoId === u.id && ativo(t)) : u.papel === 'orientador' ? visiveis(u).some(ativo) : u.papel === 'banca' ? visiveis(u).some(ativo) : false;
      if (vinc) return erroForm(f, 'Usuário com vínculo ativo não pode mudar de perfil.');
      if (u.id === eu().id) return erroForm(f, 'Você não pode mudar o seu próprio perfil.');
    }
    if (u) Object.assign(u, dados); else db.usuarios.push(Object.assign({ id: novoId() }, dados));
    registrar(null, u ? `Usuário editado: ${dados.nome}` : `Usuário cadastrado: ${dados.nome} (${dados.papel})`);
    salvar(); modal.close(); render(); aviso(u ? 'Usuário atualizado.' : `Usuário cadastrado. Login: ${dados.login}, senha 1234.`);
  },
  novoTcc(f, d) {
    const alunoId = d.get('aluno'), tema = String(d.get('tema') || '').trim(), area = String(d.get('area') || '').trim(), orientadorId = d.get('orientador') || null;
    if (!alunoId || !tema || !area) return erroForm(f, 'Preencha aluno, título e área.');
    if (db.trabalhos.some(t => t.alunoId === alunoId && ativo(t))) return erroForm(f, 'Este aluno já tem um TCC ativo.');
    const t = { id: novoId(), alunoId, tema, area, palavras: String(d.get('palavras') || '').split(',').map(x => x.trim()).filter(Boolean), orientadorId, orientadoresAnteriores: [], banca: [], bancaEm: null, sugestoes: [], reelab: {}, pareceres: [], defesa: null, resultado: null, criado: Date.now() };
    db.trabalhos.push(t);
    registrar(t.id, 'TCC cadastrado pela coordenação');
    if (orientadorId) registrar(t.id, `Orientação definida: ${nomeDe(orientadorId)}`);
    notificar([alunoId, orientadorId], `TCC de ${nomeDe(alunoId)} cadastrado: ${tema}. Sugira professores para a banca.`, `#/tcc/${t.id}/banca`);
    salvar(); modal.close(); location.hash = `#/tcc/${t.id}`; aviso('TCC cadastrado.');
  },
  banca(f, d) {
    const t = trabalho(f.dataset.t), ids = d.getAll('membro'), pres = d.get('presidente');
    if (!ativo(t) || situacaoTcc(t).txt === 'Defendido') return erroForm(f, 'A banca não muda depois da defesa.');
    if (ids.length < prm().minBanca) return erroForm(f, `A banca precisa de pelo menos ${prm().minBanca} avaliadores.`);
    if (!pres) return erroForm(f, 'Defina um presidente para a banca.');
    if (!ids.includes(pres)) return erroForm(f, 'O presidente precisa estar marcado como membro da banca.');
    const antes = membrosIds(t), agora = Date.now(), sai = antes.filter(id => !ids.includes(id)), entra = ids.filter(id => !antes.includes(id)), primeira = !antes.length;
    comSituacao(t, () => {
      t.banca.forEach(m => { if (!m.ate && sai.includes(m.id)) m.ate = agora; });
      entra.forEach(id => t.banca.push({ id, presidente: false, desde: agora }));
      t.banca.forEach(m => { if (!m.ate) m.presidente = m.id === pres; });
      if (!t.bancaEm) t.bancaEm = agora;
      t.sugestoes.forEach(s => { if (s.status === 'pendente') s.status = ids.includes(s.profId) ? 'aceita' : 'recusada'; });
      const desc = membros(t).map(m => nomeDe(m.id) + (m.presidente ? ' (presidente)' : '')).join(', ');
      registrar(t.id, primeira ? `Banca confirmada: ${desc}` : `Banca alterada: ${desc}${entra.length ? `. Entra ${entra.map(nomeDe).join(', ')}` : ''}${sai.length ? `. Sai ${sai.map(nomeDe).join(', ')}, que perde o acesso` : ''}`);
      itens().filter(i => i.avaliador === 'banca').forEach(i => verificarDecisao(t, i));
      notificar([t.alunoId, t.orientadorId], `Banca de ${alunoDe(t).nome} ${primeira ? 'confirmada' : 'alterada'}: ${desc}.`, `#/tcc/${t.id}/banca`);
      if (entra.length) notificar(entra, `Você entrou na banca de ${alunoDe(t).nome}: ${t.tema}.`, '#/entregas');
      if (sai.length) notificar(sai, `Você saiu da banca de ${alunoDe(t).nome} e não tem mais acesso ao trabalho.`, '#/defesas');
    });
    salvar(); modal.close(); render(); aviso(primeira ? 'Banca confirmada.' : 'Banca atualizada.');
  }
});
