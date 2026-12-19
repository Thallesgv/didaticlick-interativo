// DidatiClick · Anos Iniciais: biblioteca de interativos "Escaneie e explore" (W.<nome>(el, parâmetros)).
// Botões grandes, sem GeoGebra; quem confere resposta usa o botão OK. Depende de assets/desafio.js ($, rnd, fmt, pick, shuffle).
const W = {};
const NV = '#0E2354', OR = '#F7821F', BL = '#2457D6', GR = '#15803D', RD = '#DC2626', PK = '#D6457A', PU = '#7A4BB5', TL = '#0E9AA7', YE = '#F5B700';
const CORES = [BL, OR, GR, PK, PU, TL, YE, RD];
const T = (x, y, s, o) => { o = o || {}; return `<text x="${x}" y="${y}" font-size="${o.fs || 14}" font-weight="${o.w || 600}" text-anchor="${o.a || 'middle'}" fill="${o.c || NV}" font-family="Poppins,sans-serif"${o.extra || ''}>${s}</text>`; };
const SVG = (w, h, g, maxw) => `<svg viewBox="0 0 ${w} ${h}" width="${Math.min(maxw || 560, w)}">${g}</svg>`;
const H = (el, h) => { el.innerHTML = h; return el; };
const div = (cls, inner, id) => `<div class="${cls || ''}"${id ? ` id="${id}"` : ''}>${inner || ''}</div>`;
let _uid = 0; const uid = p => (p || 'w') + (++_uid);
// contador − valor +   (devolve {v, set})
function CT(el, rot, min, max, v, step, cb, f) {
  step = step || 1; f = f || fmt; const id = uid('c');
  el.insertAdjacentHTML('beforeend', `<div class="ctl"><b>${rot}</b><button class="alt" id="${id}m">−</button><span class="big" id="${id}v" style="margin:0;min-width:60px">${f(v)}</span><button class="alt" id="${id}p">+</button></div>`);
  const o = { get v() { return v; }, set(x) { v = x; $(id + 'v').textContent = f(v); cb && cb(); } };
  setTimeout(() => {
    $(id + 'm').onclick = () => { if (v - step >= min - 1e-9) o.set(Math.round((v - step) * 1000) / 1000); };
    $(id + 'p').onclick = () => { if (v + step <= max + 1e-9) o.set(Math.round((v + step) * 1000) / 1000); };
  });
  return o;
}
function falar(t) { if (!('speechSynthesis' in window)) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'pt-BR'; u.rate = .9; speechSynthesis.speak(u); }
// número por extenso (até 999 999)
function extenso(n) {
  const U = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
  const D = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
  const C = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];
  const ate999 = n => { if (n < 20) return U[n]; if (n < 100) return D[Math.floor(n / 10)] + (n % 10 ? ' e ' + U[n % 10] : ''); if (n == 100) return 'cem'; return C[Math.floor(n / 100)] + (n % 100 ? ' e ' + ate999(n % 100) : ''); };
  if (n < 1000) return ate999(n);
  const m = Math.floor(n / 1000), r = n % 1000;
  const sm = (m == 1 ? '' : ate999(m) + ' ') + 'mil';
  if (!r) return sm;
  return sm + (r < 100 || r % 100 == 0 ? ' e ' : ' ') + ate999(r);
}
// reta numérica simples (svg), marcas coloridas e arcos [a,b,cor,txt]
function RETA(lo, hi, o) {
  o = o || {}; const Wd = o.w || 560, x0 = 22, X = v => x0 + (v - lo) / (hi - lo) * (Wd - 2 * x0); let g = `<line x1="${x0 - 10}" y1="80" x2="${Wd - x0 + 10}" y2="80" stroke="${NV}" stroke-width="2"/>`;
  const passo = o.passo || ((hi - lo) > 30 ? ((hi - lo) > 300 ? ((hi - lo) > 3000 ? 1000 : 100) : 10) : 1);
  for (let v = lo; v <= hi + 1e-9; v += passo) { const vv = Math.round(v * 1000) / 1000, on = (o.marcas || []).includes(vv); g += `<line x1="${X(vv)}" y1="73" x2="${X(vv)}" y2="87" stroke="${NV}" stroke-width="2"/>` + T(X(vv), 106, (o.rot || fmt)(vv), { fs: o.fs || 15, w: on ? 700 : 500, c: on ? OR : NV }); }
  (o.marcas || []).forEach(v => { if (Math.abs(((v - lo) / passo) - Math.round((v - lo) / passo)) > 1e-6) g += `<line x1="${X(v)}" y1="70" x2="${X(v)}" y2="90" stroke="${OR}" stroke-width="3"/>` + T(X(v), 106, (o.rot || fmt)(v), { fs: o.fs || 15, w: 700, c: OR }); });
  (o.pontos || []).forEach(([v, c, txt]) => { g += `<circle cx="${X(v)}" cy="80" r="8" fill="${c || OR}"/>` + (txt ? T(X(v), 60, txt, { c: c || OR, fs: 13 }) : ''); });
  (o.arcos || []).forEach(([a, b, c, txt]) => { const h = Math.min(55, Math.abs(X(b) - X(a)) * .5 + 8); g += `<path d="M${X(a)} 74 Q${(X(a) + X(b)) / 2} ${74 - h} ${X(b)} 74" fill="none" stroke="${c}" stroke-width="2.5"/>` + (txt ? T((X(a) + X(b)) / 2, 74 - h / 2 - 6, txt, { c, fs: 12, w: 700 }) : ''); });
  return SVG(Wd, 114, g);
}

// ---------------------------------------------------------------- genéricos
// Classificar: toque num item, depois na caixa certa; OK confere. p: {cats:[..], itens:[[texto, índice da cat]]}
W.classifica = function (el, p) {
  let sel = null, onde = {};
  H(el, `<div id="ci" style="text-align:center"></div><div id="cc"></div><div class="row" style="margin-top:8px"><button class="or" id="cok">OK</button><button class="alt" id="cnv">Recomeçar</button></div><div id="cm"></div>`);
  const itens = shuffle(p.itens.map((x, i) => [x[0], x[1], i]));
  function draw() {
    $('ci').innerHTML = itens.filter(x => onde[x[2]] === undefined).map(x => `<span class="w-item${sel === x[2] ? ' on' : ''}" data-i="${x[2]}">${x[0]}</span>`).join('') || '<span class="muted">Agora toque em OK.</span>';
    $('cc').innerHTML = p.cats.map((c, k) => `<div class="w-cat" data-k="${k}"><h3>${c}</h3>${itens.filter(x => onde[x[2]] === k).map(x => `<span class="w-item" data-i="${x[2]}" data-v="1">${x[0]}</span>`).join('')}</div>`).join('');
    el.querySelectorAll('.w-item').forEach(e => e.onclick = ev => { ev.stopPropagation(); const i = +e.dataset.i; if (e.dataset.v) { delete onde[i]; sel = null; } else sel = i; draw(); });
    el.querySelectorAll('.w-cat').forEach(e => e.onclick = () => { if (sel === null) return; onde[sel] = +e.dataset.k; sel = null; draw(); });
  }
  $('cok').onclick = () => {
    const falt = itens.filter(x => onde[x[2]] === undefined).length; if (falt) { msg('cm', `Ainda faltam ${falt} para colocar numa caixa.`, 'info'); return; }
    const err = itens.filter(x => onde[x[2]] !== x[1]);
    msg('cm', err.length ? `Ainda não: ${err.length} estão na caixa errada (${err.map(x => x[0]).join('; ')}).` : 'Certo! Todos estão na caixa certa.', err.length ? 'bad' : 'ok');
  };
  $('cnv').onclick = () => { onde = {}; sel = null; msg('cm', ''); draw(); }; draw();
};
// Contar objetos: toque em cada um para contar; agrupar de k em k. p:{n,max,emoji}
W.contar = function (el, p) {
  let tocados = []; const em = p.emoji || '⭐';
  H(el, '<div id="kc"></div><div class="w-row" id="kg"></div><div class="fig" id="kf" style="flex-wrap:wrap;gap:6px;font-size:34px;line-height:1.2"></div><div class="big" id="kt"></div><div class="nota" id="kn"></div>');
  let grupo = 1;
  const N = CT($('kc'), 'Quantos', 1, p.max || 30, p.n || 12, 1, () => { tocados = []; go(); });
  $('kg').innerHTML = [1, 2, 5, 10].map(k => `<button class="${k == 1 ? 'or' : 'alt'}" data-k="${k}">de ${k} em ${k}</button>`).join('');
  $('kg').querySelectorAll('button').forEach(b => b.onclick = () => { grupo = +b.dataset.k; tocados = []; $('kg').querySelectorAll('button').forEach(x => x.className = x == b ? 'or' : 'alt'); go(); });
  function go() {
    const n = N.v; let h = '';
    for (let i = 0; i < n; i++) { const t = tocados.includes(i), gi = Math.floor(i / grupo); h += `<span data-i="${i}" style="cursor:pointer;padding:2px 4px;border-radius:8px;${grupo > 1 ? `background:${['#EEF3FF', '#FFF1E4'][gi % 2]};` : ''}opacity:${t ? 1 : .45}">${em}</span>`; }
    $('kf').innerHTML = h;
    $('kf').querySelectorAll('span').forEach(s => s.onclick = () => { const i = +s.dataset.i, g0 = Math.floor(i / grupo) * grupo; if (tocados.includes(i)) return; for (let j = g0; j < Math.min(n, g0 + grupo); j++) tocados.push(j); const c = tocados.length; falar(String(c)); go(); });
    const c = tocados.length, seq = []; for (let k = grupo; k <= c; k += grupo) seq.push(k); if (c % grupo) seq.push(c);
    $('kt').innerHTML = c ? `<span class="r">${c}</span>` : 'Toque nos objetos para contar';
    $('kn').innerHTML = c ? `Você contou: ${seq.join(', ')}.` + (c == n ? ` <b>Pronto! São ${n}.</b>` : '') : (grupo > 1 ? `Cada toque conta ${grupo} de uma vez.` : 'Cada toque conta 1.');
  }
  go();
};
// Estimar: os objetos aparecem por pouco tempo; diga quantos acha; OK mostra a contagem. p:{min,max,seg}
W.estimar = function (el, p) {
  let n = 0;
  H(el, '<div class="fig" id="ef" style="min-height:220px"></div><div class="w-row"><button class="or" id="ever">Mostrar</button></div><div class="ask" style="justify-content:center">Acho que são uns <input class="n big" id="ex" inputmode="numeric"></div><div class="row"><button class="or" id="eok">OK</button><button class="alt" id="enovo">Outra vez</button></div><div id="em"></div>');
  function pontos(show) {
    let g = ''; if (show) { const r = [...Array(n)].map(() => [rnd(15, 525), rnd(15, 195)]); r.forEach(([x, y], i) => g += `<circle cx="${x}" cy="${y}" r="9" fill="${CORES[i % 4]}"/>`); }
    else g = T(270, 110, show === false ? '?' : 'Toque em Mostrar e olhe rápido!', { fs: 18 });
    $('ef').innerHTML = SVG(540, 210, g);
  }
  function novo() { n = rnd(p.min || 15, p.max || 40); $('ex').value = ''; msg('em', ''); pontos(null); $('ever').disabled = false; }
  $('ever').onclick = () => { pontos(true); $('ever').disabled = true; setTimeout(() => pontos(false), (p.seg || 3) * 1000); };
  $('eok').onclick = () => { const v = num($('ex').value); if (isNaN(v)) { msg('em', 'Escreva um número.', 'info'); return; } const d = Math.abs(v - n); msg('em', `Eram <b>${n}</b>. Você disse ${v}: ` + (d <= Math.max(2, n * .15) ? 'muito perto, ótima estimativa!' : d <= n * .3 ? 'perto! Estimar é chegar perto.' : 'ficou um pouco longe. Tente de novo: olhe os grupinhos.'), d <= n * .3 ? 'ok' : 'bad'); };
  $('enovo').onclick = novo; novo();
};
// Comparar dois números (na reta e com o sinal). p:{max,a,b}
W.compara = function (el, p) {
  H(el, '<div id="qa"></div><div id="qb"></div><div class="fig" id="qf"></div><div class="big" id="qt"></div><div class="nota" id="qn"></div>');
  const mx = p.max || 100, A = CT($('qa'), p.na || 'Número A', 0, mx, p.a || 23, 1, go), B = CT($('qb'), p.nb || 'Número B', 0, mx, p.b || 17, 1, go);
  function go() {
    const a = A.v, b = B.v, lo = 0, hi = mx; const s = a > b ? '&gt;' : a < b ? '&lt;' : '=';
    $('qf').innerHTML = RETA(lo, hi, { pontos: [[a, BL, 'A'], [b, OR, 'B']], arcos: a != b ? [[Math.min(a, b), Math.max(a, b), GR, String(Math.abs(a - b))]] : [] });
    $('qt').innerHTML = `${fmt(a)} <span class="r">${s}</span> ${fmt(b)}`;
    $('qn').innerHTML = a == b ? 'Os dois são iguais.' : `${fmt(Math.max(a, b))} é <b>maior</b>: fica mais à direita na reta. A diferença é ${fmt(Math.abs(a - b))}: ${fmt(Math.max(a, b))} tem ${fmt(Math.abs(a - b))} a mais.`;
  }
  setTimeout(go);
};
// Pulos na reta: pule de k em k (para frente ou para trás). p:{lo,hi,ini,saltos:[1,2,5,10]}
W.pulos = function (el, p) {
  let pos = p.ini || 0, hist = [];
  const sal = p.saltos || [1, 2, 5, 10];
  H(el, `<div class="w-row">${sal.map(s => `<button data-s="${s}">+${s}</button>`).join('')}${p.tras ? sal.map(s => `<button class="alt" data-s="-${s}">−${s}</button>`).join('') : ''}<button class="alt" id="pz">Recomeçar</button></div><div class="fig" id="pf"></div><div class="big" id="pt"></div><div class="nota" id="pn"></div>`);
  function go() {
    let a = p.ini || 0; const arcs = hist.map(s => { const r = [a, a + s, s > 0 ? OR : PU, (s > 0 ? '+' : '−') + Math.abs(s)]; a += s; return r; });
    $('pf').innerHTML = RETA(p.lo || 0, p.hi || 30, { marcas: [pos], arcos: arcs.slice(-12) });
    $('pt').innerHTML = `<span class="r">${fmt(pos)}</span>`;
    $('pn').innerHTML = hist.length ? `Você passou por: ${[p.ini || 0].concat(hist.map((s, i) => (p.ini || 0) + hist.slice(0, i + 1).reduce((x, y) => x + y, 0))).map(fmt).join(', ')}.` : 'Escolha o tamanho do pulo.';
  }
  el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { const s = +b.dataset.s; if (pos + s > (p.hi || 30) || pos + s < (p.lo || 0)) return; pos += s; hist.push(s); falar(String(pos)); go(); });
  $('pz').onclick = () => { pos = p.ini || 0; hist = []; go(); }; go();
};
// Escolha certa (mini quiz visual sorteado): p:{tipo} definido por funções geradoras abaixo
W.escolha = function (el, p) {
  const G = W.gen[p.tipo]; let cur, sel = -1, ac = 0, tt = 0;
  H(el, '<div class="placar" id="xp">Acertos: 0 de 0</div><div class="dq" id="xq"></div><div class="fig" id="xf"></div><div class="chips" id="xo" style="justify-content:center"></div><div class="row" style="margin-top:10px"><button class="or" id="xok">OK</button><button class="alt" id="xn">Outra</button></div><div id="xm"></div>');
  function novo() { cur = G(p); sel = -1; $('xq').innerHTML = cur.q; $('xf').innerHTML = cur.fig || ''; $('xf').style.display = cur.fig ? '' : 'none'; $('xo').innerHTML = cur.o.map((t, k) => `<button data-k="${k}">${t}</button>`).join(''); msg('xm', ''); $('xok').disabled = false;
    $('xo').querySelectorAll('button').forEach(b => b.onclick = () => { if ($('xok').disabled) return; sel = +b.dataset.k; $('xo').querySelectorAll('button').forEach(x => x.classList.toggle('on', x == b)); }); }
  $('xok').onclick = () => { if (sel < 0) { msg('xm', 'Escolha uma resposta e toque em OK.', 'info'); return; } $('xok').disabled = true; tt++; if (sel == cur.a) ac++; $('xp').textContent = `Acertos: ${ac} de ${tt}`;
    $('xo').querySelectorAll('button').forEach((b, k) => { if (k == cur.a) b.classList.add('okk'); else if (k == sel) b.classList.add('bad'); }); msg('xm', (sel == cur.a ? 'Certo! ' : 'Ainda não. ') + cur.e, sel == cur.a ? 'ok' : 'bad'); };
  $('xn').onclick = novo; novo();
};
W.gen = {};

// ---------------------------------------------------------------- geradores do W.escolha (I01)
W.gen.uso = () => { const L = [['O ônibus da escola é o 474.', 2], ['Na caixa há 24 lápis de cor.', 0], ['Mikaela chegou em 2º lugar.', 1], ['A senha do tablet é 3 5 8 1.', 2], ['Guilherme tem 9 anos.', 0], ['A turma está no 3º capítulo.', 1], ['O jogador usa a camisa 11.', 2], ['O time fez 4 gols.', 0], ['Hoje é o 5º dia de aula.', 1], ['O CEP da escola é 20510-000.', 2], ['A família mora no 8º andar.', 1], ['Na sala há 30 cadeiras.', 0]];
  const [f, r] = pick(L); return { q: f, o: ['quantidade', 'ordem', 'código'], a: r, e: ['Dá para contar: é quantidade.', 'Diz a posição: é ordem.', 'Só serve para identificar: é código.'][r] }; };
W.gen.maior = () => { const big = Math.random() < .5; const base = big ? rnd(100, 899) : rnd(10, 89); let s = new Set([base]); while (s.size < 4) { const d = big ? pick([1, 10, 100, -1, -10, -100, 9, 90]) : pick([1, 10, -1, -10, 9, 2]); const v = base + d * rnd(1, 2); if (v > 0) s.add(v); }
  const o = shuffle([...s]); const m = Math.max(...o); return { q: 'Qual é o <b>maior</b> número?', o: o.map(fmt), a: o.indexOf(m), e: `${fmt(m)} é o maior: compare primeiro ${big ? 'as centenas, depois as dezenas' : 'as dezenas'}.` }; };
W.gen.senha = () => { const c = rnd(10, 80), v = c + rnd(2, 9), r = v - c - 1; const o = shuffle([...new Set([r, r + 1, Math.max(0, r - 1), r + 2])]);
  return { q: `O painel chama a senha <b>${c}</b>. A sua senha é <b>${v}</b>. Quantas pessoas serão chamadas antes de você?`, o: o.map(String), a: o.indexOf(r), e: `Faltam as senhas de ${c + 1} até ${v - 1}: são ${r}.` }; };

// ---------------------------------------------------------------- I02 sistema de numeração
// desenho do material dourado: m milhares, c placas, d barras, u cubinhos
function DOUR(m, c, d, u) {
  let g = '', x = 6;
  for (let i = 0; i < m; i++) { g += `<rect x="${x}" y="10" width="54" height="54" fill="#7A4BB5" stroke="#fff"/><path d="M${x} 10 l12 -8 h54 l-12 8z" fill="#9B76D0"/><path d="M${x + 54} 10 l12 -8 v54 l-12 8z" fill="#5E3A93"/>`; x += 74; }
  for (let i = 0; i < c; i++) { g += `<rect x="${x}" y="8" width="60" height="60" fill="${BL}"/>`; for (let k = 1; k < 10; k++) g += `<line x1="${x + 6 * k}" y1="8" x2="${x + 6 * k}" y2="68" stroke="#fff" stroke-width=".7"/><line x1="${x}" y1="${8 + 6 * k}" x2="${x + 60}" y2="${8 + 6 * k}" stroke="#fff" stroke-width=".7"/>`; x += 66; }
  for (let i = 0; i < d; i++) { g += `<rect x="${x}" y="8" width="7" height="60" fill="${GR}"/>`; for (let k = 1; k < 10; k++) g += `<line x1="${x}" y1="${8 + 6 * k}" x2="${x + 7}" y2="${8 + 6 * k}" stroke="#fff" stroke-width=".7"/>`; x += 10; }
  x += 6; for (let i = 0; i < u; i++) g += `<rect x="${x + (i % 3) * 9}" y="${60 - Math.floor(i / 3) * 9}" width="7" height="7" fill="${OR}"/>`; x += u ? 30 : 0;
  return [g, x];
}
// Material dourado: acrescente peças; troque 10 por 1 maior. p:{max:'c'|'m'}
W.dourado = function (el, p) {
  let q = { m: 0, c: p.c || 1, d: p.d || 2, u: p.u || 4 }; const kinds = p.max == 'm' ? ['m', 'c', 'd', 'u'] : ['c', 'd', 'u'];
  const nome = { m: 'cubo (1 000)', c: 'placa (100)', d: 'barra (10)', u: 'cubinho (1)' }, val = { m: 1000, c: 100, d: 10, u: 1 };
  H(el, `<div class="w-row">${kinds.map(k => `<button data-k="${k}">+ ${nome[k]}</button>`).join('')}</div><div class="w-row">${kinds.map(k => `<button class="alt" data-r="${k}">− ${nome[k].split(' ')[0]}</button>`).join('')}</div><div class="fig" id="df"></div><div class="big" id="dt"></div><div class="nota" id="dn"></div><div class="w-row" id="dtr"></div>`);
  function go() {
    const [g, x] = DOUR(q.m, q.c, q.d, q.u); $('df').innerHTML = SVG(Math.max(x + 6, 120), 74, g);
    const n = q.m * 1000 + q.c * 100 + q.d * 10 + q.u; $('dt').innerHTML = `<span class="r">${fmt(n)}</span>`;
    const parts = kinds.filter(k => q[k]).map(k => `${q[k]} ${nome[k].split(' ')[0]}${q[k] > 1 ? (k == 'u' ? 's' : 's') : ''} (${fmt(q[k] * val[k])})`);
    $('dn').innerHTML = (parts.join(' + ') || 'Nada ainda') + (n ? ` = <b>${fmt(n)}</b>` : '') + (n && n < 1000000 ? `<br>Lemos: <b>${extenso(n)}</b>.` : '');
    const tr = []; if (q.u >= 10) tr.push(['u', 'd', '10 cubinhos → 1 barra']); if (q.d >= 10) tr.push(['d', 'c', '10 barras → 1 placa']); if (q.c >= 10 && kinds.includes('m')) tr.push(['c', 'm', '10 placas → 1 cubo']);
    $('dtr').innerHTML = tr.map(([a, b, t]) => `<button class="or" data-a="${a}" data-b="${b}">Trocar ${t}</button>`).join('');
    $('dtr').querySelectorAll('button').forEach(bt => bt.onclick = () => { q[bt.dataset.a] -= 10; q[bt.dataset.b]++; falar('Troquei dez por um'); go(); });
  }
  el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { if (q[b.dataset.k] < 15) { q[b.dataset.k]++; go(); } });
  el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { if (q[b.dataset.r] > 0) { q[b.dataset.r]--; go(); } });
  go();
};
// Quadro de valor: escolha cada algarismo; mostra valor de cada um, decomposição e leitura. p:{ordens:3..6,n}
W.quadro = function (el, p) {
  const O = p.ordens || 4, nomes = ['U', 'D', 'C', 'UM', 'DM', 'CM'], cheio = ['unidades', 'dezenas', 'centenas', 'unidades de milhar', 'dezenas de milhar', 'centenas de milhar'];
  let dig = String(p.n || 2345).padStart(O, '0').split('').map(Number);
  H(el, `<table class="t" id="qt"></table><div class="big" id="qn"></div><div class="nota" id="qd"></div>`);
  function go() {
    let h = '<tr>' + dig.map((_, i) => `<th>${nomes[O - 1 - i]}</th>`).join('') + '</tr><tr>' + dig.map((_, i) => `<td><button class="alt" data-i="${i}" data-s="1" style="min-width:40px">▲</button></td>`).join('') + '</tr><tr>' + dig.map(v => `<td style="font-size:28px;font-weight:700;color:${NV}">${v}</td>`).join('') + '</tr><tr>' + dig.map((_, i) => `<td><button class="alt" data-i="${i}" data-s="-1" style="min-width:40px">▼</button></td>`).join('') + '</tr>';
    $('qt').innerHTML = h; const n = Number(dig.join(''));
    $('qn').innerHTML = `<span class="r">${fmt(n)}</span>`;
    const parts = dig.map((v, i) => v * 10 ** (O - 1 - i)).filter(v => v);
    $('qd').innerHTML = `${parts.map(fmt).join(' + ') || '0'} = <b>${fmt(n)}</b><br>` + dig.map((v, i) => v ? `${v} ${cheio[O - 1 - i]}` : '').filter(Boolean).join(', ') + (n ? `<br>Lemos: <b>${extenso(n)}</b>.` : '') + (dig.slice(1).includes(0) && n ? '<br>O <b>zero</b> guarda o lugar da ordem vazia.' : '');
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i; dig[i] = (dig[i] + Number(b.dataset.s) + 10) % 10; go(); });
  }
  go();
};
// Arredondar: o número fica entre duas dezenas (ou centenas/milhares); qual está mais perto? p:{para:10|100|1000}
W.arred = function (el, p) {
  let n, P, sel = null, ac = 0, tt = 0;
  H(el, '<div class="placar" id="ap">Acertos: 0 de 0</div><div class="w-row">' + [10, 100, 1000].map(k => `<button class="alt" data-p="${k}">para a ${k == 10 ? 'dezena' : k == 100 ? 'centena' : 'unidade de milhar'}</button>`).join('') + '</div><div class="dq" id="aq"></div><div class="fig" id="af"></div><div class="chips" id="ao" style="justify-content:center"></div><div class="row" style="margin-top:8px"><button class="or" id="aok">OK</button><button class="alt" id="an">Outro</button></div><div id="am"></div>');
  function novo() { const mx = P == 10 ? 999 : P == 100 ? 9999 : 99999; do { n = rnd(P + 1, mx); } while (n % P == 0 || n % P == P / 2); sel = null; const lo = Math.floor(n / P) * P, hi = lo + P;
    $('aq').innerHTML = `Arredonde <span class="k">${fmt(n)}</span> para a ${P == 10 ? 'dezena' : P == 100 ? 'centena' : 'unidade de milhar'} mais próxima.`;
    $('af').innerHTML = RETA(lo, hi, { passo: P / 10, marcas: [lo, hi], pontos: [[n, OR, fmt(n)]], fs: 12 });
    $('ao').innerHTML = [lo, hi].map(v => `<button data-v="${v}">${fmt(v)}</button>`).join(''); msg('am', ''); $('aok').disabled = false;
    $('ao').querySelectorAll('button').forEach(b => b.onclick = () => { if ($('aok').disabled) return; sel = +b.dataset.v; $('ao').querySelectorAll('button').forEach(x => x.classList.toggle('on', x == b)); }); }
  $('aok').onclick = () => { if (sel === null) { msg('am', 'Escolha uma resposta.', 'info'); return; } const lo = Math.floor(n / P) * P, hi = lo + P, c = (n - lo) < (hi - n) ? lo : hi; $('aok').disabled = true; tt++; if (sel == c) ac++; $('ap').textContent = `Acertos: ${ac} de ${tt}`;
    msg('am', (sel == c ? 'Certo! ' : 'Ainda não. ') + `${fmt(n)} está a ${fmt(n - lo)} de ${fmt(lo)} e a ${fmt(hi - n)} de ${fmt(hi)}. O mais perto é ${fmt(c)}.`, sel == c ? 'ok' : 'bad'); };
  el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { P = +b.dataset.p; el.querySelectorAll('[data-p]').forEach(x => x.className = x == b ? 'or' : 'alt'); novo(); });
  $('an').onclick = novo; P = p.para || 10; el.querySelector(`[data-p="${P}"]`).className = 'or'; novo();
};
// Ábaco: toque nas hastes para pôr e tirar contas. p:{hastes:4}
W.abaco = function (el, p) {
  const N = p.hastes || 4, nomes = ['U', 'D', 'C', 'UM', 'DM', 'CM']; let v = Array(N).fill(0);
  H(el, '<div class="fig" id="bf"></div><div class="w-row" id="bb"></div><div class="big" id="bt"></div><div class="nota" id="bn"></div>');
  function go() {
    let g = `<rect x="10" y="150" width="${N * 70 + 20}" height="16" rx="4" fill="#8B5A2B"/>`;
    for (let i = 0; i < N; i++) { const x = 40 + i * 70, o = N - 1 - i; g += `<line x1="${x}" y1="20" x2="${x}" y2="150" stroke="#6B7280" stroke-width="4"/>` + T(x, 188, nomes[o], { fs: 15 });
      for (let k = 0; k < v[o]; k++) g += `<ellipse cx="${x}" cy="${140 - k * 12}" rx="20" ry="6" fill="${CORES[o]}"/>`; }
    $('bf').innerHTML = SVG(N * 70 + 40, 196, g);
    $('bb').innerHTML = [...Array(N)].map((_, i) => { const o = N - 1 - i; return `<div style="text-align:center"><button data-o="${o}" data-s="1">+</button><br><button class="alt" data-o="${o}" data-s="-1">−</button></div>`; }).join('');
    $('bb').querySelectorAll('button').forEach(b => b.onclick = () => { const o = +b.dataset.o, s = +b.dataset.s; if (s > 0 && v[o] == 9) { msg('bn', ''); $('bn').innerHTML = 'A haste já tem 9 contas. Com mais uma, vire 10: tire as 10 e ponha 1 conta na haste da esquerda!'; if (o + 1 < N) { v[o] = 0; v[o + 1]++; go(); } return; } if (v[o] + s >= 0) { v[o] += s; go(); } });
    const n = v.reduce((s, x, o) => s + x * 10 ** o, 0); $('bt').innerHTML = `<span class="r">${fmt(n)}</span>`;
    $('bn').innerHTML = v.map((x, o) => x ? `${x} conta${x > 1 ? 's' : ''} na haste ${nomes[o]} = ${fmt(x * 10 ** o)}` : '').filter(Boolean).reverse().join('<br>') || 'Toque em + para pôr contas.';
  }
  go();
};
W.gen.valorpos = () => { const n = rnd(1000, 99999), s = String(n), i = rnd(0, s.length - 1), dg = +s[i], o = s.length - 1 - i, vv = dg * 10 ** o;
  if (!dg) return W.gen.valorpos(); const op = shuffle([...new Set([vv, dg, dg * 10 ** ((o + 1) % s.length), dg * 10 ** Math.max(0, o - 1)])]);
  return { q: `No número <b>${fmt(n)}</b>, quanto vale o algarismo <span class="k">${dg}</span> destacado: ${s.split('').map((c, k) => k == i ? `<u style="color:#F7821F">${c}</u>` : c).join('')}?`, o: op.map(fmt), a: op.indexOf(vv), e: `O ${dg} está na ordem das ${['unidades', 'dezenas', 'centenas', 'unidades de milhar', 'dezenas de milhar'][o]}: vale ${fmt(vv)}.` }; };
W.gen.decomp = () => { const n = rnd(101, 9999), s = String(n), parts = s.split('').map((c, k) => +c * 10 ** (s.length - 1 - k)).filter(Boolean);
  const errado1 = s.split('').map(Number).filter(Boolean).join(' + '), errado2 = parts.map(v => v * 10 > 99999 ? v : v * 10).join(' + ');
  const op = shuffle([parts.map(fmt).join(' + '), errado1, errado2].filter((v, k, a) => a.indexOf(v) == k)); return { q: `Qual decomposição forma <b>${fmt(n)}</b>?`, o: op, a: op.indexOf(parts.map(fmt).join(' + ')), e: `${fmt(n)} = ${parts.map(fmt).join(' + ')}: cada algarismo vale conforme a sua posição.` }; };

// ---------------------------------------------------------------- I04 contas armadas (+ e −) passo a passo
// desenha a conta armada: linhas = [{d:[...], cor}], com "vai um"/trocas por cima. cols = nº de colunas
function ARMADA(rows, cols, o) {
  o = o || {}; const cw = 40, x0 = 50, W = x0 + cols * cw + 20; let g = '', y = 30;
  (o.top || []).forEach((t, c) => { if (t) g += T(x0 + c * cw + cw / 2, y, t, { fs: 15, c: o.topc || RD, w: 700 }); });
  y += 6; rows.forEach((r, k) => { y += 38; if (r.sinal) g += T(24, y, r.sinal, { fs: 26, c: OR, w: 700 });
    r.d.forEach((v, c) => { if (v !== '' && v !== undefined) g += T(x0 + c * cw + cw / 2, y, v, { fs: 28, c: r.cor || NV, w: 700, extra: r.risco && r.risco[c] ? ' text-decoration="line-through"' : '' }); if (r.risco && r.risco[c]) g += `<line x1="${x0 + c * cw + 8}" y1="${y + 2}" x2="${x0 + c * cw + cw - 8}" y2="${y - 22}" stroke="${RD}" stroke-width="2.5"/>`; });
    if (r.linha) g += `<line x1="14" y1="${y + 12}" x2="${W - 6}" y2="${y + 12}" stroke="${NV}" stroke-width="2.5"/>`, y += 8; });
  (o.hl || []).forEach(c => g = `<rect x="${x0 + c * cw + 2}" y="8" width="${cw - 4}" height="${y + 10}" rx="8" fill="#FFF1E4"/>` + g);
  return SVG(W, y + 16, g, 420);
}
const dig = (n, cols) => String(n).padStart(cols, ' ').split('').map(c => c == ' ' ? '' : c);
W.armada = function (el, p) {
  let a = p.a || 457, b = p.b || 286, op = p.op || '+', passo = 0;
  H(el, `<div class="ask" style="justify-content:center"><input class="n" id="aa" inputmode="numeric" style="width:110px"> <b style="font-size:24px;color:${OR}" id="aop">${op}</b> <input class="n" id="ab" inputmode="numeric" style="width:110px"></div>
  <div class="w-row"><button class="alt" id="aopb">Trocar + / −</button><button class="alt" id="anv">Outra conta</button></div>
  <div class="fig" id="af"></div><div class="w-row"><button class="alt" id="aant">◀ Voltar</button><button class="or" id="apx">Próximo passo ▶</button></div><div class="nota" id="an"></div>`);
  const nomes = ['unidades', 'dezenas', 'centenas', 'unidades de milhar', 'dezenas de milhar'];
  function plano() { // passos da conta
    const cols = Math.max(String(a).length, String(b).length) + 1, A = String(a).padStart(cols - 1, '0').split('').map(Number), B = String(b).padStart(cols - 1, '0').split('').map(Number), n = cols - 1, P = [];
    if (op == '+') { let vai = 0; const res = Array(cols).fill(''), top = Array(cols).fill('');
      for (let i = n - 1; i >= 0; i--) { const s = A[i] + B[i] + vai, ord = n - 1 - i; const txt = `${nomes[ord]}: ${A[i]} + ${B[i]}${vai ? ' + 1 (que veio)' : ''} = ${s}.` + (s >= 10 ? ` São ${s}: fica <b>${s % 10}</b> e <b>vai 1</b> para as ${nomes[ord + 1]} (10 ${nomes[ord]} = 1 ${nomes[ord + 1].replace(/s$/, '').replace('dezena', 'dezena').replace('unidades de milhar', 'unidade de milhar')}).` : ` Escrevemos <b>${s}</b>.`);
        vai = s >= 10 ? 1 : 0; res[i + 1] = String(s % 10); if (vai) top[i] = '1'; P.push({ res: res.slice(), top: top.slice(), hl: [i + 1], txt }); }
      if (vai) { res[0] = '1'; P.push({ res: res.slice(), top: top.slice(), hl: [0], txt: 'O 1 que sobrou desce para o resultado.' }); }
      P.push({ res: res.slice(), top: top.slice(), hl: [], txt: (()=>{const R=Math.max(a,b)<100?10:Math.max(a,b)<1000?100:1000,r=x=>Math.round(x/R)*R;return `Resultado: ${fmt(a)} + ${fmt(b)} = <b>${fmt(a + b)}</b>. Conferindo pela estimativa: ${fmt(r(a))} + ${fmt(r(b))} = ${fmt(r(a)+r(b))}, perto!`;})() });
      return { cols, A: ['', ...A.map((v, k) => k < n - String(a).length ? '' : String(v))], B: ['', ...B.map((v, k) => k < n - String(b).length ? '' : String(v))], P };
    }
    // subtração com trocas
    const X = A.slice(), res = Array(cols).fill(''), top = Array(cols).fill(''), risco = Array(cols).fill(false);
    for (let i = n - 1; i >= 0; i--) { const ord = n - 1 - i; let txt = '';
      if (X[i] < B[i]) { let j = i - 1; while (X[j] == 0) j--; for (let k = j; k < i; k++) { risco[k + 1] = true; X[k] -= 1; X[k + 1] += 10; top[k + 1] = String(X[k]); } top[i + 1] = String(X[i]);
        txt = `${nomes[ord]}: ${A[i] == X[i] - 10 ? A[i] : X[i] - 10} não dá para tirar ${B[i]}. <b>Trocamos</b> 1 ${nomes[ord + 1].replace(/s$/, '').replace('unidades de milhar', 'unidade de milhar')} por 10 ${nomes[ord]}: fica ${X[i]}. `; }
      const s = X[i] - B[i]; txt += `${nomes[ord]}: ${X[i]} − ${B[i]} = <b>${s}</b>.`; res[i + 1] = String(s);
      P.push({ res: res.slice(), top: top.slice(), risco: risco.slice(), hl: [i + 1], txt }); }
    let r2 = res.slice(); const rs = String(a - b).padStart(cols, ' '); r2 = rs.split('').map(c => c == ' ' ? '' : c);
    P.push({ res: r2, top: top.slice(), risco: risco.slice(), hl: [], txt: `Resultado: ${fmt(a)} − ${fmt(b)} = <b>${fmt(a - b)}</b>. Prova real: ${fmt(a - b)} + ${fmt(b)} = ${fmt(a)} ✓` });
    return { cols, A: ['', ...A.map((v, k) => k < n - String(a).length ? '' : String(v))], B: ['', ...B.map((v, k) => k < n - String(b).length ? '' : String(v))], P };
  }
  function go() {
    $('aa').value = a; $('ab').value = b; $('aop').textContent = op == '-' ? '−' : op; const pl = plano(), s = passo ? pl.P[passo - 1] : { res: [], top: [], hl: [], txt: 'Arme a conta: unidade embaixo de unidade, dezena embaixo de dezena. Toque em <b>Próximo passo</b>.' };
    const topo = s.top.map((t, c) => t), rows = [{ d: pl.A, risco: s.risco }, { d: pl.B, sinal: op == '+' ? '+' : '−', linha: 1 }, { d: s.res, cor: OR }];
    $('af').innerHTML = ARMADA(rows, pl.cols, { top: topo, hl: s.hl, topc: op == '+' ? GR : RD });
    $('an').innerHTML = s.txt; $('apx').disabled = passo >= pl.P.length; $('aant').disabled = passo == 0;
  }
  const ler = () => { const x = num($('aa').value), y = num($('ab').value); if (!isNaN(x) && !isNaN(y) && x >= 0 && y >= 0 && x < 100000 && y < 100000 && (op == '+' || x >= y)) { a = x; b = y; } passo = 0; go(); };
  $('aa').onchange = ler; $('ab').onchange = ler;
  $('apx').onclick = () => { passo++; go(); }; $('aant').onclick = () => { passo--; go(); };
  $('aopb').onclick = () => { op = op == '+' ? '-' : '+'; if (op == '-' && a < b) [a, b] = [b, a]; passo = 0; go(); };
  $('anv').onclick = () => { const big = rnd(0, 1); a = big ? rnd(1000, 9999) : rnd(100, 999); b = big ? rnd(100, a - 1) : rnd(10, a - 1); passo = 0; go(); };
  go();
};
W.gen.estima = () => { const a = rnd(11, 89) * 10 + rnd(1, 9), b = rnd(11, 59) * 10 + rnd(1, 9), op = pick(['+', '−']); const [x, y] = op == '+' ? [a, b] : [Math.max(a, b), Math.min(a, b)]; const ex = op == '+' ? x + y : x - y;
  const r = n => Math.round(n / 100) * 100, est = op == '+' ? r(x) + r(y) : r(x) - r(y); const op4 = shuffle([...new Set([est, est + 100, Math.max(0, est - 100), est + 1000])]);
  return { q: `Sem fazer a conta exata, qual é a melhor estimativa para <b>${fmt(x)} ${op} ${fmt(y)}</b>?`, o: op4.map(fmt), a: op4.indexOf(est), e: `Arredondando para a centena: ${fmt(r(x))} ${op} ${fmt(r(y))} = ${fmt(est)}. O exato é ${fmt(ex)}.` }; };

// ---------------------------------------------------------------- I05 multiplicação
// Grupos iguais: n grupos de k objetos -> soma de parcelas iguais e multiplicação. p:{n,k,emoji}
W.grupos = function (el, p) {
  H(el, '<div id="gc"></div><div class="fig" id="gf" style="flex-wrap:wrap;gap:8px"></div><div class="big" id="gt"></div><div class="nota" id="gn"></div>');
  const N = CT($('gc'), 'Grupos', 1, 10, p.n || 3, 1, go), K = CT($('gc'), 'Em cada um', 1, 10, p.k || 4, 1, go);
  function go() { if (!N || !K) return; const n = N.v, k = K.v, em = p.emoji || '🍓';
    $('gf').innerHTML = [...Array(n)].map((_, i) => `<div style="border:2px solid ${CORES[i % 8]};border-radius:14px;padding:4px 6px;font-size:22px;max-width:140px">${em.repeat(k)}</div>`).join('');
    $('gt').innerHTML = `${n} × ${k} = <span class="r">${n * k}</span>`;
    $('gn').innerHTML = `${n} grupos de ${k}: ${Array(n).fill(k).join(' + ')} = <b>${n * k}</b>` + (n == 2 ? `<br>2 vezes é o <b>dobro</b> de ${k}.` : n == 3 ? `<br>3 vezes é o <b>triplo</b> de ${k}.` : ''); }
  setTimeout(go);
};
// Disposição retangular: linhas × colunas; gira para mostrar a troca de ordem. p:{l,c}
W.retangular = function (el, p) {
  let gir = false;
  H(el, '<div id="rc"></div><div class="w-row"><button class="alt" id="rg">Girar a figura</button></div><div class="fig" id="rf"></div><div class="big" id="rt"></div><div class="nota" id="rn"></div>');
  const L = CT($('rc'), 'Fileiras', 1, 12, p.l || 3, 1, go), C = CT($('rc'), 'Em cada fileira', 1, 12, p.c || 5, 1, go);
  $('rg').onclick = () => { gir = !gir; go(); };
  function go() { if (!L || !C) return; let l = L.v, c = C.v; if (gir) [l, c] = [c, l]; const s = Math.min(36, 420 / Math.max(l, c)); let g = '';
    for (let i = 0; i < l; i++) for (let j = 0; j < c; j++) g += `<circle cx="${20 + j * s + s / 2}" cy="${10 + i * s + s / 2}" r="${s * .36}" fill="${CORES[i % 8]}"/>`;
    $('rf').innerHTML = SVG(40 + c * s, 20 + l * s, g); $('rt').innerHTML = `${l} × ${c} = <span class="r">${l * c}</span>`;
    $('rn').innerHTML = `${l} fileiras com ${c} em cada uma: ${l * c}.` + (gir ? ` Girando, ficou ${l} × ${c}, mas a quantidade é a <b>mesma</b> de ${c} × ${l}.` : ' Toque em Girar: a quantidade muda?'); }
  setTimeout(go);
};
// Tabuada: escolha o número; toque num resultado para ver a figura. p:{n}
W.tabuada = function (el, p) {
  let n = p.n || 2, sel = 3;
  H(el, `<div class="w-row">${[...Array(10)].map((_, i) => `<button class="alt" data-n="${i + 1}" style="min-width:44px">${i + 1}</button>`).join('')}</div><div class="grid" id="tg" style="grid-template-columns:repeat(2,1fr);max-width:360px"></div><div class="fig" id="tf"></div><div class="nota" id="tn"></div>`);
  const padrao = { 2: 'Todos são pares: terminam em 0, 2, 4, 6 ou 8.', 5: 'Terminam sempre em 0 ou 5.', 10: 'É só acrescentar um zero.', 9: 'Os algarismos somam 9 (18: 1 + 8 = 9; 27: 2 + 7 = 9…).', 4: 'É o dobro da tabuada do 2.', 6: 'É o dobro da tabuada do 3.', 8: 'É o dobro da tabuada do 4.', 3: 'Some 3 a cada linha: 3, 6, 9, 12…', 7: 'Some 7 a cada linha. Dica: 7 × 8 = 56 (5, 6, 7, 8).', 1: 'Multiplicar por 1 não muda o número.' };
  function go() { el.querySelectorAll('[data-n]').forEach(b => b.className = +b.dataset.n == n ? 'or' : 'alt');
    $('tg').innerHTML = [...Array(10)].map((_, i) => `<button data-i="${i + 1}" class="${i + 1 == sel ? 'on' : ''}">${n} × ${i + 1} = <b>${n * (i + 1)}</b></button>`).join('');
    $('tg').querySelectorAll('button').forEach(b => b.onclick = () => { sel = +b.dataset.i; falar(`${n} vezes ${sel} é igual a ${n * sel}`); go(); });
    const s = Math.min(28, 400 / Math.max(n, sel)); let g = ''; for (let i = 0; i < n; i++) for (let j = 0; j < sel; j++) g += `<rect x="${10 + j * s}" y="${10 + i * s}" width="${s - 3}" height="${s - 3}" rx="4" fill="${CORES[i % 8]}"/>`;
    $('tf').innerHTML = SVG(20 + sel * s, 20 + n * s, g); $('tn').innerHTML = `${n} × ${sel} = ${n * sel}: ${n} fileiras de ${sel}.<br><b>Padrão:</b> ${padrao[n]}`; }
  el.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { n = +b.dataset.n; go(); }); go();
};
// Proporcionalidade: tabela de 1, 2, 3… pacotes. p:{item, por, preco, un}
W.proporcao = function (el, p) {
  H(el, '<div id="pc"></div><table class="t" id="pt"></table><div class="nota" id="pn"></div>');
  const N = CT($('pc'), p.rot || 'Pacotes', 1, 12, p.n || 4, 1, go);
  function go() { if (!N) return; const n = N.v; let h = `<tr><th>${p.rot || 'Pacotes'}</th>${p.cols.map(c => `<th>${c[0]}</th>`).join('')}</tr>`;
    for (let i = 1; i <= n; i++) h += `<tr${i == n ? ' style="background:#FFF1E4;font-weight:700"' : ''}><td>${i}</td>${p.cols.map(c => `<td>${fmt(c[1] * i)}${c[2] || ''}</td>`).join('')}</tr>`;
    $('pt').innerHTML = h; $('pn').innerHTML = `Com ${n} ${(p.rot || 'pacotes').toLowerCase()}, tudo fica <b>${n} vezes</b> maior: ` + p.cols.map(c => `${fmt(c[1])} × ${n} = ${fmt(c[1] * n)}${c[2] || ''}`).join('; ') + '.'; }
  setTimeout(go);
};
// Combinações: escolha quantos de cada tipo; mostra todas as combinações (tabela) e o produto. p:{a:[nomes], b:[nomes], ta, tb}
W.combina = function (el, p) {
  H(el, '<div id="cc"></div><div class="fig" id="cf"></div><div class="big" id="ct"></div><div class="nota" id="cn"></div>');
  const A = CT($('cc'), p.ta || 'Camisetas', 1, p.a.length, p.na || 3, 1, go), B = CT($('cc'), p.tb || 'Bermudas', 1, p.b.length, p.nb || 2, 1, go);
  function go() { if (!A || !B) return; const a = A.v, b = B.v; let g = '', y = 14; const h = 22;
    for (let i = 0; i < a; i++) { const yy = y + i * b * h + (b * h) / 2 - h / 2; g += `<rect x="6" y="${yy - 12}" width="120" height="24" rx="8" fill="${CORES[i % 8]}"/>` + T(66, yy + 5, p.a[i], { fs: 13, c: '#fff' });
      for (let j = 0; j < b; j++) { const y2 = y + (i * b + j) * h; g += `<line x1="126" y1="${yy}" x2="200" y2="${y2}" stroke="#9CA3AF" stroke-width="1.5"/>` + T(206, y2 + 5, `${p.b[j]}`, { fs: 13, a: 'start' }) + T(380, y2 + 5, `${p.a[i]} + ${p.b[j]}`, { fs: 11, a: 'start', c: '#6B7280', w: 500 }); } }
    $('cf').innerHTML = SVG(540, y + a * b * h + 6, g); $('ct').innerHTML = `${a} × ${b} = <span class="r">${a * b}</span>`;
    $('cn').innerHTML = `Cada uma das ${a} ${(p.ta || 'camisetas').toLowerCase()} combina com cada uma das ${b} ${(p.tb || 'bermudas').toLowerCase()}: ${Array(a).fill(b).join(' + ')} = <b>${a * b}</b> jeitos.`; }
  setTimeout(go);
};
W.gen.tabuada = p => { const n = p.n || rnd(2, 9), k = rnd(2, 10), r = n * k; const op = shuffle([...new Set([r, r + n, r - n > 0 ? r - n : r + 2 * n, n + k])]);
  return { q: `Quanto é <b>${n} × ${k}</b>?`, o: op.map(String), a: op.indexOf(r), e: `${n} × ${k} = ${r}: ${k} vezes o ${n}.` }; };

// ---------------------------------------------------------------- I06 divisão
// Repartir igualmente (um para cada, rodada por rodada) ou medir (grupos de k). p:{n,k,modo:'repartir'|'medir',emoji}
W.repartir = function (el, p) {
  const md = p.modo || 'repartir', em = p.emoji || '🍬'; let dados = 0;
  H(el, `<div id="rc"></div><div class="w-row"><button class="or" id="r1">${md == 'repartir' ? 'Dar uma rodada' : 'Formar um grupo'}</button><button class="alt" id="rt">Tudo de uma vez</button><button class="alt" id="r0">Recomeçar</button></div><div class="fig" id="rf" style="flex-wrap:wrap;gap:8px;align-items:flex-start"></div><div class="big" id="rr"></div><div class="nota" id="rn"></div>`);
  const N = CT($('rc'), md == 'repartir' ? 'Total' : 'Total', 1, 60, p.n || 17, 1, () => { dados = 0; go(); }), K = CT($('rc'), md == 'repartir' ? 'Pessoas' : 'Em cada grupo', 1, 10, p.k || 4, 1, () => { dados = 0; go(); });
  function go() { if (!N || !K) return; const n = N.v, k = K.v, q = Math.floor(n / k), r = n % k;
    let h = '';
    if (md == 'repartir') { const rod = Math.floor(dados / k), extra = dados % k; for (let i = 0; i < k; i++) { const c = rod + (i < extra ? 1 : 0); h += `<div style="border:2px solid ${CORES[i % 8]};border-radius:14px;padding:6px;min-width:70px;text-align:center"><div style="font-size:28px">🧒</div><div style="font-size:20px;max-width:120px">${em.repeat(c)}</div><b>${c}</b></div>`; } }
    else { const g = Math.floor(dados / k); for (let i = 0; i < g; i++) h += `<div style="border:2px solid ${CORES[i % 8]};border-radius:14px;padding:4px 6px;font-size:20px;max-width:130px">${em.repeat(k)}</div>`; }
    const sobra = n - dados; h += `<div style="border:2px dashed #9CA3AF;border-radius:14px;padding:6px;text-align:center;min-width:90px"><div class="muted">ainda na mesa</div><div style="font-size:20px;max-width:160px">${em.repeat(sobra)}</div><b>${sobra}</b></div>`;
    $('rf').innerHTML = h; const fim = md == 'repartir' ? dados >= q * k : dados >= q * k;
    $('rr').innerHTML = fim ? `${n} ÷ ${k} = <span class="r">${q}</span>` + (r ? ` e sobra <span class="r">${r}</span>` : '') : '';
    $('rn').innerHTML = fim ? (md == 'repartir' ? `Cada pessoa ficou com <b>${q}</b>.` : `Formamos <b>${q}</b> grupos de ${k}.`) + (r ? ` Sobraram <b>${r}</b>: não dá para ${md == 'repartir' ? 'dar mais uma rodada para todos' : 'formar mais um grupo'}.` : ' Não sobrou nada: a divisão é <b>exata</b>.') + ` Conferindo: ${q} × ${k}${r ? ' + ' + r : ''} = ${n}.` : (md == 'repartir' ? 'Toque em Dar uma rodada: cada pessoa recebe 1.' : `Toque em Formar um grupo: separamos ${k} de cada vez.`);
    $('r1').disabled = fim; }
  $('r1').onclick = () => { dados += K.v; falar(md == 'repartir' ? 'Uma para cada' : 'Mais um grupo'); go(); };
  $('rt').onclick = () => { dados = Math.floor(N.v / K.v) * K.v; go(); }; $('r0').onclick = () => { dados = 0; go(); };
  setTimeout(go);
};
// Partilha desigual: total dividido em 2 partes, uma k vezes a outra. p:{t,k,na,nb}
W.partilha = function (el, p) {
  H(el, '<div id="pc"></div><div class="fig" id="pf"></div><div class="nota" id="pn"></div>');
  const Tt = CT($('pc'), 'Total', 2, 120, p.t || 30, 1, go), K = CT($('pc'), 'Vezes', 2, 5, p.k || 2, 1, go);
  function go() { if (!Tt || !K) return; const t = Tt.v, k = K.v, u = t / (k + 1), ok = Number.isInteger(u); const W = 500, s = W / (k + 1); let g = '';
    g += T(10, 34, p.na || 'Ana', { a: 'start', fs: 14 }); g += `<rect x="110" y="16" width="${s * 0.86}" height="28" rx="6" fill="${BL}"/>` + T(110 + s * .43, 36, ok ? u : '?', { c: '#fff' });
    g += T(10, 84, p.nb || 'Beto', { a: 'start', fs: 14 }); for (let i = 0; i < k; i++) g += `<rect x="${110 + i * s * .86}" y="66" width="${s * 0.86 - 4}" height="28" rx="6" fill="${OR}"/>` + T(110 + i * s * .86 + s * .41, 86, ok ? u : '?', { c: '#fff' });
    $('pf').innerHTML = SVG(560, 110, g);
    $('pn').innerHTML = `${p.nb || 'Beto'} recebe ${k} vezes o que ${p.na || 'Ana'} recebe. São <b>${k + 1} partes iguais</b> ao todo: ${t} ÷ ${k + 1} = ${ok ? u : (t / (k + 1)).toFixed(1).replace('.', ',')}.` + (ok ? ` ${p.na || 'Ana'}: <b>${u}</b>; ${p.nb || 'Beto'}: ${k} × ${u} = <b>${k * u}</b>. Conferindo: ${u} + ${k * u} = ${t}. A razão entre as partes é 1 para ${k}.` : ` Não dá um número inteiro: escolha outro total.`); }
  setTimeout(go);
};
W.gen.divide = () => { const k = rnd(2, 9), q = rnd(2, 10), r = Math.random() < .5 ? 0 : rnd(1, k - 1), n = k * q + r; const op = shuffle([...new Set([`${q} e sobra ${r}`, `${q + 1} e sobra ${r ? k - r : 1}`, `${q} e sobra ${r + 1 < k ? r + 1 : 0}`, `${Math.max(1, q - 1)} e sobra ${r + k}`])]);
  return { q: `<b>${n} ÷ ${k}</b> =`, o: op, a: op.indexOf(`${q} e sobra ${r}`), e: `${k} × ${q} = ${k * q}${r ? ` e sobram ${r}` : ' e não sobra nada'}. O resto (${r}) é menor que ${k}.` }; };

// ---------------------------------------------------------------- I07 contas armadas × e ÷
// × 10, × 100, × 1 000 no quadro de ordens. p:{n}
W.vezes10 = function (el, p) {
  let k = 0; const nomes = ['CM', 'DM', 'UM', 'C', 'D', 'U'];
  H(el, `<div id="vc"></div><div class="w-row"><button class="or" data-k="1">× 10</button><button class="or" data-k="2">× 100</button><button class="or" data-k="3">× 1 000</button><button class="alt" data-k="0">Só o número</button></div><div id="vf" style="overflow-x:auto"></div><div class="big" id="vt"></div><div class="nota" id="vn"></div>`);
  const N = CT($('vc'), 'Número', 1, 999, p.n || 35, 1, () => { k = 0; go(); });
  el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { k = +b.dataset.k; go(); });
  const lin = (v, c) => String(v).padStart(6, ' ').split('').map((d, i) => `<td style="font-size:26px;font-weight:700;color:${c};padding:4px 10px;border:1px solid #D7DEEA">${d == ' ' ? '' : d}</td>`).join('');
  function go() { if (!N) return; const n = N.v, r = n * 10 ** k;
    $('vf').innerHTML = `<table style="margin:8px auto;border-collapse:collapse;text-align:center"><tr>${nomes.map(x => `<td style="background:${NV};color:#fff;padding:4px 10px;font-weight:600">${x}</td>`).join('')}</tr><tr>${lin(n, NV)}</tr>${k ? `<tr>${lin(r, OR)}</tr>` : ''}</table>`;
    $('vt').innerHTML = k ? `${fmt(n)} × ${fmt(10 ** k)} = <span class="r">${fmt(r)}</span>` : fmt(n);
    $('vn').innerHTML = k ? `Cada algarismo andou <b>${k} ${k == 1 ? 'casa' : 'casas'}</b> para a esquerda e passou a valer ${fmt(10 ** k)} vezes mais. As casas vazias à direita ficam com <b>${'0'.repeat(k)}</b>.` : 'Toque em × 10, × 100 ou × 1 000 e veja os algarismos andarem no quadro.'; }
  setTimeout(go);
};
W.gen.vezes10 = () => { const n = rnd(2, 99) * (Math.random() < .3 ? 10 : 1), k = rnd(1, 3), r = n * 10 ** k; const op = shuffle([...new Set([r, r * 10, r / 10, n * k * 10])].filter(x => x >= 1));
  return { q: `<b>${fmt(n)} × ${fmt(10 ** k)}</b> =`, o: op.map(fmt), a: op.indexOf(r), e: `Multiplicar por ${fmt(10 ** k)} faz cada algarismo andar ${k} ${k == 1 ? 'casa' : 'casas'} para a esquerda: ${fmt(r)}.` }; };

// Multiplicação armada passo a passo (b com 1 ou 2 algarismos). p:{a,b}
W.multarm = function (el, p) {
  let a = p.a || 347, b = p.b || 6, passo = 0;
  H(el, `<div class="ask" style="justify-content:center"><input class="n" id="ma" inputmode="numeric" style="width:110px"> <b style="font-size:24px;color:${OR}">×</b> <input class="n" id="mb" inputmode="numeric" style="width:80px"></div>
  <div class="w-row"><button class="alt" id="mnv">Outra conta</button></div>
  <div class="fig" id="mf"></div><div class="w-row"><button class="alt" id="mant">◀ Voltar</button><button class="or" id="mpx">Próximo passo ▶</button></div><div class="nota" id="mn"></div>`);
  const nomes = ['unidades', 'dezenas', 'centenas', 'unidades de milhar', 'dezenas de milhar'];
  function plano() {
    const cols = String(a * b).length + 1, sa = String(a), A = sa.split('').map(Number), P = [], D = n => dig(n, cols);
    const um = (mult, desl, cor) => { // multiplica a por um algarismo, deslocado
      const res = Array(cols).fill(''), top = Array(cols).fill(''); let vai = 0;
      for (let k = 0; k < desl; k++) res[cols - 1 - k] = '0';
      if (desl) P.push({ part: res.slice(), top: top.slice(), hl: [cols - 1], txt: `Agora multiplicamos pelas <b>dezenas</b> (${mult} dezenas = ${mult * 10}). Escrevemos <b>0</b> nas unidades, porque o resultado é de dezenas.`, cor });
      for (let i = A.length - 1; i >= 0; i--) { const pr = A[i] * mult + vai, c = cols - 1 - desl - (A.length - 1 - i), ord = A.length - 1 - i + desl;
        const fim = i == 0; res[c] = fim ? String(pr % 10) : String(pr % 10);
        let txt = `${nomes[ord]}: ${mult} × ${A[i]}${vai ? ' + ' + vai + ' (que veio)' : ''} = ${pr}.`;
        if (fim && pr >= 10) { res[c - 1] = String(Math.floor(pr / 10)); txt += ` É o último: escrevemos <b>${pr}</b>.`; vai = 0; }
        else if (pr >= 10) { vai = Math.floor(pr / 10); top[c - 1] = String(vai); txt += ` Fica <b>${pr % 10}</b> e <b>vão ${vai}</b> para as ${nomes[ord + 1]}.`; }
        else { vai = 0; txt += ` Escrevemos <b>${pr}</b>.`; }
        P.push({ part: res.slice(), top: top.slice(), hl: [c], txt, cor }); }
      return res; };
    const sb = String(b);
    if (sb.length == 1) { const r = um(b, 0, OR); P.forEach(s => { s.rows = [{ d: s.part, cor: OR }]; });
      P.push({ rows: [{ d: D(a * b), cor: OR }], top: [], hl: [], txt: `Resultado: ${fmt(a)} × ${b} = <b>${fmt(a * b)}</b>. Estimativa: ${fmt(Math.round(a / 10 ** (sa.length - 1)) * 10 ** (sa.length - 1))} × ${b} = ${fmt(Math.round(a / 10 ** (sa.length - 1)) * 10 ** (sa.length - 1) * b)}, perto!` }); }
    else { const u = +sb[1], d = +sb[0]; const n0 = P.length; const p1 = um(u, 0, BL); P.slice(n0).forEach(s => s.rows = [{ d: s.part, cor: BL }]);
      P.push({ rows: [{ d: D(a * u), cor: BL }], top: [], hl: [], txt: `Pronto: ${fmt(a)} × ${u} = <b>${fmt(a * u)}</b>. Esse é o primeiro produto.` });
      const n1 = P.length; um(d, 1, PU); P.slice(n1).forEach(s => s.rows = [{ d: D(a * u), cor: BL }, { d: s.part, cor: PU, sinal: '+', linha: 1 }]);
      P.push({ rows: [{ d: D(a * u), cor: BL }, { d: D(a * d * 10), cor: PU, sinal: '+', linha: 1 }], top: [], hl: [], txt: `Pronto: ${fmt(a)} × ${d * 10} = <b>${fmt(a * d * 10)}</b>. Agora somamos os dois produtos.` });
      P.push({ rows: [{ d: D(a * u), cor: BL }, { d: D(a * d * 10), cor: PU, sinal: '+', linha: 1 }, { d: D(a * b), cor: OR }], top: [], hl: [], txt: `${fmt(a * u)} + ${fmt(a * d * 10)} = <b>${fmt(a * b)}</b>. Então ${fmt(a)} × ${b} = <b>${fmt(a * b)}</b>.` }); }
    return { cols, P };
  }
  function go() {
    $('ma').value = a; $('mb').value = b; const pl = plano(), s = passo ? pl.P[passo - 1] : { rows: [], top: [], hl: [], txt: 'Arme a conta: o número de cima e, embaixo, quem multiplica, alinhado pelas unidades. Toque em <b>Próximo passo</b>.' };
    const rows = [{ d: dig(a, pl.cols) }, { d: dig(b, pl.cols), sinal: '×', linha: 1 }, ...s.rows];
    $('mf').innerHTML = ARMADA(rows, pl.cols, { top: s.top, hl: s.hl, topc: GR }); $('mn').innerHTML = s.txt;
    $('mpx').disabled = passo >= pl.P.length; $('mant').disabled = passo == 0; }
  const ler = () => { const x = num($('ma').value), y = num($('mb').value); if (x >= 1 && x <= 9999 && y >= 1 && y <= 99 && Number.isInteger(x) && Number.isInteger(y)) { a = x; b = y; } passo = 0; go(); };
  $('ma').onchange = ler; $('mb').onchange = ler;
  $('mpx').onclick = () => { passo++; go(); }; $('mant').onclick = () => { passo--; go(); };
  $('mnv').onclick = () => { const dois = rnd(0, 1); a = dois ? rnd(12, 99) : rnd(23, 999); b = dois ? rnd(11, 39) : rnd(2, 9); passo = 0; go(); };
  go();
};

// Divisão pela chave, passo a passo. p:{a,b}
function chaveP(a, b) { const s = String(a); let cur = 0, ini = false, q = ''; const st = [];
  for (let j = 0; j < s.length; j++) { cur = cur * 10 + +s[j]; if (!ini && cur < b && j < s.length - 1) continue; ini = true; const qd = Math.floor(cur / b); q += qd; st.push({ j, cur, p: qd * b, r: cur - qd * b, qd }); cur -= qd * b; }
  return { st, q: +q, r: cur }; }
function CHAVE(a, b, upto) {
  const s = String(a), n = s.length, cw = 34, x0 = 40, X = c => x0 + c * cw + cw / 2, { st, q } = chaveP(a, b), xd = x0 + n * cw + 16, Wd = Math.max(String(b).length, String(q).length) * 26 + 34, Wt = xd + Wd + 6;
  let g = ''; let y = 40;
  s.split('').forEach((ch, c) => g += T(X(c), y, ch, { fs: 30, w: 700 }));
  g += `<line x1="${xd}" y1="${y - 34}" x2="${xd}" y2="${y + 12}" stroke="${NV}" stroke-width="3"/><line x1="${xd}" y1="${y + 12}" x2="${Wt - 4}" y2="${y + 12}" stroke="${NV}" stroke-width="3"/>` + T(xd + 14, y, b, { fs: 30, w: 700, c: BL, a: 'start' });
  g += T(xd + 14, y + 46, st.slice(0, upto).map(x => x.qd).join(''), { fs: 30, w: 700, c: OR, a: 'start' });
  st.slice(0, upto).forEach((x, k) => { y += 36; const ps = String(x.p);
    g += T(X(x.j - ps.length) + 8, y, '−', { fs: 26, c: RD, w: 700 }); ps.split('').forEach((ch, i) => g += T(X(x.j - ps.length + 1 + i), y, ch, { fs: 28, c: RD }));
    g += `<line x1="${X(x.j - ps.length + 1) - cw / 2}" y1="${y + 8}" x2="${X(x.j) + cw / 2}" y2="${y + 8}" stroke="${NV}" stroke-width="2"/>`; y += 36;
    const rs = x.j < n - 1 ? (x.r ? String(x.r) : '') + s[x.j + 1] : String(x.r), ult = x.j < n - 1 ? x.j + 1 : x.j;
    rs.split('').forEach((ch, i) => g += T(X(ult - rs.length + 1 + i), y, ch, { fs: 28, w: 700, c: i == rs.length - 1 && x.j < n - 1 ? GR : NV })); });
  return SVG(Wt, Math.max(y + 16, 110), g, 420);
}
W.chave = function (el, p) {
  let a = p.a || 847, b = p.b || 7, passo = 0;
  H(el, `<div class="ask" style="justify-content:center"><input class="n" id="ca" inputmode="numeric" style="width:110px"> <b style="font-size:24px;color:${OR}">÷</b> <input class="n" id="cb" inputmode="numeric" style="width:80px"></div>
  <div class="w-row"><button class="alt" id="cnv">Outra conta</button></div>
  <div class="fig" id="cf"></div><div class="w-row"><button class="alt" id="cant">◀ Voltar</button><button class="or" id="cpx">Próximo passo ▶</button></div><div class="nota" id="cn"></div>`);
  function go() {
    $('ca').value = a; $('cb').value = b; const { st, q, r } = chaveP(a, b), s = String(a); let txt;
    if (!passo) { const ini = st[0].j; txt = `Arme a conta: ${fmt(a)} dentro, ${b} na chave. ` + (ini ? `O ${s[0]} é menor que ${b}: não dá. Pegamos <b>${s.slice(0, ini + 1)}</b>.` : `Começamos pelo <b>${s[0]}</b>.`) + ' Toque em <b>Próximo passo</b>.'; }
    else if (passo <= st.length) { const x = st[passo - 1]; txt = `Quantas vezes o ${b} cabe em <b>${x.cur}</b>? <b>${x.qd}</b> ${x.qd == 1 ? 'vez' : 'vezes'} (${b} × ${x.qd} = ${x.p}). Escrevemos ${x.qd} no quociente e tiramos: ${x.cur} − ${x.p} = ${x.r}.` + (x.j < s.length - 1 ? ` <b>Baixamos</b> o ${s[x.j + 1]} (em verde).` : x.r ? ` Não há mais algarismos: sobram <b>${x.r}</b>.` : ' Não sobra nada.'); }
    else txt = `${fmt(a)} ÷ ${b} = <b>${fmt(q)}</b>${r ? ` e resto <b>${r}</b>` : ''}. Prova real: ${b} × ${fmt(q)}${r ? ' + ' + r : ''} = ${fmt(b * q + r)} ✓`;
    $('cf').innerHTML = CHAVE(a, b, Math.min(passo, st.length)); $('cn').innerHTML = txt;
    $('cpx').disabled = passo > st.length; $('cant').disabled = passo == 0; }
  const ler = () => { const x = num($('ca').value), y = num($('cb').value); if (x >= 1 && x <= 99999 && y >= 2 && y <= 99 && Number.isInteger(x) && Number.isInteger(y) && x >= y) { a = x; b = y; } passo = 0; go(); };
  $('ca').onchange = ler; $('cb').onchange = ler;
  $('cpx').onclick = () => { passo++; go(); }; $('cant').onclick = () => { passo--; go(); };
  $('cnv').onclick = () => { b = rnd(2, 9); a = rnd(b * 11, 999); passo = 0; go(); };
  go();
};

// Divisão por estimativas: tirar grupos de b do total. p:{a,b}
W.estimadiv = function (el, p) {
  let a = p.a || 638, b = p.b || 3, R, log;
  H(el, `<div class="ask" style="justify-content:center"><input class="n" id="ea" inputmode="numeric" style="width:110px"> <b style="font-size:24px;color:${OR}">÷</b> <input class="n" id="eb" inputmode="numeric" style="width:80px"></div>
  <div class="big" id="er"></div><div class="w-row" id="ebt"></div><div id="et" style="overflow-x:auto"></div><div class="nota" id="en"></div><div class="w-row"><button class="alt" id="enw">Recomeçar</button></div>`);
  const M = [1, 2, 5, 10, 20, 50, 100, 200];
  function ini() { $('ea').value = a; $('eb').value = b; R = a; log = []; draw('Escolha quantos grupos de ' + b + ' tirar de uma vez. Comece com muitos!'); }
  function draw(t) {
    $('er').innerHTML = `Ainda falta repartir: <span class="r">${fmt(R)}</span>`;
    $('ebt').innerHTML = M.map(m => `<button class="${m >= 10 ? 'or' : 'alt'}" data-m="${m}">Tirar ${m} ${m == 1 ? 'grupo' : 'grupos'}</button>`).join('');
    el.querySelectorAll('[data-m]').forEach(x => x.onclick = () => { const m = +x.dataset.m; if (m * b > R) { draw(`${m} × ${b} = ${fmt(m * b)} é mais do que ${fmt(R)}. Tente menos grupos.`); return; } R -= m * b; log.push(m);
      const tot = log.reduce((s, v) => s + v, 0); draw(R < b ? `Acabou! Somando os grupos: ${log.join(' + ')} = <b>${tot}</b>. Então ${fmt(a)} ÷ ${b} = <b>${tot}</b>${R ? ` e resto <b>${R}</b>` : ''}.` : `Tiramos ${m} × ${b} = ${fmt(m * b)}. Continue!`); });
    let s = a; $('et').innerHTML = log.length ? `<table style="margin:8px auto;border-collapse:collapse;font-size:18px;text-align:center"><tr><td style="background:${NV};color:#fff;padding:4px 10px">tinha</td><td style="background:${NV};color:#fff;padding:4px 10px">tirei</td><td style="background:${NV};color:#fff;padding:4px 10px">grupos</td><td style="background:${NV};color:#fff;padding:4px 10px">sobrou</td></tr>${log.map(m => { const r = `<tr><td style="border:1px solid #D7DEEA;padding:4px 10px">${fmt(s)}</td><td style="border:1px solid #D7DEEA;padding:4px 10px;color:${RD}">− ${fmt(m * b)}</td><td style="border:1px solid #D7DEEA;padding:4px 10px;color:${OR};font-weight:700">${m}</td><td style="border:1px solid #D7DEEA;padding:4px 10px">${fmt(s - m * b)}</td></tr>`; s -= m * b; return r; }).join('')}</table>` : '';
    $('en').innerHTML = t; }
  const ler = () => { const x = num($('ea').value), y = num($('eb').value); if (x >= 1 && x <= 9999 && y >= 2 && y <= 99 && Number.isInteger(x) && Number.isInteger(y)) { a = x; b = y; } ini(); };
  $('ea').onchange = ler; $('eb').onchange = ler; $('enw').onclick = ini; ini();
};
W.gen.estdiv = () => { const b = rnd(2, 9), q = rnd(11, 99) * (Math.random() < .5 ? 10 : 1), a = b * q + rnd(0, b - 1), e = 10 ** (String(q).length - 1) * Math.round(q / 10 ** (String(q).length - 1));
  const op = shuffle([...new Set([e, e * 10, Math.max(1, e / 10)])]); return { q: `Qual é a melhor estimativa para <b>${fmt(a)} ÷ ${b}</b>?`, o: op.map(x => 'perto de ' + fmt(x)), a: op.indexOf(e), e: `${b} × ${fmt(e)} = ${fmt(b * e)}, perto de ${fmt(a)}. O exato é ${fmt(Math.floor(a / b))}${a % b ? ' e resto ' + (a % b) : ''}.` }; };
// Retângulo decomposto pelas ordens (propriedade distributiva). p:{a,b}
W.areamul = function (el, p) {
  H(el, '<div id="xc"></div><div class="fig" id="xf"></div><div class="big" id="xt"></div><div class="nota" id="xn"></div>');
  const A = CT($('xc'), '1º número', 11, 99, p.a || 23, 1, go), B = CT($('xc'), '2º número', 2, 99, p.b || 6, 1, go);
  const partes = n => String(n).split('').map((d, k, s) => +d * 10 ** (s.length - 1 - k)).filter(Boolean);
  function go() { if (!A || !B) return; const pa = partes(A.v), pb = partes(B.v), lw = pa.map(v => Math.max(70, Math.min(260, v * 9))), lh = pb.map(v => Math.max(56, Math.min(170, v * 9)));
    const cs = ['#EEF3FF', '#FFF1E4', '#E8F6EC', '#FBE8F0']; let g = '', x = 60; const prods = [];
    pa.forEach((va, i) => { g += T(x + lw[i] / 2, 24, va, { c: BL, fs: 18, w: 700 }); let y = 36;
      pb.forEach((vb, k) => { g += `<rect x="${x}" y="${y}" width="${lw[i]}" height="${lh[k]}" fill="${cs[(i + k) % 4]}" stroke="${NV}" stroke-width="2"/>` + T(x + lw[i] / 2, y + lh[k] / 2 + 7, fmt(va * vb), { fs: 20, w: 700 });
        if (!i) g += T(50, y + lh[k] / 2 + 6, vb, { c: OR, fs: 18, w: 700, a: 'end' }); y += lh[k]; prods.push(`${va} × ${vb} = ${fmt(va * vb)}`); }); x += lw[i]; });
    $('xf').innerHTML = SVG(x + 10, 36 + lh.reduce((s, v) => s + v, 0) + 8, g);
    $('xt').innerHTML = `${A.v} × ${B.v} = <span class="r">${fmt(A.v * B.v)}</span>`;
    $('xn').innerHTML = `Separamos ${A.v} em ${pa.join(' + ')}${pb.length > 1 ? ` e ${B.v} em ${pb.join(' + ')}` : ''}. Cada pedaço do retângulo é uma conta fácil:<br>${prods.join('<br>')}<br>Somando os pedaços: <b>${fmt(A.v * B.v)}</b>.`; }
  setTimeout(go);
};

// ---------------------------------------------------------------- I08 sequências, padrões e igualdades
// Monte um padrão que se repete e descubra quem está numa posição. p:{unid:[emoji...]}
W.padrao = function (el, p) {
  const EM = ['🔴', '🔵', '🟡', '🟢', '⭐', '🔺', '🟪', '❤️']; let u = (p.unid || ['🔴', '🔵', '🔵']).slice();
  H(el, `<div class="nota" style="margin-top:0">Toque nas figuras para montar o pedaço que se repete (até 4).</div><div class="w-row" id="pe"></div><div class="w-row"><button class="alt" id="pl">Limpar</button></div><div class="big" id="pu"></div><div id="ps" style="font-size:26px;text-align:center;line-height:1.5;word-break:break-all"></div><div id="pc"></div><div class="nota" id="pn"></div>`);
  $('pe').innerHTML = EM.map(e => `<button class="alt" data-e="${e}" style="font-size:24px">${e}</button>`).join('');
  el.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { if (u.length < 4) u.push(b.dataset.e); go(); });
  $('pl').onclick = () => { u = []; go(); };
  const P = CT($('pc'), 'Posição', 1, 100, p.pos || 20, 1, () => go());
  function go() { if (!P) return; $('pu').innerHTML = 'Pedaço que se repete: ' + (u.join(' ') || '—');
    if (!u.length) { $('ps').innerHTML = ''; $('pn').innerHTML = 'Escolha pelo menos uma figura.'; return; }
    $('ps').innerHTML = [...Array(16)].map((_, i) => u[i % u.length]).join(' ') + ' …';
    const n = P.v, k = u.length, r = n % k; $('pn').innerHTML = `O pedaço tem <b>${k}</b> ${k == 1 ? 'figura' : 'figuras'}. Na posição <b>${n}</b>: ${n} ÷ ${k} = ${Math.floor(n / k)} e resto <b>${r}</b>. ` + (r ? `Resto ${r}: é a ${r}ª figura do pedaço, <span style="font-size:22px">${u[r - 1]}</span>.` : `Resto 0: é a última figura do pedaço, <span style="font-size:22px">${u[k - 1]}</span>.`); }
  setTimeout(go);
};
// Sequência por uma regra (+ ou − um número). p:{ini, passo}
W.seq = function (el, p) {
  H(el, '<div id="sc"></div><div class="fig" id="sf"></div><div class="big" id="st"></div><div class="nota" id="sn"></div>');
  const I = CT($('sc'), 'Começa em', 0, 200, p.ini ?? 3, 1, go), S = CT($('sc'), 'Regra', -20, 20, p.passo || 3, 1, go, v => (v >= 0 ? '+ ' : '− ') + Math.abs(v));
  function go() { if (!I || !S) return; const a = I.v, d = S.v || 1, v = [...Array(8)].map((_, i) => a + i * d), ok = v.every(x => x >= 0);
    const vv = ok ? v : v.filter(x => x >= 0);
    $('sf').innerHTML = SVG(vv.length * 66 + 10, 80, vv.map((x, i) => `<rect x="${8 + i * 66}" y="34" width="52" height="36" rx="8" fill="#EEF3FF" stroke="${NV}" stroke-width="2"/>` + T(34 + i * 66, 59, fmt(x), { fs: 18, w: 700 }) + (i < vv.length - 1 ? `<path d="M${40 + i * 66} 32 Q${67 + i * 66} 6 ${94 + i * 66} 32" fill="none" stroke="${OR}" stroke-width="2"/>` + T(67 + i * 66, 16, (d > 0 ? '+' : '−') + Math.abs(d), { fs: 13, c: OR, w: 700 }) : '')).join(''));
    $('st').innerHTML = d > 0 ? 'Sequência <span class="r">crescente</span>' : 'Sequência <span class="r">decrescente</span>';
    $('sn').innerHTML = `Regra: começa em ${a} e, a cada passo, ${d > 0 ? 'soma' : 'tira'} ${Math.abs(d)}.` + (ok ? ` O 10º número seria ${fmt(a + 9 * d)}.` : ' A sequência parou porque chegaria abaixo de zero.') + (a % Math.abs(d) == 0 && d > 0 ? ` São <b>múltiplos de ${d}</b>!` : ''); }
  setTimeout(go);
};
// Quadro de números colorido pelo resto da divisão por k. p:{k, ate}
W.restos = function (el, p) {
  let ver = -1;
  H(el, '<div id="rc"></div><div class="w-row" id="rb"></div><div class="fig" id="rf"></div><div class="nota" id="rn"></div>');
  const K = CT($('rc'), 'Dividir por', 2, 10, p.k || 3, 1, () => { ver = -1; go(); });
  function go() { if (!K) return; const k = K.v, ate = p.ate || 60, cs = [OR, BL, GR, PK, PU, TL, YE, RD, '#64748B', '#0F766E'];
    $('rb').innerHTML = [...Array(k)].map((_, r) => `<button class="${ver == r ? 'or' : 'alt'}" data-r="${r}" style="border-color:${cs[r]}">resto ${r}</button>`).join('') + `<button class="alt" data-r="-1">todos</button>`;
    el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { ver = +b.dataset.r; go(); });
    let g = ''; for (let v = 1; v <= ate; v++) { const i = v - 1, x = (i % 10) * 44 + 4, y = Math.floor(i / 10) * 40 + 4, r = v % k, on = ver < 0 || ver == r;
      g += `<rect x="${x}" y="${y}" width="40" height="36" rx="6" fill="${on ? cs[r] : '#F1F5F9'}"/>` + T(x + 20, y + 24, v, { fs: 15, w: 700, c: on ? '#fff' : '#94A3B8' }); }
    $('rf').innerHTML = SVG(446, Math.ceil(ate / 10) * 40 + 8, g);
    $('rn').innerHTML = ver < 0 ? `Cada cor é um resto da divisão por ${k}. Os de <b>resto 0</b> são os <b>múltiplos de ${k}</b>: ${k}, ${2 * k}, ${3 * k}… Toque num resto para ver só ele.` : `Resto ${ver}: ${[...Array(6)].map((_, i) => ver + (ver ? i : i + 1) * k).join(', ')}… De ${k} em ${k}: depois de um número com resto ${ver}, o próximo vem ${k} à frente.`; }
  setTimeout(go);
};
// Balança: mexer nos dois pratos igualmente mantém o equilíbrio. p:{a,b} (b = soma igual escrita de outro jeito)
W.balanca = function (el, p) {
  let E = p.e || [8, 5], D = p.d || [10, 3], opE = [], opD = [];
  H(el, '<div class="fig" id="bf"></div><div class="w-row" id="bb"></div><div class="w-row"><button class="alt" id="bx">Recomeçar</button></div><div class="nota" id="bn"></div>');
  const val = (base, ops) => ops.reduce((v, [o, n]) => o == '+' ? v + n : o == '−' ? v - n : o == '×' ? v * n : v / n, base[0] + base[1]);
  const txt = (base, ops) => ops.reduce((s, [o, n]) => (o == '×' || o == '÷' ? `(${s})` : s) + ` ${o} ${n}`, `${base[0]} + ${base[1]}`);
  function go(msgx) { const ve = val(E, opE), vd = val(D, opD), inc = Math.max(-1, Math.min(1, (ve - vd) / 5)), dd = inc * 18;
    let g = `<path d="M210 230 L240 230 L225 60Z" fill="${NV}"/><line x1="65" y1="${60 + dd}" x2="385" y2="${60 - dd}" stroke="${NV}" stroke-width="6"/>`;
    [[65, 60 + dd, txt(E, opE), ve], [385, 60 - dd, txt(D, opD), vd]].forEach(([x, y, t, v]) => { g += `<line x1="${x}" y1="${y}" x2="${x - 55}" y2="${y + 70}" stroke="#94A3B8" stroke-width="2"/><line x1="${x}" y1="${y}" x2="${x + 55}" y2="${y + 70}" stroke="#94A3B8" stroke-width="2"/><path d="M${x - 64} ${y + 70} Q${x} ${y + 100} ${x + 64} ${y + 70}Z" fill="${OR}"/>` + T(x, y + 120, t, { fs: t.length > 16 ? 13 : 17, w: 700 }) + T(x, y + 142, '= ' + fmt(v), { fs: 15, c: OR, w: 700 }); });
    $('bf').innerHTML = SVG(450, 250, g);
    $('bn').innerHTML = (msgx ? msgx + ' ' : '') + (Math.abs(ve - vd) < 1e-9 ? '<span class="w-ok">Equilibrada:</span> os dois lados valem o mesmo. É uma <b>igualdade</b>.' : '<span class="w-bad">Desequilibrou!</span> Os lados agora são diferentes.'); }
  const ops = [['+', 2, 'Somar 2 nos dois'], ['−', 3, 'Tirar 3 dos dois'], ['×', 2, 'Dobrar os dois'], ['÷', 2, 'Metade dos dois']];
  $('bb').innerHTML = ops.map(([o, n, t], i) => `<button class="or" data-i="${i}">${t}</button>`).join('') + '<button class="alt" data-s="1">Somar 2 só na esquerda</button>';
  el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const [o, n] = ops[+b.dataset.i]; opE.push([o, n]); opD.push([o, n]); go(`Fizemos “${o} ${n}” nos <b>dois</b> pratos.`); });
  el.querySelector('[data-s]').onclick = () => { opE.push(['+', 2]); go('Somamos 2 <b>só</b> no prato da esquerda.'); };
  $('bx').onclick = () => { opE = []; opD = []; go(); }; go();
};
W.gen.seqfalta = () => { const d = pick([2, 3, 4, 5, 10, -2, -5, -10]), a = d > 0 ? rnd(0, 30) : rnd(60, 120), v = [...Array(6)].map((_, i) => a + i * d), f = rnd(1, 4), r = v[f];
  const op = shuffle([...new Set([r, r + 1, r - 1, r + d])]); return { q: `Qual número falta? <b>${v.map((x, i) => i == f ? '__' : x).join(', ')}</b>`, o: op.map(String), a: op.indexOf(r), e: `A regra é ${d > 0 ? 'somar' : 'tirar'} ${Math.abs(d)}: ${v[f - 1]} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${r}.` }; };
W.gen.escondido = () => { const t = pick(['+', '−', '×', '÷']); let a, b, c; if (t == '+') { a = rnd(5, 60); b = rnd(5, 60); c = a + b; } else if (t == '−') { c = rnd(20, 99); b = rnd(3, c - 3); a = c - b; c = a; a = b + a; } else if (t == '×') { a = rnd(2, 10); b = rnd(2, 10); c = a * b; } else { b = rnd(2, 10); c = rnd(2, 10); a = b * c; }
  let q, r; if (t == '+') { q = `? + ${b} = ${c}`; r = a; } else if (t == '−') { q = `${a} − ? = ${c}`; r = a - c; } else if (t == '×') { q = `${a} × ? = ${c}`; r = b; } else { q = `? ÷ ${b} = ${c}`; r = a; }
  const op = shuffle([...new Set([r, r + 1, Math.max(0, r - 2), r + 10])]); return { q: `Qual é o número escondido? <b>${q}</b>`, o: op.map(String), a: op.indexOf(r), e: `${q.replace('?', r)} ✓ (desfaça a conta com a operação inversa).` }; };

// ---------------------------------------------------------------- I09 frações
const FR = (a, b, c) => `<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.05;font-weight:700;margin:0 3px;color:${c || 'inherit'}"><span style="border-bottom:2px solid currentColor;padding:0 3px">${a}</span><span style="padding:0 3px">${b}</span></span>`;
const NOMEDEN = d => ({ 2: 'meio', 3: 'terço', 4: 'quarto', 5: 'quinto', 6: 'sexto', 7: 'sétimo', 8: 'oitavo', 9: 'nono', 10: 'décimo', 100: 'centésimo' })[d] || d + ' avos';
const nomeFr = (a, b) => { const n = NOMEDEN(b); if (b > 10 && b != 100) return `${a} ${n}`; const U = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze'];
  return (a < 13 ? U[a] : a) + ' ' + (a == 1 ? n : n.replace(/o$/, 'os').replace('meio', 'meios')); };
function PIZZA(n, k, cor) { const r = 70, m = Math.max(1, Math.ceil(k / n)); let g = '';
  for (let p = 0; p < m; p++) { const cx = r + 6 + p * (2 * r + 16), cy = r + 6;
    for (let i = 0; i < n; i++) { const on = p * n + i < k, a0 = -Math.PI / 2 + 2 * Math.PI * i / n, a1 = -Math.PI / 2 + 2 * Math.PI * (i + 1) / n;
      g += n == 1 ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${on ? cor || OR : '#fff'}" stroke="${NV}" stroke-width="2.5"/>` : `<path d="M${cx} ${cy} L${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}Z" fill="${on ? cor || OR : '#fff'}" stroke="${NV}" stroke-width="2.5"/>`; } }
  return SVG(m * (2 * r + 16), 2 * r + 12, g); }
function BARRA(n, k, cor, L) { L = L || 400; const m = Math.max(1, Math.ceil(k / n)); let g = '', y = 4;
  for (let p = 0; p < m; p++) { for (let i = 0; i < n; i++) g += `<rect x="${4 + i * L / n}" y="${y}" width="${L / n}" height="44" fill="${p * n + i < k ? cor || OR : '#fff'}" stroke="${NV}" stroke-width="2"/>`; y += 52; }
  return SVG(L + 8, y, g); }
// Fração de um inteiro: partes e partes pintadas. p:{n,k,forma}
W.fracao = function (el, p) {
  let forma = p.forma || 'pizza';
  H(el, '<div id="fc"></div><div class="w-row"><button class="alt" id="ff">Pizza / barra</button></div><div class="fig" id="fg"></div><div class="big" id="ft"></div><div class="nota" id="fn"></div>');
  const N = CT($('fc'), 'Partes iguais', 1, 12, p.n || 4, 1, go), K = CT($('fc'), 'Pintadas', 0, 24, p.k || 3, 1, go);
  $('ff').onclick = () => { forma = forma == 'pizza' ? 'barra' : 'pizza'; go(); };
  function go() { if (!N || !K) return; const n = N.v, k = K.v;
    $('fg').innerHTML = forma == 'pizza' ? PIZZA(n, k) : BARRA(n, k);
    $('ft').innerHTML = FR(k, n, OR) + ` <span style="font-size:20px">${nomeFr(k, n)}</span>`;
    $('fn').innerHTML = `O inteiro foi dividido em <b>${n}</b> partes iguais (o <b>denominador</b>) e pintamos <b>${k}</b> (o <b>numerador</b>).` + (k > n ? ` Como ${k} é maior que ${n}, a fração é <b>maior que um inteiro</b>: ${Math.floor(k / n)} inteiro(s) e ${k % n} ${NOMEDEN(n)}(s).` : k == n ? ' Pintamos tudo: é <b>um inteiro</b>.' : ''); }
  setTimeout(go);
};
// Fração na reta numérica. p:{d,n}
W.retafrac = function (el, p) {
  H(el, '<div id="rc"></div><div class="fig" id="rf"></div><div class="nota" id="rn"></div>');
  const D = CT($('rc'), 'Dividir cada inteiro em', 1, 10, p.d || 4, 1, go), N = CT($('rc'), 'Andar quantas partes', 0, 30, p.n || 3, 1, go);
  function go() { if (!D || !N) return; const d = D.v, n = Math.min(N.v, 3 * d); const L = 500, x0 = 24, X = v => x0 + v / (3 * d) * L; let g = `<line x1="${x0 - 8}" y1="60" x2="${x0 + L + 10}" y2="60" stroke="${NV}" stroke-width="3"/>`;
    for (let i = 0; i <= 3 * d; i++) { const it = i % d == 0; g += `<line x1="${X(i)}" y1="${it ? 46 : 52}" x2="${X(i)}" y2="${it ? 74 : 68}" stroke="${NV}" stroke-width="${it ? 3 : 1.5}"/>`; if (it) g += T(X(i), 98, i / d, { fs: 18, w: 700 }); }
    if (n) g += `<line x1="${X(0)}" y1="60" x2="${X(n)}" y2="60" stroke="${OR}" stroke-width="7"/>`;
    g += `<circle cx="${X(n)}" cy="60" r="9" fill="${OR}"/>` + T(X(n), 30, `${n}/${d}`, { fs: 18, c: OR, w: 700 });
    $('rf').innerHTML = SVG(L + 50, 110, g);
    $('rn').innerHTML = `Cada inteiro foi dividido em ${d} partes: cada pedaço é ${FR(1, d)}. Andamos ${n} pedaços: chegamos em ${FR(n, d, OR)}.` + (n > d ? ` Passou do 1: é maior que um inteiro.` : n == d ? ' Chegamos exatamente no 1.' : ' Ainda não chegamos no 1.'); }
  setTimeout(go);
};
// Frações equivalentes: multiplicar numerador e denominador. p:{n,d}
W.equiv = function (el, p) {
  H(el, '<div id="ec"></div><div class="fig" id="ef"></div><div class="big" id="et"></div><div class="nota" id="en"></div>');
  const N = CT($('ec'), 'Numerador', 1, 9, p.n || 1, 1, go), D = CT($('ec'), 'Denominador', 2, 10, p.d || 2, 1, go), K = CT($('ec'), 'Dividir cada parte em', 1, 5, 2, 1, go);
  function go() { if (!N || !D || !K) return; let n = Math.min(N.v, D.v), d = D.v, k = K.v; const L = 420; let g = '';
    for (let i = 0; i < d; i++) g += `<rect x="${4 + i * L / d}" y="4" width="${L / d}" height="44" fill="${i < n ? OR : '#fff'}" stroke="${NV}" stroke-width="2.5"/>`;
    for (let i = 0; i < d * k; i++) g += `<rect x="${4 + i * L / (d * k)}" y="64" width="${L / (d * k)}" height="44" fill="${i < n * k ? BL : '#fff'}" stroke="${NV}" stroke-width="1.5"/>`;
    $('ef').innerHTML = SVG(L + 8, 112, g);
    $('et').innerHTML = `${FR(n, d, OR)} = ${FR(n * k, d * k, BL)}`;
    $('en').innerHTML = `Dividindo cada parte em ${k}, ficamos com ${d * k} partes, e ${n * k} pintadas. A parte pintada é <b>a mesma</b>: as frações são <b>equivalentes</b>. Multiplicamos em cima e embaixo por ${k}.`; }
  setTimeout(go);
};
// Comparar duas frações com barras. p:{a:[n,d], b:[n,d]}
W.comparafrac = function (el, p) {
  H(el, '<div id="cc"></div><div class="fig" id="cf"></div><div class="big" id="ct"></div><div class="nota" id="cn"></div>');
  const a = p.a || [2, 3], b = p.b || [3, 4];
  const NA = CT($('cc'), 'Laranja: em cima', 0, 12, a[0], 1, go), DA = CT($('cc'), 'Laranja: embaixo', 1, 12, a[1], 1, go), NB = CT($('cc'), 'Azul: em cima', 0, 12, b[0], 1, go), DB = CT($('cc'), 'Azul: embaixo', 1, 12, b[1], 1, go);
  function go() { if (!NA || !DA || !NB || !DB) return; const L = 420; const bar = (n, d, y, c) => { let g = ''; for (let i = 0; i < Math.max(d, n); i++) g += `<rect x="${4 + i * L / d}" y="${y}" width="${L / d}" height="40" fill="${i < n ? c : '#fff'}" stroke="${NV}" stroke-width="2"/>`; return g; };
    const va = NA.v / DA.v, vb = NB.v / DB.v, mx = Math.max(1, va, vb); const W2 = L * mx + 10;
    $('cf').innerHTML = SVG(W2, 96, bar(NA.v, DA.v, 4, OR) + bar(NB.v, DB.v, 52, BL), 560);
    const s = Math.abs(va - vb) < 1e-9 ? '=' : va > vb ? '>' : '<';
    $('ct').innerHTML = `${FR(NA.v, DA.v, OR)} <span style="font-size:30px">${s}</span> ${FR(NB.v, DB.v, BL)}`;
    $('cn').innerHTML = s == '=' ? 'As barras pintadas têm o mesmo tamanho: frações <b>equivalentes</b>.' : `A barra ${va > vb ? 'laranja' : 'azul'} pintada é maior.` + (DA.v == DB.v ? ' Mesmo denominador: ganha quem tem o numerador maior.' : NA.v == NB.v ? ' Mesmo numerador: ganha quem tem o denominador menor (partes maiores).' : ''); }
  setTimeout(go);
};
W.gen.fracquant = () => { const d = pick([2, 3, 4, 5, 10]), n = rnd(1, d - 1) || 1, q = d * rnd(2, 10), r = q / d * n; const op = shuffle([...new Set([r, q / d, r + q / d, q - r])]);
  return { q: `Quanto é ${FR(n, d)} de <b>${q}</b>?`, o: op.map(String), a: op.indexOf(r), e: `${q} ÷ ${d} = ${q / d} (um ${NOMEDEN(d)}); ${n} × ${q / d} = ${r}.` }; };
W.gen.fraccomp = () => { let a, b, c, d; do { a = rnd(1, 9); b = rnd(2, 10); c = rnd(1, 9); d = rnd(2, 10); } while (a / b == c / d || a > 2 * b || c > 2 * d);
  const o = [FR(a, b), FR(c, d)]; return { q: `Qual fração é <b>maior</b>?`, o, a: a / b > c / d ? 0 : 1, e: `${a}/${b} ${a / b > c / d ? '>' : '<'} ${c}/${d}. Compare as partes pintadas ou procure frações equivalentes com o mesmo denominador.` }; };

// ---------------------------------------------------------------- I10 decimais e porcentagem
const dec = (x, n) => (n === undefined ? String(Math.round(x * 1000) / 1000) : x.toFixed(n)).replace('.', ',');
// Quadro de 100: k quadradinhos = k/100 = 0,kk = k%. p:{k}
W.grade100 = function (el, p) {
  H(el, '<div id="gc"></div><div class="fig" id="gf"></div><div class="big" id="gt"></div><div class="nota" id="gn"></div>');
  const K = CT($('gc'), 'Pintados', 0, 100, p.k ?? 35, 1, go);
  function go() { if (!K) return; const k = K.v; let g = '';
    for (let i = 0; i < 100; i++) g += `<rect x="${4 + (i % 10) * 30}" y="${4 + Math.floor(i / 10) * 30}" width="30" height="30" fill="${i < k ? OR : '#fff'}" stroke="${NV}" stroke-width="1"/>`;
    g += `<rect x="4" y="4" width="300" height="300" fill="none" stroke="${NV}" stroke-width="3"/>`;
    $('gf').innerHTML = SVG(308, 308, g, 300);
    $('gt').innerHTML = `${FR(k, 100, OR)} = <span class="r">${dec(k / 100, 2)}</span> = <span class="r">${k}%</span>`;
    $('gn').innerHTML = `O inteiro foi dividido em 100 partes: cada uma é <b>um centésimo</b> (0,01 ou 1%). Pintamos ${k}: ${Math.floor(k / 10)} décimo(s) (fileiras de 10) e ${k % 10} centésimo(s).` + (k == 50 ? ' É a <b>metade</b>!' : k == 25 ? ' É <b>um quarto</b>!' : k == 75 ? ' São <b>três quartos</b>!' : k == 100 ? ' É o <b>inteiro</b>!' : k == 10 ? ' É <b>um décimo</b>!' : ''); }
  setTimeout(go);
};
// Reta com zoom: entre dois inteiros, os décimos; entre dois décimos, os centésimos. p:{v}
W.retadec = function (el, p) {
  let zoom = 0;
  H(el, '<div id="dc"></div><div class="w-row"><button class="or" id="dz">Lupa: ver de perto</button><button class="alt" id="dl">Ver de longe</button></div><div class="fig" id="df"></div><div class="big" id="dt"></div><div class="nota" id="dn"></div>');
  const V = CT($('dc'), 'Número', 0, 5, p.v ?? 1.35, 0.01, () => go(), x => dec(x, 2));
  $('dz').onclick = () => { zoom = Math.min(1, zoom + 1); go(); }; $('dl').onclick = () => { zoom = Math.max(0, zoom - 1); go(); };
  function go() { if (!V) return; const v = V.v; const lo = zoom ? Math.floor(v * 10) / 10 : Math.floor(v), hi = lo + (zoom ? 0.1 : 1), st = zoom ? 0.01 : 0.1;
    const L = 500, x0 = 30, X = x => x0 + (x - lo) / (hi - lo) * L; let g = `<line x1="${x0 - 10}" y1="60" x2="${x0 + L + 10}" y2="60" stroke="${NV}" stroke-width="3"/>`;
    for (let i = 0; i <= 10; i++) { const x = lo + i * st, big = i == 0 || i == 10 || i == 5; g += `<line x1="${X(x)}" y1="${big ? 46 : 52}" x2="${X(x)}" y2="${big ? 74 : 68}" stroke="${NV}" stroke-width="${big ? 3 : 1.5}"/>`; if (i == 0 || i == 10 || i == 5) g += T(X(x), 98, dec(x, zoom ? 2 : 1), { fs: 16, w: 700 }); }
    g += `<circle cx="${X(Math.min(hi, Math.max(lo, v)))}" cy="60" r="9" fill="${OR}"/>` + T(X(v), 32, dec(v, 2), { fs: 18, c: OR, w: 700 });
    $('df').innerHTML = SVG(L + 60, 108, g);
    $('dt').innerHTML = `<span class="r">${dec(v, 2)}</span>`;
    const u = Math.floor(v + 1e-9), d = Math.floor(Math.round(v * 100) / 10) % 10, c = Math.round(v * 100) % 10;
    $('dn').innerHTML = `${dec(v, 2)} = ${u} inteiro(s), ${d} décimo(s) e ${c} centésimo(s). ` + (zoom ? `De perto, entre ${dec(lo, 1)} e ${dec(hi, 1)}, cada risquinho é um <b>centésimo</b>.` : `Entre ${lo} e ${hi}, cada risquinho é um <b>décimo</b>. Use a lupa para ver os centésimos.`); }
  setTimeout(go);
};
// Porcentagem de um valor: 10%, 25%, 50%, 75%, 100%. p:{v}
W.porcento = function (el, p) {
  let pc = 50;
  H(el, '<div id="pc"></div><div class="w-row" id="pb"></div><div class="fig" id="pf"></div><div class="big" id="pt"></div><div class="nota" id="pn"></div>');
  const V = CT($('pc'), 'Valor (R$)', 10, 1000, p.v || 80, 10, () => go());
  $('pb').innerHTML = [10, 25, 50, 75, 100].map(x => `<button class="or" data-p="${x}">${x}%</button>`).join('');
  el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { pc = +b.dataset.p; go(); });
  const nome = { 10: ['a décima parte', 10], 25: ['a quarta parte', 4], 50: ['a metade', 2], 75: ['três quartos', 4], 100: ['o inteiro', 1] };
  function go() { if (!V) return; const v = V.v, r = v * pc / 100; const L = 460;
    $('pf').innerHTML = SVG(L + 8, 70, `<rect x="4" y="10" width="${L}" height="40" fill="#fff" stroke="${NV}" stroke-width="2"/><rect x="4" y="10" width="${L * pc / 100}" height="40" fill="${OR}"/>` + [25, 50, 75].map(x => `<line x1="${4 + L * x / 100}" y1="6" x2="${4 + L * x / 100}" y2="54" stroke="${NV}" stroke-dasharray="4 3"/>`).join('') + T(4 + L * pc / 200, 37, `${pc}%`, { fs: 16, c: '#fff', w: 700 }));
    $('pt').innerHTML = `${pc}% de R$ ${fmt(v)} = <span class="r">R$ ${dec(r, Number.isInteger(r) ? 0 : 2)}</span>`;
    const [n, d] = nome[pc]; $('pn').innerHTML = `${pc}% é ${n}. ` + (pc == 75 ? `Um quarto: ${fmt(v)} ÷ 4 = ${dec(v / 4)}; três quartos: 3 × ${dec(v / 4)} = <b>${dec(r)}</b>.` : pc == 100 ? `É o valor todo: <b>${fmt(v)}</b>.` : `${fmt(v)} ÷ ${d} = <b>${dec(r)}</b>.`) + ` (${pc}% quer dizer ${pc} em cada 100.)`; }
  setTimeout(go);
};
W.gen.deccomp = () => { const a = rnd(1, 999) / 100; let b; do b = rnd(1, 999) / 100; while (b == a); const t1 = dec(a, rnd(1, 2) == 1 && a * 10 % 1 == 0 ? 1 : 2), t2 = dec(b, b * 10 % 1 == 0 && rnd(0, 1) ? 1 : 2);
  return { q: 'Qual número é <b>maior</b>?', o: [t1, t2], a: a > b ? 0 : 1, e: `Compare primeiro os inteiros, depois os décimos, depois os centésimos: ${a > b ? t1 : t2} é maior.` }; };
W.gen.porc = () => { const pc = pick([10, 25, 50, 75, 100]), v = pick([20, 40, 60, 80, 100, 120, 200, 400]), r = v * pc / 100; const op = shuffle([...new Set([r, v / 10, v / 2, v / 4, v - r].filter(x => x > 0 && Number.isInteger(x)))]).slice(0, 4); if (!op.includes(r)) op[0] = r;
  return { q: `Quanto é <b>${pc}% de R$ ${v}</b>?`, o: op.map(x => 'R$ ' + x), a: op.indexOf(r), e: `${pc}% de ${v} = ${r}.` }; };
// Contas com decimais: + e − (vírgula embaixo de vírgula), × e ÷ por natural. p:{a,b,op}
W.decop = function (el, p) {
  let op = p.op || '+';
  H(el, `<div class="ask" style="justify-content:center"><input class="n" id="oa" inputmode="decimal" style="width:110px"> <b style="font-size:24px;color:${OR}" id="oop"></b> <input class="n" id="ob" inputmode="decimal" style="width:110px"></div>
  <div class="w-row">${['+', '−', '×', '÷'].map(o => `<button class="alt" data-o="${o}">${o}</button>`).join('')}</div><div class="fig" id="of"></div><div class="nota" id="on"></div>`);
  $('oa').value = p.a || '12,25'; $('ob').value = p.b || '3,5';
  el.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { op = b.dataset.o; go(); }); $('oa').onchange = go; $('ob').onchange = go;
  function go() { $('oop').textContent = op; const a = num($('oa').value), b = num($('ob').value);
    if (isNaN(a) || isNaN(b) || a < 0 || b < 0) { $('on').innerHTML = 'Escreva dois números (use vírgula).'; return; }
    if ((op == '×' || op == '÷') && (!Number.isInteger(b) || b < 1)) { $('on').innerHTML = `Para ${op == '×' ? 'multiplicar' : 'dividir'}, o segundo número deve ser natural (1, 2, 3…).`; $('of').innerHTML = ''; return; }
    if (op == '−' && b > a) { $('on').innerHTML = 'Na subtração, o primeiro número deve ser maior.'; $('of').innerHTML = ''; return; }
    const cas = x => (String(x).split('.')[1] || '').length, nd = Math.max(cas(a), cas(b), op == '÷' ? 2 : 0);
    if (op == '+' || op == '−') { const r = op == '+' ? a + b : a - b, d = Math.max(cas(a), cas(b)), A = dec(a, d), B = dec(b, d), R = dec(Math.round(r * 10 ** d) / 10 ** d, d), n = Math.max(A.length, B.length, R.length) + 1;
      const rows = [{ d: dig(A, n) }, { d: dig(B, n), sinal: op, linha: 1 }, { d: dig(R, n), cor: OR }];
      $('of').innerHTML = ARMADA(rows, n, { hl: [n - d - 1] });
      $('on').innerHTML = `Vírgula embaixo de vírgula (coluna clara). ${cas(a) != cas(b) ? 'Completamos com zeros à direita, que não mudam o número. ' : ''}Depois, fazemos a conta como se não houvesse vírgula. Resultado: <b>${R}</b>. Estimativa: ${Math.round(a)} ${op} ${Math.round(b)} = ${op == '+' ? Math.round(a) + Math.round(b) : Math.round(a) - Math.round(b)}.`; }
    else { const k = 10 ** cas(a), ai = Math.round(a * k); if (op == '×') { const r = a * b; $('of').innerHTML = `<div class="big">${dec(a)} × ${b} = <span class="r">${dec(Math.round(r * 1000) / 1000)}</span></div>`;
        $('on').innerHTML = cas(a) ? `Sem a vírgula: ${ai} × ${b} = ${ai * b}. Como ${dec(a)} tem ${cas(a)} casa(s) depois da vírgula, o resultado também tem: <b>${dec(ai * b / k, cas(a))}</b>.` : `${a} × ${b} = ${a * b}.`; }
      else { const r = a / b; const exato = Math.abs(r * 100 - Math.round(r * 100)) < 1e-9; $('of').innerHTML = `<div class="big">${dec(a)} ÷ ${b} = <span class="r">${exato ? dec(Math.round(r * 100) / 100) : '≈ ' + dec(r, 2)}</span></div>`;
        $('on').innerHTML = `Pensamos em centésimos: ${dec(a)} = ${Math.round(a * 100)} centésimos. ${Math.round(a * 100)} ÷ ${b} = ${exato ? Math.round(r * 100) : '≈ ' + Math.round(r * 100)} centésimos = <b>${exato ? dec(Math.round(r * 100) / 100) : dec(r, 2)}</b>.` + (exato ? '' : ' (A divisão não termina nos centésimos: o valor é aproximado.)'); } } }
  go();
};

// ---------------------------------------------------------------- I11 dinheiro e proporcionalidade
const CEDV = { 200: ['#8A7F73', 'lobo-guará'], 100: ['#3F9E9A', 'garoupa'], 50: ['#B9833F', 'onça'], 20: ['#E6A23C', 'mico-leão'], 10: ['#D2553F', 'arara'], 5: ['#9B6BB8', 'garça'], 2: ['#4A7BC8', 'tartaruga'] };
const MOEV = [100, 50, 25, 10, 5];
const reais = c => 'R$ ' + (c / 100).toFixed(2).replace('.', ',');
const DIN = c => c >= 200 ? `<span style="display:inline-block;background:${CEDV[c / 100][0]};color:#fff;border-radius:6px;padding:6px 10px;font-weight:700;font-size:16px;min-width:70px;text-align:center">R$ ${c / 100}<br><small style="font-weight:500">${CEDV[c / 100][1]}</small></span>`
  : `<span style="display:inline-flex;align-items:center;justify-content:center;width:${c == 100 ? 50 : 40 + c / 10}px;height:${c == 100 ? 50 : 40 + c / 10}px;border-radius:50%;background:${c >= 50 ? '#B8BEC7' : c >= 10 ? '#D9B23A' : '#C97B4A'};${c == 100 ? 'box-shadow:inset 0 0 0 9px #B8BEC7;background:#D9B23A;' : ''}font-weight:700;font-size:13px;color:${NV}">${c == 100 ? 'R$ 1' : c + '¢'}</span>`;
// Carteira: toque nas cédulas e moedas para formar um valor; OK confere. p:{alvo (centavos)}
W.carteira = function (el, p) {
  let alvo = p.alvo || 3750, tem = [];
  H(el, `<div class="big" id="ka"></div><div class="w-row" id="kb"></div><div class="nota" style="margin-top:0" id="kc"></div><div class="row" style="margin-top:8px"><button class="or" id="kok">OK</button><button class="alt" id="kz">Esvaziar</button><button class="alt" id="knv">Outro valor</button></div><div id="km"></div>`);
  $('kb').innerHTML = [...Object.keys(CEDV).map(Number).sort((a, b) => b - a).map(v => v * 100), ...MOEV].map(c => `<button class="alt" data-c="${c}" style="padding:4px;border:none;background:none">${DIN(c)}</button>`).join('');
  el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { tem.push(+b.dataset.c); draw(); });
  function draw() { const s = tem.reduce((a, b) => a + b, 0); $('ka').innerHTML = `Forme <span class="r">${reais(alvo)}</span>`;
    $('kc').innerHTML = (tem.length ? tem.map(DIN).join(' ') : 'Toque nas cédulas e moedas.') + `<div style="margin-top:6px;font-weight:700">Na mão: ${reais(s)}</div>`; }
  $('kok').onclick = () => { const s = tem.reduce((a, b) => a + b, 0); msg('km', s == alvo ? `Certo! ${tem.length} peças formam ${reais(alvo)}.` : s > alvo ? `Passou: ${reais(s)} é mais que ${reais(alvo)}. Tire alguma coisa.` : `Ainda falta ${reais(alvo - s)}.`, s == alvo ? 'ok' : 'bad'); };
  $('kz').onclick = () => { tem = []; msg('km', ''); draw(); };
  $('knv').onclick = () => { alvo = rnd(2, 300) * 5 * (Math.random() < .5 ? 10 : 1); if (alvo > 40000) alvo = 4000; tem = []; msg('km', ''); draw(); };
  draw();
};
// Troco "contando para cima": do preço até o valor pago. p:{preco, pago} em centavos
W.troco = function (el, p) {
  H(el, `<div class="ask" style="justify-content:center">Preço R$ <input class="n" id="tp" inputmode="decimal" style="width:100px"> Pago R$ <input class="n" id="tg" inputmode="decimal" style="width:100px"></div><div id="tf" style="margin:10px 0"></div><div class="big" id="tt"></div><div class="nota" id="tn"></div>`);
  $('tp').value = dec(p.preco / 100, 2); $('tg').value = dec(p.pago / 100, 2); $('tp').onchange = go; $('tg').onchange = go;
  function go() { const pr = Math.round(num($('tp').value) * 100), pg = Math.round(num($('tg').value) * 100);
    if (isNaN(pr) || isNaN(pg) || pr <= 0 || pg < pr) { $('tn').innerHTML = 'O valor pago precisa ser maior ou igual ao preço.'; $('tf').innerHTML = ''; $('tt').innerHTML = ''; return; }
    let cur = pr; const passos = []; const peças = [20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50, 25, 10, 5];
    while (cur < pg) { // completa até o próximo "redondo" ou até o pago
      const L = [10, 50, 100, 500, 1000, 2000, 5000, 10000, 20000, 100000].find(l => cur % l != 0) || 100000; let alvo = Math.min(pg, Math.ceil(cur / L) * L); if (alvo <= cur) alvo = pg;
      const c = alvo - cur; passos.push([c, alvo]); cur = alvo; }
    $('tf').innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center">${reais(pr)} ${passos.map(([c, v]) => `<span style="color:${OR};font-weight:700">+</span> ${[20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50, 25, 10, 5].includes(c) ? DIN(c) : reais(c)} <span style="font-size:13px;color:#64748B">→ ${reais(v)}</span>`).join(' ')}</div>`;
    $('tt').innerHTML = `Troco: <span class="r">${reais(pg - pr)}</span>`;
    $('tn').innerHTML = `Contamos <b>para cima</b>, do preço até o valor pago, como faz quem está no caixa. Somando o que foi dado: ${passos.map(x => reais(x[0])).join(' + ')} = <b>${reais(pg - pr)}</b>. Conferindo: ${reais(pg)} − ${reais(pr)} = ${reais(pg - pr)}.`; }
  go();
};
W.gen.troco = () => { const pr = rnd(3, 199) * 25 + (Math.random() < .5 ? 0 : 0), pg = [500, 1000, 2000, 5000, 10000, 20000].find(v => v > pr) || 20000; const r = pg - pr;
  const op = shuffle([...new Set([r, r + 100, Math.abs(r - 50) || 25, r + 1000])]); return { q: `Comprei algo de <b>${reais(pr)}</b> e paguei com <b>${reais(pg)}</b>. Qual é o troco?`, o: op.map(reais), a: op.indexOf(r), e: `${reais(pg)} − ${reais(pr)} = ${reais(r)}.` }; };
W.gen.trocamoedas = () => { const c = pick([[100, 50, 2], [100, 25, 4], [100, 10, 10], [50, 25, 2], [50, 10, 5], [200, 100, 2], [500, 100, 5], [1000, 500, 2], [1000, 200, 5], [2000, 1000, 2], [5000, 1000, 5], [10000, 5000, 2], [10000, 2000, 5], [20000, 10000, 2]]);
  const op = shuffle([...new Set([c[2], c[2] + 1, c[2] * 2, Math.max(1, c[2] - 1)])]); return { q: `Quantas peças de <b>${reais(c[1])}</b> valem o mesmo que <b>${reais(c[0])}</b>?`, o: op.map(String), a: op.indexOf(c[2]), e: `${c[2]} × ${reais(c[1])} = ${reais(c[0])}.` }; };

// ---------------------------------------------------------------- I12 localização
// Robô na malha: andar para a frente e girar; leve o robô até a estrela e toque em OK. p:{n, ini:[x,y,dir], alvo:[x,y]}
W.robo = function (el, p) {
  const n = p.n || 6, D = [[0, -1], [1, 0], [0, 1], [-1, 0]], NOMED = ['para cima', 'para a direita', 'para baixo', 'para a esquerda'], SETA = ['⬆️', '➡️', '⬇️', '⬅️'];
  let x, y, d, alvo, cmds, trilha;
  H(el, `<div class="fig" id="rf"></div><div class="w-row"><button class="or" data-c="F" style="font-size:20px">Andar 1 ⬆</button><button class="alt" data-c="E">Girar ↺ esquerda</button><button class="alt" data-c="D">Girar ↻ direita</button></div><div class="nota" id="rn"></div><div class="row" style="margin-top:8px"><button class="or" id="rok">OK</button><button class="alt" id="rz">Recomeçar</button><button class="alt" id="rnv">Outra estrela</button></div><div id="rm"></div>`);
  function ini(novo) { [x, y, d] = p.ini || [0, n - 1, 0]; if (novo || !alvo) { do alvo = novo || !p.alvo ? [rnd(0, n - 1), rnd(0, n - 1)] : p.alvo; while (alvo[0] == x && alvo[1] == y); } cmds = []; trilha = [[x, y]]; msg('rm', ''); draw(); }
  function draw() { const s = 52; let g = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) g += `<rect x="${4 + i * s}" y="${4 + j * s}" width="${s}" height="${s}" fill="#fff" stroke="#C9D3E6"/>`;
    g += `<polyline points="${trilha.map(([a, b]) => `${4 + a * s + s / 2},${4 + b * s + s / 2}`).join(' ')}" fill="none" stroke="${OR}" stroke-width="4" stroke-linejoin="round"/>`;
    g += `<text x="${4 + alvo[0] * s + s / 2}" y="${4 + alvo[1] * s + s / 2 + 12}" font-size="32" text-anchor="middle">⭐</text>`;
    g += `<g transform="translate(${4 + x * s + s / 2} ${4 + y * s + s / 2}) rotate(${d * 90})"><circle r="19" fill="${BL}"/><path d="M0 -17 L9 2 L-9 2Z" fill="#fff"/></g>`;
    $('rf').innerHTML = SVG(n * s + 8, n * s + 8, g, 380);
    $('rn').innerHTML = `O robô está virado <b>${NOMED[d]}</b>. Comandos: ${cmds.length ? cmds.join(', ') : '—'}`; }
  el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const c = b.dataset.c;
    if (c == 'F') { const nx = x + D[d][0], ny = y + D[d][1]; if (nx < 0 || ny < 0 || nx >= n || ny >= n) { msg('rm', 'Opa! Ali é a borda. Gire o robô.', 'info'); return; } x = nx; y = ny; trilha.push([x, y]); cmds.push('andar'); }
    else { d = (d + (c == 'D' ? 1 : 3)) % 4; cmds.push(c == 'D' ? 'girar à direita' : 'girar à esquerda'); } msg('rm', ''); draw(); });
  $('rok').onclick = () => msg('rm', x == alvo[0] && y == alvo[1] ? `Chegou! Foram ${cmds.filter(c => c == 'andar').length} passos e ${cmds.filter(c => c != 'andar').length} giros.` : 'O robô ainda não está na estrela.', x == alvo[0] && y == alvo[1] ? 'ok' : 'bad');
  $('rz').onclick = () => ini(); $('rnv').onclick = () => ini(true); ini();
};
// Achar a célula (A1, B3…) ou o ponto (x, y): toque e OK. p:{modo:'celula'|'xy', n}
W.achar = function (el, p) {
  const n = p.n || 6, modo = p.modo || 'xy', L = 'ABCDEFGHIJ'; let alvo, sel = null, ac = 0, tt = 0;
  H(el, `<div class="placar" id="ap">Acertos: 0 de 0</div><div class="big" id="aq"></div><div class="fig" id="af"></div><div class="row" style="margin-top:8px"><button class="or" id="aok">OK</button><button class="alt" id="anv">Outro</button></div><div id="am"></div>`);
  const nome = ([a, b]) => modo == 'xy' ? `(${a}, ${b})` : L[a] + (b + 1);
  function novo() { alvo = modo == 'xy' ? [rnd(0, n), rnd(0, n)] : [rnd(0, n - 1), rnd(0, n - 1)]; sel = null; $('aq').innerHTML = modo == 'xy' ? `Toque no ponto <span class="r">${nome(alvo)}</span>` : `Toque na célula <span class="r">${nome(alvo)}</span>`; $('aok').disabled = false; msg('am', ''); draw(); }
  function draw() { const s = 50; let g = '';
    if (modo == 'xy') { const x0 = 34, y0 = 12 + n * s, X = a => x0 + a * s, Y = b => y0 - b * s;
      for (let i = 0; i <= n; i++) g += `<line x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(n)}" stroke="#C9D3E6"/><line x1="${X(0)}" y1="${Y(i)}" x2="${X(n)}" y2="${Y(i)}" stroke="#C9D3E6"/>` + T(X(i), Y(0) + 22, i, { fs: 15 }) + (i ? T(X(0) - 14, Y(i) + 5, i, { fs: 15 }) : '');
      g += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(n) + 12}" y2="${Y(0)}" stroke="${NV}" stroke-width="3"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(n) - 12}" stroke="${NV}" stroke-width="3"/>`;
      for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) { const on = sel && sel[0] == i && sel[1] == j; g += `<circle cx="${X(i)}" cy="${Y(j)}" r="${on ? 11 : 15}" fill="${on ? OR : 'transparent'}" data-p="${i},${j}" style="cursor:pointer"/>`; }
      $('af').innerHTML = SVG(X(n) + 26, Y(0) + 32, g, 400); }
    else { const x0 = 30, y0 = 30;
      for (let i = 0; i < n; i++) g += T(x0 + i * s + s / 2, 20, L[i], { fs: 16, c: BL }) + T(16, y0 + i * s + s / 2 + 6, i + 1, { fs: 16, c: OR });
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const on = sel && sel[0] == i && sel[1] == j; g += `<rect x="${x0 + i * s}" y="${y0 + j * s}" width="${s}" height="${s}" fill="${on ? '#FFF1E4' : '#fff'}" stroke="#9AA8C7" data-p="${i},${j}" style="cursor:pointer"/>`; }
      $('af').innerHTML = SVG(x0 + n * s + 6, y0 + n * s + 6, g, 400); }
    el.querySelectorAll('[data-p]').forEach(c => c.onclick = () => { if ($('aok').disabled) return; sel = c.dataset.p.split(',').map(Number); draw(); }); }
  $('aok').onclick = () => { if (!sel) { msg('am', 'Toque num ' + (modo == 'xy' ? 'ponto' : 'quadradinho') + ' e depois em OK.', 'info'); return; } $('aok').disabled = true; tt++; const ok = sel[0] == alvo[0] && sel[1] == alvo[1]; if (ok) ac++; $('ap').textContent = `Acertos: ${ac} de ${tt}`;
    msg('am', ok ? 'Certo!' : `Você tocou em ${nome(sel)}. ` + (modo == 'xy' ? `Em ${nome(alvo)}: ande ${alvo[0]} para a direita e ${alvo[1]} para cima.` : `A letra diz a coluna e o número diz a linha.`), ok ? 'ok' : 'bad'); };
  $('anv').onclick = novo; novo();
};
W.gen.lado = () => { const B = shuffle(['🐶', '🐱', '🐰', '🐸', '🐵', '🐼', '🦊']).slice(0, 5), i = rnd(1, 3), dir = rnd(0, 1); const r = dir ? B[i + 1] : B[i - 1];
  return { q: `Na fileira <span style="font-size:26px">${B.join(' ')}</span>, quem está logo à <b>${dir ? 'direita' : 'esquerda'}</b> do <span style="font-size:26px">${B[i]}</span>? (Olhando a fileira como ela está na tela.)`, o: B.filter((_, k) => k != i).map(x => `<span style="font-size:24px">${x}</span>`), a: B.filter((_, k) => k != i).indexOf(r), e: `Olhando a tela, à ${dir ? 'direita' : 'esquerda'} do ${B[i]} está o ${r}.` }; };
W.gen.retas = () => { const t = rnd(0, 2), a = rnd(0, 170) * Math.PI / 180; const L = (cx, cy, ang, c) => `<line x1="${cx - 110 * Math.cos(ang)}" y1="${cy - 110 * Math.sin(ang)}" x2="${cx + 110 * Math.cos(ang)}" y2="${cy + 110 * Math.sin(ang)}" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`;
  let g; if (t == 0) { const dx = 40 * Math.sin(a), dy = -40 * Math.cos(a); g = L(150 - dx, 90 - dy, a, BL) + L(150 + dx, 90 + dy, a, OR); }
  else if (t == 1) g = L(150, 90, a, BL) + L(150, 90, a + Math.PI / 2, OR) + `<rect x="150" y="90" width="16" height="16" fill="none" stroke="${NV}" stroke-width="2" transform="rotate(${a * 180 / Math.PI} 150 90)"/>`;
  else { const b = a + (rnd(25, 65) * Math.PI / 180) * pick([1, -1]); g = L(150, 90, a, BL) + L(150, 90, b, OR); }
  const o = ['paralelas', 'perpendiculares', 'concorrentes (se cruzam, sem canto reto)'];
  return { q: 'As duas linhas são:', fig: SVG(300, 180, g, 300), o, a: t, e: ['Paralelas: nunca se encontram, mantêm a mesma distância.', 'Perpendiculares: se cruzam formando um canto reto (o quadradinho).', 'Se cruzam, mas sem formar canto reto.'][t] }; };

// ---------------------------------------------------------------- I13 sólidos geométricos
function MIX(c, f) { let r = parseInt(c.slice(1, 3), 16), g = parseInt(c.slice(3, 5), 16), b = parseInt(c.slice(5, 7), 16);
  [r, g, b] = [r, g, b].map(v => f >= 0 ? Math.round(v + (255 - v) * f) : Math.round(v * (1 + f))); return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join(''); }
function _prisma(n, r, h, a0) { a0 = a0 === undefined ? Math.PI / 2 : a0; const P = [...Array(n)].map((_, k) => [r * Math.cos(a0 + 2 * Math.PI * k / n), r * Math.sin(a0 + 2 * Math.PI * k / n)]);
  const V = P.map(([x, y]) => [x, y, -h / 2]).concat(P.map(([x, y]) => [x, y, h / 2]));
  const F = [[...Array(n).keys()], [...Array(n).keys()].map(k => k + n)].concat([...Array(n).keys()].map(k => [k, (k + 1) % n, n + (k + 1) % n, n + k])); return [V, F]; }
function _piram(n, r, h, a0) { a0 = a0 === undefined ? Math.PI / 2 : a0; const V = [...Array(n)].map((_, k) => [r * Math.cos(a0 + 2 * Math.PI * k / n), r * Math.sin(a0 + 2 * Math.PI * k / n), -h / 2]).concat([[0, 0, h / 2]]);
  return [V, [[...Array(n).keys()]].concat([...Array(n).keys()].map(k => [k, (k + 1) % n, n]))]; }
const POLI = { cubo: () => _prisma(4, Math.SQRT2, 2, Math.PI / 4), bloco: () => { const [V, F] = _prisma(4, 1, 1.4, Math.PI / 4); return [V.map(([x, y, z]) => [x * 2.1, y * 1.3, z]), F]; },
  prisma3: () => _prisma(3, 1.1, 2.2), prisma5: () => _prisma(5, 1.15, 1.8), prisma6: () => _prisma(6, 1.1, 2.0),
  piramide3: () => _piram(3, 1.3, 1.9), piramide4: () => _piram(4, 1.45, 1.9, Math.PI / 4), piramide5: () => _piram(5, 1.3, 1.9), piramide6: () => _piram(6, 1.3, 1.9) };
const FVA = { cubo: [6, 8, 12], bloco: [6, 8, 12], prisma3: [5, 6, 9], prisma5: [7, 10, 15], prisma6: [8, 12, 18], piramide3: [4, 4, 6], piramide4: [5, 5, 8], piramide5: [6, 6, 10], piramide6: [7, 7, 12] };
const NOMESOL = { cubo: 'cubo', bloco: 'bloco retangular', prisma3: 'prisma de base triangular', prisma5: 'prisma de base pentagonal', prisma6: 'prisma de base hexagonal',
  piramide3: 'pirâmide de base triangular', piramide4: 'pirâmide de base quadrada', piramide5: 'pirâmide de base pentagonal', piramide6: 'pirâmide de base hexagonal', cilindro: 'cilindro', cone: 'cone', esfera: 'esfera' };
const AZS = { prisma3: 45, piramide3: 45, prisma5: -10, piramide5: -10, prisma6: -20, piramide6: -20, piramide4: -25 };
const PAL6 = [BL, OR, GR, PK, PU, TL, YE, RD];
// desenho em perspectiva; o: {az, el, marca: 'v'|'a'|'f', cor, w}
function SOLSVG(s, o) {
  o = o || {}; const cor = o.cor || BL, w = o.w || 300;
  if (s == 'cilindro' || s == 'cone' || s == 'esfera') return REDONDO(s, cor, w);
  const [V, F] = POLI[s](); const az = (o.az === undefined ? (AZS[s] === undefined ? -32 : AZS[s]) : o.az) * Math.PI / 180, el = (o.el === undefined ? 24 : o.el) * Math.PI / 180;
  const ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el);
  const P = V.map(([x, y, z]) => { const x1 = x * ca - y * sa, y1 = x * sa + y * ca; return [x1, y1 * ce - z * se, y1 * se + z * ce]; });
  const m = [0, 1, 2].map(k => P.reduce((a, p) => a + p[k], 0) / P.length);
  const nrm = f => { let n = [0, 0, 0]; f.forEach((i, j) => { const a = P[i], b = P[f[(j + 1) % f.length]]; n[0] += (a[1] - b[1]) * (a[2] + b[2]); n[1] += (a[2] - b[2]) * (a[0] + b[0]); n[2] += (a[0] - b[0]) * (a[1] + b[1]); });
    const c = [0, 1, 2].map(k => f.reduce((a, i) => a + P[i][k], 0) / f.length); if ((c[0] - m[0]) * n[0] + (c[1] - m[1]) * n[1] + (c[2] - m[2]) * n[2] < 0) n = n.map(v => -v); const L = Math.hypot(...n) || 1; return n.map(v => v / L); };
  const S = 40, X = p => 100 + (p[0] - m[0]) * S, Y = p => 80 - (p[2] - m[2]) * S;
  const front = F.map(f => nrm(f)[1] < 0); const ar = {};
  F.forEach((f, fi) => f.forEach((i, j) => { const e = [i, f[(j + 1) % f.length]].sort((a, b) => a - b).join(','); (ar[e] = ar[e] || []).push(fi); }));
  let g = '';
  for (const e in ar) if (!ar[e].some(k => front[k])) { const [a, b] = e.split(',').map(i => P[+i]); g += `<line x1="${X(a)}" y1="${Y(a)}" x2="${X(b)}" y2="${Y(b)}" stroke="${o.marca == 'a' ? OR : '#8A97B8'}" stroke-width="${o.marca == 'a' ? 3 : 1.5}" stroke-dasharray="5 4"/>`; }
  F.forEach((f, fi) => { if (o.marca == 'f' && !front[fi]) { g += `<polygon points="${f.map(i => X(P[i]) + ',' + Y(P[i])).join(' ')}" fill="${MIX(PAL6[fi % 8], .5)}" fill-opacity=".35" stroke="none"/>`; } });
  F.forEach((f, fi) => { if (!front[fi]) return; const n = nrm(f), luz = -.35 * n[1] + .55 * n[2] - .3 * n[0];
    const fill = o.marca == 'f' ? MIX(PAL6[fi % 8], .45) : MIX(cor, luz > 0 ? .55 + .35 * luz : .5 + .4 * luz);
    g += `<polygon points="${f.map(i => X(P[i]) + ',' + Y(P[i])).join(' ')}" fill="${fill}" fill-opacity="${o.marca == 'f' ? .8 : .92}" stroke="${NV}" stroke-width="2" stroke-linejoin="round"/>`; });
  if (o.marca == 'a') for (const e in ar) if (ar[e].some(k => front[k])) { const [a, b] = e.split(',').map(i => P[+i]); g += `<line x1="${X(a)}" y1="${Y(a)}" x2="${X(b)}" y2="${Y(b)}" stroke="${OR}" stroke-width="4" stroke-linecap="round"/>`; }
  if (o.marca == 'v') P.forEach((p, i) => { const vis = F.some((f, fi) => front[fi] && f.includes(i)); g += `<circle cx="${X(p)}" cy="${Y(p)}" r="6" fill="${vis ? OR : '#fff'}" stroke="${OR}" stroke-width="2.5"/>`; });
  const xs = P.map(X), ys = P.map(Y), x0 = Math.min(...xs) - 10, y0 = Math.min(...ys) - 10, W_ = Math.max(...xs) - x0 + 10, H_ = Math.max(...ys) - y0 + 10;
  return `<svg viewBox="${x0} ${y0} ${W_} ${H_}" width="${w}" style="max-width:100%">${g}</svg>`;
}
function REDONDO(s, cor, w) {
  const c1 = MIX(cor, .55), c2 = MIX(cor, .25), c3 = MIX(cor, .75), id = uid('gr');
  const d = `<defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${c2}"/><stop offset=".45" stop-color="${c3}"/><stop offset="1" stop-color="${c2}"/></linearGradient><radialGradient id="${id}r" cx=".35" cy=".32" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${c3}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs>`;
  let g, vb;
  if (s == 'cilindro') { g = `<path d="M50 30 V130 A50 14 0 0 0 150 130 V30" fill="url(#${id})" stroke="${NV}" stroke-width="2"/><path d="M50 130 A50 14 0 0 1 150 130" fill="none" stroke="#8A97B8" stroke-width="1.5" stroke-dasharray="5 4"/><ellipse cx="100" cy="30" rx="50" ry="14" fill="${c1}" stroke="${NV}" stroke-width="2"/>`; vb = '40 8 120 146'; }
  else if (s == 'cone') { g = `<path d="M100 18 L50 130 A50 14 0 0 0 150 130 Z" fill="url(#${id})" stroke="${NV}" stroke-width="2" stroke-linejoin="round"/><path d="M50 130 A50 14 0 0 1 150 130" fill="none" stroke="#8A97B8" stroke-width="1.5" stroke-dasharray="5 4"/>`; vb = '40 10 120 144'; }
  else { g = `<circle cx="100" cy="80" r="56" fill="url(#${id}r)" stroke="${NV}" stroke-width="2"/><path d="M44 80 A56 15 0 0 0 156 80" fill="none" stroke="${NV}" stroke-width="1.2" opacity=".5"/><path d="M44 80 A56 15 0 0 1 156 80" fill="none" stroke="#8A97B8" stroke-width="1.2" stroke-dasharray="5 4"/>`; vb = '38 18 124 124'; }
  return `<svg viewBox="${vb}" width="${Math.min(w, 220)}" style="max-width:100%">${d}${g}</svg>`;
}
// planificações (mesmas coordenadas de figs2.NETS) e como dobrar: [pai, ponto A, ponto B da dobra, ângulo]
const NETF = {
  cubo: { f: [[[0, 0], [1, 0], [1, 1], [0, 1]], [[0, -1], [1, -1], [1, 0], [0, 0]], [[0, 1], [1, 1], [1, 2], [0, 2]], [[0, 2], [1, 2], [1, 3], [0, 3]], [[-1, 0], [0, 0], [0, 1], [-1, 1]], [[1, 0], [2, 0], [2, 1], [1, 1]]],
    t: [null, [0, [0, 0], [1, 0], 90], [0, [0, 1], [1, 1], 90], [2, [0, 2], [1, 2], 90], [0, [0, 0], [0, 1], 90], [0, [1, 0], [1, 1], 90]] },
  bloco: { f: [[[0, 0], [2, 0], [2, 1.4], [0, 1.4]], [[0, -1], [2, -1], [2, 0], [0, 0]], [[0, 1.4], [2, 1.4], [2, 2.4], [0, 2.4]], [[0, 2.4], [2, 2.4], [2, 3.8], [0, 3.8]], [[-1, 0], [0, 0], [0, 1.4], [-1, 1.4]], [[2, 0], [3, 0], [3, 1.4], [2, 1.4]]],
    t: [null, [0, [0, 0], [2, 0], 90], [0, [0, 1.4], [2, 1.4], 90], [2, [0, 2.4], [2, 2.4], 90], [0, [0, 0], [0, 1.4], 90], [0, [2, 0], [2, 1.4], 90]] },
  piramide4: { f: [[[0, 0], [1, 0], [1, 1], [0, 1]], [[0, 0], [1, 0], [.5, -.866]], [[1, 0], [1, 1], [1.866, .5]], [[1, 1], [0, 1], [.5, 1.866]], [[0, 1], [0, 0], [-.866, .5]]],
    t: [null, [0, [0, 0], [1, 0], 125.26], [0, [1, 0], [1, 1], 125.26], [0, [1, 1], [0, 1], 125.26], [0, [0, 1], [0, 0], 125.26]] },
  piramide3: { f: [[[0, 0], [1, 0], [.5, .866]], [[0, 0], [1, 0], [.5, -.866]], [[1, 0], [.5, .866], [1.5, .866]], [[.5, .866], [0, 0], [-.5, .866]]],
    t: [null, [0, [0, 0], [1, 0], 109.47], [0, [1, 0], [.5, .866], 109.47], [0, [.5, .866], [0, 0], 109.47]] },
  prisma3: { f: [[[0, 0], [1, 0], [1, 1.6], [0, 1.6]], [[1, 0], [2, 0], [2, 1.6], [1, 1.6]], [[2, 0], [3, 0], [3, 1.6], [2, 1.6]], [[0, 1.6], [1, 1.6], [.5, 2.466]], [[0, 0], [1, 0], [.5, -.866]]],
    t: [null, [0, [1, 0], [1, 1.6], 120], [1, [2, 0], [2, 1.6], 120], [0, [0, 1.6], [1, 1.6], 90], [0, [0, 0], [1, 0], 90]] },
  cubo_b: { f: [[[0, 0], [1, 0], [1, 1], [0, 1]], [[1, 0], [2, 0], [2, 1], [1, 1]], [[2, 0], [3, 0], [3, 1], [2, 1]], [[3, 0], [4, 0], [4, 1], [3, 1]], [[1, 1], [2, 1], [2, 2], [1, 2]], [[2, -1], [3, -1], [3, 0], [2, 0]]],
    t: [[1, [1, 0], [1, 1], 90], null, [1, [2, 0], [2, 1], 90], [2, [3, 0], [3, 1], 90], [1, [1, 1], [2, 1], 90], [2, [2, 0], [3, 0], 90]] },
  cubo_x1: { f: [[[0, 0], [1, 0], [1, 1], [0, 1]], [[1, 0], [2, 0], [2, 1], [1, 1]], [[2, 0], [3, 0], [3, 1], [2, 1]], [[3, 0], [4, 0], [4, 1], [3, 1]], [[4, 0], [5, 0], [5, 1], [4, 1]], [[1, 1], [2, 1], [2, 2], [1, 2]]],
    t: [null, [0, [1, 0], [1, 1], 90], [1, [2, 0], [2, 1], 90], [2, [3, 0], [3, 1], 90], [3, [4, 0], [4, 1], 90], [1, [1, 1], [2, 1], 90]] },
  cubo_x2: { f: [[[0, 0], [1, 0], [1, 1], [0, 1]], [[1, 0], [2, 0], [2, 1], [1, 1]], [[0, 1], [1, 1], [1, 2], [0, 2]], [[1, 1], [2, 1], [2, 2], [1, 2]], [[2, 0], [3, 0], [3, 1], [2, 1]], [[3, 0], [4, 0], [4, 1], [3, 1]]],
    t: [[1, [1, 0], [1, 1], 90], null, [0, [0, 1], [1, 1], 90], [1, [1, 1], [2, 1], 90], [1, [2, 0], [2, 1], 90], [4, [3, 0], [3, 1], 90]] },
};
// rotação de p (3D) em torno do eixo que passa por A e B (no plano da folha), ângulo em graus, para o lado de "cima"
function _rotH(p, A, B, ang, cen) {
  let ax = [B[0] - A[0], B[1] - A[1], 0]; const L = Math.hypot(ax[0], ax[1]); ax = [ax[0] / L, ax[1] / L, 0];
  if (ax[0] * (cen[1] - A[1]) - ax[1] * (cen[0] - A[0]) < 0) ax = ax.map(v => -v);
  const th = ang * Math.PI / 180, c = Math.cos(th), s = Math.sin(th), v = [p[0] - A[0], p[1] - A[1], p[2]];
  const d = ax[0] * v[0] + ax[1] * v[1], cr = [ax[1] * v[2], -ax[0] * v[2], ax[0] * v[1] - ax[1] * v[0]];
  return [A[0] + v[0] * c + cr[0] * s + ax[0] * d * (1 - c), A[1] + v[1] * c + cr[1] * s + ax[1] * d * (1 - c), v[2] * c + cr[2] * s];
}
function DOBRA(s, k) { // pontos 3D de cada face com a dobra k (0 a 1)
  const N = NETF[s]; const pos = (fi, p) => { const t = N.t[fi]; if (!t) return p; const f = N.f[fi], cen = [f.reduce((a, q) => a + q[0], 0) / f.length, f.reduce((a, q) => a + q[1], 0) / f.length]; return pos(t[0], _rotH(p, t[1], t[2], t[3] * k, cen)); };
  return N.f.map((f, fi) => f.map(q => pos(fi, [q[0], q[1], 0])));
}
function NETSVG(s, o) {
  o = o || {}; const w = o.w || 260;
  if (s == 'cilindro') return `<svg viewBox="-6 -27 144 158" width="${w * .6}" style="max-width:100%"><rect x="0" y="22" width="132" height="60" fill="${MIX(BL, .6)}" stroke="${NV}" stroke-width="2"/><circle cx="66" cy="0" r="21" fill="${MIX(BL, .35)}" stroke="${NV}" stroke-width="2"/><circle cx="66" cy="104" r="21" fill="${MIX(BL, .35)}" stroke="${NV}" stroke-width="2"/></svg>`;
  if (s == 'cone') { const R = 80, a = 2 * Math.PI * .35, x = R * Math.sin(a / 2), y = R * Math.cos(a / 2); return `<svg viewBox="${-x - 4} -6 ${2 * x + 8} ${R + 68}" width="${w * .6}" style="max-width:100%"><path d="M0 0 L${-x} ${y} A${R} ${R} 0 0 0 ${x} ${y} Z" fill="${MIX(BL, .6)}" stroke="${NV}" stroke-width="2"/><circle cx="0" cy="${R + 28}" r="28" fill="${MIX(BL, .35)}" stroke="${NV}" stroke-width="2"/></svg>`; }
  const F = NETF[s].f, xs = F.flat().map(p => p[0]), ys = F.flat().map(p => p[1]), mx = Math.min(...xs), My = Math.max(...ys), S = 40;
  const g = F.map((f, k) => `<polygon points="${f.map(([x, y]) => ((x - mx) * S) + ',' + ((My - y) * S)).join(' ')}" fill="${o.cores ? MIX(PAL6[k], .5) : MIX(BL, k ? .65 : .4)}" stroke="${NV}" stroke-width="2" stroke-linejoin="round"/>`).join('');
  const Wd = (Math.max(...xs) - mx) * S, Hd = (My - Math.min(...ys)) * S;
  return `<svg viewBox="-4 -4 ${Wd + 8} ${Hd + 8}" width="${Math.min(w, Wd * 1.3)}" style="max-width:100%">${g}</svg>`;
}
// Girar o sólido e contar faces, vértices e arestas. p: {s, lista?: [..]}
W.solido = function (el, p) {
  let s = p.s || 'cubo', az = AZS[s] === undefined ? -32 : AZS[s], elv = 24, marca = '';
  const lista = p.lista || [s];
  H(el, `${lista.length > 1 ? '<div class="chips" id="sl" style="justify-content:center"></div>' : ''}<div class="fig" id="sf" style="touch-action:none;cursor:grab"></div>
  <div class="row"><button class="alt" id="sa">⟲ Girar</button><button class="alt" id="sb">⟳ Girar</button><button class="alt" id="su">⤒ De cima</button><button class="alt" id="sd">⤓ De lado</button></div>
  <div class="row" id="sm"></div><div id="sx" class="info" style="margin-top:8px"></div>`);
  const pol = () => !!POLI[s];
  function draw() {
    $('sf').innerHTML = SOLSVG(s, { az, el: elv, marca, w: 300 });
    if (lista.length > 1) { $('sl').innerHTML = lista.map(x => `<button data-s="${x}" class="${x == s ? 'on' : ''}">${NOMESOL[x]}</button>`).join(''); $('sl').querySelectorAll('button').forEach(b => b.onclick = () => { s = b.dataset.s; az = AZS[s] === undefined ? -32 : AZS[s]; marca = ''; draw(); }); }
    $('sm').innerHTML = pol() ? [['f', 'Faces'], ['v', 'Vértices'], ['a', 'Arestas']].map(([k, t]) => `<button class="${marca == k ? 'or' : 'alt'}" data-k="${k}">${t}</button>`).join('') : '';
    $('sm').querySelectorAll('button').forEach(b => b.onclick = () => { marca = marca == b.dataset.k ? '' : b.dataset.k; draw(); });
    const n = FVA[s]; let t = `<b>${NOMESOL[s][0].toUpperCase() + NOMESOL[s].slice(1)}</b>. `;
    if (!pol()) t += s == 'esfera' ? 'Só tem superfície arredondada: rola para todos os lados.' : (s == 'cilindro' ? 'Duas bases planas (círculos) e uma superfície arredondada: rola deitado.' : 'Uma base plana (círculo), uma ponta e uma superfície arredondada: rola em roda.');
    else if (marca == 'f') t += `Tem <b>${n[0]} faces</b> (as de trás aparecem clarinhas).`;
    else if (marca == 'v') t += `Tem <b>${n[1]} vértices</b> (as bolinhas brancas ficam atrás).`;
    else if (marca == 'a') t += `Tem <b>${n[2]} arestas</b> (as tracejadas ficam atrás).`;
    else t += 'Toque em Faces, Vértices ou Arestas para contar.';
    $('sx').innerHTML = t;
  }
  $('sa').onclick = () => { az -= 20; draw(); }; $('sb').onclick = () => { az += 20; draw(); };
  $('su').onclick = () => { elv = Math.min(80, elv + 20); draw(); }; $('sd').onclick = () => { elv = Math.max(4, elv - 20); draw(); };
  let drag = null; const f = $('sf');
  f.onpointerdown = e => { drag = [e.clientX, e.clientY, az, elv]; f.setPointerCapture(e.pointerId); };
  f.onpointermove = e => { if (!drag) return; az = drag[2] + (e.clientX - drag[0]) * .6; elv = Math.max(-10, Math.min(85, drag[3] + (e.clientY - drag[1]) * .4)); draw(); };
  f.onpointerup = () => drag = null;
  draw();
};
// Dobrar a planificação até virar o sólido. p: {s, lista?}
W.dobrar = function (el, p) {
  let s = p.s || 'cubo', k = 0, az = -30, elv = 35, anim = null;
  const lista = p.lista || [s];
  H(el, `${lista.length > 1 ? '<div class="chips" id="dl" style="justify-content:center"></div>' : ''}<div class="fig" id="df" style="touch-action:none;cursor:grab"></div>
  <div class="ctl" style="justify-content:center"><b>Aberta</b><input type="range" id="dk" min="0" max="100" value="0" style="width:55%"><b>Fechada</b></div>
  <div class="row"><button class="or" id="dp">▶ Dobrar</button><button class="alt" id="da">⟲ Girar</button><button class="alt" id="db">⟳ Girar</button></div><div id="dx" class="info" style="margin-top:8px"></div>`);
  function draw() {
    const Fs = DOBRA(s, k), all = Fs.flat(), m = [0, 1, 2].map(i => all.reduce((a, q) => a + q[i], 0) / all.length);
    const a = az * Math.PI / 180, e = elv * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e);
    const R = q => { const x = q[0] - m[0], y = q[1] - m[1], z = q[2] - m[2], x1 = x * ca - y * sa, y1 = x * sa + y * ca; return [x1, y1 * ce - z * se, y1 * se + z * ce]; };
    const F0 = NETF[s].f.flat(), ext = Math.max(Math.max(...F0.map(q => q[0])) - Math.min(...F0.map(q => q[0])), Math.max(...F0.map(q => q[1])) - Math.min(...F0.map(q => q[1])));
    const S = 270 / ext * (1 + .5 * k), faces = Fs.map((f, i) => ({ i, P: f.map(R) })).map(o => ({ ...o, d: o.P.reduce((a, q) => a + q[1], 0) / o.P.length })).sort((a, b) => b.d - a.d);
    const g = faces.map(o => `<polygon points="${o.P.map(q => (q[0] * S) + ',' + (-q[2] * S)).join(' ')}" fill="${MIX(PAL6[o.i], .45)}" fill-opacity=".88" stroke="${NV}" stroke-width="2" stroke-linejoin="round"/>`).join('');
    $('df').innerHTML = `<svg viewBox="-170 -150 340 300" width="340" style="max-width:100%">${g}</svg>`;
    if (lista.length > 1) { $('dl').innerHTML = lista.map(x => `<button data-s="${x}" class="${x == s ? 'on' : ''}">${x.startsWith('cubo_') ? 'outra de 6 quadrados' : NOMESOL[x]}</button>`).join(''); $('dl').querySelectorAll('button').forEach(b => b.onclick = () => { s = b.dataset.s; k = 0; $('dk').value = 0; stop(); draw(); }); }
    const fecha = !['cubo_x1', 'cubo_x2'].includes(s);
    $('dx').innerHTML = k < .02 ? 'Esta é a <b>planificação</b>: o sólido aberto e esticado na mesa. Arraste a barra ou toque em Dobrar.' : (k > .98 ? (fecha ? `Fechou! Virou: <b>${NOMESOL[s == 'cubo_b' ? 'cubo' : s]}</b>. Cada cor é uma face.` : 'Não fechou: duas faces ficaram uma em cima da outra e sobrou um buraco. Nem toda figura de 6 quadrados vira cubo!') : 'Dobrando nas linhas...');
  }
  function stop() { if (anim) { clearInterval(anim); anim = null; $('dp').textContent = '▶ Dobrar'; } }
  $('dk').oninput = () => { k = $('dk').value / 100; stop(); draw(); };
  $('dp').onclick = () => { if (anim) { stop(); return; } const dir = k > .98 ? -1 : 1; $('dp').textContent = '⏸ Parar'; anim = setInterval(() => { k = Math.max(0, Math.min(1, k + dir * .025)); $('dk').value = Math.round(k * 100); draw(); if (k <= 0 || k >= 1) { stop(); $('dp').textContent = k >= 1 ? '◀ Abrir' : '▶ Dobrar'; } }, 40); };
  $('da').onclick = () => { az -= 25; draw(); }; $('db').onclick = () => { az += 25; draw(); };
  let drag = null; const f = $('df');
  f.onpointerdown = e => { drag = [e.clientX, e.clientY, az, elv]; f.setPointerCapture(e.pointerId); };
  f.onpointermove = e => { if (!drag) return; az = drag[2] + (e.clientX - drag[0]) * .6; elv = Math.max(5, Math.min(89, drag[3] + (e.clientY - drag[1]) * .4)); draw(); };
  f.onpointerup = () => drag = null;
  draw();
};
const OBJSOL = [['🎲', 'dado', 'cubo'], ['🧊', 'cubo de gelo', 'cubo'], ['📦', 'caixa de sapato', 'bloco'], ['🧱', 'tijolo', 'bloco'], ['📱', 'celular', 'bloco'], ['🥫', 'lata de milho', 'cilindro'], ['🔋', 'pilha', 'cilindro'], ['🪵', 'tora de madeira', 'cilindro'],
  ['🍦', 'casquinha de sorvete', 'cone'], ['🥳', 'chapéu de festa', 'cone'], ['⚽', 'bola', 'esfera'], ['🍊', 'laranja', 'esfera'], ['🌍', 'globo', 'esfera'], ['⛺', 'barraca', 'prisma3'], ['🔺', 'pirâmide do Egito', 'piramide4'], ['🧻', 'rolo de papel-toalha', 'cilindro']];
W.gen.objsol = () => { const [e, n, s] = pick(OBJSOL); const nomes = ['cubo', 'bloco', 'cilindro', 'cone', 'esfera', 'piramide4', 'prisma3'];
  const o = shuffle([s, ...shuffle(nomes.filter(x => x != s)).slice(0, 3)]);
  return { q: `<span style="font-size:52px">${e}</span><br>Com que sólido se parece ${['a', 'o'][/^(dado|cubo|tijolo|celular|globo|chapéu)/.test(n) ? 1 : 0]} <b>${n}</b>?`, o: o.map(x => NOMESOL[x]), a: o.indexOf(s), e: `${n[0].toUpperCase() + n.slice(1)} lembra ${['esfera', 'pirâmide'].some(w => NOMESOL[s].startsWith(w)) ? 'uma' : 'um'} ${NOMESOL[s]}.` }; };
W.gen.rola = () => { const [e, n, s] = pick(OBJSOL); const r = s == 'esfera' ? 0 : (s == 'cilindro' || s == 'cone' ? 1 : 2);
  return { q: `<span style="font-size:52px">${e}</span><br>${n[0].toUpperCase() + n.slice(1)}:`, o: ['rola para todo lado', 'rola de um jeito só', 'não rola'], a: r, e: ['Lembra uma esfera: toda arredondada, rola para todo lado.', 'Tem parte arredondada e parte plana: deitado rola, em pé fica parado.', 'Só tem faces planas: escorrega, mas não rola.'][r] }; };
W.gen.fva = () => { const s = pick(Object.keys(FVA)), k = rnd(0, 2), r = FVA[s][k]; const o = shuffle([...new Set([r, r + 1, r - 1, r + 2, r - 2].filter(x => x > 2))].slice(0, 4));
  return { q: `Quantas <b>${['faces', 'vértices', 'arestas'][k]}</b> tem ${s.startsWith('piramide') ? 'esta' : 'este'} ${NOMESOL[s]}?`, fig: SOLSVG(s, { w: 220, marca: ['f', 'v', 'a'][k] }), o: o.map(String), a: o.indexOf(r), e: `${NOMESOL[s][0].toUpperCase() + NOMESOL[s].slice(1)}: ${FVA[s][0]} faces, ${FVA[s][1]} vértices e ${FVA[s][2]} arestas.` }; };
W.gen.planif = () => { const s = pick(['cubo', 'cubo_b', 'bloco', 'piramide4', 'piramide3', 'prisma3', 'cilindro', 'cone']); const real = s == 'cubo_b' ? 'cubo' : s;
  const o = shuffle([real, ...shuffle(['cubo', 'bloco', 'piramide4', 'piramide3', 'prisma3', 'cilindro', 'cone'].filter(x => x != real)).slice(0, 3)]);
  return { q: 'Esta planificação monta qual sólido?', fig: NETSVG(s, { w: 240 }), o: o.map(x => NOMESOL[x]), a: o.indexOf(real), e: { cubo: '6 quadrados: cubo.', bloco: '6 retângulos, iguais de 2 em 2: bloco retangular.', piramide4: 'Um quadrado e 4 triângulos: pirâmide de base quadrada.', piramide3: '4 triângulos: pirâmide de base triangular.', prisma3: '2 triângulos e 3 retângulos: prisma de base triangular.', cilindro: '2 círculos e um retângulo que enrola: cilindro.', cone: 'Um círculo e um pedaço de círculo que enrola: cone.' }[real] }; };

// ---------------------------------------------------------------- I14 figuras planas
const FORMAS = { quadrado: [[-1, -1], [1, -1], [1, 1], [-1, 1]], retangulo: [[-1.5, -.85], [1.5, -.85], [1.5, .85], [-1.5, .85]], triangulo: [[-1.2, -.9], [1.2, -.9], [0, 1.15]],
  triangulo_ret: [[-1.1, -.9], [1.1, -.9], [-1.1, 1.1]], triangulo_esc: [[-1.4, -.8], [1.2, -.8], [-.4, 1]], trapezio: [[-1.5, -.85], [1.5, -.85], [.75, .85], [-.75, .85]],
  paralelogramo: [[-1.5, -.8], [.9, -.8], [1.5, .8], [-.9, .8]], losango: [[0, -1.2], [.8, 0], [0, 1.2], [-.8, 0]] };
[['pentagono', 5], ['hexagono', 6], ['octogono', 8]].forEach(([n, k]) => FORMAS[n] = [...Array(k)].map((_, i) => { const a = Math.PI / 2 + 2 * Math.PI * i / k + (k == 8 ? Math.PI / k : 0); return [1.15 * Math.cos(a), 1.15 * Math.sin(a)]; }));
const NOMEFORMA = { quadrado: 'quadrado', retangulo: 'retângulo', triangulo: 'triângulo', triangulo_ret: 'triângulo', triangulo_esc: 'triângulo', trapezio: 'trapézio', paralelogramo: 'paralelogramo', losango: 'losango', pentagono: 'pentágono', hexagono: 'hexágono', octogono: 'octógono', circulo: 'círculo' };
const LADOS = { quadrado: 4, retangulo: 4, triangulo: 3, triangulo_ret: 3, triangulo_esc: 3, trapezio: 4, paralelogramo: 4, losango: 4, pentagono: 5, hexagono: 6, octogono: 8 };
function FORMA(tipo, o) {
  o = o || {}; const S = 50 * (o.s || 1), cor = o.cor || BL, w = o.w || 160;
  if (tipo == 'circulo') return `<svg viewBox="-62 -62 124 124" width="${w * .8}"><circle r="${S * 1.1}" fill="${MIX(cor, .55)}" stroke="${NV}" stroke-width="2.5"/></svg>`;
  const a = (o.rot || 0) * Math.PI / 180, sx = o.sx || 1;
  const P = FORMAS[tipo].map(([x, y]) => [x * sx, y]).map(([x, y]) => [S * (x * Math.cos(a) - y * Math.sin(a)), -S * (x * Math.sin(a) + y * Math.cos(a))]);
  let g = `<polygon points="${P.map(p => p.join(',')).join(' ')}" fill="${MIX(cor, .55)}" stroke="${NV}" stroke-width="2.5" stroke-linejoin="round"/>`;
  if (o.vert) g += P.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${OR}"/>`).join('');
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]), x0 = Math.min(...xs) - 8, y0 = Math.min(...ys) - 8, Wd = Math.max(...xs) - x0 + 8, Hd = Math.max(...ys) - y0 + 8;
  return `<svg viewBox="${x0} ${y0} ${Wd} ${Hd}" width="${Math.min(w, Wd * w / 170)}" style="max-width:100%">${g}</svg>`;
}
const _TF = ['quadrado', 'retangulo', 'triangulo', 'trapezio', 'paralelogramo', 'losango', 'pentagono', 'hexagono', 'circulo'];
W.gen.forma = p => { const L = (p && p.lista) || _TF; let tipo = pick(L); if (tipo == 'triangulo') tipo = pick(['triangulo', 'triangulo_ret', 'triangulo_esc']);
  const nome = NOMEFORMA[tipo], amb = { quadrado: ['retângulo', 'losango', 'paralelogramo', 'trapézio'], retângulo: ['paralelogramo', 'trapézio'], losango: ['paralelogramo', 'trapézio'], paralelogramo: ['trapézio'] }[nome] || [];
  const o = shuffle([nome, ...shuffle([...new Set(L.map(x => NOMEFORMA[x]))].filter(x => x != nome && !amb.includes(x))).slice(0, 3)]);
  return { q: 'Qual é o nome desta figura?', fig: FORMA(tipo, { rot: rnd(0, 359), cor: pick([BL, OR, GR, PU, PK, TL]), w: 200 }), o, a: o.indexOf(nome),
    e: { quadrado: '4 lados iguais e 4 cantos retos: quadrado (mesmo girado!).', retangulo: '4 cantos retos, lados iguais de 2 em 2: retângulo.', triangulo: '3 lados: triângulo.', trapezio: '4 lados, só 2 deles paralelos: trapézio.', paralelogramo: '4 lados, paralelos de 2 em 2, sem canto reto: paralelogramo.', losango: '4 lados iguais, sem canto reto: losango.', pentagono: '5 lados: pentágono.', hexagono: '6 lados: hexágono.', circulo: 'Redondo, sem lados nem vértices: círculo.', octogono: '8 lados: octógono.' }[nome == 'triângulo' ? 'triangulo' : tipo] }; };
W.gen.lados = () => { const tipo = pick(Object.keys(LADOS)), n = LADOS[tipo], k = rnd(0, 1); const o = shuffle([...new Set([n, n + 1, n - 1, n + 2])].filter(x => x > 2).slice(0, 4));
  return { q: `Quantos <b>${k ? 'vértices' : 'lados'}</b> tem esta figura?`, fig: FORMA(tipo, { rot: rnd(0, 359), vert: !!k, cor: pick([BL, OR, GR, PU]), w: 200 }), o: o.map(String), a: o.indexOf(n), e: `${NOMEFORMA[tipo][0].toUpperCase() + NOMEFORMA[tipo].slice(1)}: ${n} lados e ${n} vértices. Num polígono, há tantos vértices quanto lados.` }; };
const CARIMBO = { cubo: ['quadrado'], bloco: ['retangulo', 'quadrado'], cilindro: ['circulo'], cone: ['circulo'], prisma3: ['triangulo', 'retangulo'], piramide4: ['quadrado', 'triangulo'], piramide3: ['triangulo'], prisma6: ['hexagono', 'retangulo'] };
W.gen.carimbo = () => { const s = pick(Object.keys(CARIMBO)), certo = pick(CARIMBO[s]); const outros = shuffle(['quadrado', 'retangulo', 'triangulo', 'circulo', 'hexagono', 'pentagono'].filter(x => !CARIMBO[s].includes(x))).slice(0, 3);
  const o = shuffle([certo, ...outros]);
  return { q: `Passando tinta numa face ${s.startsWith('piramide') ? 'desta' : 'deste'} <b>${NOMESOL[s]}</b> e carimbando no papel, que figura pode aparecer?`, fig: SOLSVG(s, { w: 200 }), o: o.map(x => NOMEFORMA[x]), a: o.indexOf(certo), e: `As faces planas ${s.startsWith('piramide') ? 'da' : 'do'} ${NOMESOL[s]} carimbam: ${CARIMBO[s].map(x => NOMEFORMA[x]).join(' e ')}.` }; };
// malha quadriculada com polígonos [[pts, cor]]; pts em quadradinhos, origem embaixo à esquerda
function MALHAQ(cols, rows, polys, cel) { cel = cel || 26; let g = '';
  for (let c = 0; c <= cols; c++) g += `<line x1="${c * cel}" y1="0" x2="${c * cel}" y2="${rows * cel}" stroke="#C9D3E8"/>`;
  for (let r = 0; r <= rows; r++) g += `<line x1="0" y1="${r * cel}" x2="${cols * cel}" y2="${r * cel}" stroke="#C9D3E8"/>`;
  polys.forEach(([pts, cor]) => g += `<polygon points="${pts.map(([x, y]) => (x * cel) + ',' + ((rows - y) * cel)).join(' ')}" fill="${MIX(cor, .5)}" fill-opacity=".85" stroke="${cor}" stroke-width="2.5" stroke-linejoin="round"/>`);
  return `<svg viewBox="-3 -3 ${cols * cel + 6} ${rows * cel + 6}" width="${cols * cel + 6}" style="max-width:100%">${g}</svg>`; }
const CONGR = [[[0, 0], [3, 0], [3, 1], [1, 1], [1, 2], [0, 2]], [[0, 0], [2, 0], [2, 2], [1, 3], [0, 2]], [[0, 0], [3, 0], [1, 2]], [[0, 0], [2, 0], [3, 2], [1, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [0, 2]], [[0, 0], [3, 0], [3, 2], [0, 1]]];
const _norm = P => { const mx = Math.min(...P.map(p => p[0])), my = Math.min(...P.map(p => p[1])); return P.map(([x, y]) => [x - mx, y - my]); };
const _rot90 = P => _norm(P.map(([x, y]) => [-y, x])), _flip = P => _norm(P.map(([x, y]) => [-x, y]));
W.gen.congr = () => { const base = pick(CONGR); let igual = base; for (let i = rnd(1, 3); i > 0; i--) igual = _rot90(igual); if (Math.random() < .3) igual = _flip(igual);
  const maior = _norm(base.map(([x, y]) => [x * 2, y * 2])), esticada = _norm(base.map(([x, y]) => [x + (x > 0 ? 1 : 0), y]));
  const outra = _rot90(pick(CONGR.filter(c => c != base)));
  const ops = shuffle([[igual, 1], [esticada, 0], [outra, 0], [maior, 0]]);
  const box = P => MALHAQ(Math.max(...P.map(p => p[0])) + 1, Math.max(...P.map(p => p[1])) + 1, [[P.map(([x, y]) => [x + .5, y + .5]), OR]], 16);
  return { q: 'Qual figura laranja é <b>congruente</b> (igual em forma e tamanho) à azul? Ela pode estar girada.', fig: MALHAQ(base.reduce((a, p) => Math.max(a, p[0]), 0) + 1, base.reduce((a, p) => Math.max(a, p[1]), 0) + 1, [[base.map(([x, y]) => [x + .5, y + .5]), BL]], 22),
    o: ops.map(([P]) => box(P)), a: ops.findIndex(v => v[1]), e: 'A congruente tem os mesmos lados, do mesmo tamanho: dá para recortar e colocar uma em cima da outra.' }; };
// Desenhar polígonos tocando nos pontos da malha. p: {n}
W.desenha = function (el, p) {
  const n = p.n || 8, cel = 34; let P = [], fechado = false;
  H(el, `<div class="fig" id="dz"></div><div class="row"><button class="alt" id="dv">↶ Voltar</button><button class="alt" id="dl">Limpar</button></div><div id="dm" class="info" style="margin-top:8px"></div>`);
  const ang = (a, b, c) => { const u = [a[0] - b[0], a[1] - b[1]], v = [c[0] - b[0], c[1] - b[1]]; return u[0] * v[0] + u[1] * v[1]; };
  const par = (a, b, c, d) => (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]) == 0;
  const L2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
  function nome() { const k = P.length; if (k < 3) return ''; const nm = { 3: 'triângulo', 4: 'quadrilátero', 5: 'pentágono', 6: 'hexágono', 7: 'heptágono', 8: 'octógono' }[k] || `polígono de ${k} lados`;
    if (k != 4) { if (k == 3) { const r = [0, 1, 2].some(i => ang(P[(i + 2) % 3], P[i], P[(i + 1) % 3]) == 0); return r ? 'triângulo (com um canto reto: triângulo retângulo)' : 'triângulo'; } return nm; }
    const ret = [0, 1, 2, 3].every(i => ang(P[(i + 3) % 4], P[i], P[(i + 1) % 4]) == 0), iguais = [0, 1, 2].every(i => L2(P[i], P[i + 1]) == L2(P[3], P[0]));
    const p1 = par(P[0], P[1], P[3], P[2]), p2 = par(P[1], P[2], P[0], P[3]);
    if (ret && iguais) return 'quadrado'; if (ret) return 'retângulo'; if (iguais) return 'losango'; if (p1 && p2) return 'paralelogramo'; if (p1 || p2) return 'trapézio'; return 'quadrilátero'; }
  function draw() { let g = '';
    for (let r = 0; r <= n; r++) for (let c = 0; c <= n; c++) g += `<circle cx="${c * cel}" cy="${r * cel}" r="12" fill="transparent" data-c="${c}" data-r="${r}" style="cursor:pointer"/><circle cx="${c * cel}" cy="${r * cel}" r="3.5" fill="#9AA8C7" pointer-events="none"/>`;
    if (P.length) g += (fechado ? `<polygon points="${P.map(q => q[0] * cel + ',' + q[1] * cel).join(' ')}" fill="${MIX(BL, .55)}" stroke="${BL}" stroke-width="3" stroke-linejoin="round" pointer-events="none"/>` : `<polyline points="${P.map(q => q[0] * cel + ',' + q[1] * cel).join(' ')}" fill="none" stroke="${BL}" stroke-width="3" pointer-events="none"/>`) + P.map((q, i) => `<circle cx="${q[0] * cel}" cy="${q[1] * cel}" r="${i == 0 && !fechado ? 8 : 6}" fill="${OR}" pointer-events="none"/>`).join('');
    $('dz').innerHTML = `<svg viewBox="-14 -14 ${n * cel + 28} ${n * cel + 28}" width="340" style="max-width:100%;touch-action:manipulation">${g}</svg>`;
    $('dz').querySelectorAll('circle[data-c]').forEach(e => e.onclick = () => { if (fechado) return; const q = [+e.dataset.c, +e.dataset.r];
      if (P.length >= 3 && q[0] == P[0][0] && q[1] == P[0][1]) { fechado = true; } else if (!P.some(z => z[0] == q[0] && z[1] == q[1])) P.push(q); draw(); });
    $('dm').innerHTML = fechado ? `Você desenhou um <b>${nome()}</b>: ${P.length} lados e ${P.length} vértices.` : (P.length < 3 ? 'Toque nos pontos para fazer os vértices. Para fechar, toque de novo no primeiro ponto (o maior).' : `Já são ${P.length} vértices. Toque no primeiro ponto para fechar.`); }
  $('dv').onclick = () => { if (fechado) fechado = false; else P.pop(); draw(); }; $('dl').onclick = () => { P = []; fechado = false; draw(); };
  draw();
};
// dados para o desafio de congruência: {b: pontos da azul, ops: [pontos], a: índice da congruente}
function congrDados() { const base = pick(CONGR); let igual = base; for (let i = rnd(1, 3); i > 0; i--) igual = _rot90(igual); if (Math.random() < .3) igual = _flip(igual);
  const ops = shuffle([[igual, 1], [_norm(base.map(([x, y]) => [x + (x > 0 ? 1 : 0), y])), 0], [_rot90(pick(CONGR.filter(c => c != base))), 0], [_norm(base.map(([x, y]) => [x * 2, y * 2])), 0]]);
  return { b: base, ops: ops.map(v => v[0]), a: ops.findIndex(v => v[1]) }; }
function congrFig(P, cor, cel) { return MALHAQ(Math.max(...P.map(p => p[0])) + 1, Math.max(...P.map(p => p[1])) + 1, [[P.map(([x, y]) => [x + .5, y + .5]), cor]], cel); }

// ---------------------------------------------------------------- I15 ângulos, simetria, ampliação
function ANG(g, o) { o = o || {}; const R = 110, a0 = (o.rot || 0) * Math.PI / 180, a1 = a0 + g * Math.PI / 180, cor = o.cor || BL;
  const P0 = [R * Math.cos(a0), -R * Math.sin(a0)], P1 = [R * Math.cos(a1), -R * Math.sin(a1)];
  let s = '';
  if (Math.abs(g - 90) < .5) { const u = [Math.cos(a0), -Math.sin(a0)], v = [Math.cos(a1), -Math.sin(a1)], k = 20; s += `<polygon points="0,0 ${u[0] * k},${u[1] * k} ${u[0] * k + v[0] * k},${u[1] * k + v[1] * k} ${v[0] * k},${v[1] * k}" fill="${MIX(OR, .5)}" stroke="${OR}" stroke-width="2.5"/>`; }
  else if (g >= 359.5) s += `<circle r="34" fill="${MIX(cor, .5)}" stroke="${cor}" stroke-width="2.5"/>`;
  else if (g > .5) { const r = 34; s += `<path d="M0 0 L${r * Math.cos(a0)} ${-r * Math.sin(a0)} A${r} ${r} 0 ${g > 180 ? 1 : 0} 0 ${r * Math.cos(a1)} ${-r * Math.sin(a1)} Z" fill="${MIX(cor, .5)}" stroke="${cor}" stroke-width="2.5"/>`; }
  s += `<line x2="${P0[0]}" y2="${P0[1]}" stroke="${NV}" stroke-width="4" stroke-linecap="round"/><line x2="${P1[0]}" y2="${P1[1]}" stroke="${o.cor2 || NV}" stroke-width="4" stroke-linecap="round"/>`;
  if (o.esq) s += `<polygon points="0,0 ${R * .62},0 0,${-R * .62}" transform="rotate(${-(o.rot || 0)})" fill="${OR}" fill-opacity=".22" stroke="${OR}" stroke-width="2" stroke-dasharray="6 4"/>`;
  s += `<circle r="5" fill="${NV}"/>`;
  return `<svg viewBox="-125 -125 250 250" width="${o.w || 260}" style="max-width:100%">${s}</svg>`; }
const TIPOANG = g => g < 89.5 ? 'menor que o ângulo reto' : (g < 90.5 ? 'ângulo reto' : (g < 179.5 ? 'maior que o reto, menor que meia volta' : (g < 180.5 ? 'meia volta (ângulo raso)' : (g < 359.5 ? 'mais que meia volta' : 'volta inteira'))));
W.angulo = function (el, p) {
  let g = p.g || 60, esq = false;
  H(el, `<div class="fig" id="af"></div><div class="ctl" style="justify-content:center"><b>Abrir</b><input type="range" id="ar" min="0" max="360" value="${g}" style="width:60%"></div>
  <div class="row"><button class="alt" data-g="90">¼ de volta</button><button class="alt" data-g="180">½ volta</button><button class="alt" data-g="270">¾ de volta</button><button class="alt" data-g="360">1 volta</button></div>
  <div class="row"><button class="or" id="ae">📐 Esquadro</button></div><div id="am" class="info" style="margin-top:8px"></div>`);
  function draw() { $('af').innerHTML = ANG(g, { esq, cor2: OR }); $('am').innerHTML = `Abertura: <b>${TIPOANG(g)}</b>.` + (esq ? ' O canto laranja tracejado é o do esquadro: compare!' : ''); $('ae').textContent = esq ? 'Tirar esquadro' : '📐 Esquadro'; }
  $('ar').oninput = () => { g = +$('ar').value; if (Math.abs(g - 90) < 4) g = 90; if (Math.abs(g - 180) < 4) g = 180; draw(); };
  el.querySelectorAll('button[data-g]').forEach(b => b.onclick = () => { g = +b.dataset.g; $('ar').value = g; draw(); });
  $('ae').onclick = () => { esq = !esq; draw(); }; draw();
};
const SETAS = ['⬆️', '➡️', '⬇️', '⬅️'], DIRS = ['para cima', 'para a direita', 'para baixo', 'para a esquerda'];
W.gen.giro = () => { const d = rnd(0, 3), q = rnd(1, 3), h = rnd(0, 1), f = (d + (h ? q : 4 - q)) % 4; const qs = ['', 'um quarto de volta', 'meia volta', 'três quartos de volta'][q];
  return { q: `A seta aponta <b>${DIRS[d]}</b>. Ela gira <b>${qs}</b> no sentido ${h ? 'dos ponteiros do relógio' : 'contrário ao dos ponteiros do relógio'}. Para onde aponta agora?`, fig: `<div style="font-size:64px;text-align:center">${SETAS[d]} <span style="font-size:40px">${h ? '↻' : '↺'}</span></div>`,
    o: SETAS.map(s => `<span style="font-size:30px">${s}</span>`), a: f, e: `Cada quarto de volta muda a seta para a direção vizinha. ${qs[0].toUpperCase() + qs.slice(1)}: ${SETAS[f]}.` }; };
W.gen.angtipo = () => { const k = rnd(0, 2), g = [rnd(15, 70), 90, rnd(110, 165)][k];
  return { q: 'Este ângulo é:', fig: ANG(g, { rot: rnd(0, 359), w: 220 }), o: ['menor que o reto', 'reto', 'maior que o reto'], a: k, e: ['Mais fechado que o canto do esquadro.', 'Igual ao canto do esquadro: ângulo reto.', 'Mais aberto que o canto do esquadro.'][k] }; };
// malha com quadradinhos pintados: cells {"c,r": cor}
function GRADE(cols, rows, cells, eixo, cel, clic) { cel = cel || 30; let g = '';
  for (const k in cells) { const [c, r] = k.split(',').map(Number); g += `<rect x="${c * cel}" y="${r * cel}" width="${cel}" height="${cel}" fill="${cells[k]}"/>`; }
  for (let c = 0; c <= cols; c++) g += `<line x1="${c * cel}" y1="0" x2="${c * cel}" y2="${rows * cel}" stroke="#B8C3DD"/>`;
  for (let r = 0; r <= rows; r++) g += `<line x1="0" y1="${r * cel}" x2="${cols * cel}" y2="${r * cel}" stroke="#B8C3DD"/>`;
  if (clic) for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) g += `<rect x="${c * cel}" y="${r * cel}" width="${cel}" height="${cel}" fill="transparent" data-k="${c},${r}" style="cursor:pointer"/>`;
  if (eixo) g += eixo[0] == 'v' ? `<line x1="${eixo[1] * cel}" y1="-8" x2="${eixo[1] * cel}" y2="${rows * cel + 8}" stroke="${RD}" stroke-width="3" stroke-dasharray="8 5" pointer-events="none"/>` : `<line x1="-8" y1="${eixo[1] * cel}" x2="${cols * cel + 8}" y2="${eixo[1] * cel}" stroke="${RD}" stroke-width="3" stroke-dasharray="8 5" pointer-events="none"/>`;
  return `<svg viewBox="-10 -10 ${cols * cel + 20} ${rows * cel + 20}" width="${cols * cel + 20}" style="max-width:100%;touch-action:manipulation">${g}</svg>`; }
function simMetade(cols, rows, n) { const half = cols / 2, cs = {}, cor = pick([BL, OR, GR, PU, PK]); let tries = 0;
  const lista = [[half - 1, rnd(0, rows - 1)]]; while (lista.length < n && tries++ < 200) { const [c, r] = pick(lista), d = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]), q = [c + d[0], r + d[1]]; if (q[0] >= 0 && q[0] < half && q[1] >= 0 && q[1] < rows && !lista.some(z => z[0] == q[0] && z[1] == q[1])) lista.push(q); }
  lista.forEach(([c, r]) => cs[c + ',' + r] = cor); return cs; }
const refl = (cs, cols) => { const o = {}; for (const k in cs) { const [c, r] = k.split(',').map(Number); o[(cols - 1 - c) + ',' + r] = cs[k]; } return o; };
// Completar a figura simétrica: toque nos quadradinhos do lado direito. p: {cols, rows, n}
W.espelho = function (el, p) {
  const cols = p.cols || 8, rows = p.rows || 6; let L, sel;
  H(el, '<div class="placar" id="ep">Acertos: 0 de 0</div><div class="fig" id="ef"></div><div class="row"><button class="or" id="eok">OK</button><button class="alt" id="en">Outra figura</button></div><div id="em"></div>');
  let ac = 0, tt = 0, feito = false;
  function draw(mostra) { const cs = Object.assign({}, L); for (const k in sel) cs[k] = sel[k]; if (mostra) { const R = refl(L, cols); for (const k in R) if (!sel[k]) cs[k] = MIX(R[k], .65); }
    $('ef').innerHTML = GRADE(cols, rows, cs, ['v', cols / 2], 34, true);
    $('ef').querySelectorAll('rect[data-k]').forEach(e => e.onclick = () => { if (feito) return; const k = e.dataset.k, c = +k.split(',')[0]; if (c < cols / 2) return; if (sel[k]) delete sel[k]; else sel[k] = OR; draw(); }); }
  function novo() { L = simMetade(cols, rows, p.n || rnd(4, 7)); sel = {}; feito = false; msg('em', 'Pinte do outro lado da linha vermelha, como num espelho. Depois toque em OK.', 'info'); draw(); }
  $('eok').onclick = () => { if (feito) return; const R = refl(L, cols), ok = Object.keys(R).length == Object.keys(sel).length && Object.keys(R).every(k => sel[k]); feito = true; tt++; if (ok) ac++; $('ep').textContent = `Acertos: ${ac} de ${tt}`;
    if (!ok) draw(true); msg('em', ok ? 'Certo! A figura ficou simétrica: dobrando na linha vermelha, um lado cai em cima do outro.' : 'Ainda não. Os quadradinhos clarinhos mostram onde ficaria o reflexo.', ok ? 'ok' : 'bad'); };
  $('en').onclick = novo; novo();
};
W.gen.simetria = () => { const cols = 8, rows = 5, L = simMetade(cols, rows, rnd(4, 6)), sim = Math.random() < .5; let R = refl(L, cols);
  if (!sim) { const ks = Object.keys(R), k = pick(ks), [c, r] = k.split(',').map(Number); const cor = R[k]; delete R[k]; const alt = [[c + 1, r], [c, r + 1], [c, r - 1]].find(([x, y]) => x < cols && y >= 0 && y < rows && !R[x + ',' + y]); if (alt) R[alt[0] + ',' + alt[1]] = cor; else R[k] = cor; }
  const ok = JSON.stringify(Object.keys(R).sort()) == JSON.stringify(Object.keys(refl(L, cols)).sort());
  return { q: 'A linha vermelha é um <b>eixo de simetria</b> da figura?', fig: GRADE(cols, rows, Object.assign({}, L, R), ['v', 4], 26), o: ['sim', 'não'], a: ok ? 0 : 1, e: ok ? 'Sim: dobrando na linha, cada quadradinho cai em cima do seu par.' : 'Não: um quadradinho não tem par do outro lado na mesma distância da linha.' }; };
function simDados() { const cols = 8, rows = 5, L = simMetade(cols, rows, rnd(4, 6)); const R = refl(L, cols);
  const desl = {}; for (const k in L) { const [c, r] = k.split(',').map(Number); desl[(c + cols / 2) + ',' + r] = L[k]; }
  const torto = Object.assign({}, R), ks = Object.keys(torto), k = pick(ks), [c, r] = k.split(',').map(Number), cor = torto[k]; delete torto[k];
  const alt = [[c + 1, r], [c, r + 1], [c, r - 1], [c - 1, r]].find(([x, y]) => x >= cols / 2 && x < cols && y >= 0 && y < rows && !torto[x + ',' + y]); torto[alt ? alt.join(',') : k] = cor;
  const ops = shuffle([[R, 1], [desl, 0], [torto, 0]].filter((v, i) => i == 0 || JSON.stringify(Object.keys(v[0]).sort()) != JSON.stringify(Object.keys(R).sort())));
  return { L, ops: ops.map(v => v[0]), a: ops.findIndex(v => v[1]) }; }
// Ampliar e reduzir na malha. p: {}
const AMPF = [[[0, 0], [2, 0], [2, 1], [1, 2], [0, 1]], [[0, 0], [3, 0], [3, 1], [1, 1], [1, 2], [0, 2]], [[0, 0], [2, 0], [1, 2]], [[0, 0], [3, 0], [2, 2], [0, 2]]];
W.amplia = function (el, p) {
  let f = 0, k = 2;
  H(el, `<div class="row" id="ak"></div><div class="fig" id="ag"></div><div class="row"><button class="alt" id="af">Outra figura</button></div><div id="am" class="info" style="margin-top:8px"></div>`);
  function draw() { const P = AMPF[f], Q = P.map(([x, y]) => [x * k, y * k]), w0 = Math.max(...P.map(q => q[0])), h0 = Math.max(...P.map(q => q[1]));
    const cols = w0 + 2 + Math.max(...Q.map(q => q[0])) + 2, rows = Math.max(h0, ...Q.map(q => q[1])) + 2;
    $('ag').innerHTML = MALHAQ(Math.ceil(cols), Math.ceil(rows), [[P.map(([x, y]) => [x + 1, y + 1]), BL], [Q.map(([x, y]) => [x + w0 + 3, y + 1]), OR]], Math.min(26, 330 / cols));
    $('ak').innerHTML = [[.5, '½ (reduzir)'], [1, '× 1'], [2, '× 2'], [3, '× 3']].map(([v, t]) => `<button class="${v == k ? 'or' : 'alt'}" data-k="${v}">${t}</button>`).join('');
    $('ak').querySelectorAll('button').forEach(b => b.onclick = () => { k = +b.dataset.k; draw(); });
    $('am').innerHTML = k == 1 ? 'Com × 1 a figura fica igual: é uma cópia congruente.' : `A laranja é a azul ${k > 1 ? 'ampliada' : 'reduzida'}: cada lado fica <b>${k == .5 ? 'pela metade' : k + ' vezes maior'}</b>. A forma e os <b>ângulos não mudam</b>: os cantos retos continuam retos.`; }
  $('af').onclick = () => { f = (f + 1) % AMPF.length; draw(); }; draw();
};
W.gen.amplia = () => { const a = rnd(1, 5), b = rnd(1, 4), k = pick([2, 3, 4]), red = Math.random() < .3 && a % 2 == 0 && b % 2 == 0;
  if (red) { const o = shuffle([`${a / 2} por ${b / 2}`, `${a * 2} por ${b * 2}`, `${a - 2 > 0 ? a - 2 : a + 1} por ${b}`, `${a / 2} por ${b}`]); return { q: `Um retângulo de <b>${a} por ${b}</b> quadradinhos foi <b>reduzido pela metade</b>. Como ficou?`, o, a: o.indexOf(`${a / 2} por ${b / 2}`), e: `Cada lado fica pela metade: ${a} ÷ 2 = ${a / 2} e ${b} ÷ 2 = ${b / 2}.` }; }
  const c = `${a * k} por ${b * k}`, o = shuffle([...new Set([c, `${a * k} por ${b}`, `${a + k} por ${b + k}`, `${a * k} por ${b * k + 1}`])]);
  return { q: `Um retângulo de <b>${a} por ${b}</b> quadradinhos foi ampliado <b>${k} vezes</b>. Como ficou?`, o, a: o.indexOf(c), e: `Os dois lados ficam ${k} vezes maiores: ${a} × ${k} = ${a * k} e ${b} × ${k} = ${b * k}. Somar ${k} em cada lado deformaria a figura.` }; };

// ---------------------------------------------------------------- I16 tempo e temperatura
const p2 = n => String(n).padStart(2, '0');
function RELOGIO(h, m, o) { o = o || {}; const R = 100; let g = `<circle r="${R}" fill="#fff" stroke="${BL}" stroke-width="7"/>`;
  for (let k = 0; k < 60; k++) { const a = k * Math.PI / 30, r1 = R - (k % 5 ? 8 : 15); g += `<line x1="${r1 * Math.sin(a)}" y1="${-r1 * Math.cos(a)}" x2="${(R - 4) * Math.sin(a)}" y2="${-(R - 4) * Math.cos(a)}" stroke="${NV}" stroke-width="${k % 5 ? 1.2 : 3}"/>`; }
  for (let k = 1; k <= 12; k++) { const a = k * Math.PI / 6; g += T(72 * Math.sin(a), -72 * Math.cos(a) + 8, k, { fs: 22, w: 700 }); }
  const ah = ((h % 12) * 30 + m * .5) * Math.PI / 180, am = m * 6 * Math.PI / 180;
  g += `<line x2="${48 * Math.sin(ah)}" y2="${-48 * Math.cos(ah)}" stroke="${NV}" stroke-width="10" stroke-linecap="round"/><line x2="${78 * Math.sin(am)}" y2="${-78 * Math.cos(am)}" stroke="${OR}" stroke-width="6" stroke-linecap="round"/><circle r="7" fill="${NV}"/>`;
  return `<svg viewBox="-108 -108 216 216" width="${o.w || 240}" style="max-width:100%">${g}</svg>`; }
const DIG = (h, m, s) => `<span style="display:inline-block;background:#0B1A40;color:#7CF29C;font:700 34px/1.2 monospace;padding:6px 16px;border-radius:10px;border:6px solid ${NV}">${p2(h)}:${p2(m)}${s !== undefined ? ':' + p2(s) : ''}</span>`;
function horaPalavras(h, m) { const H12 = h % 12 || 12, prox = (h + 1) % 12 || 12, nome = n => n == 1 ? 'uma' : (n == 2 ? 'duas' : extenso(n));
  if (m == 0) return `${nome(H12)} ${H12 == 1 ? 'hora' : 'horas'}`; if (m == 15) return `${nome(H12)} e quinze`; if (m == 30) return `${nome(H12)} e meia`;
  if (m == 45) return `quinze para ${prox == 1 ? 'a uma' : 'as ' + nome(prox)}`; return `${nome(H12)} e ${extenso(m)}`; }
const PERIODO = h => h < 6 ? 'madrugada' : (h < 12 ? 'manhã' : (h < 18 ? 'tarde' : 'noite'));
// Relógio interativo: mexa nos ponteiros com os botões. p: {h, m}
W.relogio = function (el, p) {
  let h = p.h === undefined ? 8 : p.h, m = p.m || 0;
  H(el, `<div class="fig" id="rf"></div><div style="text-align:center;margin:6px 0" id="rd"></div>
  <div class="row"><button class="alt" id="hm">− 1 hora</button><button class="alt" id="hp">+ 1 hora</button></div>
  <div class="row"><button class="alt" id="m5">− 5 min</button><button class="alt" id="p5">+ 5 min</button><button class="alt" id="p1">+ 1 min</button></div><div id="rm" class="info" style="margin-top:8px"></div>`);
  function draw() { $('rf').innerHTML = RELOGIO(h, m); $('rd').innerHTML = DIG(h, m);
    $('rm').innerHTML = `São <b>${horaPalavras(h, m)}</b> da ${PERIODO(h)}. O ponteiro <b style="color:${OR}">laranja</b> (grande) mostra os minutos; o <b>azul-escuro</b> (pequeno), as horas. Uma volta do grande = <b>60 minutos</b> = 1 hora.`; }
  const add = d => { let t = (h * 60 + m + d) % 1440; if (t < 0) t += 1440; h = Math.floor(t / 60); m = t % 60; draw(); };
  $('hm').onclick = () => add(-60); $('hp').onclick = () => add(60); $('m5').onclick = () => add(-5); $('p5').onclick = () => add(5); $('p1').onclick = () => add(1); draw();
};
W.gen.horas = () => { const h = rnd(1, 12), m = pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]), tarde = Math.random() < .5, H24 = tarde ? (h % 12) + 12 : h % 12;
  const c = `${p2(H24)}:${p2(m)}`, errs = [`${p2(H24)}:${p2((m + 30) % 60)}`, `${p2(((m / 5 || 12) % 12) + (tarde ? 12 : 0))}:${p2((h % 12) * 5)}`, `${p2((H24 + 1) % 24)}:${p2(m)}`];
  const o = shuffle([...new Set([c, ...errs])]).slice(0, 4); if (!o.includes(c)) o[0] = c;
  return { q: `Que horas o relógio marca? É de <b>${tarde ? 'tarde' : 'manhã'}</b>.`, fig: RELOGIO(H24, m, { w: 220 }), o: shuffle(o), get a() { return this.o.indexOf(c); }, e: `O ponteiro pequeno está ${m >= 30 ? 'passando do' : 'no'} ${h}; o grande no ${m / 5 || 12}: ${m} minutos. ${tarde ? 'De tarde, ' + h + ' horas são ' + H24 + ' h.' : ''}` }; };
W.gen.duracao = () => { const h0 = rnd(7, 18), m0 = pick([0, 10, 15, 20, 30, 40, 45, 50]), d = pick([15, 20, 30, 40, 45, 50, 60, 75, 90, 105, 120, 135]); const t1 = h0 * 60 + m0 + d, h1 = Math.floor(t1 / 60), m1 = t1 % 60;
  const f = x => x >= 60 ? `${Math.floor(x / 60)} h${x % 60 ? ' ' + x % 60 + ' min' : ''}` : `${x} min`; const o = shuffle([...new Set([d, d + 10, d - 10 > 0 ? d - 10 : d + 20, d + 60])]).map(f);
  return { q: `Começou às <b>${p2(h0)}:${p2(m0)}</b> e terminou às <b>${p2(h1)}:${p2(m1)}</b>. Quanto tempo durou?`, fig: DIG(h0, m0) + ' <span style="font-size:28px">➜</span> ' + DIG(h1, m1), o, a: o.indexOf(f(d)), e: `Conte de ${p2(h0)}:${p2(m0)} até ${p2(h1)}:${p2(m1)}: ${f(d)}. Dica: vá primeiro até a hora cheia.` }; };
const EVENTOS = [['😴', 'acordar', 6], ['🥣', 'tomar café da manhã', 7], ['🏫', 'entrar na escola', 7], ['🍎', 'recreio', 9], ['🍽️', 'almoçar', 13], ['📚', 'fazer o dever de casa', 15], ['⚽', 'jogar bola na praça', 16], ['🛁', 'tomar banho', 18], ['🍲', 'jantar', 19], ['🌙', 'dormir', 21], ['🥖', 'o padeiro começa a fazer o pão', 4]];
W.gen.periodo = () => { const [e, n, h] = pick(EVENTOS), hh = h + rnd(0, 1) * (h == 3 ? 0 : 0), o = ['madrugada', 'manhã', 'tarde', 'noite'];
  return { q: `<span style="font-size:48px">${e}</span><br>Às <b>${hh} horas</b>: ${n}. Em que período do dia?`, o, a: o.indexOf(PERIODO(hh)), e: `${hh} h é ${PERIODO(hh) == 'manhã' ? 'de manhã' : (PERIODO(hh) == 'tarde' ? 'de tarde' : (PERIODO(hh) == 'noite' ? 'de noite' : 'de madrugada'))}: manhã vai das 6 h ao meio-dia, tarde até as 18 h, noite até a meia-noite.` }; };
const SEMANA = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'], MESN = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
function CAL(y, mo, marca) { marca = marca || {}; const S = 44, pri = new Date(y, mo - 1, 1).getDay(), n = new Date(y, mo, 0).getDate(); let g = T(3.5 * S, 20, `${MESN[mo - 1][0].toUpperCase() + MESN[mo - 1].slice(1)} de ${y}`, { fs: 20, w: 700 });
  ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'].forEach((d, i) => g += `<rect x="${i * S}" y="32" width="${S}" height="24" fill="${i ? NV : RD}"/>` + T(i * S + S / 2, 49, d, { fs: 14, c: '#fff' }));
  for (let d = 1; d <= n; d++) { const k = pri + d - 1, c = k % 7, r = Math.floor(k / 7), x = c * S, yy = 56 + r * 34; g += `<rect x="${x}" y="${yy}" width="${S}" height="34" fill="${marca[d] ? MIX(marca[d], .45) : '#fff'}" stroke="#C9D3E8"/>` + T(x + S / 2, yy + 23, d, { fs: 16, c: c ? NV : RD, w: marca[d] ? 800 : 500 }); }
  const Hh = 56 + (Math.floor((pri + n - 1) / 7) + 1) * 34 + 2; return `<svg viewBox="-2 0 ${7 * S + 4} ${Hh}" width="${7 * S + 4}" style="max-width:100%">${g}</svg>`; }
W.gen.calend = () => { const y = 2027, mo = rnd(1, 12), n = new Date(y, mo, 0).getDate(), d = rnd(1, n), k = rnd(0, 1);
  if (k) { const d2 = Math.min(n, d + rnd(3, 12)); const r = d2 - d; const o = shuffle([...new Set([r, r + 1, r - 1, r + 7])].filter(x => x > 0)).slice(0, 4);
    return { q: `Quantos dias faltam do dia <b>${d}</b> até o dia <b>${d2}</b> de ${MESN[mo - 1]}?`, fig: CAL(y, mo, { [d]: BL, [d2]: OR }), o: o.map(String), a: o.indexOf(r), e: `${d2} − ${d} = ${r} dias.` }; }
  const wd = new Date(y, mo - 1, d).getDay(), o = shuffle([wd, ...shuffle([0, 1, 2, 3, 4, 5, 6].filter(x => x != wd)).slice(0, 3)]);
  return { q: `Em que dia da semana cai o dia <b>${d} de ${MESN[mo - 1]}</b>?`, fig: CAL(y, mo, { [d]: OR }), o: o.map(x => SEMANA[x]), a: o.indexOf(wd), e: `Olhe a coluna do dia ${d}: ${SEMANA[wd]}.` }; };
function TERMO(v, o) { o = o || {}; const lo = -10, hi = 50, Y = t => 300 - (t - lo) / (hi - lo) * 270; let g = `<rect x="36" y="20" width="32" height="290" rx="16" fill="#fff" stroke="${NV}" stroke-width="3"/><circle cx="52" cy="318" r="26" fill="${RD}" stroke="${NV}" stroke-width="3"/><rect x="44" y="${Y(v)}" width="16" height="${318 - Y(v)}" fill="${RD}"/>`;
  for (let t = lo; t <= hi; t += 2) g += `<line x1="68" y1="${Y(t)}" x2="${t % 10 ? 76 : 84}" y2="${Y(t)}" stroke="${NV}" stroke-width="${t % 10 ? 1 : 2}"/>` + (t % 10 ? '' : T(90, Y(t) + 6, t, { fs: 17, a: 'start' }));
  (o.marcas || []).forEach(([t, txt]) => g += `<line x1="122" y1="${Y(t)}" x2="132" y2="${Y(t)}" stroke="${OR}" stroke-width="2"/>` + T(136, Y(t) + 5, txt, { fs: 13, a: 'start', c: OR }));
  return `<svg viewBox="0 0 ${o.marcas ? 330 : 130} 350" width="${o.w || (o.marcas ? 330 : 130)}" style="max-width:100%">${T(52, 14, '°C', { fs: 16 })}${g}</svg>`; }
W.termometro = function (el, p) { let v = p.v || 25;
  H(el, `<div class="fig" id="tf"></div><div class="ctl" style="justify-content:center"><b>Esfriar</b><input type="range" id="tr" min="-10" max="50" value="${v}" style="width:55%"><b>Esquentar</b></div><div id="tm" class="info" style="margin-top:8px"></div>`);
  const M = [[0, 'água vira gelo'], [20, 'dia agradável'], [37, 'corpo humano (36 a 37)']];
  function draw() { $('tf').innerHTML = TERMO(v, { marcas: M }); $('tm').innerHTML = `O termômetro marca <b>${v} °C</b> (${v < 0 ? 'abaixo de zero: ' + extenso(-v) + ' graus negativos' : extenso(v) + ' ' + (v == 1 ? 'grau' : 'graus') + ' Celsius'}). ${v <= 0 ? 'A água congela!' : (v < 15 ? 'Frio: hora do casaco.' : (v < 26 ? 'Temperatura agradável.' : (v < 33 ? 'Calor!' : 'Muito calor: beba água.')))}`; }
  $('tr').oninput = () => { v = +$('tr').value; draw(); }; draw(); };
const CIDADES = [['Manaus', 33, 24], ['Belém', 32, 23], ['Rio de Janeiro', 30, 21], ['São Paulo', 25, 15], ['Curitiba', 21, 11], ['Porto Alegre', 24, 13], ['Natal', 30, 23], ['Brasília', 27, 15], ['São Joaquim (SC), no inverno', 12, -2], ['Gramado, no inverno', 14, 3]];
W.gen.temp = () => { const k = rnd(0, 1);
  if (k) { const [c, mx, mn] = pick(CIDADES), r = mx - mn, o = shuffle([...new Set([r, mx + mn, r + 2, r - 2 > 0 ? r - 2 : r + 4])]).slice(0, 4);
    return { q: `Em ${c}, a máxima foi <b>${mx} °C</b> e a mínima, <b>${mn} °C</b>. Quantos graus de diferença?`, o: o.map(x => x + ' °C'), a: o.indexOf(r), e: mn < 0 ? `De ${mn} até 0 são ${-mn} graus; de 0 até ${mx}, mais ${mx}: ${r} graus.` : `${mx} − ${mn} = ${r} graus.` }; }
  const [a, b] = shuffle(CIDADES).slice(0, 2); const qual = rnd(0, 1); const o = [a[0], b[0]]; const r = qual ? (a[1] > b[1] ? 0 : 1) : (a[2] < b[2] ? 0 : 1);
  if (a[1] == b[1] || a[2] == b[2]) return W.gen.temp();
  return { q: qual ? `Máximas do dia: ${a[0]} <b>${a[1]} °C</b>, ${b[0]} <b>${b[1]} °C</b>. Onde fez mais calor?` : `Mínimas do dia: ${a[0]} <b>${a[2]} °C</b>, ${b[0]} <b>${b[2]} °C</b>. Onde fez mais frio?`, o, a: r, e: qual ? 'Mais calor: o número maior.' : 'Mais frio: o número menor (abaixo de zero é ainda mais frio).' }; };

// ---------------------------------------------------------------- I17 comprimento, massa e capacidade
function REGUA(cm, ini, fim, cor) { const S = 34; let g = `<rect x="0" y="44" width="${cm * S + 24}" height="50" rx="5" fill="#FFE9A8" stroke="${NV}" stroke-width="2"/>`;
  for (let k = 0; k <= cm * 10; k++) { const x = 12 + k * S / 10, h = k % 10 ? (k % 5 ? 7 : 12) : 18; g += `<line x1="${x}" y1="44" x2="${x}" y2="${44 + h}" stroke="${NV}" stroke-width="${k % 10 ? .8 : 1.6}"/>` + (k % 10 ? '' : T(x, 86, k / 10, { fs: 14 })); }
  if (ini !== undefined) { const x0 = 12 + ini * S, x1 = 12 + fim * S; g += `<rect x="${x0 + 16}" y="14" width="${x1 - x0 - 34}" height="20" fill="${cor || OR}" stroke="${NV}" stroke-width="1.5"/><rect x="${x0}" y="14" width="16" height="20" fill="${PK}" stroke="${NV}" stroke-width="1.5"/><path d="M${x1 - 18} 14 L${x1} 24 L${x1 - 18} 34Z" fill="#F3D2A2" stroke="${NV}" stroke-width="1.5"/><path d="M${x1 - 6} 21 L${x1} 24 L${x1 - 6} 27Z" fill="${NV}"/>`
    + `<line x1="${x0}" y1="8" x2="${x0}" y2="48" stroke="${BL}" stroke-dasharray="4 3"/><line x1="${x1}" y1="8" x2="${x1}" y2="48" stroke="${BL}" stroke-dasharray="4 3"/>`; }
  return `<svg viewBox="-2 4 ${cm * S + 28} 96" width="${cm * S + 28}" style="max-width:100%">${g}</svg>`; }
W.gen.regua = () => { const ini = pick([0, 0, 1, 2]), L = rnd(25, 85) / 10 * (Math.random() < .5 ? 1 : 1), Lr = Math.round(L * (Math.random() < .5 ? 1 : 2)) / (Math.random() < .5 ? 1 : 2); const comp = Math.min(Lr, 10 - ini - .5);
  const c = fmt(comp), o = shuffle([...new Set([comp, comp + 1, ini + comp, comp + .5].map(x => fmt(Math.round(x * 10) / 10)))]).slice(0, 4); if (!o.includes(c)) o[0] = c;
  return { q: `Quantos centímetros mede o lápis?${ini ? ' Atenção: ele <b>não</b> começa no zero!' : ''}`, fig: REGUA(10, ini, ini + comp), o: o.map(x => x + ' cm'), a: o.indexOf(c), e: ini ? `Ele vai do ${ini} até o ${fmt(ini + comp)}: ${fmt(ini + comp)} − ${ini} = ${c} cm.` : `Começa no zero e termina no ${c}: ${c} cm.` }; };
const UNID = [['a distância entre duas cidades', 'quilômetro (km)'], ['o comprimento de um lápis', 'centímetro (cm)'], ['a espessura de uma moeda', 'milímetro (mm)'], ['a altura da porta', 'metro (m)'], ['a massa de um saco de arroz', 'quilograma (kg)'], ['a massa de uma bala', 'grama (g)'], ['a massa de um comprimido de remédio', 'miligrama (mg)'], ['a água de uma garrafa grande', 'litro (L)'], ['uma colher de xarope', 'mililitro (mL)'], ['a duração de uma aula', 'minuto (min)'], ['o tempo de uma corrida de 50 metros', 'segundo (s)']];
W.gen.unidade = () => { const [x, u] = pick(UNID); const o = shuffle([u, ...shuffle([...new Set(UNID.map(z => z[1]))].filter(z => z != u)).slice(0, 3)]);
  return { q: `Qual unidade é a melhor para medir <b>${x}</b>?`, o, a: o.indexOf(u), e: `Para ${x}, o mais prático é ${u}.` }; };
const CONVS = [['m', 'cm', 100], ['km', 'm', 1000], ['cm', 'mm', 10], ['kg', 'g', 1000], ['g', 'mg', 1000], ['L', 'mL', 1000]];
W.gen.conv = () => { const [a, b, f] = pick(CONVS), meio = Math.random() < .3, n = meio ? rnd(1, 5) + .5 : rnd(1, 9), r = n * f; const fmtN = x => fmt(x);
  const o = shuffle([...new Set([r, r / 10, r * 10, n * (f == 1000 ? 100 : 1000)])]).slice(0, 4);
  return { q: `<b>${fmtN(n)} ${a}</b> é o mesmo que quantos <b>${b}</b>?`, o: o.map(x => fmtN(x) + ' ' + b), a: o.indexOf(r), e: `1 ${a} = ${fmtN(f)} ${b}. Então ${fmtN(n)} × ${fmtN(f)} = ${fmtN(r)} ${b}.` }; };
const PARES = [['🐘', 'elefante', '🐭', 'ratinho', 'mais pesado'], ['🦒', 'girafa', '🐶', 'cachorro', 'mais alto'], ['🛁', 'banheira', '🥤', 'copo', 'cabe mais'], ['🚌', 'ônibus', '🚲', 'bicicleta', 'mais comprido'], ['🍉', 'melancia', '🍓', 'morango', 'mais pesado'], ['🪣', 'balde', '☕', 'xícara', 'cabe mais'], ['🌳', 'árvore', '🌷', 'flor', 'mais alto'], ['🐍', 'cobra', '🐛', 'lagarta', 'mais comprido']];
W.gen.compara = () => { const [e1, n1, e2, n2, adj] = pick(PARES), inv = Math.random() < .5; const adj2 = { 'mais pesado': 'mais leve', 'mais alto': 'mais baixo', 'cabe mais': 'cabe menos', 'mais comprido': 'mais curto' }[adj]; const usa = inv ? adj2 : adj, r = inv ? 1 : 0;
  const ord = Math.random() < .5; const o = ord ? [`${e1} ${n1}`, `${e2} ${n2}`] : [`${e2} ${n2}`, `${e1} ${n1}`];
  return { q: `Quem é <b>${usa}</b>?`, fig: `<div style="font-size:60px;text-align:center">${ord ? e1 + ' ' + e2 : e2 + ' ' + e1}</div>`, o, a: ord ? r : 1 - r, e: `${[n1, n2][r][0].toUpperCase() + [n1, n2][r].slice(1)} é ${usa}.` }; };
// Juntar pacotes na balança até a massa pedida. p: {alvos: [g...]}
W.pesar = function (el, p) {
  const PAC = [['🧈', 'manteiga', 200], ['☕', 'café', 500], ['🍫', 'chocolate', 100], ['🧂', 'sal', 1000], ['🍬', 'balas', 50], ['🥜', 'amendoim', 250]];
  let alvo, itens = [], ac = 0, tt = 0, feito;
  H(el, '<div class="placar" id="pp">Acertos: 0 de 0</div><div class="dq" id="pq"></div><div class="fig" id="pf"></div><div class="chips" id="pb" style="justify-content:center"></div><div class="row"><button class="or" id="pok">OK</button><button class="alt" id="pz">Tirar tudo</button><button class="alt" id="pn">Outro pedido</button></div><div id="pm"></div>');
  const kg = g => g >= 1000 ? `${fmt(g / 1000)} kg` : `${g} g`;
  function draw() { const tot = itens.reduce((a, i) => a + PAC[i][2], 0);
    $('pf').innerHTML = `<div style="font-size:34px;min-height:44px">${itens.map(i => PAC[i][0]).join(' ') || '&nbsp;'}</div>` + DIG(0, 0).replace(/00:00/, (tot >= 1000 ? fmt(tot / 1000) + ' kg' : tot + ' g').padStart(7, ' ')).replace('monospace', 'monospace;min-width:180px');
    $('pb').innerHTML = PAC.map(([e, n, g], k) => `<button data-k="${k}">${e} ${n} ${kg(g)}</button>`).join('');
    $('pb').querySelectorAll('button').forEach(b => b.onclick = () => { if (feito) return; if (itens.length < 12) itens.push(+b.dataset.k); draw(); }); return tot; }
  function novo() { alvo = pick(p.alvos || [1000, 1500, 2000, 750, 1250, 600, 2500, 900]); itens = []; feito = false; $('pq').innerHTML = `Coloque pacotes na balança até ela marcar <b>${kg(alvo)}</b>.`; msg('pm', ''); draw(); }
  $('pok').onclick = () => { if (feito) return; const tot = draw(); feito = true; tt++; if (tot == alvo) ac++; $('pp').textContent = `Acertos: ${ac} de ${tt}`;
    msg('pm', tot == alvo ? `Certo! ${kg(tot)}. Lembre: 1 kg = 1 000 g.` : `A balança marca ${kg(tot)}, mas o pedido era ${kg(alvo)}. ${tot > alvo ? 'Passou' : 'Faltou'} ${kg(Math.abs(tot - alvo))}.`, tot == alvo ? 'ok' : 'bad'); };
  $('pz').onclick = () => { if (feito) return; itens = []; draw(); }; $('pn').onclick = novo; novo();
};
function JARRA(ml, cap) { cap = cap || 1000; const Hh = 230, Y = v => 250 - v / cap * Hh; let g = `<path d="M30 ${Y(cap) - 8} L30 250 Q30 262 42 262 L138 262 Q150 262 150 250 L150 ${Y(cap) - 8}" fill="#fff" stroke="${NV}" stroke-width="3"/><path d="M150 70 Q190 76 186 130 Q182 172 150 178" fill="none" stroke="${NV}" stroke-width="7"/>`;
  if (ml > 0) g += `<path d="M33 ${Y(Math.min(ml, cap))} L147 ${Y(Math.min(ml, cap))} L147 250 Q147 259 137 259 L43 259 Q33 259 33 250Z" fill="${BL}" fill-opacity=".45"/>`;
  const st = cap > 1000 ? 250 : 100; for (let v = st; v <= cap; v += st) g += `<line x1="30" y1="${Y(v)}" x2="${v % (st * 2) ? 42 : 52}" y2="${Y(v)}" stroke="${NV}" stroke-width="2"/>` + (v % (cap > 1000 ? 500 : 200) ? '' : T(58, Y(v) + 5, v % 1000 ? v : v / 1000 + ' L', { fs: 14, a: 'start' }));
  return `<svg viewBox="0 ${Y(cap) - 18} 200 ${280 - Y(cap) + 18}" width="200" style="max-width:100%">${g}${ml > cap ? T(90, Y(cap) - 2, 'transbordou!', { c: RD, fs: 16 }) : ''}</svg>`; }
// Encher a jarra com copos e colheres até a marca pedida. p: {cap}
W.encher = function (el, p) {
  const cap = p.cap || 1000, MED = [['🥄', 'colher', 10], ['🧃', 'caixinha', 200], ['🥛', 'copo', 250], ['🍶', 'garrafinha', 500], ['🧴', 'pote', 100]];
  let alvo, ml = 0, ac = 0, tt = 0, feito;
  H(el, '<div class="placar" id="jp">Acertos: 0 de 0</div><div class="dq" id="jq"></div><div class="fig" id="jf"></div><div class="chips" id="jb" style="justify-content:center"></div><div class="row"><button class="or" id="jok">OK</button><button class="alt" id="jz">Esvaziar</button><button class="alt" id="jn">Outro pedido</button></div><div id="jm"></div>');
  function draw() { $('jf').innerHTML = JARRA(ml, cap) + `<div style="font-weight:700">${ml} mL</div>`; $('jb').innerHTML = MED.map(([e, n, v], k) => `<button data-k="${k}">${e} ${n} ${v} mL</button>`).join('');
    $('jb').querySelectorAll('button').forEach(b => b.onclick = () => { if (feito) return; ml += MED[+b.dataset.k][2]; draw(); }); }
  function novo() { alvo = pick([300, 450, 500, 600, 750, 800, 900, 1000].filter(x => x <= cap)); ml = 0; feito = false; $('jq').innerHTML = `Encha a jarra até <b>${alvo} mL</b>${alvo == 1000 ? ' (1 litro)' : ''}.`; msg('jm', ''); draw(); }
  $('jok').onclick = () => { if (feito) return; feito = true; tt++; if (ml == alvo) ac++; $('jp').textContent = `Acertos: ${ac} de ${tt}`; msg('jm', ml == alvo ? `Certo! ${ml} mL. Lembre: 1 L = 1 000 mL.` : `Ficou com ${ml} mL; o pedido era ${alvo} mL.`, ml == alvo ? 'ok' : 'bad'); };
  $('jz').onclick = () => { if (feito) return; ml = 0; draw(); }; $('jn').onclick = novo; novo();
};
// ---------------------------------------------------------------- I18 perímetro, área e volume
// Figura de quadradinhos. cells: Set de "c,r" (r de cima). o: {cor, cel, meias:[[c,r,'tl'|'tr'|'bl'|'br']], lados, clic, letra}
const MEIAJ = { tl: [[0, 0], [1, 0], [0, 1]], tr: [[0, 0], [1, 0], [1, 1]], bl: [[0, 0], [0, 1], [1, 1]], br: [[1, 0], [1, 1], [0, 1]] };
function CELS(cells, cols, rows, o) { o = o || {}; const S = o.cel || 26, cor = o.cor || BL; let g = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const on = cells.has(c + ',' + r);
    g += `<rect x="${c * S}" y="${r * S}" width="${S}" height="${S}" fill="${on ? MIX(cor, .45) : '#fff'}" stroke="${on ? cor : '#C9D3E8'}" stroke-width="${on ? 1 : .8}"${o.clic ? ` data-k="${c},${r}" style="cursor:pointer"` : ''}/>`; }
  (o.meias || []).forEach(([c, r, q]) => g += `<polygon points="${MEIAJ[q].map(([x, y]) => (c + x) * S + ',' + (r + y) * S).join(' ')}" fill="${MIX(cor, .45)}" stroke="${cor}" stroke-width="1.6"/>`);
  cells.forEach(k => { const [c, r] = k.split(',').map(Number);
    [[0, -1, 0, 0, 1, 0], [0, 1, 0, 1, 1, 1], [-1, 0, 0, 0, 0, 1], [1, 0, 1, 0, 1, 1]].forEach(([dc, dr, x1, y1, x2, y2]) => { if (!cells.has((c + dc) + ',' + (r + dr))) {
      g += `<line x1="${(c + x1) * S}" y1="${(r + y1) * S}" x2="${(c + x2) * S}" y2="${(r + y2) * S}" stroke="${NV}" stroke-width="3" stroke-linecap="round" pointer-events="none"/>`;
      if (o.lados) g += `<circle cx="${(c + (x1 + x2) / 2) * S}" cy="${(r + (y1 + y2) / 2) * S}" r="3" fill="${OR}" pointer-events="none"/>`; } }); });
  return `<svg viewBox="-3 -3 ${cols * S + 6} ${rows * S + (o.letra ? 26 : 6)}" width="${cols * S + 6}" style="max-width:100%">${g}${o.letra ? T(cols * S / 2, rows * S + 19, o.letra, { fs: 17, w: 700 }) : ''}</svg>`; }
function perimC(cells) { let p = 0; cells.forEach(k => { const [c, r] = k.split(',').map(Number); [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(([a, b]) => { if (!cells.has((c + a) + ',' + (r + b))) p++; }); }); return p; }
function retC(a, b, c0, r0) { c0 = c0 || 0; r0 = r0 || 0; const s = new Set(); for (let r = 0; r < b; r++) for (let c = 0; c < a; c++) s.add((c0 + c) + ',' + (r0 + r)); return s; }
// figura conexa aleatória com n quadradinhos numa malha cols × rows
function poliRnd(n, cols, rows) { const s = new Set([Math.floor(cols / 2) + ',' + Math.floor(rows / 2)]);
  while (s.size < n) { const [c, r] = pick([...s]).split(',').map(Number), [a, b] = pick([[0, 1], [0, -1], [1, 0], [-1, 0]]); const c2 = c + a, r2 = r + b; if (c2 >= 0 && r2 >= 0 && c2 < cols && r2 < rows) s.add(c2 + ',' + r2); } return s; }
W.gen.area = () => { const n = rnd(5, 14), s = poliRnd(n, 7, 5), o = shuffle([...new Set([n, n + 1, n - 1, n + 2])]).slice(0, 4);
  return { q: 'Quantos quadradinhos tem a área da figura?', fig: CELS(s, 7, 5, { cor: pick([BL, OR, GR, PK]) }), o: o.map(String), a: o.indexOf(n), e: `Contando um por um: ${n} quadradinhos.` }; };
W.gen.areacmp = () => { const pares = [[2, 6, 3, 4], [3, 4, 4, 3], [2, 8, 4, 4], [1, 6, 2, 3], [3, 3, 2, 5], [2, 5, 3, 3], [4, 2, 3, 3], [5, 2, 3, 4], [6, 1, 2, 4]];
  let [a, b, c, d] = pick(pares); if (Math.random() < .5) [a, b, c, d] = [c, d, a, b]; const A = a * b, B = c * d, r = A > B ? 0 : A < B ? 1 : 2;
  return { q: 'Qual figura tem a <b>maior área</b>?', fig: `<div style="display:flex;gap:14px;justify-content:center;align-items:flex-end">${CELS(retC(a, b), a, b, { cel: 22, letra: 'A' })}${CELS(retC(c, d), c, d, { cel: 22, cor: OR, letra: 'B' })}</div>`, o: ['A', 'B', 'as duas são iguais'], a: r,
    e: `A tem ${a} × ${b} = ${A} quadradinhos e B tem ${c} × ${d} = ${B}.` + (r == 2 ? ' Formatos diferentes, mesma área!' : '') }; };
W.gen.perim = () => { if (Math.random() < .5) { const n = rnd(4, 9), s = poliRnd(n, 6, 5), p = perimC(s), o = shuffle([...new Set([p, p + 2, p - 2, n])]).slice(0, 4); if (!o.includes(p)) o[0] = p;
    return { q: 'Cada lado do quadradinho mede <b>1 cm</b>. Qual o <b>perímetro</b> da figura?', fig: CELS(s, 6, 5, { cor: GR, lados: true }), o: o.map(x => x + ' cm'), a: o.indexOf(p), e: `Contando os lados do contorno (as bolinhas): ${p} cm.` }; }
  const a = rnd(3, 15), b = rnd(2, a), p = 2 * (a + b), o = shuffle([...new Set([p, a * b, a + b, p + 2])]).slice(0, 4); if (!o.includes(p)) o[0] = p;
  const k = 150 / Math.max(a, b * 1.6), W = a * k, Hh = b * k;
  const fig = `<svg viewBox="-40 0 ${W + 80} ${Hh + 34}" width="${Math.min(300, W + 80)}" style="max-width:100%"><rect x="0" y="6" width="${W}" height="${Hh}" fill="${MIX(GR, .55)}" stroke="${GR}" stroke-width="3"/>${T(W / 2, Hh + 28, a + ' m', { fs: 16, w: 700 })}${T(-6, 6 + Hh / 2 + 5, b + ' m', { fs: 16, w: 700, a: 'end' })}</svg>`;
  return { q: `Uma horta retangular mede ${a} m por ${b} m. Quantos metros de cerca para dar a volta?`, fig, o: o.map(x => x + ' m'), a: o.indexOf(p), e: `${a} + ${b} + ${a} + ${b} = ${p} m.` }; };
// Pintar quadradinhos e ver área e perímetro. p: {modo: 'area' | 'ambos'}
W.pinta = function (el, p) { const C = 8, R = 6; let s = new Set(), alvo, ac = 0, tt = 0, feito;
  H(el, '<div class="placar" id="np">Acertos: 0 de 0</div><div class="dq" id="nq"></div><div class="fig" id="nf"></div><div style="text-align:center;font-weight:700;font-size:18px;margin:6px 0" id="nv"></div><div class="row"><button class="or" id="nok">OK</button><button class="alt" id="nz">Apagar</button><button class="alt" id="nn">Outro pedido</button></div><div id="nm"></div>');
  function draw() { $('nf').innerHTML = CELS(s, C, R, { clic: true, cor: OR, cel: 34 }); $('nv').innerHTML = `Área: ${s.size} quadradinhos` + (p.modo == 'ambos' ? ` &nbsp;·&nbsp; Perímetro: ${perimC(s)} lados` : '');
    $('nf').querySelectorAll('rect[data-k]').forEach(r => r.onclick = () => { if (feito) return; const k = r.dataset.k; s.has(k) ? s.delete(k) : s.add(k); draw(); }); }
  function novo() { feito = false; s = new Set(); if (p.modo == 'ambos') { const a = rnd(1, 6), b = rnd(1, 4); alvo = [a * b, 2 * (a + b)]; $('nq').innerHTML = `Pinte uma figura com <b>área ${alvo[0]}</b> e <b>perímetro ${alvo[1]}</b>.`; }
    else { alvo = [rnd(4, 15)]; $('nq').innerHTML = `Pinte uma figura com <b>área ${alvo[0]} quadradinhos</b>. Pode ser qualquer formato!`; } msg('nm', ''); draw(); }
  $('nok').onclick = () => { if (feito) return; feito = true; tt++; const ok = s.size == alvo[0] && (p.modo != 'ambos' || perimC(s) == alvo[1]); if (ok) ac++; $('np').textContent = `Acertos: ${ac} de ${tt}`;
    msg('nm', ok ? 'Certo! Outras figuras também dariam certo: tente “Outro pedido”.' : `A sua figura tem área ${s.size}` + (p.modo == 'ambos' ? ` e perímetro ${perimC(s)}` : '') + '. Confira o pedido.', ok ? 'ok' : 'bad'); };
  $('nz').onclick = () => { if (feito) return; s = new Set(); draw(); }; $('nn').onclick = novo; novo(); };
// Cubinhos em perspectiva. L: [[x,y,z]]
function ISO(L, o) { o = o || {}; const S = o.S || 24, cor = o.cor || OR, a = S * Math.cos(Math.PI / 6), b = S / 2; const P = (x, y, z) => [(x - y) * a, (x + y) * b - z * S];
  const M = [...L].sort((p, q) => (p[0] + p[1] + p[2]) - (q[0] + q[1] + q[2]) || p[2] - q[2]); let g = '', xs = [], ys = [];
  M.forEach(([x, y, z]) => [[[[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]], .75], [[[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]], .35], [[[x, y + 1, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]], 0]].forEach(([pts, f]) => {
    const Q = pts.map(p => P(...p)); Q.forEach(([u, v]) => { xs.push(u); ys.push(v); }); g += `<polygon points="${Q.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${f ? MIX(cor, f) : cor}" stroke="${NV}" stroke-width="1.4" stroke-linejoin="round"/>`; }));
  const x0 = Math.min(...xs) - 3, y0 = Math.min(...ys) - 3, w = Math.max(...xs) + 3 - x0, h = Math.max(...ys) + 3 - y0;
  return `<svg viewBox="${x0} ${y0} ${w} ${h}" width="${Math.min(o.w || 260, w * 1.3)}" style="max-width:100%">${g}</svg>`; }
function blocoL(a, b, c) { const L = []; for (let x = 0; x < a; x++) for (let y = 0; y < b; y++) for (let z = 0; z < c; z++) L.push([x, y, z]); return L; }
W.gen.volume = () => { let L, n, e;
  if (Math.random() < .5) { const a = rnd(2, 4), b = rnd(1, 3), c = rnd(1, 3); L = blocoL(a, b, c); n = a * b * c; e = `${a} × ${b} = ${a * b} cubinhos em cada camada; ${c} camada${c > 1 ? 's' : ''}: ${n} cubinhos.`; }
  else { const k = rnd(3, 4); L = []; for (let x = 0; x < k; x++) for (let z = 0; z <= x; z++) L.push([x, 0, z]); n = L.length; e = `Escada: ${[...Array(k)].map((_, i) => i + 1).join(' + ')} = ${n} cubinhos.`; }
  const o = shuffle([...new Set([n, n + 1, n - 1, n + 2])]).slice(0, 4);
  return { q: 'Quantos cubinhos tem a pilha? (Cubinhos escondidos também contam!)', fig: ISO(L, { cor: pick([OR, BL, GR, PK]) }), o: o.map(String), a: o.indexOf(n), e }; };
// Montar um bloco de cubinhos. Task: volume pedido.
W.bloco = function (el, p) { let d = [2, 2, 1], alvo, ac = 0, tt = 0, feito; const NM = ['Comprimento', 'Largura', 'Altura'];
  H(el, '<div class="placar" id="kp">Acertos: 0 de 0</div><div class="dq" id="kq"></div><div class="fig" id="kf" style="min-height:200px"></div><div id="kc"></div><div style="text-align:center;font-weight:700;font-size:18px;margin:6px 0" id="kv"></div><div class="row"><button class="or" id="kok">OK</button><button class="alt" id="kn">Outro pedido</button></div><div id="km"></div>');
  function draw() { $('kf').innerHTML = ISO(blocoL(...d), { w: 300 }); $('kv').textContent = `Volume: ${d[0]} × ${d[1]} × ${d[2]} = ${d[0] * d[1] * d[2]} cubinhos`;
    $('kc').innerHTML = NM.map((nm, i) => `<div class="row" style="justify-content:center;align-items:center;gap:8px;margin:4px 0"><b style="min-width:150px;text-align:right;white-space:nowrap">${nm}: ${d[i]}</b><button class="alt" data-i="${i}" data-s="-1">−</button><button class="alt" data-i="${i}" data-s="1">+</button></div>`).join('');
    $('kc').querySelectorAll('button').forEach(b => b.onclick = () => { if (feito) return; const i = +b.dataset.i; d[i] = Math.max(1, Math.min(5, d[i] + +b.dataset.s)); draw(); }); }
  function novo() { feito = false; alvo = pick([6, 8, 12, 16, 18, 20, 24, 27, 30, 36]); $('kq').innerHTML = `Monte um bloco com <b>${alvo} cubinhos</b>.`; msg('km', ''); draw(); }
  $('kok').onclick = () => { if (feito) return; feito = true; tt++; const v = d[0] * d[1] * d[2], ok = v == alvo; if (ok) ac++; $('kp').textContent = `Acertos: ${ac} de ${tt}`;
    msg('km', ok ? `Certo! ${d.join(' × ')} = ${v}. Será que existe outro bloco com ${alvo}?` : `O seu bloco tem ${v} cubinhos; o pedido era ${alvo}.`, ok ? 'ok' : 'bad'); };
  $('kn').onclick = novo; novo(); };
// ---------------------------------------------------------------- I19 chance
const PIPJ = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] };
function DADO(n, w) { return `<svg viewBox="0 0 100 100" width="${w || 60}"><rect x="3" y="3" width="94" height="94" rx="16" fill="#fff" stroke="${NV}" stroke-width="5"/>${PIPJ[n].map(([c, r]) => `<circle cx="${25 + c * 25}" cy="${25 + r * 25}" r="9" fill="${NV}"/>`).join('')}</svg>`; }
function MOEDA(f, w) { return `<svg viewBox="0 0 100 100" width="${w || 60}"><circle cx="50" cy="50" r="46" fill="#F5C84B" stroke="#B8860B" stroke-width="5"/><circle cx="50" cy="50" r="36" fill="none" stroke="#B8860B" stroke-width="2"/>${f == 'cara' ? '<circle cx="50" cy="42" r="13" fill="#B8860B"/><path d="M28 76 Q50 50 72 76Z" fill="#B8860B"/>' : T(50, 63, '1', { fs: 36, c: '#8A6508', w: 800 })}</svg>`; }
function ROLETA(cores, o) { o = o || {}; const n = cores.length; let g = '';
  cores.forEach((c, k) => { const a0 = -Math.PI / 2 + 2 * Math.PI * k / n, a1 = a0 + 2 * Math.PI / n; g += `<path d="M60 60 L${60 + 50 * Math.cos(a0)} ${60 + 50 * Math.sin(a0)} A50 50 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${60 + 50 * Math.cos(a1)} ${60 + 50 * Math.sin(a1)}Z" fill="${c}" stroke="#fff" stroke-width="2.5"/>`; });
  const a = o.ang === undefined ? -1.1 : o.ang;
  g += `<circle cx="60" cy="60" r="50" fill="none" stroke="${NV}" stroke-width="3"/><g style="transform-origin:60px 60px;transition:transform 1.2s cubic-bezier(.2,.8,.3,1)" id="${o.id || ''}"><path d="M60 60 L${60 + 36 * Math.cos(a)} ${60 + 36 * Math.sin(a)}" stroke="${NV}" stroke-width="5" stroke-linecap="round"/></g><circle cx="60" cy="60" r="6" fill="${NV}"/>`;
  return `<svg viewBox="5 5 110 110" width="${o.w || 170}" style="max-width:100%">${g}</svg>`; }
function SACOLA(bolas, w) { const L = []; bolas.forEach(([c, n]) => { for (let i = 0; i < n; i++) L.push(c); }); let s = L.length * 7 + 3; const R = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; }
  let g = `<path d="M20 40 Q10 120 30 150 Q70 170 110 150 Q130 120 120 40Z" fill="#EEF3FF" stroke="${NV}" stroke-width="3"/><path d="M20 40 Q70 28 120 40" fill="none" stroke="${NV}" stroke-width="3"/><path d="M45 34 Q70 10 95 34" fill="none" stroke="${NV}" stroke-width="3"/>`;
  L.forEach((c, k) => { const r = Math.floor(k / 5), cc = k % 5; g += `<circle cx="${32 + cc * 19 + (r % 2) * 4}" cy="${142 - r * 18}" r="8.5" fill="${c}" stroke="${NV}" stroke-width="1.2"/>`; });
  return `<svg viewBox="5 5 130 165" width="${w || 150}" style="max-width:100%">${g}</svg>`; }
const NOMECOR = { [RD]: 'vermelha', [BL]: 'azul', [GR]: 'verde', [YE]: 'amarela', [PU]: 'roxa' };
const CORN = (c, n) => n + ' ' + (n > 1 ? (c == BL ? 'azuis' : NOMECOR[c] + 's') : NOMECOR[c]);
const ACASO = [['☀️', 'O Sol vai nascer amanhã.', 0], ['🐘', 'Um elefante vai voar pela janela da sala.', 2], ['🌧️', 'Vai chover no próximo sábado.', 1], ['🎂', 'Depois de hoje vem amanhã.', 0], ['🎲', 'Vai sair 6 quando eu jogar o dado.', 1], ['🎲', 'Vai sair 7 num dado comum.', 2], ['🐶', 'O cachorro do vizinho vai latir hoje.', 1], ['🧊', 'O gelo vai derreter no sol quente.', 0], ['🐟', 'Um peixe vai subir na árvore.', 2], ['🪙', 'Vai dar cara quando eu jogar a moeda.', 1], ['📅', 'Depois de segunda-feira vem terça-feira.', 0], ['🦖', 'Um dinossauro vai entrar na escola amanhã.', 2]];
const CLASSE = ['com certeza', 'talvez', 'impossível'];
W.gen.acaso = () => { const k = rnd(0, ACASO.length - 1), [e, txt, c] = ACASO[k];
  return { q: `${txt} Isso vai acontecer…`, fig: `<div style="font-size:64px;text-align:center">${e}</div>`, o: CLASSE, a: c, e: ['Sempre acontece.', 'Pode acontecer ou não: depende da sorte.', 'Não tem como acontecer.'][c] }; };
W.gen.provavel = () => { const tot = 10, v = pick([0, 1, 2, 8, 9, 10]), A = tot - v; const r = v == 0 ? 3 : v == tot ? 0 : v <= 2 ? 2 : 1;
  return { q: `No saquinho há ${v} bolinha${v == 1 ? '' : 's'} vermelha${v == 1 ? '' : 's'} e ${A} azu${A == 1 ? 'l' : 'is'}. Tirar uma <b>vermelha</b>, sem olhar, é:`, fig: SACOLA([[RD, v], [BL, A]], 130), o: ['certo', 'muito provável', 'pouco provável', 'impossível'], a: r,
    e: v == 0 ? 'Não há vermelhas: impossível.' : v == tot ? 'Todas são vermelhas: certo.' : v <= 2 ? `Só ${v} de ${tot}: pouco provável.` : `${v} de ${tot}: muito provável.` }; };
const OBJS = [['🪙 uma moeda', 2, 'cara ou coroa'], ['🎲 um dado', 6, '1, 2, 3, 4, 5 ou 6'], ['🎡 uma roleta de 4 cores', 4, 'as 4 cores'], ['👜 um saquinho com bolas de 3 cores', 3, 'as 3 cores']];
W.gen.resultados = () => { const k = rnd(0, OBJS.length - 1), [nm, n, l] = OBJS[k], o = shuffle([...new Set([n, n + 1, n - 1, n * 2])]).slice(0, 4);
  return { q: `Quantos resultados diferentes podem sair com ${nm}?`, o: o.map(String), a: o.indexOf(n), e: `Os resultados são ${l}: ${n}.` }; };
W.gen.chance = () => { const cs = shuffle([RD, BL, GR, YE]).slice(0, 3), ns = shuffle([1, 2, 3, 4, 5, 6]).slice(0, 3), mx = Math.max(...ns), menos = Math.random() < .35, alvo = menos ? Math.min(...ns) : mx, k = ns.indexOf(alvo);
  return { q: `Tirando uma bolinha sem olhar, que cor tem <b>${menos ? 'menos' : 'mais'} chance</b> de sair?`, fig: SACOLA(cs.map((c, i) => [c, ns[i]]), 140), o: cs.map(c => NOMECOR[c]), a: k, e: `Há ${cs.map((c, i) => CORN(c, ns[i])).join(', ')}. A cor com ${menos ? 'menos' : 'mais'} bolinhas tem ${menos ? 'menos' : 'mais'} chance.` }; };
const EVDADO = [['um número par', [2, 4, 6]], ['o número 6', [6]], ['um número maior que 4', [5, 6]], ['um número menor que 3', [1, 2]], ['um número ímpar', [1, 3, 5]], ['um número menor que 7', [1, 2, 3, 4, 5, 6]], ['o número 8', []], ['um número maior que 2', [3, 4, 5, 6]]];
W.gen.prob = () => { const [d, L] = pick(EVDADO), n = L.length, o = shuffle([...new Set([n, Math.max(0, n - 1), n + 1, 6 - n].map(x => Math.min(6, x)))]).slice(0, 4).map(x => `${x} em 6`), a = o.indexOf(`${n} em 6`);
  if (a < 0) o[0] = `${n} em 6`;
  return { q: `Jogando um dado, qual a chance de sair <b>${d}</b>?`, fig: `<div style="display:flex;gap:6px;justify-content:center">${[1, 2, 3, 4, 5, 6].map(k => `<div style="${L.includes(k) ? `outline:3px solid ${OR};border-radius:10px` : 'opacity:.55'}">${DADO(k, 42)}</div>`).join('')}</div>`, o, a: o.indexOf(`${n} em 6`), e: n ? `Servem ${L.join(', ')}: ${n} em 6.` : 'Nenhuma face serve: 0 em 6, impossível.' }; };
// Experimento: jogar e anotar. p: {tipo: 'moeda'|'dado'|'sacola'|'roleta', bolas, cores}
W.experimento = function (el, p) { const tp = p.tipo || 'moeda'; let cont = {}, tot = 0;
  const RES = tp == 'moeda' ? ['cara', 'coroa'] : tp == 'dado' ? ['1', '2', '3', '4', '5', '6'] : tp == 'sacola' ? (p.bolas || [[RD, 6], [BL, 3], [GR, 1]]).map(([c]) => NOMECOR[c]) : [...new Set((p.cores || [RD, RD, RD, BL])).values()].map(c => NOMECOR[c]);
  const PESO = tp == 'sacola' ? (p.bolas || [[RD, 6], [BL, 3], [GR, 1]]).map(([, n]) => n) : tp == 'roleta' ? RES.map(nm => (p.cores || [RD, RD, RD, BL]).filter(c => NOMECOR[c] == nm).length) : RES.map(() => 1);
  const CORB = tp == 'sacola' ? (p.bolas || [[RD, 6], [BL, 3], [GR, 1]]).map(([c]) => c) : tp == 'roleta' ? RES.map(nm => Object.keys(NOMECOR).find(c => NOMECOR[c] == nm)) : RES.map(() => OR);
  H(el, '<div class="fig" id="ef"></div><div class="dq" id="eq" style="text-align:center"></div><div class="row"><button class="or" id="e1">Jogar 1 vez</button><button class="alt" id="e10">Jogar 10 vezes</button><button class="alt" id="ez">Zerar</button></div><div id="eg"></div>');
  const sorteia = () => { const s = PESO.reduce((a, b) => a + b, 0); let r = Math.random() * s; for (let i = 0; i < PESO.length; i++) { r -= PESO[i]; if (r < 0) return i; } return PESO.length - 1; };
  function fig(i) { if (tp == 'moeda') return MOEDA(i === undefined ? 'cara' : RES[i], 110); if (tp == 'dado') return DADO(i === undefined ? 1 : i + 1, 110);
    if (tp == 'sacola') return SACOLA(p.bolas || [[RD, 6], [BL, 3], [GR, 1]], 150) + (i === undefined ? '' : `<svg viewBox="0 0 40 40" width="46"><circle cx="20" cy="20" r="16" fill="${CORB[i]}" stroke="${NV}" stroke-width="2"/></svg>`);
    return ROLETA(p.cores || [RD, RD, RD, BL], { id: 'esp', w: 190 }); }
  function graf() { const mx = Math.max(1, ...RES.map(r => cont[r] || 0));
    $('eg').innerHTML = `<div style="margin-top:10px">${RES.map((r, i) => `<div style="display:flex;align-items:center;gap:8px;margin:4px 0"><b style="width:80px;text-align:right">${r}</b><div style="height:22px;border-radius:6px;background:${CORB[i]};width:${(cont[r] || 0) / mx * 200}px"></div><span>${cont[r] || 0}</span></div>`).join('')}</div><div style="text-align:center;margin-top:6px">Total de jogadas: <b>${tot}</b></div>`; }
  function jogar(n) { let i; for (let k = 0; k < n; k++) { i = sorteia(); cont[RES[i]] = (cont[RES[i]] || 0) + 1; tot++; }
    if (tp == 'roleta') { const cs = p.cores || [RD, RD, RD, BL], idx = cs.map((c, j) => j).filter(j => NOMECOR[cs[j]] == RES[i]), j = pick(idx), ang = (-Math.PI / 2 + 2 * Math.PI * (j + .5) / cs.length) - (-1.1); const g = $('esp'); g.style.transform = `rotate(${(360 * (2 + Math.floor(tot / 3)) + ang * 180 / Math.PI)}deg)`; }
    else $('ef').innerHTML = fig(i);
    $('eq').innerHTML = `Saiu: <b>${RES[i]}</b>`; graf(); }
  $('ef').innerHTML = fig(); $('eq').textContent = 'Toque em Jogar e veja o que sai.'; graf();
  $('e1').onclick = () => jogar(1); $('e10').onclick = () => jogar(10); $('ez').onclick = () => { cont = {}; tot = 0; graf(); };
};
// ---------------------------------------------------------------- I20 tabelas e gráficos
function _passo(mx) { for (const p of [1, 2, 5, 10, 20, 25, 50, 100, 200, 500, 1000]) if (mx / p <= 6) return p; return 1000; }
// Colunas simples ou agrupadas. o: {cor, vals2, cor2, leg, emo}
function COLS(vals, nomes, o) { o = o || {}; const n = vals.length, v2 = o.vals2, mx = o.max || Math.max(1, ...vals, ...(v2 || [])), p = _passo(mx), top = Math.ceil(mx / p) * p, cor = o.cor || BL, cor2 = o.cor2 || OR;
  const W = Math.max(300, n * (v2 ? 80 : 78)), Hh = 170, x0 = 34, y0 = 22, gw = (W - x0 - 6) / n, Y = v => y0 + Hh - v / top * Hh; let g = '';
  for (let k = 0; k <= top; k += p) g += `<line x1="${x0}" y1="${Y(k)}" x2="${W}" y2="${Y(k)}" stroke="#E3E8F2"/>` + T(x0 - 5, Y(k) + 4, k, { fs: 11, c: '#6B7280', a: 'end', w: 500 });
  vals.forEach((v, i) => { const bw = gw * (v2 ? .34 : .56), cx = x0 + gw * i + gw / 2;
    [[v, cor]].concat(v2 ? [[v2[i], cor2]] : []).forEach(([vv, cc], j) => { const bx = v2 ? (j == 0 ? cx - bw - 1 : cx + 1) : cx - bw / 2;
      if (vv) g += `<path d="M${bx} ${Y(0)} V${Y(vv) + 4} Q${bx} ${Y(vv)} ${bx + 4} ${Y(vv)} H${bx + bw - 4} Q${bx + bw} ${Y(vv)} ${bx + bw} ${Y(vv) + 4} V${Y(0)}Z" fill="${cc}"><title>${nomes[i]}: ${vv}</title></path>`;
      if (o.valores !== false) g += T(bx + bw / 2, Y(vv) - 5, vv, { fs: 13, w: 700 }); });
    g += T(cx, Y(0) + 18, (o.emo ? o.emo[i] + ' ' : '') + nomes[i], { fs: 12, w: 600 }); });
  g += `<line x1="${x0}" y1="${Y(0)}" x2="${W}" y2="${Y(0)}" stroke="${NV}" stroke-width="1.5"/>`; let Ht = y0 + Hh + 28;
  if (o.leg) { o.leg.forEach((l, j) => g += `<rect x="${x0 + 8 + j * 130}" y="${Ht}" width="14" height="14" rx="3" fill="${[cor, cor2][j]}"/>` + T(x0 + 28 + j * 130, Ht + 12, l, { fs: 13, a: 'start', w: 600 })); Ht += 22; }
  return `<svg viewBox="-4 0 ${W + 8} ${Ht}" width="${W + 8}" style="max-width:100%">${g}</svg>`; }
function LINHA(vals, nomes, o) { o = o || {}; const n = vals.length, mx = Math.max(...vals), mn = Math.min(0, ...vals), p = _passo(mx - mn), top = Math.ceil(mx / p) * p, bot = Math.floor(mn / p) * p;
  const W = Math.max(300, n * 50), Hh = 160, x0 = 34, y0 = 24, gw = (W - x0 - 34) / (n - 1), Y = v => y0 + Hh - (v - bot) / (top - bot) * Hh, X = i => x0 + 8 + gw * i; let g = '';
  for (let k = bot; k <= top; k += p) g += `<line x1="${x0}" y1="${Y(k)}" x2="${W}" y2="${Y(k)}" stroke="#E3E8F2"/>` + T(x0 - 5, Y(k) + 4, k, { fs: 11, c: '#6B7280', a: 'end', w: 500 });
  g += `<polyline points="${vals.map((v, i) => X(i) + ',' + Y(v)).join(' ')}" fill="none" stroke="${o.cor || BL}" stroke-width="3" stroke-linejoin="round"/>`;
  vals.forEach((v, i) => g += `<circle cx="${X(i)}" cy="${Y(v)}" r="5.5" fill="${o.cor || BL}" stroke="#fff" stroke-width="2"/>` + T(X(i), Y(v) - 10, fmt(v) + (o.u || ''), { fs: 12, w: 700 }) + T(X(i), y0 + Hh + 18, nomes[i], { fs: 12, w: 600 }));
  g += `<line x1="${x0}" y1="${y0 + Hh}" x2="${W}" y2="${y0 + Hh}" stroke="${NV}" stroke-width="1.5"/>`;
  return `<svg viewBox="-4 0 ${W + 8} ${y0 + Hh + 28}" width="${W + 8}" style="max-width:100%">${g}</svg>`; }
const TEMAS = [['Fruta preferida', ['maçã', 'banana', 'uva', 'manga'], ['🍎', '🍌', '🍇', '🥭']], ['Animal de estimação', ['cachorro', 'gato', 'peixe', 'pássaro'], ['🐶', '🐱', '🐟', '🐦']], ['Esporte preferido', ['futebol', 'vôlei', 'natação', 'dança'], ['⚽', '🏐', '🏊', '💃']], ['Como vem para a escola', ['a pé', 'ônibus', 'carro', 'bicicleta'], ['🚶', '🚌', '🚗', '🚲']], ['Cor preferida', ['azul', 'verde', 'rosa', 'amarelo'], ['🔵', '🟢', '🩷', '🟡']]];
function dadosGraf() { const [tit, nomes, emo] = pick(TEMAS); let v; do { v = nomes.map(() => rnd(2, 12)); } while (new Set(v).size < v.length); return { tit, nomes, emo, v }; }
W.gen.lergraf = () => { const { tit, nomes, emo, v } = dadosGraf(), k = rnd(0, 3), fig = `<div style="width:100%"><div style="font-weight:700;text-align:center">${tit}</div>${COLS(v, nomes, { emo })}</div>`;
  const imax = v.indexOf(Math.max(...v)), imin = v.indexOf(Math.min(...v));
  if (k < 2) { const i = k ? imin : imax; return { q: `Qual teve a <b>${k ? 'menor' : 'maior'} frequência</b> (${k ? 'menos' : 'mais'} votos)?`, fig, o: nomes, a: i, e: `${nomes[i]}, com ${v[i]} votos.` }; }
  if (k == 2) { const s = v.reduce((a, b) => a + b, 0), o = shuffle([...new Set([s, s + 1, s - 2, Math.max(...v) * 4])]).slice(0, 4); return { q: 'Quantas pessoas votaram ao todo?', fig, o: o.map(String), a: o.indexOf(s), e: `${v.join(' + ')} = ${s}.` }; }
  const d = v[imax] - v[imin], o = shuffle([...new Set([d, d + 1, d - 1, v[imax]])]).filter(x => x > 0).slice(0, 4); if (!o.includes(d)) o[0] = d;
  return { q: `Quantos votos <b>${nomes[imax]}</b> teve a mais que <b>${nomes[imin]}</b>?`, fig, o: o.map(String), a: o.indexOf(d), e: `${v[imax]} − ${v[imin]} = ${d}.` }; };
W.gen.dupla = () => { const [tit, nomes] = pick(TEMAS.slice(1)), A = nomes.slice(0, 3).map(() => rnd(1, 9)), B = nomes.slice(0, 3).map(() => rnd(1, 9)), i = rnd(0, 2), k = rnd(0, 1);
  const fig = `<table class="tbl" style="margin:auto;font-size:16px;border-collapse:collapse">${'<tr><td></td>' + nomes.slice(0, 3).map(n => `<td style="background:${NV};color:#fff;padding:4px 8px">${n}</td>`).join('') + '</tr>'}<tr><td style="font-weight:700;padding:4px 8px">meninos</td>${A.map(x => `<td style="text-align:center;border:1px solid #C9D3E8">${x}</td>`).join('')}</tr><tr><td style="font-weight:700;padding:4px 8px">meninas</td>${B.map(x => `<td style="text-align:center;border:1px solid #C9D3E8">${x}</td>`).join('')}</tr></table>`;
  const r = k ? A[i] + B[i] : B[i], o = shuffle([...new Set([r, r + 1, Math.max(1, r - 1), A[i]])]).slice(0, 4); if (!o.includes(r)) o[0] = r;
  return { q: `${tit}. ${k ? `Quantas crianças escolheram <b>${nomes[i]}</b>?` : `Quantas <b>meninas</b> escolheram <b>${nomes[i]}</b>?`}`, fig, o: o.map(String), a: o.indexOf(r), e: k ? `${A[i]} meninos + ${B[i]} meninas = ${r}.` : `Linha das meninas, coluna ${nomes[i]}: ${r}.` }; };
W.gen.linha = () => { const tipo = rnd(0, 1); let v, nm, u, tit;
  if (tipo) { nm = ['sem 1', 'sem 2', 'sem 3', 'sem 4', 'sem 5']; let h = rnd(1, 3); v = nm.map(() => (h += rnd(1, 4))); u = ' cm'; tit = 'Altura do feijãozinho'; }
  else { nm = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun']; v = nm.map(() => rnd(18, 34)); u = '°'; tit = 'Temperatura máxima (°C)'; }
  const i = rnd(0, v.length - 2), j = rnd(i + 1, v.length - 1), d = v[j] - v[i], fig = `<div style="width:100%"><div style="font-weight:700;text-align:center">${tit}</div>${LINHA(v, nm, { u })}</div>`;
  if (tipo) { const o = shuffle([...new Set([d, d + 1, Math.max(1, d - 1), v[j]])]).slice(0, 4); if (!o.includes(d)) o[0] = d; return { q: `Quantos cm a planta cresceu de ${nm[i]} até ${nm[j]}?`, fig, o: o.map(x => x + ' cm'), a: o.indexOf(d), e: `${v[j]} − ${v[i]} = ${d} cm.` }; }
  const r = d > 0 ? 0 : d < 0 ? 1 : 2; return { q: `De ${nm[i]} para ${nm[j]}, a temperatura máxima…`, fig, o: ['subiu', 'desceu', 'ficou igual'], a: r, e: `Foi de ${v[i]}° para ${v[j]}°.` }; };
// Montar o gráfico de colunas a partir da tabela. Conta acerto quando todas as colunas batem.
W.montagraf = function (el, p) { let D, h, ac = 0, tt = 0, feito;
  H(el, '<div class="placar" id="gp">Acertos: 0 de 0</div><div class="dq" id="gq"></div><div id="gt"></div><div class="fig" id="gf"></div><div id="gc"></div><div class="row"><button class="or" id="gok">OK</button><button class="alt" id="gn">Outra pesquisa</button></div><div id="gm"></div>');
  function draw() { $('gf').innerHTML = COLS(h.map(x => x), D.nomes, { emo: D.emo, cor: OR, max: 14 });
    $('gc').innerHTML = D.nomes.map((nm, i) => `<div class="row" style="justify-content:center;align-items:center;gap:8px;margin:3px 0"><b style="min-width:130px;text-align:right">${D.emo[i]} ${nm}</b><button class="alt" data-i="${i}" data-s="-1">−</button><button class="alt" data-i="${i}" data-s="1">+</button></div>`).join('');
    $('gc').querySelectorAll('button').forEach(b => b.onclick = () => { if (feito) return; const i = +b.dataset.i; h[i] = Math.max(0, Math.min(14, h[i] + +b.dataset.s)); draw(); }); }
  function novo() { D = dadosGraf(); h = D.v.map(() => 0); feito = false; $('gq').innerHTML = `Pesquisa: <b>${D.tit}</b>. Levante cada coluna até o número da tabela.`;
    $('gt').innerHTML = `<table style="margin:6px auto;border-collapse:collapse;font-size:16px"><tr>${D.nomes.map((n, i) => `<td style="background:${NV};color:#fff;padding:4px 8px">${D.emo[i]} ${n}</td>`).join('')}</tr><tr>${D.v.map(x => `<td style="text-align:center;border:1px solid #C9D3E8;font-weight:700">${x}</td>`).join('')}</tr></table>`; msg('gm', ''); draw(); }
  $('gok').onclick = () => { if (feito) return; feito = true; tt++; const ok = h.every((x, i) => x == D.v[i]); if (ok) ac++; $('gp').textContent = `Acertos: ${ac} de ${tt}`;
    msg('gm', ok ? 'Certo! O gráfico mostra a tabela.' : 'Confira: ' + D.nomes.filter((_, i) => h[i] != D.v[i]).join(', ') + ' não bate com a tabela.', ok ? 'ok' : 'bad'); };
  $('gn').onclick = novo; novo(); };
