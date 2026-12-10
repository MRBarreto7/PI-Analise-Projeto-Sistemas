'use strict';
/* Ficha do TCC: resumo e etapas, banca, orientações, parecer e defesa, histórico. Também a tela de defesas da banca. */
const ABAS_TCC = [['resumo', 'Resumo'], ['banca', 'Banca'], ['orientacoes', 'Orientações'], ['defesa', 'Parecer e defesa'], ['historico', 'Histórico']];
const dl = linhas => `<dl class="tc-dados">${linhas.filter(Boolean).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const ehOrientadorDe = (u, t) => u.papel === 'orientador' && t.orientadorId === u.id;

function vTcc(r) {
  const me = eu();
  let t = r[1] && trabalho(r[1]);
  if (!t && me.papel === 'aluno') t = doAluno(me.id);
  if (!t) return me.papel === 'aluno' ? cabeca('Meu TCC') + vazioCard('Seu TCC ainda não foi cadastrado pela coordenação.') : estadoErro('TCC não encontrado', 'O endereço pode estar errado.');
  if (!visiveis(me).includes(t)) return semPermissao('Você não tem acesso a este TCC.');
  const abas = ABAS_TCC.filter(a => me.papel !== 'banca' || (a[0] !== 'orientacoes' && a[0] !== 'historico'));
  const aba = abas.some(a => a[0] === r[2]) ? r[2] : 'resumo', base = `#/tcc/${t.id}`;
  const voltar = { orientador: ['#/inicio', 'Orientandos'], coordenador: ['#/tccs', 'TCCs'], banca: ['#/defesas', 'Defesas'] }[me.papel];
  const pct = progresso(t);
  const corpo = { resumo: abaResumo, banca: abaBanca, orientacoes: abaOrientacoes, defesa: abaDefesa, historico: abaHistorico }[aba](t, me);
  return (voltar ? `<a class="voltar" href="${voltar[0]}">${ic('esquerda', 16)}${voltar[1]}</a>` : '') + `
    <div class="tcc-topo"><span class="fase grande" title="Fase atual">${faseDe(t)}</span><div><h1>${esc(t.tema)}</h1><p class="sub">${esc(alunoDe(t).nome)} · ${status(situacaoTcc(t))}</p></div>
      <div class="tcc-prog"><strong>${pct}%</strong>${barra(pct, 100)}</div></div>
    <nav class="abas" aria-label="Seções do TCC">${abas.map(a => `<a href="${base}/${a[0]}" aria-current="${a[0] === aba}">${a[1]}</a>`).join('')}</nav>${corpo}`;
}

function abaResumo(t, me) {
  const ps = passos(t), coord = me.papel === 'coordenador', a = alunoDe(t), pv = parecerVigente(t), fim = tc1Concluido(t);
  const ant = (t.orientadoresAnteriores || []).map(o => `<span class="ajuda lin">${esc(nomeDe(o.id))} até ${diaDe(o.ate)}</span>`).join('');
  const prox = ps.find(p => !p.fixo && (p.st === 'aberta' || p.st === 'reelaboracao'));
  const linhaEtapa = p => {
    const s = statusEtapa(p), link = !p.fixo && podeVerEtapa(me, t, p.item) ? `#/entregas/${t.id}/${p.id}` : p.fixo ? `#/tcc/${t.id}/defesa` : '';
    const data = p.st === 'concluida' && p.em ? diaDe(p.em) : p.prazo ? dia(p.prazo) : '';
    const conteudo = `<i class="marco ${p.st === 'concluida' ? 'ok' : s.cor}"></i><div><strong>${esc(p.titulo)}</strong><span>${status(s)}${typeof p.media === 'number' && p.st === 'concluida' ? ` · ${p.id === 'final' ? 'média final' : 'nota'} ${nota2(p.media)}` : ''}</span></div><span class="ajuda">${data}</span>`;
    return link ? `<a class="etapa-l" href="${link}">${conteudo}</a>` : `<div class="etapa-l">${conteudo}</div>`;
  };
  const grupo = f => ps.filter(p => p.fase === f).map(linhaEtapa).join('');
  const acoesCoord = coord && ativo(t) ? `<div class="acoes"><button class="btn sec peq" data-acao="editarTcc" data-t="${t.id}">Editar dados</button><button class="btn sec peq" data-acao="trocarOrientador" data-t="${t.id}">${t.orientadorId ? 'Trocar orientação' : 'Definir orientação'}</button></div>` : '';
  return `<div class="ficha">
    <section class="card"><h2>Dados do trabalho</h2>${dl([
      ['Título', esc(t.tema)], ['Aluno', `${esc(a.nome)} <span class="ajuda lin">matrícula ${esc(a.registro || '–')}</span>`], ['Curso', esc(a.curso)], ['Área', esc(t.area || '–')],
      ['Palavras-chave', esc((t.palavras || []).join(', ') || '–')], ['Cadastrado em', diaDe(t.criado)],
      ['Orientação', `${t.orientadorId ? esc(nomeDe(t.orientadorId)) : status({ txt: 'A definir pela coordenação', cor: 'ambar' })}${ant ? `<span class="ajuda lin">Anterior:</span>${ant}` : ''}`],
      ['Banca', bancaCompleta(t) ? membros(t).map(m => esc(nomeDe(m.id)) + (m.presidente ? ' <span class="ajuda">(presidente)</span>' : '')).join(', ') : status({ txt: 'Aguardando confirmação da coordenação', cor: 'ambar' })]
    ])}${acoesCoord}</section>
    <section class="card"><h2>Situação</h2>${dl([
      ['Fase atual', `${faseTag(faseDe(t))} ${faseDe(t) === 'TC1' ? 'Proposta e TCI' : 'Desenvolvimento, parecer e defesa'}`], ['Situação', status(situacaoTcc(t))],
      ['Progresso', `${progresso(t)}% · ${ps.filter(p => p.st === 'concluida').length} de ${ps.length} etapas`],
      prox ? ['Próximo prazo', `${esc(prox.titulo)}, ${dia(prox.prazo)} (${quando(prox.prazo)})`] : null,
      fim ? ['TC1 concluído', `${diaDe(fim)} · média ${nota2(mediaFase(t, 'TC1'))}`] : null,
      pv ? ['Parecer', pv.resultado === 'apto' ? status({ txt: 'Apto para defesa', cor: 'verde' }) : status({ txt: 'Não apto', cor: 'vermelho' })] : null,
      t.defesa ? ['Defesa', `${dia(t.defesa.data)}, ${esc(t.defesa.hora)} · ${t.defesa.status === 'realizada' ? 'realizada' : 'agendada'}`] : null,
      t.resultado ? ['Resultado final', `${status({ txt: t.resultado === 'aprovado' ? 'Aprovado' : 'Reprovado', cor: t.resultado === 'aprovado' ? 'verde' : 'vermelho' })} média ${nota2(t.media)}`] : null
    ])}</section>
    <section class="card larga"><h2>Etapas do processo</h2><p class="sub topo-sub">O TCC passa por estas etapas em ordem. A banca avalia a Proposta, o TCI e a defesa; a orientação avalia as etapas do TC2.</p>
      <div class="etapas"><div><p class="rot">${faseTag('TC1')} Primeira fase</p>${grupo('TC1')}</div><div><p class="rot">${faseTag('TC2')} Segunda fase</p>${grupo('TC2')}</div></div></section>
  </div>`;
}

function abaBanca(t, me) {
  const coord = me.papel === 'coordenador', sugere = ativo(t) && (me.papel === 'aluno' && t.alunoId === me.id || ehOrientadorDe(me, t));
  const ms = membros(t), saiu = (t.banca || []).filter(m => m.ate);
  const confirmada = bancaCompleta(t);
  const lista = ms.length ? ms.map(m => `<div class="pessoa-l"><span class="av">${esc(nomeDe(m.id).split(' ').map(x => x[0]).slice(0, 2).join(''))}</span><div><strong>${esc(nomeDe(m.id))}</strong><span>${m.presidente ? 'Presidente' : 'Membro'} · desde ${diaDe(m.desde)}</span></div></div>`).join('') : '<p class="vazio">Nenhum avaliador confirmado ainda.</p>';
  const PAP = id => { const p = pessoa(id); return p.papel === 'aluno' ? 'aluno' : 'orientação'; };
  const ST = { pendente: { txt: 'Para a coordenação analisar', cor: 'ambar' }, aceita: { txt: 'Aceita', cor: 'verde' }, recusada: { txt: 'Não incluída', cor: 'cinza' } };
  const sugs = t.sugestoes.slice().sort((a, b) => b.data - a.data).map(s => `<div class="linha c-sug"><div class="t">${esc(nomeDe(s.profId))}<small>${s.motivo ? esc(s.motivo) : 'Sem justificativa'}</small></div><div data-r="Por">${esc(nomeDe(s.porId))} <span class="ajuda">(${PAP(s.porId)})</span></div><div data-r="Em">${diaDe(s.data)}</div><div>${status(ST[s.status])}</div></div>`).join('');
  const botoes = [sugere ? `<button class="btn sec" data-acao="sugerirBanca" data-t="${t.id}">${ic('mais', 16)}Sugerir professor</button>` : '', coord && ativo(t) ? `<button class="btn" data-acao="comporBanca" data-t="${t.id}">Analisar e confirmar banca</button>` : ''].join('');
  return `<div class="ficha">
    <section class="card"><h2>Banca ${confirmada ? 'confirmada' : ''}</h2>${confirmada ? `<p class="sub topo-sub">Confirmada pela coordenação em ${diaDe(t.bancaEm)}.</p>` : `<p class="sub topo-sub">${ms.length ? 'Incompleta: precisa de pelo menos 2 avaliadores e um presidente.' : 'A coordenação ainda não confirmou a banca.'}</p>`}${lista}
      ${saiu.length ? `<p class="rot sep">Saíram da banca</p>${saiu.map(m => `<p class="ajuda">${esc(nomeDe(m.id))}: de ${diaDe(m.desde)} a ${diaDe(m.ate)}. Perdeu o acesso; as avaliações feitas ficam no histórico.</p>`).join('')}` : ''}</section>
    <section class="card"><h2>Como a banca é formada</h2><ol class="passos-txt"><li>O aluno e a orientação sugerem professores.</li><li>A coordenação analisa, pode alterar e confirma a composição.</li><li>A banca tem no mínimo ${prm().minBanca} avaliadores e um presidente.</li><li>Ela é formada no início, porque avalia a Proposta, o TCI e a defesa.</li></ol>${botoes ? `<div class="acoes">${botoes}</div>` : ''}</section>
    <section class="card larga"><h2>Sugestões</h2>${sugs ? `<div class="lista sem-borda"><div class="cab c-sug"><div>Professor</div><div>Sugerido por</div><div>Em</div><div>Situação</div></div>${sugs}</div>` : '<p class="vazio">Nenhuma sugestão ainda.</p>'}</section>
  </div>`;
}

function abaOrientacoes(t, me) {
  const os = db.orientacoes.filter(o => o.tid === t.id).sort((a, b) => b.data.localeCompare(a.data) || b.registrado - a.registrado);
  const pode = ehOrientadorDe(me, t) && ativo(t), aus = os.filter(o => !o.presente).length;
  const lista = os.map(o => `<article class="orient"><div class="orient-topo"><strong>${dia(o.data)} ${deIso(o.data).getFullYear()}</strong>${status(o.presente ? { txt: 'Aluno presente', cor: 'verde' } : { txt: 'Aluno ausente', cor: 'vermelho' })}</div>
    ${o.presente ? `<p><span class="rot-in">Assuntos tratados</span>${esc(o.assuntos)}</p>${o.encaminhamentos ? `<p><span class="rot-in">Encaminhamentos</span>${esc(o.encaminhamentos)}</p>` : ''}` : '<p class="ajuda">Registro de ausência.</p>'}
    <p class="ajuda">Registrado por ${esc(nomeDe(o.autorId))}${o.autorId !== t.orientadorId ? ' (orientação anterior)' : ''} em ${dataHora(o.registrado)}</p></article>`).join('');
  return cabeca('Registro de orientações', `${pl(os.length, 'orientação registrada', 'orientações registradas')}${aus ? `, ${pl(aus, 'ausência', 'ausências')}` : ''}. Os registros não são editados nem apagados.`, pode ? `<button class="btn" data-acao="registrarOrientacao" data-t="${t.id}">${ic('mais', 16)}Registrar orientação</button>` : '') +
    (lista ? `<div class="lista orient-lista">${lista}</div>` : vazioCard('Nenhuma orientação registrada ainda.'));
}

function abaDefesa(t, me) {
  const pv = parecerVigente(t), d = t.defesa, orient = ehOrientadorDe(me, t), pres = presidenteDe(t) === me.id, coord = me.papel === 'coordenador';
  const at = etapaAtual(t), reel = passos(t).some(p => p.st === 'reelaboracao');
  const podeParecer = orient && ativo(t) && at && at.id === 'parecer' && !reel;
  const anteriores = (t.pareceres || []).slice().sort((a, b) => b.data - a.data).slice(1);
  const parecerHtml = pv ? `<div class="parecer ${pv.resultado}"><div class="fb-topo"><strong>${pv.resultado === 'apto' ? 'Apto para defesa' : 'Não apto para defesa'}</strong><span>${esc(nomeDe(pv.autorId))}, ${diaDe(pv.data)}</span></div><p>${esc(pv.justificativa)}</p></div>` : `<p class="sub">${podeParecer ? 'O Documento final foi aprovado. Emita o parecer abaixo.' : 'O parecer é emitido pela orientação depois que o Documento final for aprovado.'}</p>`;
  const formParecer = podeParecer ? `<form class="form-fb" data-form="parecer" data-t="${t.id}">${notaObr}<fieldset><legend>${obr('Resultado')}</legend><label class="check"><input type="radio" name="resultado" value="apto" required>Apto para defesa</label><label class="check"><input type="radio" name="resultado" value="nao">Não apto: o Documento final volta para reelaboração (${prm().prazoReelaboracao} dias)</label></fieldset>
    <label class="campo">${obr('Justificativa')}<textarea name="justificativa" required></textarea></label>${erroP}<div class="fim"><span class="ajuda">O parecer não pode ser editado. Um parecer novo substitui o anterior, que fica no histórico.</span><button class="btn">Emitir parecer</button></div></form>` : '';
  const e6 = itens().filter(i => i.fase === 'TC2' && i.avaliador === 'nenhum'), docOk = e6.every(i => passoDe(t, i.id).st === 'concluida');
  const docs = e6.map(i => { const e = enviosDe(t.id, i.id)[0]; return `<p>${esc(i.titulo)}: ${e ? `<a href="#/entregas/${t.id}/${i.id}">${esc(e.nome)}</a>, ${diaDe(e.data)}` : status({ txt: 'ainda não entregue', cor: 'ambar' })}</p>`; }).join('');
  let defesaHtml, acoesDef = [];
  if (d) {
    defesaHtml = dl([['Data e horário', `${dia(d.data)} ${deIso(d.data).getFullYear()}, ${esc(d.hora)}`], ['Local', esc(d.local)], d.link ? ['Videochamada', linkExterno(d.link, 'Entrar', 'link')] : null,
      ['Banca', membros(t).map(m => esc(nomeDe(m.id)) + (m.presidente ? ' <span class="ajuda">(presidente)</span>' : '')).join(', ')], ['Orientação', esc(nomeDe(t.orientadorId))],
      ['Situação', d.status === 'realizada' ? status({ txt: `Realizada, registrada em ${diaDe(d.realizadaEm)}`, cor: 'verde' }) : status({ txt: `Agendada, ${quando(d.data)}`, cor: 'azul' })],
      d.historico && d.historico.length ? ['Remarcações', d.historico.map(h => `${dia(h.data)}, ${esc(h.hora)} <span class="ajuda">(mudou em ${diaDe(h.em)})</span>`).join('<br>')] : null]);
    acoesDef.push(linkExterno(linkGoogle(`Defesa de TCC: ${alunoDe(t).nome}`, d.data, d.hora, 120, t.tema, d.local), 'Adicionar ao Google Agenda'));
    if (d.status === 'agendada' && (orient || coord)) acoesDef.push(`<button class="btn sec peq" data-acao="agendarDefesa" data-t="${t.id}">Remarcar</button>`);
    if (d.status === 'agendada' && (orient || pres) && !coord) acoesDef.push('<span class="ajuda">A coordenação registra a realização depois da defesa.</span>');
    if (d.status === 'agendada' && coord) {
      const motivo = !jaPassou(d.data, d.hora) ? 'Libera na data e hora da defesa.' : !docOk ? 'Falta a entrega do documento para a banca.' : '';
      acoesDef.push(`<button class="btn peq" data-acao="registrarDefesa" data-t="${t.id}" ${motivo ? `disabled title="${motivo}"` : ''}>Registrar realização</button>${motivo ? `<span class="ajuda">${motivo}</span>` : ''}`);
    }
  } else {
    const podeAgendar = (orient || coord) && pv && pv.resultado === 'apto';
    defesaHtml = `<p class="sub">${pv && pv.resultado === 'apto' ? (bancaCompleta(t) ? 'Parecer Apto emitido. A defesa pode ser agendada.' : 'Parecer Apto emitido, mas a banca ainda não está completa.') : 'A defesa é agendada pela orientação ou pela coordenação depois do parecer Apto para defesa.'}</p>`;
    if (podeAgendar) acoesDef.push(`<button class="btn" data-acao="agendarDefesa" data-t="${t.id}" ${bancaCompleta(t) ? '' : 'disabled'}>Agendar defesa</button>`);
  }
  const fs = finaisDe(t), req = membrosIds(t), todas = req.length && req.every(id => fs.some(f => f.autorId === id));
  let finalHtml = '<p class="sub">A avaliação final é registrada por cada membro da banca depois da defesa.</p>';
  if (d && d.status === 'realizada') {
    const vis = fs.filter(f => todas || t.resultado || f.autorId === me.id), faltam = req.filter(id => !fs.some(f => f.autorId === id));
    finalHtml = (t.resultado ? `<div class="aval-topo"><strong>Resultado</strong><span>Média final <b>${nota2(t.media)}</b></span>${status({ txt: t.resultado === 'aprovado' ? 'Aprovado' : 'Reprovado', cor: t.resultado === 'aprovado' ? 'verde' : 'vermelho' })}</div>` : `<p class="sub">${fs.length} de ${req.length} avaliações registradas.${faltam.length ? ` Falta: ${esc(faltam.map(nomeDe).join(', '))}.` : ''} As notas aparecem quando todos avaliarem.</p>`)
      + vis.map(f => cartaoAvaliacao(t, f, null)).join('')
      + (podeAvaliarFinal(me, t) ? formFicha('final', `data-t="${t.id}" data-tipo="final"`) : '');
  }
  return `<div class="ficha">
    <section class="card"><h2>Parecer de admissibilidade</h2>${parecerHtml}${formParecer}${anteriores.length ? `<p class="rot sep">Pareceres anteriores</p>${anteriores.map(p => `<p class="ajuda">${diaDe(p.data)}: ${p.resultado === 'apto' ? 'Apto' : 'Não apto'}. ${esc(p.justificativa)}</p>`).join('')}` : ''}</section>
    <section class="card"><h2>Defesa</h2>${defesaHtml}${acoesDef.length ? `<div class="acoes">${acoesDef.join('')}</div>` : ''}<p class="rot sep">Documento para a banca</p>${docs || '<p class="ajuda">Sem etapa de entrega para a banca.</p>'}</section>
    <section class="card larga"><h2>Avaliação final</h2>${finalHtml}</section>
  </div>`;
}

function abaHistorico(t) {
  const ls = db.log.filter(l => l.tid === t.id).sort((a, b) => b.data - a.data);
  return `<p class="sub topo-sub">Tudo o que aconteceu neste TCC, do mais recente para o mais antigo. O histórico não pode ser editado.</p>` +
    (ls.length ? `<div class="lista">${ls.map(l => `<div class="linha c-log"><div data-r="">${dataHora(l.data)}</div><div class="t">${esc(l.txt)}</div><div class="corta">${l.autorId ? esc(nomeDe(l.autorId)) : 'Sistema'}</div></div>`).join('')}</div>` : vazioCard('Nada registrado ainda.'));
}

/* Banca: próximas defesas e avaliações finais */
function vDefesas() {
  const me = eu(), ts = visiveis(me).filter(t => t.defesa);
  const linha = t => { const d = t.defesa, fin = podeAvaliarFinal(me, t); return `<a class="linha c-defesas" href="#/tcc/${t.id}/defesa"><div class="t">${esc(alunoDe(t).nome)}<small>${esc(t.tema)}</small></div><div data-r="Quando">${dia(d.data)}, ${esc(d.hora)}</div><div class="corta">${esc(d.local)}</div><div data-r="Papel">${papelNaBanca(t, me.id).replace(' da banca', '')}</div><div>${status(fin ? { txt: 'Registrar avaliação final', cor: 'ambar' } : t.resultado ? { txt: t.resultado === 'aprovado' ? 'Aprovado' : 'Reprovado', cor: t.resultado === 'aprovado' ? 'verde' : 'vermelho' } : d.status === 'realizada' ? { txt: 'Aguardando a banca', cor: 'azul' } : { txt: quando(d.data), cor: 'azul' })}</div></a>`; };
  const grupo = (titulo, l) => l.length ? `<h2 class="titulo-sec">${titulo}</h2><div class="lista bloco"><div class="cab c-defesas"><div>Aluno</div><div>Data</div><div>Local</div><div>Papel</div><div>Situação</div></div>${l.map(linha).join('')}</div>` : '';
  const pend = ts.filter(t => podeAvaliarFinal(me, t)), prox = ts.filter(t => t.defesa.status === 'agendada').sort((a, b) => a.defesa.data.localeCompare(b.defesa.data));
  const outras = ts.filter(t => !pend.includes(t) && !prox.includes(t)).sort((a, b) => b.defesa.data.localeCompare(a.defesa.data));
  const semDef = visiveis(me).filter(t => !t.defesa && ativo(t)).length;
  return cabeca('Defesas', `Trabalhos em que você está na banca confirmada.${semDef ? ` ${pl(semDef, 'trabalho ainda sem defesa marcada', 'trabalhos ainda sem defesa marcada')}.` : ''}`) +
    (grupo('Avaliação final pendente', pend) + grupo('Próximas defesas', prox) + grupo('Realizadas', outras) || vazioCard('Nenhuma defesa marcada nos seus trabalhos.'));
}

/* Ações da ficha */
Object.assign(acoes, {
  sugerirBanca(b) {
    const t = trabalho(b.dataset.t), me = eu(), minhas = t.sugestoes.filter(s => s.porId === me.id && s.status === 'pendente');
    const ocupados = membrosIds(t).concat(minhas.map(s => s.profId));
    const opc = db.usuarios.filter(u => u.papel === 'banca' && !ocupados.includes(u.id));
    if (minhas.length >= 3) return aviso('Você já tem 3 sugestões esperando a coordenação.');
    if (!opc.length) return aviso('Todos os avaliadores já estão na banca ou sugeridos por você.');
    abrirModal('Sugerir professor para a banca', formModal(`data-form="sugestao" data-t="${t.id}"`, `${notaObr}
      <label class="campo">${obr('Professor')}<select name="prof" required><option value="">Escolha</option>${opc.map(u => `<option value="${u.id}">${esc(u.nome)} · ${esc(u.curso)}</option>`).join('')}</select></label>
      <label class="campo">Por que este professor<input name="motivo" maxlength="140" placeholder="Opcional. Ex.: pesquisa na mesma área"></label>
      <p class="ajuda">A coordenação analisa as sugestões do aluno e da orientação e confirma a banca.</p>`, 'Enviar sugestão'));
  },
  registrarOrientacao(b) {
    const t = trabalho(b.dataset.t), hojeIso = paraIso(new Date());
    abrirModal('Registrar orientação', formModal(`data-form="orientacao" data-t="${t.id}"`, `<p class="ajuda">${esc(alunoDe(t).nome)} · ${esc(t.tema)}</p>${notaObr}
      <label class="campo">${obr('Data')}<input type="date" name="data" max="${hojeIso}" value="${b.dataset.data || hojeIso}" required></label>
      <fieldset><legend>${obr('Presença do aluno')}</legend><label class="check"><input type="radio" name="presente" value="sim" checked>Presente</label><label class="check"><input type="radio" name="presente" value="nao">Ausente</label></fieldset>
      <label class="campo">Assuntos tratados <span class="ajuda">(obrigatório se o aluno esteve presente)</span><textarea name="assuntos">${esc(b.dataset.assunto || '')}</textarea></label>
      <label class="campo">Encaminhamentos<textarea name="encaminhamentos" placeholder="O que o aluno deve fazer até a próxima orientação"></textarea></label>
      <p class="ajuda">O registro não pode ser editado nem apagado depois.</p>`, 'Registrar'));
  },
  agendarDefesa(b) {
    const t = trabalho(b.dataset.t), d = t.defesa, min = emDias(prm().antecedenciaDefesa);
    abrirModal(d ? 'Remarcar defesa' : 'Agendar defesa', formModal(`data-form="defesa" data-t="${t.id}"`, `<p class="ajuda">${esc(alunoDe(t).nome)} · banca: ${esc(membros(t).map(m => nomeDe(m.id)).join(', '))}</p>${notaObr}
      <div class="duas"><label class="campo">${obr('Data')}<input type="date" name="data" min="${min}" value="${d && d.data >= min ? d.data : ''}" required></label>
      <label class="campo">${obr('Horário')}<input type="time" name="hora" value="${d ? d.hora : ''}" min="07:00" max="22:00" required></label></div>
      <label class="campo">${obr('Local')}<input name="local" value="${d ? esc(d.local) : ''}" maxlength="80" placeholder="Sala, bloco ou auditório" required></label>
      <label class="campo">Link da videochamada<input type="url" name="link" value="${d ? esc(d.link || '') : ''}" placeholder="https://meet.google.com/..."><span class="ajuda">Opcional. ${linkExterno('https://meet.google.com/new', 'Criar sala no Google Meet', 'link')}</span></label>
      <p class="ajuda">A defesa precisa de ${prm().antecedenciaDefesa} dias de antecedência. O sistema confere a agenda do aluno, da orientação e da banca.</p>`, d ? 'Remarcar' : 'Agendar'));
  },
  registrarDefesa(b) {
    const t = trabalho(b.dataset.t), me = eu();
    if (!b.dataset.ok) { b.dataset.ok = '1'; b.textContent = 'Confirmar: a defesa aconteceu'; return; }
    if (me.papel !== 'coordenador') return aviso('Só a coordenação registra a realização da defesa.');
    if (!jaPassou(t.defesa.data, t.defesa.hora)) return aviso('A realização só pode ser registrada depois da data e do horário da defesa.');
    comSituacao(t, () => {
      Object.assign(t.defesa, { status: 'realizada', realizadaEm: Date.now() });
      registrar(t.id, 'Defesa registrada como realizada');
      notificar([...membrosIds(t), t.alunoId, t.orientadorId, ...coordenacao()], `Defesa de ${alunoDe(t).nome} registrada. A banca já pode lançar a avaliação final.`, `#/tcc/${t.id}/defesa`);
    });
    salvar(); render(); aviso('Defesa registrada. A avaliação final foi liberada para a banca.');
  },
  trocarOrientador(b) {
    const t = trabalho(b.dataset.t), sit = situacaoTcc(t).txt;
    if (sit === 'Defendido' || !ativo(t)) return aviso('A orientação não pode ser trocada depois da defesa.');
    const opc = db.usuarios.filter(u => u.papel === 'orientador' && u.id !== t.orientadorId);
    abrirModal(t.orientadorId ? 'Trocar orientação' : 'Definir orientação', formModal(`data-form="trocaOrientador" data-t="${t.id}"`, `<p class="ajuda">${esc(alunoDe(t).nome)} · ${esc(t.tema)}${t.orientadorId ? `. Hoje: ${esc(nomeDe(t.orientadorId))}.` : ''}</p>${notaObr}
      <label class="campo">${obr('Nova orientação')}<select name="orientador" required><option value="">Escolha</option>${opc.map(u => `<option value="${u.id}">${esc(u.nome)} · ${pl(visiveis(u).filter(ativo).length, 'orientando', 'orientandos')}</option>`).join('')}</select></label>
      ${t.orientadorId ? '<p class="ajuda">As orientações registradas continuam no histórico com o autor original. A orientação anterior perde o acesso ao trabalho.</p>' : ''}`, 'Salvar'));
  },
  editarTcc(b) {
    const t = trabalho(b.dataset.t);
    abrirModal('Editar dados do TCC', formModal(`data-form="tccDados" data-t="${t.id}"`, `${notaObr}
      <label class="campo">${obr('Título')}<input name="tema" value="${esc(t.tema)}" maxlength="160" required></label>
      <label class="campo">${obr('Área')}<input name="area" value="${esc(t.area || '')}" maxlength="80" required></label>
      <label class="campo">Palavras-chave<input name="palavras" value="${esc((t.palavras || []).join(', '))}" placeholder="Separadas por vírgula"></label>`, 'Salvar'));
  }
});

Object.assign(forms, {
  sugestao(f, d) {
    const t = trabalho(f.dataset.t), me = eu(), prof = d.get('prof');
    if (!prof) return erroForm(f, 'Escolha um professor.');
    if (membrosIds(t).includes(prof) || t.sugestoes.some(s => s.porId === me.id && s.profId === prof && s.status === 'pendente')) return erroForm(f, 'Esse professor já está na banca ou já foi sugerido por você.');
    t.sugestoes.push({ id: novoId(), profId: prof, porId: me.id, data: Date.now(), status: 'pendente', motivo: String(d.get('motivo') || '').trim() });
    registrar(t.id, `${me.nome} sugeriu ${nomeDe(prof)} para a banca`);
    notificar(coordenacao(), `${me.nome} sugeriu ${nomeDe(prof)} para a banca de ${alunoDe(t).nome}.`, '#/banca');
    salvar(); modal.close(); render(); aviso('Sugestão enviada para a coordenação.');
  },
  orientacao(f, d) {
    const t = trabalho(f.dataset.t), me = eu(), data = d.get('data'), presente = d.get('presente') === 'sim';
    const assuntos = String(d.get('assuntos') || '').trim(), enc = String(d.get('encaminhamentos') || '').trim();
    if (!ehOrientadorDe(me, t) || !ativo(t)) return erroForm(f, 'Só a orientação atual registra orientações em TCC ativo.');
    if (!data) return erroForm(f, 'Informe a data.');
    if (data > paraIso(new Date())) return erroForm(f, 'A data não pode ser futura.');
    if (presente && !assuntos) return erroForm(f, 'Informe os assuntos tratados.');
    db.orientacoes.push({ id: novoId(), tid: t.id, autorId: me.id, data, presente, assuntos: presente ? assuntos : '', encaminhamentos: presente ? enc : '', registrado: Date.now() });
    registrar(t.id, `Orientação de ${dia(data)} registrada${presente ? '' : ' (ausência)'}`);
    notificar([t.alunoId], `${me.nome} registrou a orientação de ${dia(data)}${presente ? '' : ' como ausência'}.`, `#/tcc/${t.id}/orientacoes`);
    salvar(); modal.close(); render(); aviso('Orientação registrada.');
  },
  parecer(f, d) {
    const t = trabalho(f.dataset.t), me = eu(), resultado = d.get('resultado'), just = String(d.get('justificativa') || '').trim();
    const at = etapaAtual(t);
    if (!ehOrientadorDe(me, t)) return erroForm(f, 'Só a orientação do TCC emite o parecer.');
    if (!at || at.id !== 'parecer') return erroForm(f, 'O Documento final ainda não foi aprovado.');
    if (!resultado) return erroForm(f, 'Escolha Apto ou Não apto.');
    if (!just) return erroForm(f, 'Informe a justificativa.');
    comSituacao(t, () => {
      t.pareceres.push({ id: novoId(), resultado, justificativa: just, autorId: me.id, data: Date.now() });
      registrar(t.id, `Parecer de admissibilidade: ${resultado === 'apto' ? 'Apto' : 'Não apto'} para defesa`);
      if (resultado === 'nao') {
        const f2 = itemFinal(), prazo = somaDias(Date.now(), prm().prazoReelaboracao);
        t.reelab[f2.id] = { prazo, em: Date.now() };
        registrar(t.id, `${f2.titulo} reaberto para reelaboração até ${dia(prazo)}`);
        notificar([t.alunoId, ...coordenacao()], `Parecer Não apto para ${alunoDe(t).nome}. ${f2.titulo} volta para reelaboração até ${dia(prazo)}.`, `#/tcc/${t.id}/defesa`);
      } else notificar([t.alunoId, ...coordenacao()], `Parecer Apto para defesa emitido para ${alunoDe(t).nome}.`, `#/tcc/${t.id}/defesa`);
    });
    salvar(); render(); aviso(resultado === 'apto' ? 'Parecer emitido. A defesa já pode ser agendada.' : 'Parecer emitido. O Documento final voltou para reelaboração.');
  },
  defesa(f, d) {
    const t = trabalho(f.dataset.t), me = eu(), data = d.get('data'), hora = d.get('hora'), local = String(d.get('local') || '').trim(), link = String(d.get('link') || '').trim();
    const pv = parecerVigente(t), velha = t.defesa;
    if (!ehOrientadorDe(me, t) && me.papel !== 'coordenador') return erroForm(f, 'Só a orientação ou a coordenação agendam a defesa.');
    if (!pv || pv.resultado !== 'apto') return erroForm(f, 'O agendamento exige o parecer Apto para defesa.');
    if (!bancaCompleta(t)) return erroForm(f, 'A banca precisa estar completa para marcar a defesa.');
    if (!data || !hora || !local) return erroForm(f, 'Preencha data, horário e local.');
    if (data < emDias(prm().antecedenciaDefesa)) return erroForm(f, `A defesa precisa de ${prm().antecedenciaDefesa} dias de antecedência.`);
    if (link && !/^https?:\/\/\S+\.\S+/.test(link)) return erroForm(f, 'Informe um link válido, começando com https://.');
    const c = conflito([t.alunoId, t.orientadorId, ...membrosIds(t)], data, hora, 120, t.id);
    if (c) return erroForm(f, `Conflito de horário: ${c}`);
    comSituacao(t, () => {
      if (velha) {
        velha.historico = (velha.historico || []).concat({ data: velha.data, hora: velha.hora, local: velha.local, em: Date.now() });
        registrar(t.id, `Defesa remarcada: ${dia(velha.data)}, ${velha.hora} → ${dia(data)}, ${hora}`);
        Object.assign(velha, { data, hora, local, link });
      } else {
        t.defesa = { data, hora, local, link, status: 'agendada', agendadaEm: Date.now(), historico: [] };
        registrar(t.id, `Defesa agendada para ${dia(data)}, ${hora}, ${local}`);
      }
      notificar([t.alunoId, t.orientadorId, ...membrosIds(t), ...coordenacao()], `Defesa de ${alunoDe(t).nome} ${velha ? 'remarcada para' : 'marcada para'} ${dia(data)}, ${hora}, ${local}.`, `#/tcc/${t.id}/defesa`);
    });
    salvar(); modal.close(); render(); aviso(velha ? 'Defesa remarcada. Os envolvidos foram avisados.' : 'Defesa agendada. Os envolvidos foram avisados.');
  },
  trocaOrientador(f, d) {
    const t = trabalho(f.dataset.t), novo = d.get('orientador'), velho = t.orientadorId;
    if (!novo) return erroForm(f, 'Escolha a nova orientação.');
    if (situacaoTcc(t).txt === 'Defendido' || !ativo(t)) return erroForm(f, 'A orientação não pode ser alterada nesta situação.');
    if (velho) {
      const ini = (t.orientadoresAnteriores || []).length ? t.orientadoresAnteriores[t.orientadoresAnteriores.length - 1].ate : t.criado;
      t.orientadoresAnteriores = (t.orientadoresAnteriores || []).concat({ id: velho, de: ini, ate: Date.now() });
    }
    t.orientadorId = novo;
    /* Reuniões futuras passam para a nova orientação e voltam a aguardar resposta. */
    db.reunioes.filter(r => r.tid === t.id && (r.status === 'pendente' || r.status === 'aceita') && !jaPassou(r.data, r.hora)).forEach(r => { r.orientadorId = novo; r.status = 'pendente'; });
    registrar(t.id, velho ? `Orientação trocada: ${nomeDe(velho)} → ${nomeDe(novo)}. As orientações anteriores ficam no histórico.` : `Orientação definida: ${nomeDe(novo)}`);
    notificar([t.alunoId, novo], `${nomeDe(novo)} agora orienta o TCC de ${alunoDe(t).nome}.`, `#/tcc/${t.id}`);
    if (velho) notificar([velho], `Você não orienta mais o TCC de ${alunoDe(t).nome}. O acesso ao trabalho foi retirado.`, '#/inicio');
    salvar(); modal.close(); render(); aviso('Orientação salva.');
  },
  tccDados(f, d) {
    const t = trabalho(f.dataset.t), tema = String(d.get('tema') || '').trim(), area = String(d.get('area') || '').trim();
    if (!tema || !area) return erroForm(f, 'Título e área são obrigatórios.');
    const antes = t.tema;
    Object.assign(t, { tema, area, palavras: String(d.get('palavras') || '').split(',').map(x => x.trim()).filter(Boolean) });
    registrar(t.id, antes !== tema ? `Título alterado: ${antes} → ${tema}` : 'Dados do TCC editados');
    salvar(); modal.close(); render(); aviso('Dados salvos.');
  }
});
