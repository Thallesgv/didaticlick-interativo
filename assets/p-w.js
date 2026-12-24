// DidatiClick · Português e Literatura: frases interativas das coleções PI, P e L. Usa $, pick, shuffle, msg de assets/desafio.js.
// Alvo a marcar: "O {sabiá} canta". Comentário da lupa: "O [sabiá|núcleo do sujeito] canta".
const PW = {};
const chipsP = (id, l) => `<div class="chips" id="${id}">` + l.map((t, k) => `<button type="button" data-k="${k}">${t}</button>`).join('') + '</div>';
const nota = (id = 'nt', t = '') => `<div class="nota" id="${id}">${t}</div>`;
const bts = (id = 'ok', a = 'OK', b = 'Próxima') => `<div class="row" style="margin-top:10px"><button type="button" class="or" id="${id}">${a}</button><button type="button" class="alt" id="px">${b}</button></div>`;
// separa a frase em palavras; al = true quando a palavra está entre chaves
function palavras(f) { let d = false; const o = []; f.replace(/\{|\}|[^\s{}]+/g, x => { if (x == '{') d = true; else if (x == '}') d = false; else if (/^[.,;:!?…]+$/.test(x) && o.length) o[o.length - 1].t += x; else o.push({ t: x, al: d }); return ''; }); return o; }
const placarP = s => `<div class="placar" id="pl">Acertos: ${s.a} de ${s.n}</div>`;
const upP = s => $('pl').textContent = `Acertos: ${s.a} de ${s.n}`;
// roda uma lista de itens em ordem sorteada
function fila(el, itens, corpo, montar, conferir) {
  const s = { a: 0, n: 0, i: 0, l: shuffle(itens.map((_, k) => k)) }; let feito = false; el.innerHTML = placarP(s) + corpo + bts() + nota();
  const go = () => { feito = false; $('ok').disabled = false; $('nt').innerHTML = 'Escolha e toque em OK.'; montar(itens[s.l[s.i % s.l.length]]); };
  $('ok').onclick = () => { if (feito) return; const r = conferir(itens[s.l[s.i % s.l.length]]); if (!r) return; feito = true; $('ok').disabled = true; s.n++; if (r[0]) s.a++; upP(s); $('nt').innerHTML = `<b>${r[0] ? 'Certo!' : 'Ainda não.'}</b> ${r[1]}`; };
  $('px').onclick = () => { s.i++; if (s.i % s.l.length == 0) s.l = shuffle(s.l); go(); }; go();
}
function botoesFrase(id, w) { $(id).innerHTML = w.map((x, k) => `<button type="button" data-k="${k}">${x.t}</button>`).join(''); document.querySelectorAll(`#${id} button`).forEach(b => b.onclick = () => { if (!$('ok').disabled) b.classList.toggle('on'); }); }
function confereFrase(id, w) { let ok = true; document.querySelectorAll(`#${id} button`).forEach((b, k) => { const m = b.classList.contains('on'); if (m != w[k].al) ok = false; b.classList.toggle('okk', w[k].al); b.classList.toggle('bad', m && !w[k].al); }); return ok; }
// tocar nas palavras pedidas: {q, f:[[frase, explicação, pergunta?]]}
PW.toque = (el, p) => { let w; fila(el, p.f, '<p class="dq" id="qq"></p><div class="chips frase" id="fr"></div>', x => { $('qq').innerHTML = x[2] || p.q; w = palavras(x[0]); botoesFrase('fr', w); }, x => { if (!document.querySelector('#fr .on')) { $('nt').textContent = 'Toque em uma ou mais palavras.'; return null; } return [confereFrase('fr', w), x[1]]; }); };
// cortar a frase em dois pedaços: {a, b, f:[["A irmã de Duda | chegou", explicação]]}
PW.corte = (el, p) => { let w, c, alvo; const des = () => { $('fr').innerHTML = w.map((t, k) => `<span class="pal${c ? (k < c ? ' s1' : ' s2') : ''}">${t}</span>` + (k < w.length - 1 ? `<button type="button" class="vao${c == k + 1 ? ' on' : ''}" data-k="${k + 1}" aria-label="cortar aqui">✂</button>` : '')).join(' '); document.querySelectorAll('#fr .vao').forEach(b => b.onclick = () => { if ($('ok').disabled) return; c = +b.dataset.k; des(); }); };
  fila(el, p.f, `<p class="dq">Toque na tesoura entre as palavras para separar <span style="color:#2457D6">${p.a}</span> e <span style="color:#C2560C">${p.b}</span>.</p><div class="linha" id="fr"></div>`, x => { const [e, d] = x[0].split('|').map(t => t.trim().split(/\s+/)); w = e.concat(d); alvo = e.length; c = 0; des(); }, x => { if (!c) { $('nt').textContent = 'Escolha onde cortar.'; return null; } const ok = c == alvo; c = alvo; des(); return [ok, x[1]]; }); };
// cartas para classificar: {q, o:[classes], c:[[texto, certa, explicação]]}
PW.cartas = (el, p) => { let v; fila(el, p.c, `<p class="muted">${p.q}</p><div class="carta" id="ct"></div>${chipsP('cl', p.o)}`, x => { v = -1; $('ct').innerHTML = x[0]; document.querySelectorAll('#cl button').forEach(b => { b.className = ''; b.onclick = () => { if ($('ok').disabled) return; v = +b.dataset.k; document.querySelectorAll('#cl button').forEach(z => z.classList.toggle('on', z == b)); }; }); }, x => { if (v < 0) { $('nt').textContent = 'Escolha uma das opções.'; return null; } document.querySelectorAll('#cl button').forEach((b, k) => { if (k == x[1]) b.classList.add('okk'); else if (k == v) b.classList.add('bad'); }); return [v == x[1], x[2]]; }); };
// montar a frase por escolhas: {g:[[rótulo,[opções]],…], r:{"0,1":[frase, comentário, ok?]}, d:comentário padrão}
PW.monta = (el, p) => { const s = p.g.map(() => 0); el.innerHTML = p.g.map((g, i) => `<p class="rot">${g[0]}</p>${chipsP('g' + i, g[1])}`).join('') + '<div class="carta" id="ct"></div>' + nota();
  const des = () => { p.g.forEach((g, i) => document.querySelectorAll(`#g${i} button`).forEach((b, k) => b.classList.toggle('on', k == s[i]))); const r = p.r[s.join(',')]; $('ct').innerHTML = r[0]; $('ct').className = 'carta' + (r[2] === 0 ? ' ruim' : ''); $('nt').innerHTML = r[1]; };
  p.g.forEach((g, i) => document.querySelectorAll(`#g${i} button`).forEach(b => b.onclick = () => { s[i] = +b.dataset.k; des(); })); des(); };
// tocar nos pedaços na ordem desejada: {p:[pedaços], n:{"012":comentário}, d:comentário padrão, s:índice do sujeito}
PW.ordem = (el, p) => { let o = []; el.innerHTML = '<p class="muted">Toque nos pedaços na ordem que quiser.</p>' + chipsP('pd', p.p) + '<div class="carta" id="ct"></div><div class="row"><button type="button" class="alt" id="lp">Recomeçar</button></div>' + nota();
  const des = () => { document.querySelectorAll('#pd button').forEach((b, k) => b.classList.toggle('on', o.includes(k))); const h = o.map(k => k == p.s ? `<b style="color:#2457D6">${p.p[k]}</b>` : p.p[k]).join(' '); $('ct').innerHTML = o.length ? h + (o.length == p.p.length ? '.' : ' …') : '…'; $('nt').innerHTML = o.length == p.p.length ? (p.n[o.join('')] || p.d) : 'Monte a frase inteira.'; };
  document.querySelectorAll('#pd button').forEach(b => b.onclick = () => { const k = +b.dataset.k; if (o.includes(k)) o = o.filter(x => x != k); else o.push(k); des(); }); $('lp').onclick = () => { o = []; des(); }; des(); };
// texto com palavras que abrem comentário: {t:"O [sabiá|comentário] canta<br>…", f:fonte}
PW.lupa = (el, p) => { const cs = []; const h = p.t.replace(/\[([^|\]]+)\|([^\]]+)\]/g, (_, a, b) => { cs.push(b); return `<button type="button" class="lup" data-k="${cs.length - 1}">${a}</button>`; }); const v = new Set(); el.innerHTML = `<div class="texto">${h}</div>` + (p.f ? `<p class="muted">${p.f}</p>` : '') + nota('nt', p.i || 'Toque nas palavras sublinhadas.') + `<p class="muted" id="ct2"></p>`;
  const c = () => $('ct2').textContent = `Você abriu ${v.size} de ${cs.length}.`; document.querySelectorAll('.lup').forEach(b => b.onclick = () => { document.querySelectorAll('.lup').forEach(z => z.classList.toggle('on', z == b)); v.add(b.dataset.k); $('nt').innerHTML = cs[b.dataset.k]; c(); }); c(); };
// perguntar ao verbo, passo a passo: {f:[[frase, [[pergunta ou passo, resposta],…]]]}
PW.passo = (el, p) => { let i = 0, k = 0; el.innerHTML = chipsP('fs', p.f.map((_, j) => 'Frase ' + (j + 1))) + '<div class="carta" id="ct"></div><div id="ps"></div><div class="row"><button type="button" class="or" id="mais">Próxima pergunta</button></div>';
  const des = () => { document.querySelectorAll('#fs button').forEach((b, j) => b.classList.toggle('on', j == i)); $('ct').innerHTML = p.f[i][0]; $('ps').innerHTML = p.f[i][1].slice(0, k).map(([a, b]) => `<div class="step"><div class="why">${a}</div><div>${b}</div></div>`).join(''); $('mais').disabled = k >= p.f[i][1].length; };
  document.querySelectorAll('#fs button').forEach(b => b.onclick = () => { i = +b.dataset.k; k = 0; des(); }); $('mais').onclick = () => { k++; des(); }; des(); };
// desafio laranja (página gerada por site_p.py): S = {opc:[…]} ou {toque:[…]}
function desafioP(S) {
  const L = S.opc || S.toque, tq = !!S.toque; let w, ult = 0;
  window._resp = o => tq ? palavras(o[0]).map((x, k) => x.al ? k : -1).filter(k => k >= 0) : [o[2]];
  D.ciclo({ res: S.res, livros: [L[0]].map(x => Object.assign([...x], {})), sortear() { let k; do k = rnd(1, L.length - 1); while (k == ult && L.length > 2); ult = k; return [...L[k]]; },
    montar(o) { window._cur = o; if (tq) { $('dq').innerHTML = o[2] || S.q; w = palavras(o[0]); botoesFrase('op', w); } else { $('dq').innerHTML = o[0]; $('op').innerHTML = o[1].map((t, k) => `<button type="button" data-k="${k}">${t}</button>`).join(''); document.querySelectorAll('#op button').forEach(b => b.onclick = () => { if (!D.feito) document.querySelectorAll('#op button').forEach(z => z.classList.toggle('on', z == b)); }); } },
    conferir(o) { const on = [...document.querySelectorAll('#op .on')]; if (!on.length) { msg('dm', tq ? 'Toque nas palavras e depois em OK.' : 'Escolha uma resposta e toque em OK.', 'info'); return null; } if (tq) return { ok: confereFrase('op', w), exp: o[1] }; const v = +on[0].dataset.k; document.querySelectorAll('#op button').forEach((b, k) => { if (k == o[2]) b.classList.add('okk'); else if (k == v) b.classList.add('bad'); }); return { ok: v == o[2], exp: o[3] }; } });
}
