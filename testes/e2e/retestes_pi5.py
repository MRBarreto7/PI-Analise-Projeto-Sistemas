"""Retestes automatizados do protótipo Central do TCC (PI5).

Base: branch prototipo-site, commit 784f226. Sobe o site localmente em http://127.0.0.1:8765,
abre em Chrome headless (Playwright) e grava resultados.json e capturas de tela.

Uso:  pip install playwright && playwright install chromium
      python retestes_pi5.py ../../site ./saida
"""
import json, sys, subprocess, time, pathlib
from playwright.sync_api import sync_playwright

SITE = sys.argv[1]
OUT = pathlib.Path(sys.argv[2])
OUT.mkdir(parents=True, exist_ok=True)
URL = "http://127.0.0.1:8765/index.html"
SENHA_DEMO = "1234"  # senha fictícia das contas de teste, definida no próprio código do protótipo (js/app.js)
res = []

def reg(ct, caso, esperado, obtido, ok, shot=None):
    res.append({"ct": ct, "caso": caso, "esperado": esperado, "obtido": obtido, "status": "Aprovado" if ok else "Reprovado", "evidencia": shot})
    print(("OK  " if ok else "FALHA ") + ct + " - " + caso + " | " + obtido)

srv = subprocess.Popen([sys.executable, "-m", "http.server", "8765", "--bind", "127.0.0.1"], cwd=SITE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
try:
    with sync_playwright() as p:
        chrome = pathlib.Path("/usr/bin/google-chrome")
        b = p.chromium.launch(executable_path=str(chrome)) if chrome.exists() else p.chromium.launch()
        ctx = b.new_context(viewport={"width": 1366, "height": 800}, locale="pt-BR")
        pg = ctx.new_page()
        erros = []
        pg.on("pageerror", lambda e: erros.append(str(e)))

        def shot(nome):
            f = OUT / f"{nome}.png"; pg.screenshot(path=str(f)); return f.name

        def restaurar():
            pg.goto(URL); pg.evaluate("localStorage.clear(); sessionStorage.clear()"); pg.goto(URL); pg.wait_for_selector("#f-login")

        def login(l):
            pg.evaluate("sessionStorage.clear()"); pg.goto(URL); pg.wait_for_selector("#f-login")
            pg.fill("#f-login", l); pg.fill("#f-senha", SENHA_DEMO); pg.click("form[data-form=login] button.btn")
            pg.wait_for_timeout(400)

        def ir(h):
            pg.evaluate(f"location.hash = '{h}'"); pg.wait_for_timeout(400)

        def aviso():
            return pg.evaluate("document.getElementById('aviso').textContent").strip()

        def texto():
            return pg.inner_text("#app")

        # ---------- DEF03: recuperar e trocar senha ----------
        restaurar()
        pg.click("button[data-acao=esqueci]"); pg.wait_for_timeout(300)
        ok = pg.is_visible("#modal") and "Recuperar senha" in pg.inner_text("#modal")
        reg("DEF03", "Recuperar senha na tela de login", "Abre o formulário de recuperação", "Formulário 'Recuperar senha' aberto" if ok else "Formulário não abriu", ok, shot("DEF03_recuperar_senha"))
        pg.keyboard.press("Escape")

        login("aluno")
        pg.click("button[data-acao=trocarSenha] >> nth=0"); pg.wait_for_timeout(300)
        pg.fill("#modal input[name=atual]", SENHA_DEMO); pg.fill("#modal input[name=nova]", "abc"); pg.fill("#modal input[name=repete]", "abc")
        pg.click("#modal form button.btn:not(.sec)"); pg.wait_for_timeout(300)
        msg = pg.inner_text("#modal .erro")
        ok = "pelo menos 8 caracteres" in msg
        reg("DEF03", "Trocar senha com senha nova fraca", "Recusa e explica a regra", "Recusou: senha precisa de 8 caracteres com letras e números" if ok else "Não recusou", ok, shot("DEF03_trocar_senha_fraca"))
        pg.keyboard.press("Escape")

        # ---------- CT35 / DEF04: coordenação e orientação remarcam ----------
        restaurar(); login("coordenador"); ir("#/tcc/t8/defesa")
        tem = pg.locator("button[data-acao=agendarDefesa]").count() > 0
        nova = pg.evaluate("emDias(12)")
        if tem:
            pg.click("button[data-acao=agendarDefesa]"); pg.wait_for_timeout(300)
            pg.fill("#modal input[name=data]", nova); pg.fill("#modal input[name=hora]", "15:00"); pg.fill("#modal input[name=local]", "Sala 101, bloco 31")
            pg.click("#modal form button.btn:not(.sec)"); pg.wait_for_timeout(400)
        d = pg.evaluate("trabalho('t8').defesa")
        ok = tem and d["data"] == nova and d["hora"] == "15:00"
        reg("CT35", "Coordenação remarca a defesa (Tomás)", "Defesa remarcada pela coordenação", f"Nova data {d['data']} às {d['hora']}; aviso: '{aviso()}'", ok, shot("CT35_coordenacao_remarca"))

        login("orientador"); ir("#/tcc/t8/defesa")
        tem = pg.locator("button[data-acao=agendarDefesa]").count() > 0
        reg("CT35", "Orientação vinculada também vê Remarcar", "Botão Remarcar disponível", "Botão disponível" if tem else "Botão ausente", tem, shot("CT35_orientador_remarca"))

        # agendamento com 6 dias de antecedência (negativo)
        if tem:
            pg.click("button[data-acao=agendarDefesa]"); pg.wait_for_timeout(300)
            seis = pg.evaluate("emDias(6)")
            pg.evaluate(f"document.querySelector('#modal input[name=data]').removeAttribute('min')")
            pg.fill("#modal input[name=data]", seis); pg.fill("#modal input[name=hora]", "15:00"); pg.fill("#modal input[name=local]", "Sala 101")
            pg.click("#modal form button.btn:not(.sec)"); pg.wait_for_timeout(300)
            m = pg.inner_text("#modal .erro")
            ok = "dias de antecedência" in m
            reg("CT36", "Agendar com 6 dias de antecedência", "Recusa", "Recusou: exige 7 dias de antecedência" if ok else "Aceitou", ok, shot("CT36_antecedencia"))
            pg.keyboard.press("Escape")

        # ---------- CT38 / DEF05: só a coordenação registra a realização ----------
        restaurar(); login("orientador")
        pg.evaluate("trabalho('t8').defesa.data = emDias(-1); salvar(); render()")
        ir("#/tcc/t8/defesa")
        btn_or = pg.locator("button[data-acao=registrarDefesa]").count()
        pg.evaluate("const b=document.createElement('button'); b.dataset.t='t8'; acoes.registrarDefesa(b); acoes.registrarDefesa(b)"); pg.wait_for_timeout(200)
        st = pg.evaluate("trabalho('t8').defesa.status")
        ok = btn_or == 0 and st == "agendada"
        reg("CT38", "Orientação tenta registrar a realização", "Bloqueado: só a coordenação registra", f"Botão visível: {'sim' if btn_or else 'não'}; chamada direta: '{aviso()}'; situação continua '{st}'", ok, shot("CT38_orientador_bloqueado"))

        login("lia")  # Lia Ferreira é presidente da banca do Tomás
        ir("#/tcc/t8/defesa")
        btn_b = pg.locator("button[data-acao=registrarDefesa]").count()
        pg.evaluate("const b=document.createElement('button'); b.dataset.t='t8'; acoes.registrarDefesa(b); acoes.registrarDefesa(b)"); pg.wait_for_timeout(200)
        st = pg.evaluate("trabalho('t8').defesa.status")
        ok = btn_b == 0 and st == "agendada"
        reg("CT38", "Presidente da banca tenta registrar a realização", "Bloqueado", f"Botão visível: {'sim' if btn_b else 'não'}; chamada direta: '{aviso()}'; situação '{st}'", ok, shot("CT38_presidente_bloqueado"))

        login("coordenador"); ir("#/tcc/t8/defesa")
        loc = pg.locator("button[data-acao=registrarDefesa]")
        hab = loc.count() > 0 and loc.is_enabled()
        if hab:
            loc.click(); pg.wait_for_timeout(200); pg.locator("button[data-acao=registrarDefesa]").click(); pg.wait_for_timeout(400)
        st = pg.evaluate("trabalho('t8').defesa.status"); sit = pg.evaluate("situacaoTcc(trabalho('t8')).txt")
        ok = hab and st == "realizada" and sit == "Defendido"
        reg("CT38", "Coordenação registra a realização", "Situação 'Defendido'", f"Situação: {sit}", ok, shot("CT38_coordenacao_registra"))

        # ---------- CT40 / DEF02: isolamento da banca ----------
        restaurar(); login("banca")  # Davi Antunes, não está na banca da Laura (t10)
        vis = pg.evaluate("visiveis(eu()).map(t => t.id)")
        ir("#/tcc/t10")
        t = texto()
        vazou = "Agendamento de consultas" in t
        ok = "t10" not in vis and not vazou
        reg("CT40", "Avaliador abre TCC de banca da qual não participa", "TCC não aparece e o acesso é bloqueado", f"TCCs visíveis ao Davi: {', '.join(vis)}; conteúdo do t10 exibido: {'sim' if vazou else 'não'}", ok, shot("CT40_isolamento_banca"))

        # ---------- CT56 / DEF01 e CT64 / DEF06: rubrica e soma dos pontos ----------
        restaurar(); login("banca")
        pend = pg.evaluate("visiveis(eu()).flatMap(t => passos(t).filter(p => p.item && podeAvaliar(eu(), t, p.item)).map(p => [t.id, p.item.id, p.titulo]))")
        if pend:
            tid, iid, tit = pend[0]
            ir(f"#/entregas/{tid}/{iid}")
            f = "form[data-form=avaliacao]"
            pg.wait_for_selector(f)
            n = pg.locator(f + " input[type=number]").count()
            # tenta 2,5 pontos em Introdução (máximo 2)
            pg.evaluate(f"document.querySelectorAll('{f} input[type=number]').forEach(i => i.removeAttribute('max'))")
            vals = ["2.5", "1", "2", "1", "2", "2"]
            for k, v in enumerate(vals[:n]): pg.fill(f"{f} input[name=c{k}]", v)
            pg.fill(f"{f} textarea[name=texto]", "Teste de limite")
            pg.click(f + " button.btn"); pg.wait_for_timeout(300)
            erro = pg.inner_text(f)
            okneg = "Introdução: dê de 0 a 2 pontos" in erro
            reg("CT56", f"Pontos acima do máximo do critério ({tit})", "Recusa critério acima do máximo", "Recusou: 'Introdução: dê de 0 a 2 pontos'" if okneg else "Aceitou valor acima do máximo", okneg, shot("CT56_ponto_acima_maximo"))
            vals = ["1.5", "1", "2", "1", "2", "1.5"]
            for k, v in enumerate(vals[:n]): pg.fill(f"{f} input[name=c{k}]", v)
            pg.click(f + " button.btn"); pg.wait_for_timeout(400)
            ultima = pg.evaluate(f"db.feedbacks.filter(x => x.tid==='{tid}' && x.iid==='{iid}' && x.autorId===eu().id).slice(-1)[0]")
            ok = n == 6 and ultima and abs(ultima["nota"] - 9.0) < 1e-9
            reg("CT64", "Nota = soma dos pontos da rubrica de 6 critérios", "1,5+1+2+1+2+1,5 = 9,0", f"{n} critérios; nota gravada {ultima['nota'] if ultima else '—'}", ok, shot("CT64_soma_rubrica"))
        else:
            reg("CT64", "Nota = soma dos pontos", "Avaliação pendente para o avaliador", "Nenhuma avaliação pendente encontrada nos dados", False)

        # ---------- CT41/CT42: resultado final pela média ----------
        restaurar(); login("banca")  # Júlia (t5): falta a avaliação final do Davi
        ir("#/tcc/t5/defesa")
        f = "form[data-tipo=final]"
        tem = pg.locator(f).count() > 0
        if tem:
            outra = pg.evaluate("finaisDe(trabalho('t5')).map(x => x.nota)")
            for k, v in enumerate(["2", "1", "2", "1", "2", "1.5"]): pg.fill(f"{f} input[name=c{k}]", v)
            pg.fill(f"{f} textarea[name=texto]", "Trabalho consistente, defesa clara.")
            pg.click(f + " button.btn"); pg.wait_for_timeout(400)
            r = pg.evaluate("[trabalho('t5').resultado, trabalho('t5').media]")
            esperado = round((sum(outra) + 9.5) / (len(outra) + 1), 2)
            ok = r[0] is not None and abs((r[1] or 0) - esperado) < 0.01 and r[0] == ("aprovado" if esperado >= 7 else "reprovado")
            reg("CT41", "Última avaliação final fecha o resultado (Júlia)", f"Média {esperado} e resultado conforme nota mínima 7", f"Notas: {outra + [9.5]}; média {r[1]}; resultado {r[0]}", ok, shot("CT41_resultado_final"))
        else:
            reg("CT41", "Avaliação final", "Formulário disponível ao Davi", "Formulário ausente", False)

        reg("—", "Erros de JavaScript durante os testes", "Nenhum", "; ".join(erros) or "Nenhum", not erros)
        b.close()
finally:
    srv.terminate()
(OUT / "resultados.json").write_text(json.dumps(res, ensure_ascii=False, indent=1))
