// DidatiClick · Ciências, anos iniciais: interativos que completam assets/ai-w.js (W.<nome>(el, parâmetros)).
const EMJ = (x, y, s, fs) => `<text x="${x}" y="${y}" font-size="${fs || 44}" text-anchor="middle" dominant-baseline="central">${s}</text>`;
// Perguntas de uma lista, sem repetir até acabar. p.itens: [[pergunta, [opções], índice certo, explicação, emoji opcional]]
const _fila = [];
W.gen.lista = p => {
  if (!_fila.length) _fila.push(...shuffle(p.itens.map((_, k) => k)));
  const [q, o, a, e, em] = p.itens[_fila.pop()], op = shuffle(o.slice());
  return { q, o: op, a: op.indexOf(o[a]), e, fig: em ? `<span style="font-size:64px;line-height:1.2">${em}</span>` : '' };
};
// ---------------------------------------------------------------- testes de materiais (desenho em função do tempo k: 0 a 1)
const TST = {
  boia: { v: 'Flutua ou afunda?', r: { boia: 'Flutua', afunda: 'Afunda' }, d(o, k) {
    const y0 = 40, y1 = o.r == 'boia' ? 100 : 218, t = Math.min(1, k * 1.25), y = y0 + (y1 - y0) * t * t + (o.r == 'boia' && k > .8 ? 4 * Math.sin(k * 40) * (1 - k) * 5 : 0);
    return `<rect x="120" y="70" width="240" height="180" rx="8" fill="#fff" stroke="${NV}" stroke-width="4"/>` + EMJ(240, y, o.em, 50) + `<rect x="123" y="110" width="234" height="137" rx="6" fill="#3B82F6" opacity=".32"/><path d="M123 110 H357" stroke="${BL}" stroke-width="3"/>`; } },
  ima: { v: 'O ímã puxa?', r: { sim: 'O ímã puxa', nao: 'O ímã não puxa' }, d(o, k) {
    const x = o.r == 'sim' ? 130 + 152 * k * k : 130;
    return `<path d="M20 170 H460" stroke="#9AA8C7" stroke-width="3"/>` + EMJ(x, 138, o.em, 54) + `<path d="M440 90 H370 a45 45 0 0 0 0 90 H440 v-26 H372 a19 19 0 0 1 0 -38 H440 Z" fill="${RD}" transform="translate(790 0) scale(-1 1) translate(40 0)"/><path d="M310 90 h26 v26 h-26z M310 154 h26 v26 h-26z" fill="#C9D2E6" stroke="${NV}" stroke-width="1.5"/>`; } },
  pilha: { v: 'A lâmpada acende?', r: { sim: 'A lâmpada acende', nao: 'A lâmpada não acende' }, d(o, k) {
    const on = o.r == 'sim' && k > .35; let g = `<path d="M90 130 V50 H390 V130 M90 160 V220 H195 M285 220 H390 V165" fill="none" stroke="${NV}" stroke-width="5"/>`;
    g += `<rect x="62" y="118" width="56" height="52" rx="6" fill="${OR}"/><rect x="80" y="108" width="20" height="10" fill="#9AA8C7"/>` + T(90, 151, 'pilha', { fs: 14, c: '#fff', w: 700 });
    if (on) g += `<circle cx="390" cy="135" r="62" fill="#FDE68A" opacity=".75"/>`;
    g += `<circle cx="390" cy="135" r="30" fill="${on ? '#FACC15' : '#E5E7EB'}" stroke="${NV}" stroke-width="3"/><path d="M378 145 l6 -16 6 12 6 -12 6 16" fill="none" stroke="${NV}" stroke-width="2.5"/>`;
    if (on) for (let i = 0; i < 7; i++) { const s = ((k * 1.5 + i / 7) % 1) * 300; g += `<circle cx="${90 + s}" cy="50" r="5" fill="${YE}"/>`; }
    return g + `<circle cx="195" cy="220" r="6" fill="${NV}"/><circle cx="285" cy="220" r="6" fill="${NV}"/>` + EMJ(240, 218, o.em, 54); } },
  luz: { v: 'A luz atravessa?', r: { muita: 'Quase toda a luz passa', pouca: 'Só um pouco passa', nada: 'A luz não passa' }, d(o, k) {
    const a = Math.min(1, k * 2.2), b = Math.max(0, Math.min(1, k * 2.2 - 1)), f = { muita: .8, pouca: .3, nada: 0 }[o.r];
    let g = `<rect x="0" y="0" width="480" height="260" rx="10" fill="#1B2545"/><path d="M88 118 L${88 + 132 * a} ${118 - 52 * a} V${142 + 52 * a} L88 142 Z" fill="#FDE68A" opacity=".85"/>`;
    g += `<path d="M232 66 L${232 + 180 * b} ${66 - 40 * b} V${194 + 40 * b} L232 194 Z" fill="#FDE68A" opacity="${f}"/><rect x="412" y="20" width="14" height="220" fill="#94A3B8"/>`;
    if (b > .95 && f) g += `<rect x="412" y="26" width="14" height="208" fill="#FDE68A" opacity="${f}"/>`;
    g += `<rect x="24" y="116" width="50" height="28" rx="5" fill="#9AA8C7"/><path d="M74 112 h14 v36 h-14z" fill="${OR}"/><rect x="220" y="60" width="12" height="140" rx="3" fill="${o.c}" opacity="${{ muita: .35, pouca: .7, nada: 1 }[o.r]}" stroke="#fff" stroke-width="1.5"/>`;
    return g + EMJ(226, 230, o.em, 32) + T(419, 254, 'parede', { fs: 13, c: '#fff' }); } },
  agua: { v: 'A água passa ou escorre?', r: { absorve: 'A água entra no material', escorre: 'A água escorre' }, d(o, k) {
    const t = Math.min(1, k * 2), u = Math.max(0, k * 2 - 1); let g = `<g transform="rotate(7 240 170)"><rect x="80" y="160" width="320" height="26" rx="6" fill="${o.c}" stroke="${NV}" stroke-width="2.5"/>`;
    if (o.r == 'absorve' && u) g += `<ellipse cx="220" cy="173" rx="${70 * u}" ry="${13 * Math.min(1, u * 2)}" fill="${BL}" opacity=".55"/>`;
    g += '</g>';
    const gota = (x, y, s) => `<path d="M${x} ${y - 20 * s} C${x + 15 * s} ${y} ${x + 11 * s} ${y + 13 * s} ${x} ${y + 13 * s} C${x - 11 * s} ${y + 13 * s} ${x - 15 * s} ${y} ${x} ${y - 20 * s}Z" fill="${BL}"/>`;
    if (!u) g += gota(220, 30 + 112 * t * t, 1); else if (o.r == 'escorre') { const x = 220 + 230 * u; g += gota(x, x < 398 ? 142 + (x - 220) * .123 : 164 + (x - 398) * 1.1, .9); }
    return g + EMJ(60, 70, o.em, 48) + T(240, 236, o.n, { fs: 16 }); } },
  dobra: { v: 'Dobra ou não dobra?', r: { flex: 'É flexível: dobra', rig: 'É rígido: não dobra' }, d(o, k) {
    const h = o.r == 'flex' ? 90 * Math.sin(Math.min(1, k * 1.3) * Math.PI / 2) : 0, s = o.r == 'rig' ? 3 * Math.sin(k * 60) * (1 - k) : 0;
    return `<path d="M90 ${150 + s} Q240 ${150 - 2 * h + s} 390 ${150 + s}" fill="none" stroke="${NV}" stroke-width="28" stroke-linecap="round"/><path d="M90 ${150 + s} Q240 ${150 - 2 * h + s} 390 ${150 + s}" fill="none" stroke="${o.c}" stroke-width="23" stroke-linecap="round"/>` + EMJ(74, 158, '✊', 56) + EMJ(406, 158, '✊', 56) + EMJ(240, 215, o.em, 44); } },
  dissolve: { v: 'Dissolve na água?', r: { sim: 'Dissolve: some na água', nao: 'Não dissolve' }, d(o, k) {
    let g = `<path d="M160 50 L172 240 H308 L320 50" fill="#EFF6FF" stroke="${NV}" stroke-width="4"/><path d="M164.5 100 L173 237 H307 L315.5 100 Z" fill="#3B82F6" opacity=".28"/>`;
    for (let i = 0; i < 40; i++) { const u = (i * 37 % 40) / 40, w = (i * 17 % 40) / 40, m = Math.min(1, k * 1.6), xf = 185 + 110 * u, yf = 232 - 16 * w, a = o.r == 'sim' ? Math.max(0, 1 - k * 1.15) : 1;
      const x = 240 + (xf - 240) * m + 16 * Math.sin(k * 18 + i) * (1 - k), y = 60 + (yf - 60) * m; g += `<circle cx="${x}" cy="${y}" r="4.5" fill="${o.c}" stroke="#6B7280" stroke-width=".6" opacity="${a}"/>`; }
    return g + EMJ(90, 120, o.em, 48) + `<path d="M285 ${30 + 10 * Math.sin(k * 25)} L250 ${200}" stroke="#9AA8C7" stroke-width="7" stroke-linecap="round" opacity="${k > 0 && k < 1 ? 1 : 0}"/>`; } },
};
const TSVG = (tp, o, k) => `<svg viewBox="0 0 480 260" style="width:100%;max-width:480px;display:block;margin:auto">${TST[tp].d(o, k)}</svg>`;
let _anim = 0;
function ANIMA(el, tp, o, fim) { const id = ++_anim, t0 = performance.now(); (function f(t) { if (id != _anim) return; const k = Math.max(0, Math.min(1, (t - t0) / 1700)); el.innerHTML = TSVG(tp, o, k); if (k < 1) requestAnimationFrame(f); else fim && fim(); })(t0); }
// Laboratório: escolha o objeto, diga o que acha e teste. p: {tipos: ['boia', ...], itens: {boia: [{n, em, c, r, e}]}}
W.teste = function (el, p) {
  let tp = p.tipos[0], i = 0, pal = null, feito = {};
  H(el, `${p.tipos.length > 1 ? '<div class="w-row" id="tt"></div>' : ''}<div id="ti" style="text-align:center"></div><div class="fig" id="tf"></div><div class="nota" id="tq" style="text-align:center"></div><div class="chips" id="tp" style="justify-content:center"></div><div class="row"><button class="or" id="tok">Testar</button></div><div id="tm"></div><div id="tr" class="nota" style="display:none"></div>`);
  const it = () => p.itens[tp][i];
  function draw(novo) {
    if (p.tipos.length > 1) { $('tt').innerHTML = p.tipos.map(x => `<button class="${x == tp ? 'or' : 'alt'}" data-t="${x}" style="font-size:15px">${p.nomes[x]}</button>`).join(''); $('tt').querySelectorAll('button').forEach(b => b.onclick = () => { tp = b.dataset.t; i = 0; pal = null; draw(1); }); }
    $('ti').innerHTML = p.itens[tp].map((o, k) => `<span class="w-item${k == i ? ' on' : ''}" data-i="${k}">${o.em} ${o.n}</span>`).join('');
    $('ti').querySelectorAll('.w-item').forEach(e => e.onclick = () => { i = +e.dataset.i; pal = null; draw(1); });
    if (novo) { _anim++; $('tf').innerHTML = TSVG(tp, it(), 0); msg('tm', ''); }
    $('tq').innerHTML = `<b>${it().em} ${it().n}</b>: o que você acha? ${TST[tp].v}`;
    $('tp').innerHTML = Object.entries(TST[tp].r).map(([c, t]) => `<button data-c="${c}" class="${c == pal ? 'on' : ''}">${t}</button>`).join('');
    $('tp').querySelectorAll('button').forEach(b => b.onclick = () => { pal = b.dataset.c; draw(); });
    const L = Object.values(feito); $('tr').style.display = L.length ? '' : 'none'; $('tr').innerHTML = '<b>O que você já testou</b><br>' + L.join('<br>');
  }
  $('tok').onclick = () => { if (!pal) { msg('tm', 'Primeiro diga o que você acha. Depois teste!', 'info'); return; }
    const o = it(), t = tp, g = pal; msg('tm', ''); ANIMA($('tf'), t, o, () => { const c = g == o.r; msg('tm', (c ? 'Você acertou! ' : 'Surpresa! ') + o.e, c ? 'ok' : 'info'); feito[t + o.n] = `${o.em} ${o.n}: ${TST[t].r[o.r]}`; draw(); }); };
  draw(1);
};
// Caminho em passos. p.caminhos: [{n, passos: [[emoji, título, texto]]}]
W.passos = function (el, p) {
  let c = 0, k = 0;
  H(el, '<div class="w-row" id="pc"></div><div class="fig" id="pf" style="display:block;text-align:center"></div><div class="w-row"><button class="alt" id="pa">Voltar</button><button class="or" id="pp">Próximo passo</button></div><div class="fig" id="pl" style="font-size:26px;flex-wrap:wrap;gap:4px"></div>');
  function go() {
    const L = p.caminhos[c].passos, s = L[k];
    $('pc').innerHTML = p.caminhos.length > 1 ? p.caminhos.map((x, j) => `<button class="${j == c ? 'or' : 'alt'}" data-j="${j}" style="font-size:16px">${x.n}</button>`).join('') : '';
    $('pc').querySelectorAll('button').forEach(b => b.onclick = () => { c = +b.dataset.j; k = 0; go(); });
    $('pf').innerHTML = `<div style="font-size:84px;line-height:1.25">${s[0]}</div><div class="big">${k + 1}. ${s[1]}</div><div style="font-size:17px">${s[2]}</div>`;
    $('pl').innerHTML = L.map((x, j) => `<span style="opacity:${j <= k ? 1 : .25}">${x[0]}</span>`).join('<span style="color:#F7821F;font-weight:700">→</span>');
    $('pa').disabled = k == 0; $('pp').disabled = k == L.length - 1;
  }
  $('pa').onclick = () => { k--; go(); }; $('pp').onclick = () => { k++; go(); }; go();
};
// Pôr em ordem: toque nos cartões na ordem certa. p.listas: [{n, passos: [[emoji, texto]]}]
W.ordena = function (el, p) {
  let c = 0, esc = [], mix = [];
  H(el, '<div class="w-row" id="oc"></div><div class="nota" id="oe"></div><div id="om" style="text-align:center;margin-top:8px"></div><div class="row"><button class="or" id="ook">OK</button><button class="alt" id="onv">Recomeçar</button></div><div id="omg"></div>');
  const P = () => p.listas[c].passos;
  function novo() { esc = []; do mix = shuffle(P().map((_, k) => k)); while (mix.every((v, k) => v == k)); msg('omg', ''); draw(); }
  function draw() {
    $('oc').innerHTML = p.listas.length > 1 ? p.listas.map((x, j) => `<button class="${j == c ? 'or' : 'alt'}" data-j="${j}" style="font-size:16px">${x.n}</button>`).join('') : '';
    $('oc').querySelectorAll('button').forEach(b => b.onclick = () => { c = +b.dataset.j; novo(); });
    $('oe').innerHTML = esc.length ? esc.map((v, k) => `<b>${k + 1}.</b> ${P()[v].join(' ')}`).join('<br>') : 'Toque no que vem primeiro.';
    $('om').innerHTML = mix.filter(v => !esc.includes(v)).map(v => `<span class="w-item" data-v="${v}">${P()[v].join(' ')}</span>`).join('');
    $('om').querySelectorAll('.w-item').forEach(e => e.onclick = () => { esc.push(+e.dataset.v); draw(); });
  }
  $('ook').onclick = () => { if (esc.length < P().length) { msg('omg', 'Coloque todos os cartões em ordem primeiro.', 'info'); return; } const f = esc.findIndex((v, k) => v != k); msg('omg', f < 0 ? 'Certo! A ordem é essa mesma.' : `Ainda não. Olhe de novo o número ${f + 1} da sua lista e toque em Recomeçar.`, f < 0 ? 'ok' : 'bad'); };
  $('onv').onclick = novo; novo();
};
// E se fosse de outro material? p.objs: [{n, em, m: {material: [serve (0, 1 ou 2), comentário]}}]
W.troca = function (el, p) {
  let a = 0, b = null;
  H(el, '<div class="nota"><b>1.</b> Escolha o objeto</div><div id="ta" style="text-align:center"></div><div class="nota"><b>2.</b> Escolha o material</div><div id="tb" style="text-align:center"></div><div class="fig" id="tg" style="display:block;text-align:center"></div><div id="tn"></div>');
  function go() {
    const o = p.objs[a]; $('ta').innerHTML = p.objs.map((x, k) => `<span class="w-item${k == a ? ' on' : ''}" data-k="${k}">${x.em} ${x.n}</span>`).join('');
    $('tb').innerHTML = Object.keys(o.m).map(m => `<span class="w-item${m == b ? ' on' : ''}" data-m="${m}">${m}</span>`).join('');
    $('ta').querySelectorAll('span').forEach(e => e.onclick = () => { a = +e.dataset.k; b = null; go(); }); $('tb').querySelectorAll('span').forEach(e => e.onclick = () => { b = e.dataset.m; go(); });
    const r = b && o.m[b]; $('tg').innerHTML = `<div style="font-size:80px;line-height:1.2">${o.em}${r ? ['💥', '🤔', '👍'][r[0]] : '❓'}</div><div class="big">${o.n} de <span class="r">${b || '...'}</span></div>`;
    msg('tn', r ? ['Não funciona. ', 'Mais ou menos. ', 'Boa escolha! '][r[0]] + r[1] : 'Escolha um material para ver o que acontece.', r ? ['bad', 'info', 'ok'][r[0]] : 'info');
  }
  go();
};
// Antes e agora. p.objs: [{n, em, antes: [título, texto], agora: [título, texto]}]
W.epocas = function (el, p) {
  let a = 0, h = 0;
  H(el, '<div id="ea" style="text-align:center"></div><div class="w-row"><button id="e0">Antes</button><button id="e1">Agora</button></div><div class="fig" id="ef" style="display:block;text-align:center"></div>');
  function go() { const o = p.objs[a], x = h ? o.agora : o.antes;
    $('ea').innerHTML = p.objs.map((x, k) => `<span class="w-item${k == a ? ' on' : ''}" data-k="${k}">${x.n}</span>`).join(''); $('ea').querySelectorAll('span').forEach(e => e.onclick = () => { a = +e.dataset.k; go(); });
    $('e0').className = h ? 'alt' : 'or'; $('e1').className = h ? 'or' : 'alt';
    $('ef').innerHTML = `<div style="padding:12px;border-radius:12px;background:${h ? '#EEF3FF' : '#F6E9D2'}"><div style="font-size:76px;line-height:1.2">${x[0]}</div><div class="big">${x[1]}</div><div>${x[2]}</div></div>`; }
  $('e0').onclick = () => { h = 0; go(); }; $('e1').onclick = () => { h = 1; go(); }; go();
};
