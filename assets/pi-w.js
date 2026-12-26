// DidatiClick · Português, Anos Iniciais: interativos de letras e palavras. Completa a biblioteca W de assets/ai-w.js. Quem confere resposta usa OK.
const NOMES = { a: 'a', b: 'bê', c: 'cê', d: 'dê', e: 'é', f: 'efe', g: 'gê', h: 'agá', i: 'i', j: 'jota', k: 'cá', l: 'ele', m: 'eme', n: 'ene', o: 'ó', p: 'pê', q: 'quê', r: 'erre', s: 'esse', t: 'tê', u: 'u', v: 'vê', w: 'dáblio', x: 'xis', y: 'ípsilon', z: 'zê' };
const PALAV = { a: ['abelha', '🐝'], b: ['bola', '⚽'], c: ['casa', '🏠'], d: ['dado', '🎲'], e: ['elefante', '🐘'], f: ['flor', '🌼'], g: ['gato', '🐱'], h: ['hipopótamo', '🦛'], i: ['ioiô', '🪀'], j: ['jacaré', '🐊'], k: ['kiwi', '🥝'], l: ['leão', '🦁'], m: ['maçã', '🍎'], n: ['navio', '🚢'], o: ['ovo', '🥚'], p: ['pato', '🦆'], q: ['queijo', '🧀'], r: ['rato', '🐭'], s: ['sapo', '🐸'], t: ['tartaruga', '🐢'], u: ['uva', '🍇'], v: ['vaca', '🐮'], w: ['web', '🌐'], x: ['xícara', '☕'], y: ['yakisoba', '🍜'], z: ['zebra', '🦓'] };
const ABC = Object.keys(NOMES), placarW = o => `Acertos: ${o.ac} de ${o.tt}`;
const barraOK = b => `<div class="row" style="margin-top:10px"><button type="button" class="or" id="xok">OK</button><button type="button" class="alt" id="xn">${b || 'Outra'}</button></div><div id="xm"></div>`;
const semHTML = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; };
// quadro do alfabeto: toque numa letra para ver as quatro formas e ouvir o nome
W.abc = el => { H(el, `<div class="lets" id="ls">${ABC.map(l => `<button type="button" data-l="${l}">${l.toUpperCase()}</button>`).join('')}</div><div id="fr"></div>`);
  const ver = (l, som) => { const P = PALAV[l]; document.querySelectorAll('#ls button').forEach(b => b.classList.toggle('on', b.dataset.l == l));
    $('fr').innerHTML = `<div class="fm"><div><b>${l.toUpperCase()}</b>imprensa maiúscula</div><div><b>${l}</b>imprensa minúscula</div><div><b class="cur">${l.toUpperCase()}</b>cursiva maiúscula</div><div><b class="cur">${l}</b>cursiva minúscula</div></div><div class="pal2"><span class="e">${P[1]}</span>${P[0]}</div><p class="muted" style="text-align:center">Nome da letra: <b>${NOMES[l]}</b></p>`; if (som) falar(NOMES[l] + ', de ' + P[0]); };
  document.querySelectorAll('#ls button').forEach(b => b.onclick = () => ver(b.dataset.l, true)); ver('a'); };
// perguntas de escolha: {c:[[pergunta, figura grande, [opções], certa, explicação]]}
W.perg = (el, p) => { const o = { ac: 0, tt: 0 }; let L = shuffle(p.c), i = 0, sel, ops, x;
  H(el, `<div class="placar" id="xp">${placarW(o)}</div><div class="dq" id="xq"></div><div class="pe" id="xf"></div><div class="chips" id="xo" style="justify-content:center"></div>` + barraOK());
  const novo = () => { x = L[i++ % L.length]; sel = -1; ops = shuffle(x[2].map((_, k) => k)); $('xq').innerHTML = x[0]; $('xf').innerHTML = x[1]; $('xo').innerHTML = ops.map(k => `<button type="button" data-k="${k}">${x[2][k]}</button>`).join(''); msg('xm', ''); $('xok').disabled = false;
    document.querySelectorAll('#xo button').forEach(b => b.onclick = () => { if ($('xok').disabled) return; sel = +b.dataset.k; document.querySelectorAll('#xo button').forEach(z => z.classList.toggle('on', z == b)); }); };
  $('xok').onclick = () => { if (sel < 0) { msg('xm', 'Escolha uma resposta e toque em OK.', 'info'); return; } $('xok').disabled = true; o.tt++; const ok = sel == x[3]; if (ok) o.ac++; $('xp').textContent = placarW(o);
    document.querySelectorAll('#xo button').forEach(b => { if (+b.dataset.k == x[3]) b.classList.add('okk'); else if (+b.dataset.k == sel) b.classList.add('bad'); }); msg('xm', (ok ? 'Certo! ' : 'Ainda não. ') + x[4], ok ? 'ok' : 'bad'); falar((ok ? 'Certo! ' : 'Ainda não. ') + semHTML(x[4])); };
  $('xn').onclick = novo; novo(); };
// tocar na ordem: {l:[[itens na ordem certa]], e:explicação} ou {t:[[linhas de palavras]]} (texto parado, ordem de leitura)
W.ordena = (el, p) => { const o = { ac: 0, tt: 0 }, G = p.l || p.t; let i = 0, x, certo, mostra, s;
  H(el, `<div class="placar" id="xp">${placarW(o)}</div><div class="chips od${p.t ? ' li' : ''}" id="xo" style="justify-content:center"></div>` + barraOK());
  const des = () => { document.querySelectorAll('#xo button').forEach(b => { const k = s.indexOf(+b.dataset.k); b.classList.toggle('on', k >= 0); b.querySelector('sup').textContent = k >= 0 ? k + 1 : ''; }); };
  const novo = () => { x = G[i++ % G.length]; s = []; const bt = (w, k) => `<button type="button" data-k="${k}">${w}<sup></sup></button>`;
    if (p.t) { let n = 0; certo = x.flat(); $('xo').innerHTML = x.map(l => `<div>${l.map(w => bt(w, n++)).join('')}</div>`).join(''); } else { certo = x; mostra = shuffle(x.map((_, k) => k)); if (mostra.every((v, k) => v == k)) mostra.reverse(); $('xo').innerHTML = mostra.map(k => bt(x[k], k)).join(''); }
    msg('xm', ''); $('xok').disabled = false; document.querySelectorAll('#xo button').forEach(b => b.onclick = () => { if ($('xok').disabled) return; const k = +b.dataset.k; s = s.includes(k) ? s.filter(z => z != k) : [...s, k]; des(); }); };
  $('xok').onclick = () => { if (s.length < certo.length) { msg('xm', 'Toque em todos, na ordem. Depois toque em OK.', 'info'); return; } $('xok').disabled = true; o.tt++; const ok = s.every((k, j) => certo[k] == certo[j]); if (ok) o.ac++; $('xp').textContent = placarW(o); msg('xm', (ok ? 'Certo! ' : 'Ainda não. A ordem é: ') + certo.join(p.t ? ' ' : ', ') + '. ' + (p.e || ''), ok ? 'ok' : 'bad'); if (ok) falar(certo.join(p.t ? ' ' : ', ')); };
  $('xn').onclick = novo; novo(); };
// ligar pares: {g:[[[a,b],…],…], cb:'cur' para o lado direito em cursiva}
W.pares = (el, p) => { let i = 0, g, a, b, lig; H(el, '<div class="pc" id="pc"></div>' + barraOK('Outros pares'));
  const des = () => { document.querySelectorAll('#pc button').forEach(z => { const k = +z.dataset.k, e = z.dataset.s == 'a', j = e ? k : Object.keys(lig).find(q => lig[q] == k); z.classList.toggle('on', e ? a === k : b === k); const n = e ? lig[k] : j; z.style.borderColor = n !== undefined ? CORES[+(e ? k : j) % CORES.length] : ''; z.style.borderWidth = n !== undefined ? '4px' : ''; }); };
  const novo = () => { g = p.g[i++ % p.g.length]; a = b = null; lig = {}; const E = shuffle(g.map((_, k) => k)), R = shuffle(g.map((_, k) => k)); $('pc').innerHTML = E.map((k, j) => `<button type="button" data-s="a" data-k="${k}">${g[k][0]}</button><button type="button" class="${p.cb || ''}" data-s="b" data-k="${R[j]}">${g[R[j]][1]}</button>`).join(''); msg('xm', ''); $('xok').disabled = false;
    document.querySelectorAll('#pc button').forEach(z => z.onclick = () => { if ($('xok').disabled) return; const k = +z.dataset.k; if (z.dataset.s == 'a') { a = k; delete lig[k]; } else { b = k; for (const q in lig) if (lig[q] == k) delete lig[q]; } if (a !== null && b !== null) { lig[a] = b; a = b = null; } des(); }); };
  $('xok').onclick = () => { if (Object.keys(lig).length < g.length) { msg('xm', 'Toque num cartão da esquerda e no par dele à direita. Ligue todos e toque em OK.', 'info'); return; } const er = g.filter((_, k) => lig[k] != k && g[lig[k]][1] != g[k][1]).length; if (!er) { $('xok').disabled = true; document.querySelectorAll('#pc button').forEach(z => z.classList.add('okk')); } msg('xm', er ? `Ainda não: ${er} estão com o par trocado. Toque de novo para mudar.` : 'Certo! Todos os pares combinam.', er ? 'bad' : 'ok'); };
  $('xn').onclick = novo; novo(); };
// cobrir a letra com o dedo: {l:['a','b',…]}
W.tracar = (el, p) => { let l = p.l[0], mai = false, on = false; H(el, `<div class="lets" id="ls">${p.l.map(x => `<button type="button" class="cur" data-l="${x}">${x}</button>`).join('')}</div><canvas id="cv" width="840" height="560"></canvas><div class="row"><button type="button" class="or" id="lim">Apagar</button><button type="button" class="alt" id="mm">Maiúscula</button></div>`);
  const c = $('cv'), g = c.getContext('2d'); const fundo = () => { g.clearRect(0, 0, 840, 560); g.lineWidth = 3; [[190, '#9AA8C7', [12, 10]], [380, BL, []]].forEach(([y, k, d]) => { g.strokeStyle = k; g.setLineDash(d); g.beginPath(); g.moveTo(20, y); g.lineTo(820, y); g.stroke(); }); g.setLineDash([]); g.fillStyle = '#D3DBEA'; g.textAlign = 'center'; g.font = '300px Cursiva'; g.fillText(mai ? l.toUpperCase() : l, 420, 380);
    document.querySelectorAll('#ls button').forEach(b => b.classList.toggle('on', b.dataset.l == l)); $('mm').textContent = mai ? 'Minúscula' : 'Maiúscula'; };
  const pt = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * 840 / r.width, (e.clientY - r.top) * 560 / r.height]; };
  c.onpointerdown = e => { on = true; try { c.setPointerCapture(e.pointerId); } catch (x) { } g.strokeStyle = OR; g.lineWidth = 20; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(...pt(e)); }; c.onpointermove = e => { if (!on) return; g.lineTo(...pt(e)); g.stroke(); }; c.onpointerup = c.onpointercancel = () => on = false;
  document.querySelectorAll('#ls button').forEach(b => b.onclick = () => { l = b.dataset.l; fundo(); falar(NOMES[l]); }); $('lim').onclick = fundo; $('mm').onclick = () => { mai = !mai; fundo(); }; fundo(); if (document.fonts) document.fonts.load('300px Cursiva', 'a').then(fundo); };
// escrever em braille
const BRA = { a: '1', b: '12', c: '14', d: '145', e: '15', f: '124', g: '1245', h: '125', i: '24', j: '245', k: '13', l: '123', m: '134', n: '1345', o: '135', p: '1234', q: '12345', r: '1235', s: '234', t: '2345', u: '136', v: '1236', w: '2456', x: '1346', y: '13456', z: '1356' };
W.braille = (el, p) => { let s = p.ini || ''; H(el, `<div class="br" id="br"></div><div class="lets" id="ls">${ABC.map(l => `<button type="button" data-l="${l}">${l.toUpperCase()}</button>`).join('')}</div><div class="row" style="margin-top:10px"><button type="button" class="alt" id="ap">Apagar uma</button><button type="button" class="alt" id="lp">Limpar</button></div>`);
  const des = () => $('br').innerHTML = [...s].map(l => `<span>${[1, 4, 2, 5, 3, 6].map(k => `<i class="${BRA[l].includes(k) ? 'p' : ''}"></i>`).join('')}<em>${l.toUpperCase()}</em></span>`).join('') || '<p class="muted">Toque nas letras.</p>';
  document.querySelectorAll('#ls button').forEach(b => b.onclick = () => { if (s.length < 10) s += b.dataset.l; des(); }); $('ap').onclick = () => { s = s.slice(0, -1); des(); }; $('lp').onclick = () => { s = ''; des(); }; des(); };
// bater palmas: {c:[[figura, 'ga-to'],…]}: uma palma por sílaba, OK mostra a separação
W.palmas = (el, p) => { const o = { ac: 0, tt: 0 }; let L = shuffle(p.c), i = 0, n, x, s;
  H(el, `<div class="placar" id="xp">${placarW(o)}</div><div class="pe" id="xf"></div><div class="dq" id="xq"></div><div class="row"><button type="button" id="pa" style="font-size:44px;padding:10px 34px" aria-label="Bater uma palma">👏</button></div><p class="dq" id="np" style="min-height:1.6em"></p>` + barraOK('Outra palavra'));
  const conta = () => $('np').textContent = n ? '👏'.repeat(n) + ' ' + n : 'Nenhuma palma ainda';
  const novo = () => { x = L[i++ % L.length]; s = x[1].split('-'); n = 0; $('xf').innerHTML = x[0]; $('xq').textContent = s.join('').toUpperCase(); msg('xm', ''); $('xok').disabled = false; conta(); };
  $('pa').onclick = () => { if ($('xok').disabled) return; n = n > 6 ? 0 : n + 1; conta(); };
  $('xok').onclick = () => { if (!n) { msg('xm', 'Bata uma palma para cada pedaço da palavra. Depois toque em OK.', 'info'); return; } $('xok').disabled = true; o.tt++; const ok = n == s.length; if (ok) o.ac++; $('xp').textContent = placarW(o); $('xq').textContent = s.join(' · ').toUpperCase();
    const f = s.length == 1 ? '1 sílaba.' : s.length + ' sílabas.'; msg('xm', (ok ? 'Certo! ' : 'Ainda não. ') + f, ok ? 'ok' : 'bad'); falar((ok ? 'Certo! ' : 'Ainda não. ') + s.join('') + ': ' + f); };
  $('xn').onclick = novo; novo(); };
// montar a palavra com sílabas: {c:[[figura, 'ga-to', 'sílabas-que-sobram'],…]}
W.monta = (el, p) => { const o = { ac: 0, tt: 0 }; let L = shuffle(p.c), i = 0, x, certo, cs, s;
  H(el, `<div class="placar" id="xp">${placarW(o)}</div><div class="pe" id="xf"></div><div class="dq" id="xq" style="min-height:1.6em"></div><div class="chips" id="xo" style="justify-content:center"></div>` + barraOK('Outra palavra'));
  const des = () => { $('xq').textContent = s.length ? s.map(k => cs[k]).join(' · ').toUpperCase() : 'Toque nas sílabas'; document.querySelectorAll('#xo button').forEach(b => b.classList.toggle('on', s.includes(+b.dataset.k))); };
  const novo = () => { x = L[i++ % L.length]; certo = x[1].split('-'); cs = shuffle(certo.concat((x[2] || '').split('-').filter(Boolean))); s = []; $('xf').innerHTML = x[0]; $('xo').innerHTML = cs.map((w, k) => `<button type="button" data-k="${k}">${w.toUpperCase()}</button>`).join(''); msg('xm', ''); $('xok').disabled = false; des();
    document.querySelectorAll('#xo button').forEach(b => b.onclick = () => { if ($('xok').disabled) return; const k = +b.dataset.k; s = s.includes(k) ? s.filter(z => z != k) : [...s, k]; des(); }); };
  $('xok').onclick = () => { if (!s.length) { msg('xm', 'Toque nas sílabas, na ordem. Depois toque em OK.', 'info'); return; } $('xok').disabled = true; o.tt++; const ok = s.map(k => cs[k]).join('-') == x[1]; if (ok) o.ac++; $('xp').textContent = placarW(o); const w = certo.join('');
    msg('xm', ok ? `Certo! ${w.toUpperCase()}.` : `Ainda não. É ${certo.join(' · ').toUpperCase()}.`, ok ? 'ok' : 'bad'); falar((ok ? 'Certo! ' : 'Ainda não. A palavra é ') + w); };
  $('xn').onclick = novo; novo(); };
// palavra relâmpago: {c:[[palavra, [opções], certa]]}: a palavra aparece por um instante e some
W.flash = (el, p) => { const o = { ac: 0, tt: 0 }; let L = shuffle(p.c), i = 0, x, sel, ops, viu, tm;
  H(el, `<div class="placar" id="xp">${placarW(o)}</div><div class="pe" id="xf" style="min-height:1.5em"></div><div class="row"><button type="button" id="ver">Mostrar a palavra</button></div><div class="chips" id="xo" style="justify-content:center;margin-top:10px"></div>` + barraOK('Outra palavra'));
  const novo = () => { clearTimeout(tm); x = L[i++ % L.length]; sel = -1; viu = false; ops = shuffle(x[1].map((_, k) => k)); $('xf').textContent = '?'; $('xo').innerHTML = ops.map(k => `<button type="button" data-k="${k}">${x[1][k]}</button>`).join(''); msg('xm', ''); $('xok').disabled = false;
    document.querySelectorAll('#xo button').forEach(b => b.onclick = () => { if ($('xok').disabled) return; sel = +b.dataset.k; document.querySelectorAll('#xo button').forEach(z => z.classList.toggle('on', z == b)); }); };
  $('ver').onclick = () => { clearTimeout(tm); viu = true; $('xf').textContent = x[0]; tm = setTimeout(() => { $('xf').textContent = '?'; }, 1200); };
  $('xok').onclick = () => { if (!viu || sel < 0) { msg('xm', 'Toque em Mostrar, leia bem rápido, escolha a palavra e toque em OK.', 'info'); return; } clearTimeout(tm); $('xf').textContent = x[0]; $('xok').disabled = true; o.tt++; const ok = sel == x[2]; if (ok) o.ac++; $('xp').textContent = placarW(o);
    document.querySelectorAll('#xo button').forEach(b => { if (+b.dataset.k == x[2]) b.classList.add('okk'); else if (+b.dataset.k == sel) b.classList.add('bad'); }); msg('xm', (ok ? 'Certo! ' : 'Ainda não. ') + 'A palavra é ' + x[0] + '.', ok ? 'ok' : 'bad'); falar(x[0].toLowerCase()); };
  $('xn').onclick = novo; novo(); };
// ditado: {c:[[figura, palavra]], x:'ÃÇ' letras a mais}: ouvir e escrever tocando nas letras
W.ditado = (el, p) => { const o = { ac: 0, tt: 0 }; let L = shuffle(p.c), i = 0, x, s; const T = [...'ABCDEFGHIJLMNOPQRSTUVXZ' + (p.x || '')];
  H(el, `<div class="placar" id="xp">${placarW(o)}</div><div class="pe" id="xf"></div><div class="row"><button type="button" id="fal">🔊 Ouvir a palavra</button></div><p class="dq" id="xq" style="min-height:1.6em;letter-spacing:4px;font-size:26px"></p><div class="lets" id="ls">${T.map(l => `<button type="button" data-l="${l}">${l}</button>`).join('')}</div><div class="row" style="margin-top:8px"><button type="button" class="alt" id="ap">Apagar uma</button></div>` + barraOK('Outra palavra'));
  const des = () => $('xq').textContent = s || '_'.repeat(3), novo = () => { x = L[i++ % L.length]; s = ''; $('xf').innerHTML = x[0]; msg('xm', ''); $('xok').disabled = false; des(); };
  document.querySelectorAll('#ls button').forEach(b => b.onclick = () => { if ($('xok').disabled) return; if (s.length < 14) s += b.dataset.l; des(); });
  $('fal').onclick = () => falar(x[1].toLowerCase()); $('ap').onclick = () => { if ($('xok').disabled) return; s = s.slice(0, -1); des(); };
  $('xok').onclick = () => { if (!s) { msg('xm', 'Escreva a palavra tocando nas letras. Depois toque em OK.', 'info'); return; } $('xok').disabled = true; o.tt++; const ok = s == x[1]; if (ok) o.ac++; $('xp').textContent = placarW(o); msg('xm', ok ? `Certo! ${x[1]}.` : `Você escreveu ${s}. No livro está ${x[1]}. Compare!`, ok ? 'ok' : 'bad'); falar(ok ? 'Certo!' : 'Ainda não. Compare as letras.'); };
  $('xn').onclick = novo; novo(); };
// pôr espaços: {c:['O GATO DORME',…]}: tocar entre as letras para abrir um espaço
W.espaco = (el, p) => { const o = { ac: 0, tt: 0 }; let L = shuffle(p.c), i = 0, x, ls, sp;
  H(el, `<div class="placar" id="xp">${placarW(o)}</div><div id="xo" style="text-align:center;font-size:27px;font-weight:700;line-height:1.9;margin:10px 0"></div>` + barraOK('Outra frase'));
  const des = () => { $('xo').innerHTML = ls.map((l, k) => `<button type="button" data-k="${k}" aria-label="${l}" style="all:unset;cursor:pointer;color:#0E2354;padding:4px 1px;${sp.has(k) ? `margin-right:20px;border-right:3px solid ${OR}` : ''}">${l}</button>`).join('');
    document.querySelectorAll('#xo button').forEach(b => b.onclick = () => { const k = +b.dataset.k; if ($('xok').disabled || k == ls.length - 1) return; sp.has(k) ? sp.delete(k) : sp.add(k); des(); }); };
  const novo = () => { x = L[i++ % L.length]; ls = [...x.replace(/ /g, '')]; sp = new Set(); msg('xm', ''); $('xok').disabled = false; des(); };
  $('xok').onclick = () => { if (!sp.size) { msg('xm', 'Toque na última letra de cada palavra para abrir um espaço. Depois toque em OK.', 'info'); return; } $('xok').disabled = true; o.tt++; const r = ls.map((l, k) => l + (sp.has(k) ? ' ' : '')).join(''), ok = r == x; if (ok) o.ac++; $('xp').textContent = placarW(o); msg('xm', (ok ? 'Certo! ' : 'Ainda não. ') + x + '.', ok ? 'ok' : 'bad'); falar((ok ? 'Certo! ' : 'Ainda não. ') + x.toLowerCase()); };
  $('xn').onclick = novo; novo(); };
// tocar na sílaba forte: {c:[[figura, 'ca-fé', índice da forte],…]}
W.tonica = (el, p) => { const o = { ac: 0, tt: 0 }, N = ['oxítona', 'paroxítona', 'proparoxítona']; let L = shuffle(p.c), i = 0, x, s, sel;
  H(el, `<div class="placar" id="xp">${placarW(o)}</div><div class="pe" id="xf"></div><div class="chips" id="xo" style="justify-content:center"></div><p style="text-align:center"><button type="button" id="xa">🔊 Ouvir a palavra</button></p>` + barraOK('Outra palavra'));
  $('xa').onclick = () => falar(s.join(''));
  const novo = () => { x = L[i++ % L.length]; s = x[1].split('-'); sel = -1; $('xf').innerHTML = x[0]; $('xo').innerHTML = s.map((w, k) => `<button type="button" data-k="${k}" style="font-size:22px">${w.toUpperCase()}</button>`).join(''); msg('xm', ''); $('xok').disabled = false;
    const B = document.querySelectorAll('#xo button'); B.forEach(b => b.onclick = () => { if ($('xok').disabled) return; sel = +b.dataset.k; B.forEach(z => z.classList.toggle('on', z == b)); }); };
  $('xok').onclick = () => { if (sel < 0) { msg('xm', 'Toque na sílaba mais forte. Depois toque em OK.', 'info'); return; } $('xok').disabled = true; o.tt++; const ok = sel == x[2]; if (ok) o.ac++; $('xp').textContent = placarW(o);
    const f = `A sílaba forte é ${s[x[2]].toUpperCase()}` + (p.nome && s.length > 1 ? `: ${N[s.length - 1 - x[2]]}.` : '.'); msg('xm', (ok ? 'Certo! ' : 'Ainda não. ') + f, ok ? 'ok' : 'bad'); falar((ok ? 'Certo! ' : 'Ainda não. ') + s.join('')); };
  $('xn').onclick = novo; novo(); };
// pôr o acento: {c:[[figura, 'CAFÉ', explicação],…]}; cada toque numa letra troca: sem, agudo, circunflexo
W.acento = (el, p) => { const o = { ac: 0, tt: 0 }, A = '\u0301', C = '\u0302'; let L = shuffle(p.c), i = 0, x, base, m;
  H(el, `<div class="placar" id="xp">${placarW(o)}</div><div class="pe" id="xf"></div><div class="chips" id="xo" style="justify-content:center"></div><p style="text-align:center"><button type="button" id="xa">🔊 Ouvir a palavra</button></p>` + barraOK('Outra palavra'));
  $('xa').onclick = () => falar(x[1].toLowerCase());
  const val = () => base.map((l, k) => (l + ['', A, C][m[k]]).normalize('NFC'));
  const des = () => { const v = val(); $('xo').innerHTML = v.map((l, k) => `<button type="button" data-k="${k}" class="${m[k] ? 'on' : ''}" style="font-size:22px;min-width:42px;padding:8px 6px">${l}</button>`).join(''); document.querySelectorAll('#xo button').forEach(b => b.onclick = () => { if ($('xok').disabled) return; const k = +b.dataset.k; if (!'AEIOU'.includes(base[k])) { msg('xm', 'O acento só pousa em vogal.', 'info'); return; } const n = (m[k] + 1) % ('AEO'.includes(base[k]) ? 3 : 2); m = m.map(() => 0); m[k] = n; msg('xm', ''); des(); }); };
  const novo = () => { x = L[i++ % L.length]; base = [...x[1].normalize('NFD').replace(/[\u0301\u0302]/g, '').normalize('NFC')]; m = base.map(() => 0); $('xf').innerHTML = x[0]; msg('xm', ''); $('xok').disabled = false; des(); };
  $('xok').onclick = () => { $('xok').disabled = true; o.tt++; const ok = val().join('') == x[1].normalize('NFC'); if (ok) o.ac++; $('xp').textContent = placarW(o); msg('xm', (ok ? 'Certo! ' : 'Ainda não. ') + x[1] + '. ' + x[2], ok ? 'ok' : 'bad'); falar((ok ? 'Certo! ' : 'Ainda não. ') + x[2]); };
  $('xn').onclick = novo; novo(); };
// pôr o sinal entre as palavras: {s:',', c:[['Comprei uva pera e maçã', [1], explicação],…]} (índice da palavra depois da qual o sinal entra)
W.ponha = (el, p) => { const o = { ac: 0, tt: 0 }; let L = shuffle(p.c), i = 0, x, w, on;
  H(el, `<div class="placar" id="xp">${placarW(o)}</div><div id="xo" style="font-size:20px;line-height:2.6;text-align:center;font-weight:600"></div>` + barraOK('Outra frase'));
  const des = () => { $('xo').innerHTML = w.map((t, k) => t + (k < w.length - 1 ? `<button type="button" data-k="${k}" aria-label="Pôr ou tirar o sinal" style="min-width:30px;padding:3px 5px;margin:0 3px;font-size:22px;line-height:1;${on.has(k) ? 'background:#F5821F;color:#fff;border-color:#F5821F' : 'background:#F3F6FC;color:#9AA8C7;border:1.5px dashed #9AA8C7'}">${on.has(k) ? p.s : '·'}</button>` : '')).join('');
    document.querySelectorAll('#xo button').forEach(b => b.onclick = () => { if ($('xok').disabled) return; const k = +b.dataset.k; on.has(k) ? on.delete(k) : on.add(k); des(); }); };
  const novo = () => { x = L[i++ % L.length]; w = x[0].split(' '); on = new Set(); msg('xm', ''); $('xok').disabled = false; des(); };
  $('xok').onclick = () => { if (!on.size) { msg('xm', 'Toque entre as palavras para pôr o sinal. Depois toque em OK.', 'info'); return; } $('xok').disabled = true; o.tt++; const ok = on.size == x[1].length && x[1].every(k => on.has(k)); if (ok) o.ac++; $('xp').textContent = placarW(o);
    const f = w.map((t, k) => t + (x[1].includes(k) ? p.s : '')).join(' '); msg('xm', (ok ? 'Certo! ' : 'Ainda não. ') + f + ' ' + x[2], ok ? 'ok' : 'bad'); falar((ok ? 'Certo! ' : 'Ainda não. ') + f); };
  $('xn').onclick = novo; novo(); };
