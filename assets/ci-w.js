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
  H(el, `<div class="nota"><b>1.</b> ${(p.rot || ['Escolha o objeto'])[0]}</div><div id="ta" style="text-align:center"></div><div class="nota"><b>2.</b> ${(p.rot || [0, 'Escolha o material'])[1]}</div><div id="tb" style="text-align:center"></div><div class="fig" id="tg" style="display:block;text-align:center"></div><div id="tn"></div>`);
  function go() {
    const o = p.objs[a]; $('ta').innerHTML = p.objs.map((x, k) => `<span class="w-item${k == a ? ' on' : ''}" data-k="${k}">${x.em} ${x.n}</span>`).join('');
    $('tb').innerHTML = Object.keys(o.m).map(m => `<span class="w-item${m == b ? ' on' : ''}" data-m="${m}">${m}</span>`).join('');
    $('ta').querySelectorAll('span').forEach(e => e.onclick = () => { a = +e.dataset.k; b = null; go(); }); $('tb').querySelectorAll('span').forEach(e => e.onclick = () => { b = e.dataset.m; go(); });
    const r = b && o.m[b]; $('tg').innerHTML = `<div style="font-size:80px;line-height:1.2">${o.em}${r ? ['💥', '🤔', '👍'][r[0]] : '❓'}</div><div class="big">${o.n}${p.rot ? ':' : ' de'} <span class="r">${b || '...'}</span></div>`;
    msg('tn', r ? ['Não funciona. ', 'Mais ou menos. ', 'Boa escolha! '][r[0]] + r[1] : p.rot ? 'Escolha e veja o que acontece.' : 'Escolha um material para ver o que acontece.', r ? ['bad', 'info', 'ok'][r[0]] : 'info');
  }
  go();
};
// Antes e agora. p.objs: [{n, em, antes: [título, texto], agora: [título, texto]}]
W.epocas = function (el, p) {
  let a = 0, h = 0;
  H(el, '<div id="ea" style="text-align:center"></div><div class="w-row"><button id="e0"></button><button id="e1"></button></div><div class="fig" id="ef" style="display:block;text-align:center"></div>');
  $('e0').textContent = (p.rot || ['Antes'])[0]; $('e1').textContent = (p.rot || [0, 'Agora'])[1];
  function go() { const o = p.objs[a], x = h ? o.agora : o.antes;
    $('ea').innerHTML = p.objs.map((x, k) => `<span class="w-item${k == a ? ' on' : ''}" data-k="${k}">${x.n}</span>`).join(''); $('ea').querySelectorAll('span').forEach(e => e.onclick = () => { a = +e.dataset.k; go(); });
    $('e0').className = h ? 'alt' : 'or'; $('e1').className = h ? 'or' : 'alt';
    $('ef').innerHTML = `<div style="padding:12px;border-radius:12px;background:${h ? '#EEF3FF' : '#F6E9D2'}"><div style="font-size:76px;line-height:1.2">${x[0]}</div><div class="big">${x[1]}</div><div>${x[2]}</div></div>`; }
  $('e0').onclick = () => { h = 0; go(); }; $('e1').onclick = () => { h = 1; go(); }; go();
};
// ---------------------------------------------------------------- corpo humano (CI02): os mesmos traços de _corpo() em figsci.py
const PELE = ['#F6D2B3', '#E0AC7E', '#B97A4B', '#7B4A2B'];
function CORPO(o) {
  o = o || {}; const p = o.pele || PELE[2], m = `fill="none" stroke="${p}" stroke-linecap="round" stroke-linejoin="round"`;
  let s = `<path d="M84 196 L82 280 M116 196 L118 280" ${m} stroke-width="22"/><path d="M80 288 H66 M120 288 H134" ${m} stroke-width="16"/><path d="M72 108 L50 146 L38 184 M128 108 L150 146 L162 184" ${m} stroke-width="17"/><circle cx="37" cy="190" r="11" fill="${p}"/><circle cx="163" cy="190" r="11" fill="${p}"/><rect x="91" y="76" width="18" height="24" fill="${p}"/>`;
  if (o.dentro) s += `<path d="M70 98 Q100 90 130 98 L124 204 H76Z" fill="${p}"/><circle cx="100" cy="46" r="36" fill="${p}"/><path d="M74 40 Q74 16 100 16 Q126 16 126 40 Q126 52 100 52 Q74 52 74 40Z" fill="#F2A7B5" stroke="#B85A70" stroke-width="1.5"/><path d="M100 17 V52 M82 28 q6 6 2 14 M92 24 q-3 8 3 14 M118 28 q-6 6 -2 14 M108 24 q3 8 -3 14" stroke="#B85A70" stroke-width="1.5" fill="none"/><path d="M100 74 V108 M100 106 L88 114 M100 106 L112 114" stroke="#C9D2E6" stroke-width="4" fill="none"/><path d="M95 108 Q78 106 78 134 Q78 148 95 142Z M105 108 Q122 106 122 134 Q122 148 105 142Z" fill="#F9B4AB" stroke="#B85A70" stroke-width="1.5"/><path d="M103 141 C92 134 92 122 99 122 Q103 122 104 126 Q107 121 111 123 C117 127 112 136 103 141Z" fill="#DC2626" stroke="#8B1A1A" stroke-width="1"/><path d="M106 150 Q124 146 122 162 Q119 176 100 172 Q108 166 106 150Z" fill="#F5B97A" stroke="#A8662A" stroke-width="1.5"/><path d="M84 180 q8 -6 16 0 t16 0 M84 189 q8 -6 16 0 t16 0" stroke="#D98A7A" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M84 206 V240 M84 252 V278 M116 206 V240 M116 252 V278" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="83" cy="246" r="5" fill="#fff"/><circle cx="117" cy="246" r="5" fill="#fff"/>`;
  else s += `<path d="M70 98 Q100 90 130 98 L126 186 H74Z" fill="${OR}"/><path d="M70 98 L58 122 L74 130Z M130 98 L142 122 L126 130Z" fill="${OR}"/><path d="M74 178 H126 L130 226 H104 L100 200 L96 226 H70Z" fill="${BL}"/><circle cx="64" cy="50" r="7" fill="${p}"/><circle cx="136" cy="50" r="7" fill="${p}"/><circle cx="100" cy="46" r="36" fill="${p}"/><path d="M64 44 Q62 6 100 7 Q138 6 136 44 Q126 24 100 26 Q74 24 64 44Z" fill="#2B1B12"/><circle cx="87" cy="46" r="4" fill="#1F2937"/><circle cx="113" cy="46" r="4" fill="#1F2937"/><path d="M100 50 l-4 8 h6" stroke="#1F2937" stroke-width="1.6" fill="none"/><path d="M88 65 Q100 74 112 65" stroke="#1F2937" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  (o.pontos || []).forEach(([x, y, c, k]) => s += `<circle ${k !== undefined ? `data-k="${k}" style="cursor:pointer"` : ''} cx="${x}" cy="${y}" r="${o.r || 9}" fill="${c}" stroke="#fff" stroke-width="2.5"/>`);
  if (o.anel) s += `<circle cx="${o.anel[0]}" cy="${o.anel[1]}" r="14" fill="none" stroke="${BL}" stroke-width="5"/>`;
  return `<svg viewBox="10 0 180 304" style="width:100%;max-width:${o.w || 270}px;display:block;margin:auto">${s}</svg>`;
}
// Tocar nas partes do corpo. p: {dentro, partes: [[nome, x, y, o que faz]]}. Dois modos: descobrir e jogar (com OK).
W.corpo = function (el, p) {
  let jogo = 0, sel = -1, alvo = 0, ac = 0, tt = 0, fim = 0, fila = [];
  H(el, '<div class="w-row"><button id="k0">Descobrir</button><button id="k1">Jogar</button></div><div class="big" id="kq"></div><div id="kf"></div><div class="row" id="kb"><button class="or" id="kok">OK</button><button class="alt" id="kn">Outra</button></div><div id="km"></div>');
  function novo() { if (!fila.length) fila = shuffle(p.partes.map((_, i) => i)); alvo = fila.pop(); sel = -1; fim = 0; msg('km', ''); go(); }
  function go() {
    $('k0').className = jogo ? 'alt' : 'or'; $('k1').className = jogo ? 'or' : 'alt'; $('kb').style.display = jogo ? '' : 'none';
    $('kq').innerHTML = jogo ? `Toque em: <span class="r">${p.partes[alvo][0]}</span>` : sel < 0 ? 'Toque numa bolinha' : p.partes[sel][0];
    $('kf').innerHTML = CORPO({ dentro: p.dentro, pontos: p.partes.map((x, i) => [x[1], x[2], fim && i == alvo ? '#15803D' : i == sel ? (fim ? '#DC2626' : '#0E2354') : '#0E9AA7', i]) });
    $('kf').querySelectorAll('[data-k]').forEach(c => c.onclick = () => { if (fim) return; sel = +c.dataset.k; if (!jogo) msg('km', p.partes[sel][3], 'info'); go(); });
  }
  $('k0').onclick = () => { jogo = 0; sel = -1; fim = 0; msg('km', ''); go(); }; $('k1').onclick = () => { jogo = 1; novo(); }; $('kn').onclick = novo;
  $('kok').onclick = () => { if (fim) return; if (sel < 0) { msg('km', 'Toque numa bolinha e depois em OK.', 'info'); return; } fim = 1; tt++; const c = sel == alvo; if (c) ac++; go(); msg('km', (c ? 'Certo! ' : `Você tocou em: ${p.partes[sel][0]}. A resposta está em verde. `) + p.partes[alvo][3] + ` (${ac} de ${tt})`, c ? 'ok' : 'bad'); };
  go();
};
// Lavar as mãos: escolha com o quê e por quantos segundos; as bolinhas verdes são os micróbios (modelo simplificado).
W.lavar = function (el) {
  let q = 0, s = 5, id = 0; const N = 60, P = [...Array(N)].map((_, i) => [178 + 124 * (i * .754878 % 1), 62 + 130 * (i * .569840 % 1), (i * 41 % N) / N]);
  const sobra = (q, s) => Math.max(q == 2 ? 1 : 0, Math.round(N * (q == 0 ? 1 - .012 * Math.min(s, 20) : Math.exp(-s / (q == 1 ? 24 : 5)))));
  H(el, '<div class="w-row" id="lq"></div><div class="w-row"><button class="alt" id="l5">5 segundos</button><button class="alt" id="l10">10 segundos</button><button class="alt" id="l20">20 segundos</button></div><div class="fig" id="lf"></div><div class="row"><button class="or" id="lok">Esfregar</button><button class="alt" id="lz">Sujar de novo</button></div><div id="lm"></div>');
  function des(n, k) {
    let g = `<rect width="480" height="250" rx="12" fill="#E0F2FE"/>` + EMJ(240, 128, '🤲', 170);
    P.forEach(([x, y, o]) => { if (o < n / N) g += `<circle cx="${x + (k ? 3 * Math.sin(k * 60 + x) : 0)}" cy="${y}" r="6" fill="#22A34A" stroke="#fff" stroke-width="1.5"/>`; });
    if (k && q == 2) for (let i = 0; i < 16; i++) g += `<circle cx="${130 + i * 14 + 8 * Math.sin(k * 30 + i)}" cy="${70 + (i * 53 % 120)}" r="${8 + i % 3 * 4}" fill="#fff" opacity=".8" stroke="#93C5FD"/>`;
    if (k && q) for (let i = 0; i < 9; i++) g += `<path d="M${130 + i * 28} ${(k * 900 + i * 47) % 240} v12" stroke="#2457D6" stroke-width="4" stroke-linecap="round"/>`;
    $('lf').innerHTML = `<svg viewBox="0 0 480 250" style="width:100%;max-width:480px;display:block;margin:auto">${g}</svg>`; }
  function go() { $('lq').innerHTML = ['🧻 só pano seco', '💧 só água', '🧼 água e sabão'].map((t, i) => `<button class="${i == q ? 'or' : 'alt'}" data-q="${i}" style="font-size:16px">${t}</button>`).join(''); $('lq').querySelectorAll('button').forEach(b => b.onclick = () => { q = +b.dataset.q; suja(); });
    [5, 10, 20].forEach(v => { $('l' + v).className = v == s ? 'or' : 'alt'; $('l' + v).style.fontSize = '16px'; $('l' + v).onclick = () => { s = v; suja(); }; }); }
  function suja() { id++; msg('lm', 'As bolinhas verdes são os micróbios, bem aumentados.', 'info'); des(N, 0); go(); }
  $('lz').onclick = suja; $('lok').onclick = () => { const me = ++id, t0 = performance.now(), f = sobra(q, s); (function r(t) { if (me != id) return; const k = Math.min(1, Math.max(0, (t - t0) / (600 + s * 90))); des(N - (N - f) * k, k < 1 ? k + .001 : 0); if (k < 1) requestAnimationFrame(r); else msg('lm', (f == 1 ? `Sobrou 1 de ${N} bolinhas. ` : `Sobraram ${f} de ${N} bolinhas. `) + (f <= 3 ? 'Muito bem! Sabão e tempo: essa é a receita.' : q == 2 ? 'O sabão ajuda, mas falta tempo. Tente 20 segundos.' : 'Ainda ficou muito micróbio. Tente com sabão.'), f <= 3 ? 'ok' : 'info'); })(t0); };
  suja();
};
// Monte um rosto: cada escolha muda o desenho. Conta quantos rostos diferentes dá para montar.
W.retrato = function (el) {
  const O = { pele: ['tom de pele', PELE], cab: ['cabelo', ['liso', 'cacheado', 'crespo', 'sem cabelo']], cor: ['cor do cabelo', ['#1B120C', '#6B3E1E', '#C98B2B', '#B5451B']], olho: ['cor dos olhos', ['#4A2C17', '#15803D', '#2563EB', '#1B120C']], ex: ['detalhe', ['nada', 'óculos', 'sardas', 'aparelho no ouvido']] };
  let v = { pele: 2, cab: 1, cor: 0, olho: 0, ex: 0 }, tur = [];
  H(el, '<div class="fig" id="rf"></div><div id="rc"></div><div class="row"><button class="or" id="rg">Guardar na turma</button><button class="alt" id="rs">Sortear</button></div><div class="fig" id="rt" style="flex-wrap:wrap;gap:6px"></div><div id="rm"></div>');
  function rosto(v, w) {
    const p = PELE[v.pele], c = O.cor[1][v.cor], e = O.olho[1][v.olho]; let a = '', b = '';
    if (v.cab == 0) { a = `<path d="M38 80 Q34 22 100 22 Q166 22 162 80 V150 H38Z" fill="${c}"/>`; b = `<path d="M50 80 Q58 44 104 44 Q146 46 150 82 Q164 26 100 24 Q36 26 50 80Z" fill="${c}"/>`; }
    if (v.cab == 1 || v.cab == 2) { const n = v.cab == 1 ? 11 : 17, R = v.cab == 1 ? 17 : 22, d = v.cab == 1 ? 58 : 60; for (let i = 0; i < n; i++) { const t = Math.PI * (v.cab == 1 ? -.12 + 1.24 * i / (n - 1) : -.08 + 1.16 * i / (n - 1)); a += `<circle cx="${100 + d * Math.cos(t)}" cy="${88 - d * Math.sin(t)}" r="${R}" fill="${c}"/>`; } b = `<path d="M52 72 Q70 46 100 48 Q130 46 148 72 Q140 30 100 30 Q60 30 52 72Z" fill="${c}"/>`; }
    let g = `<path d="M50 200 Q54 158 100 158 Q146 158 150 200Z" fill="${OR}"/><rect x="86" y="138" width="28" height="30" fill="${p}"/>` + a + `<circle cx="49" cy="98" r="10" fill="${p}"/><circle cx="151" cy="98" r="10" fill="${p}"/><ellipse cx="100" cy="96" rx="50" ry="54" fill="${p}"/>` + b;
    [80, 120].forEach(x => g += `<ellipse cx="${x}" cy="94" rx="10" ry="8" fill="#fff"/><circle cx="${x}" cy="94" r="6" fill="${e}"/><circle cx="${x}" cy="94" r="2.6" fill="#111"/>`);
    g += '<path d="M100 98 l-5 14 h8" fill="none" stroke="#1F2937" stroke-width="2" opacity=".6"/><path d="M82 124 Q100 138 118 124" fill="none" stroke="#1F2937" stroke-width="3.5" stroke-linecap="round"/>';
    if (v.ex == 1) g += `<g fill="none" stroke="${NV}" stroke-width="3.5"><circle cx="80" cy="94" r="15"/><circle cx="120" cy="94" r="15"/><path d="M95 94 h10 M65 92 L50 88 M135 92 L150 88"/></g>`;
    if (v.ex == 2) g += [[70, 110], [77, 116], [66, 118], [130, 110], [123, 116], [134, 118]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="2" fill="#8B4A22"/>`).join('');
    if (v.ex == 3) g += `<path d="M152 88 q12 4 6 18 q-3 7 -8 6" fill="none" stroke="${BL}" stroke-width="5" stroke-linecap="round"/>`;
    return `<svg viewBox="10 0 180 200" width="${w}" height="${w * 200 / 180}">${g}</svg>`; }
  function go() { $('rf').innerHTML = rosto(v, 210);
    $('rc').innerHTML = Object.entries(O).map(([k, [n, L]]) => `<div class="w-row" style="margin:4px 0"><b style="min-width:100px">${n}</b>${L.map((x, i) => x[0] == '#' ? `<button data-o="${k}" data-i="${i}" aria-label="${n} ${i + 1}" style="background:${x};width:44px;height:40px;min-width:0;padding:0;border:4px solid ${v[k] == i ? OR : '#D7DEEA'}"></button>` : `<button data-o="${k}" data-i="${i}" class="${v[k] == i ? 'or' : 'alt'}" style="font-size:15px;padding:6px 9px">${x}</button>`).join('')}</div>`).join('');
    $('rc').querySelectorAll('button').forEach(b => b.onclick = () => { v[b.dataset.o] = +b.dataset.i; go(); });
    $('rt').style.display = tur.length ? '' : 'none'; $('rt').innerHTML = tur.map(x => rosto(x, 72)).join('');
    msg('rm', `Só com estas escolhas dá para montar <b>${fmt(4 ** 5)}</b> combinações. Na vida real há muito mais: ninguém é igual a ninguém!`, 'info'); }
  $('rg').onclick = () => { if (tur.length < 12) tur.push({ ...v }); go(); }; $('rs').onclick = () => { Object.keys(v).forEach(k => v[k] = rnd(0, 3)); go(); }; go();
};
// Braille: célula de 6 pontos (1 2 3 na coluna da esquerda, 4 5 6 na da direita)
const BRA = { a: '1', b: '12', c: '14', d: '145', e: '15', f: '124', g: '1245', h: '125', i: '24', j: '245', k: '13', l: '123', m: '134', n: '1345', o: '135', p: '1234', q: '12345', r: '1235', s: '234', t: '2345', u: '136', v: '1236', w: '2456', x: '1346', y: '13456', z: '1356' };
const BRS = (pal, letras, w) => pal.split('').map(c => { const L = BRA[c]; if (!L) return '<span style="display:inline-block;width:24px"></span>'; let g = '<rect x="2" y="2" width="56" height="84" rx="8" fill="#fff" stroke="#9AA8C7" stroke-width="2"/>'; for (let d = 0; d < 6; d++) { const on = L.includes(d + 1); g += `<circle cx="${18 + 24 * Math.floor(d / 3)}" cy="${20 + 24 * (d % 3)}" r="${on ? 8.5 : 3}" fill="${on ? NV : '#C9D2E6'}"/>`; } return `<svg viewBox="0 0 60 ${letras ? 112 : 88}" width="${w || 56}">${g}${letras ? T(30, 106, c.toUpperCase(), { fs: 20, w: 700 }) : ''}</svg>`; }).join('');
W.braille = function (el) {
  H(el, '<div class="ask" style="text-align:center">Seu nome: <input class="n" id="bn" maxlength="14" autocomplete="off" style="width:200px"></div><div class="row"><button class="or" id="bk">OK</button></div><div class="fig" id="bf" style="flex-wrap:wrap;gap:4px"></div><div id="bm"></div>');
  const go = () => { const s = $('bn').value.trim().toLowerCase(), l = s.normalize('NFD').replace(/[^a-z ]/g, ''); if (!l) { msg('bm', 'Escreva um nome e toque em OK.', 'info'); $('bf').style.display = 'none'; return; } $('bf').style.display = ''; $('bf').innerHTML = BRS(l, 1); msg('bm', (l != s ? 'No braille as letras com acento têm outro sinal. Aqui mostramos sem o acento. ' : '') + 'Os pontos grandes são os que ficam em relevo no papel.', 'info'); };
  $('bk').onclick = go; $('bn').value = 'pietra'; go();
};
// ---------------------------------------------------------------- céu e tempo (CI03): CEU() igual a ceu() em figsci.py
function CEU(h, o) {
  o = o || {}; const dia = h >= 6 && h < 18, cor = h < 5 || h >= 19 ? '#1B2545' : h < 7 || h >= 17 ? '#F9B37A' : '#AEDCFB', k = dia ? (h - 6) / 12 : ((h + 6) % 24) / 12, x = 138 - 116 * k, y = 72 - 52 * Math.sin(Math.PI * k);
  let g = `<clipPath id="cc"><rect width="160" height="100" rx="8"/></clipPath><g clip-path="url(#cc)"><rect width="160" height="100" fill="${cor}"/>`;
  if (dia) g += `<circle cx="${x}" cy="${y}" r="12" fill="#FACC15" stroke="${OR}" stroke-width="2"/>`;
  else { for (let i = 0; i < 16; i++) g += `<circle cx="${i * 47 % 156 + 2}" cy="${i * 29 % 62 + 4}" r="1.3" fill="#fff"/>`; g += `<circle cx="${x}" cy="${y}" r="11" fill="#F3F4F6"/><circle cx="${x + 5}" cy="${y - 3}" r="9.5" fill="${cor}"/>`; }
  g += `<path d="M0 78 Q80 66 160 78 V100 H0Z" fill="${dia ? GR : '#14402A'}"/><path d="M66 82 V62 L80 50 L94 62 V82Z" fill="#fff" stroke="${NV}"/><path d="M62 64 L80 48 L98 64" fill="none" stroke="${RD}" stroke-width="4"/><rect x="75" y="66" width="10" height="10" fill="${dia ? '#93C5FD' : '#FDE047'}" stroke="${NV}"/>`;
  (o.em || []).forEach((e, i) => g += EMJ([22, 44, 116, 138, 30][i], [90, 84, 88, 86, 60][i], e, 14));
  return `<svg viewBox="0 0 160 100" style="width:100%;max-width:${o.w || 440}px;display:block;margin:auto">${g}</g></svg>`;
}
// Um dia inteiro: arraste a hora. p: {quem: [[emoji, nome, [horas de atividade: início, fim], ...]], falas: [[início, fim, texto]]}
W.dia = function (el, p) {
  let h = p.h || 7, tm = 0; const ON = (x) => { const [a, b] = x[2]; return a < b ? h >= a && h < b : h >= a || h < b; };
  H(el, `<div class="fig" id="df" style="display:block"></div><div class="big" id="dh"></div><input type="range" id="dr" min="0" max="23" step="1" value="${h}" style="width:100%" aria-label="hora"><div class="row"><button class="or" id="dp">Passar o dia</button></div><div id="dl"></div><div id="dm"></div>`);
  function go() { $('dr').value = h; const on = (p.quem || []).filter(ON); $('df').innerHTML = CEU(h + .01, { em: on.map(x => x[0]) }); $('dh').innerHTML = `${h} ${h == 1 || h == 0 ? 'hora' : 'horas'} · <span class="r">${PERIODO(h)}</span>`;
    $('dl').innerHTML = (p.quem || []).length ? '<div style="text-align:center">' + p.quem.map(x => `<span class="w-item" style="opacity:${ON(x) ? 1 : .45};border-color:${ON(x) ? OR : '#D7DEEA'}">${x[0]} ${x[1]}${ON(x) ? '' : ' 💤'}</span>`).join('') + '</div>' : '';
    const f = (p.falas || []).find(x => h >= x[0] && h < x[1]); msg('dm', f ? f[2] : '', 'info'); }
  $('dr').oninput = () => { clearInterval(tm); h = +$('dr').value; go(); };
  $('dp').onclick = () => { clearInterval(tm); let n = 0; tm = setInterval(() => { h = (h + 1) % 24; go(); if (++n >= 24) clearInterval(tm); }, 650); }; go();
};
// A Terra gira: o boneco passa pelo claro e pelo escuro
W.gira = function (el) {
  let a = 0, on = 0, t0 = 0;
  H(el, '<div class="fig" id="gf" style="display:block"></div><div class="big" id="gb"></div><input type="range" id="gr" min="0" max="360" value="0" style="width:100%" aria-label="giro da Terra"><div class="row"><button class="or" id="gp">Girar</button></div><div class="nota">A Terra dá uma volta inteira em cerca de <b>24 horas</b>. Isso é um dia. O desenho não está em escala: o Sol é muito maior e está muito mais longe.</div>');
  function go() { const r = a * Math.PI / 180, cx = 330, cy = 130, L = a => `translate(${cx} ${cy}) rotate(${-a})`; const lado = Math.cos(r);
    let g = `<rect width="480" height="260" rx="10" fill="#0B1533"/><circle cx="60" cy="130" r="52" fill="#FACC15" stroke="${OR}" stroke-width="5"/>` + [80, 130, 180].map(y => `<path d="M130 ${y} H220 m-12 -6 l12 6 l-12 6" stroke="#FDE68A" stroke-width="4" fill="none"/>`).join('');
    g += `<g transform="${L(a)}"><circle r="84" fill="#3B82F6"/><path d="M-60 -30 q30 -40 50 -10 q14 26 -10 40 q-30 14 -40 -30z M10 20 q40 -20 50 10 q-4 30 -34 36 q-30 -10 -16 -46z" fill="#22A34A"/></g><path d="M${cx} ${cy - 84} A84 84 0 0 1 ${cx} ${cy + 84}Z" fill="#000" opacity=".62"/>`;
    g += `<g transform="${L(a)}"><g transform="translate(-84 0) rotate(-90)"><path d="M-6 0 L-4 -14 H4 L6 0Z" fill="${OR}"/><circle cy="-20" r="7" fill="#B97A4B"/></g></g>`;
    $('gf').innerHTML = `<svg viewBox="0 0 480 260" style="width:100%;max-width:480px;display:block;margin:auto">${g}</svg>`;
    $('gb').innerHTML = Math.abs(lado) < .2 ? (Math.sin(r) > 0 ? 'Anoitecendo 🌇' : 'Amanhecendo 🌅') : lado > 0 ? 'No boneco é dia ☀️' : 'No boneco é noite 🌙'; $('gr').value = a; }
  $('gr').oninput = () => { on = 0; a = +$('gr').value; go(); }; $('gp').onclick = () => { on = !on; $('gp').textContent = on ? 'Parar' : 'Girar'; t0 = performance.now(); (function f(t) { if (!on) { $('gp').textContent = 'Girar'; return; } a = (a + Math.max(0, t - t0) * .045) % 360; t0 = t; go(); requestAnimationFrame(f); })(t0); }; go();
};
// Calendário: toque num dia. Mostra ontem, amanhã e daqui a uma semana.
W.calendario = function (el, p) {
  let y = p.y || 2027, mo = p.mo || 3, d = 10; const F = x => `${SEMANA[x.getDay()]}, ${x.getDate()} de ${MESN[x.getMonth()]}`;
  H(el, '<div class="w-row"><button class="alt" id="ca">Mês anterior</button><button class="alt" id="cp">Próximo mês</button></div><div class="fig" id="cf"></div><div class="nota" id="cn"></div>');
  function go() { const D = k => new Date(y, mo - 1, d + k), w = D(7); $('cf').innerHTML = CAL(y, mo, Object.assign({ [d]: OR }, w.getMonth() == mo - 1 ? { [w.getDate()]: BL } : {}));
    const t = $('cf').querySelectorAll('svg > text, svg > rect'); let n = 0; $('cf').querySelectorAll('rect[height="34"]').forEach(r => { const k = ++n, f = () => { d = k; go(); }; r.style.cursor = 'pointer'; r.onclick = f; const x = r.nextElementSibling; if (x) x.onclick = f; });
    $('cn').innerHTML = `<b>Hoje:</b> ${F(D(0))}<br><b>Ontem:</b> ${F(D(-1))}<br><b>Amanhã:</b> ${F(D(1))}<br><b>Daqui a uma semana (azul):</b> ${F(w)}. O dia da semana é o mesmo!<br>${MESN[mo - 1][0].toUpperCase() + MESN[mo - 1].slice(1)} tem <b>${new Date(y, mo, 0).getDate()} dias</b>.`; }
  const muda = k => { const x = new Date(y, mo - 1 + k, 1); y = x.getFullYear(); mo = x.getMonth() + 1; d = Math.min(d, new Date(y, mo, 0).getDate()); go(); }; $('ca').onclick = () => muda(-1); $('cp').onclick = () => muda(1); go();
};
// ---------------------------------------------------------------- segurança em casa (CI04)
// Ache na cena: toque em tudo o que é resposta. p: {pede, cenas: [{n, parede, chao, extra, itens: [[emoji, x, y, tamanho, 1 = é resposta, frase]]}]}
W.acha = function (el, p) {
  let c = 0, on = {}, fim = 0;
  H(el, '<div class="w-row" id="ac"></div><div class="fig" id="af" style="display:block"></div><div class="nota" id="an" style="text-align:center"></div><div class="row"><button class="or" id="aok">OK</button><button class="alt" id="az">Recomeçar</button></div><div id="am"></div>');
  function go() {
    const s = p.cenas[c]; $('ac').innerHTML = p.cenas.length > 1 ? p.cenas.map((x, j) => `<button class="${j == c ? 'or' : 'alt'}" data-j="${j}" style="font-size:16px">${x.n}</button>`).join('') : '';
    $('ac').querySelectorAll('button').forEach(b => b.onclick = () => { c = +b.dataset.j; novo(); });
    let g = `<rect width="480" height="320" rx="12" fill="${s.parede}"/><path d="M0 210 H480 V308 Q480 320 468 320 H12 Q0 320 0 308Z" fill="${s.chao}"/>${s.extra || ''}`;
    s.itens.forEach((t, k) => { const cor = fim ? (t[4] ? GR : on[k] ? RD : 'none') : on[k] ? OR : 'none', R = t[3] * .72;
      g += `<g data-k="${k}" style="cursor:pointer"><circle cx="${t[1]}" cy="${t[2]}" r="${R}" fill="${on[k] || cor != 'none' ? '#fff' : 'transparent'}" fill-opacity=".75" stroke="${cor}" stroke-width="5"/>${EMJ(t[1], t[2], t[0], t[3])}</g>`; });
    $('af').innerHTML = `<svg viewBox="0 0 480 320" style="width:100%;max-width:480px;display:block;margin:auto">${g}</svg>`;
    $('af').querySelectorAll('g[data-k]').forEach(e => e.onclick = () => { if (fim) return; const k = +e.dataset.k; on[k] = !on[k]; go(); });
    const n = s.itens.filter(t => t[4]).length; $('an').innerHTML = `${p.pede} Há <b>${n}</b> nesta cena. Você marcou <b>${Object.values(on).filter(Boolean).length}</b>.`;
  }
  function novo() { on = {}; fim = 0; msg('am', ''); go(); }
  $('aok').onclick = () => { if (!Object.values(on).some(Boolean)) { msg('am', 'Toque em alguma coisa da cena primeiro.', 'info'); return; }
    const L = p.cenas[c].itens, ok = L.every((t, k) => !!on[k] == !!t[4]); fim = 1; go();
    msg('am', (ok ? 'Certo! Você achou tudo.' : 'Quase! Veja o que está circulado de verde.') + '<br>' + L.filter((t, k) => t[4] || on[k]).map(t => `${t[0]} ${t[5]}`).join('<br>'), ok ? 'ok' : 'info'); };
  $('az').onclick = novo; go();
};
// Tampa de segurança: só girar não abre; é preciso apertar e girar ao mesmo tempo
W.trava = function (el) {
  let ap = 0, a = 0, ab = 0, id = 0;
  H(el, '<div class="fig" id="vf" style="display:block"></div><div class="w-row"><button id="va"></button><button class="or" id="vg">Girar a tampa</button></div><div class="row"><button class="alt" id="vz">Fechar o frasco</button></div><div id="vm"></div>');
  function go() { const y = ab ? 18 : ap ? 64 : 52; let g = `<rect width="480" height="250" rx="12" fill="#EEF3FF"/><path d="M196 104 H284 V120 Q304 128 304 146 V222 Q304 232 294 232 H186 Q176 232 176 222 V146 Q176 128 196 120Z" fill="#F7A34B" stroke="${NV}" stroke-width="3"/><rect x="188" y="156" width="104" height="48" rx="4" fill="#fff"/>` + T(240, 186, 'REMÉDIO', { fs: 17 });
    if (!ap && !ab) g += `<path d="M206 104 v-6 M240 104 v-6 M274 104 v-6" stroke="${RD}" stroke-width="5"/>`;
    g += `<g transform="translate(240 ${y})"><rect x="-52" y="0" width="104" height="40" rx="6" fill="#fff" stroke="${NV}" stroke-width="3"/>`; for (let i = 0; i < 9; i++) { const x = 50 * Math.sin((a + i * 40) * Math.PI / 180); if (Math.cos((a + i * 40) * Math.PI / 180) > 0) g += `<path d="M${x} 4 V36" stroke="#9AA8C7" stroke-width="3"/>`; } g += '</g>';
    if (ap && !ab) g += `<path d="M240 12 V50 m-12 -12 l12 12 l12 -12" stroke="${OR}" stroke-width="7" fill="none"/>`;
    $('vf').innerHTML = `<svg viewBox="0 0 480 250" style="width:100%;max-width:480px;display:block;margin:auto">${g}</svg>`; $('va').textContent = ap ? 'Apertando ✓' : 'Apertar para baixo'; $('va').className = ap ? 'or' : 'alt'; }
  $('va').onclick = () => { if (ab) return; ap = !ap; go(); };
  $('vg').onclick = () => { if (ab) return; const me = ++id, t0 = performance.now(), a0 = a; (function f(t) { if (me != id) return; const k = Math.min(1, Math.max(0, (t - t0) / 900)); a = a0 + 120 * k; go(); if (k < 1) requestAnimationFrame(f); else if (ap) { ab = 1; go(); msg('vm', 'Abriu! Foi preciso apertar <b>e</b> girar juntos. Uma criança pequena quase nunca descobre.', 'ok'); } else msg('vm', 'Clec, clec! A tampa gira, mas não abre. Falta fazer mais alguma coisa ao mesmo tempo.', 'info'); })(t0); };
  $('vz').onclick = () => { id++; ap = ab = 0; msg('vm', 'Tente abrir o frasco.', 'info'); go(); }; msg('vm', 'Tente abrir o frasco.', 'info'); go();
};
// Fumaça sobe: arraste a quantidade de fumaça; o alarme do teto toca; a criança anda em pé ou agachada
W.fumaca = function (el) {
  let q = 0, ag = 0;
  H(el, '<div class="fig" id="uf" style="display:block"></div><div class="nota" style="text-align:center">Quantidade de fumaça</div><input type="range" id="ur" min="0" max="10" value="0" style="width:100%" aria-label="fumaça"><div class="w-row"><button id="u0">🚶 em pé</button><button id="u1">🧎 abaixado</button></div><div id="um"></div>');
  function go() { const b = 40 + q * 14, al = q >= 2, cab = ag ? 172 : 118; let g = `<rect width="480" height="260" rx="12" fill="#FEF6E7"/><rect y="222" width="480" height="38" fill="#D8B48A"/><path d="M392 92 H452 V222 H392Z" fill="#B98A55" stroke="${NV}" stroke-width="3"/><circle cx="402" cy="160" r="4" fill="${YE}"/>` + T(422, 84, 'SAÍDA', { fs: 15, c: GR });
    g += EMJ(60, 200, q ? '🔥' : '🧺', 48); if (q) { g += `<rect x="0" y="0" width="480" height="${b}" rx="12" fill="#6B7280" opacity="${.35 + q * .05}"/>`; for (let i = 0; i < 9; i++) g += `<circle cx="${30 + i * 53}" cy="${b - 4}" r="${20 + i % 3 * 5}" fill="#6B7280" opacity="${.3 + q * .04}"/>`; }
    g += `<rect x="212" y="4" width="56" height="16" rx="5" fill="#fff" stroke="${NV}" stroke-width="2"/><circle cx="240" cy="12" r="4" fill="${al ? RD : GR}"/>` + (al ? T(240, 42, 'BIP! BIP! BIP!', { fs: 18, c: '#fff' }) : '');
    g += ag ? `<g stroke="${NV}" stroke-width="3"><path d="M206 194 L262 190 L286 222 M216 196 L210 222 L188 222" fill="none" stroke="${BL}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g><circle cx="284" cy="172" r="16" fill="#B97A4B"/>` : `<path d="M240 136 V182 M240 182 L228 222 M240 182 L254 222 M240 146 L220 170 M240 146 L262 168" stroke="${BL}" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="240" cy="118" r="17" fill="#B97A4B"/>`;
    $('uf').innerHTML = `<svg viewBox="0 0 480 260" style="width:100%;max-width:480px;display:block;margin:auto">${g}</svg>`; $('u0').className = ag ? 'alt' : 'or'; $('u1').className = ag ? 'or' : 'alt';
    const no = q && b + 12 > cab; msg('um', !q ? 'Sem fumaça, o alarme fica quieto. Arraste a bolinha.' : !al ? 'Um pouquinho de fumaça subiu. Continue.' : no ? (ag ? 'A fumaça já desceu demais. Era para ter saído logo no primeiro bip!' : 'O rosto está dentro da fumaça! Toque em “abaixado”.') : ag ? 'Perto do chão o ar está mais limpo. Vá abaixado até a saída e não volte!' : 'O alarme tocou! A fumaça quente sobe. Saia já.', no ? 'bad' : ag && al ? 'ok' : 'info'); }
  $('ur').oninput = () => { q = +$('ur').value; go(); }; $('u0').onclick = () => { ag = 0; go(); }; $('u1').onclick = () => { ag = 1; go(); }; go();
};
// Dispositivo DR: com ele, o circuito desliga quando a eletricidade foge
W.dr = function (el) {
  let dr = 1, fug = 0, off = 0, tm = 0;
  H(el, '<div class="w-row"><button id="r1">com DR</button><button id="r0">sem DR</button></div><div class="fig" id="rf" style="display:block"></div><div class="row"><button class="or" id="rok">Fio descascado encosta na máquina</button><button class="alt" id="rz">Consertar</button></div><div id="rm"></div>');
  function go() { let g = '<rect width="480" height="240" rx="12" fill="#EEF3FF"/><rect y="206" width="480" height="34" fill="#B98A55"/>' + `<rect x="24" y="60" width="96" height="100" rx="8" fill="#fff" stroke="${NV}" stroke-width="3"/>` + T(72, 84, dr ? 'quadro + DR' : 'quadro', { fs: 14 }) + `<rect x="56" y="96" width="32" height="48" rx="5" fill="#C9D2E6"/><rect x="60" y="${off ? 122 : 100}" width="24" height="18" rx="4" fill="${off ? RD : GR}"/>`;
    g += `<path d="M120 100 H296 M120 122 H296" stroke="${off ? '#9AA8C7' : OR}" stroke-width="5"/>`; if (!off) for (let i = 0; i < 4; i++) g += `<path d="M${146 + i * 40} 92 l10 8 l-10 8 M${156 + i * 40} 114 l-10 8 l10 8" stroke="${OR}" stroke-width="3" fill="none"/>`;
    g += `<rect x="296" y="66" width="110" height="140" rx="8" fill="#fff" stroke="${NV}" stroke-width="3"/><circle cx="351" cy="142" r="38" fill="#93C5FD" stroke="${NV}" stroke-width="3"/>` + T(351, 90, off ? 'desligada' : 'ligada', { fs: 15 });
    if (fug) g += off ? EMJ(442, 130, '✅', 40) : `<path d="M351 206 V228 m-10 -8 l10 10 l10 -10" stroke="${RD}" stroke-width="6" fill="none"/>` + EMJ(442, 130, '⚡', 48);
    $('rf').innerHTML = `<svg viewBox="0 0 480 240" style="width:100%;max-width:480px;display:block;margin:auto">${g}</svg>`; $('r1').className = dr ? 'or' : 'alt'; $('r0').className = dr ? 'alt' : 'or'; }
  const z = t => { clearTimeout(tm); fug = off = 0; msg('rm', t || 'Tudo certo: a eletricidade que vai é igual à que volta.', 'info'); go(); };
  $('r1').onclick = () => { dr = 1; z(); }; $('r0').onclick = () => { dr = 0; z(); }; $('rz').onclick = () => z();
  $('rok').onclick = () => { clearTimeout(tm); fug = 1; off = 0; go(); if (dr) { msg('rm', 'A eletricidade está fugindo...', 'info'); tm = setTimeout(() => { off = 1; go(); msg('rm', 'O DR percebeu a fuga e desligou tudo. De verdade, ele leva bem menos de um segundo!', 'ok'); }, 700); } else msg('rm', 'Sem DR, a máquina continua ligada e quem encostar nela pode levar um choque. Perigo!', 'bad'); }; z();
};
// Telefone de emergência: leia a situação e disque. p.casos: [[emoji, situação, número certo, explicação]]
W.disca = function (el, p) {
  let k = 0, n = '', fim = 0; const L = shuffle(p.casos.slice());
  H(el, '<div class="fig" id="bf" style="display:block;text-align:center"></div><div class="big" id="bv" style="letter-spacing:6px;min-height:44px"></div><div id="bt" style="display:grid;grid-template-columns:repeat(3,72px);gap:8px;justify-content:center"></div><div class="row"><button class="or" id="bok">Ligar</button><button class="alt" id="bn">Outra situação</button></div><div id="bm"></div>');
  $('bt').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(x => x === '' ? '<span></span>' : `<button class="alt" data-n="${x}" style="font-size:22px;min-width:0">${x}</button>`).join('');
  $('bt').querySelectorAll('button').forEach(b => b.onclick = () => { if (fim) return; n = b.dataset.n == '⌫' ? n.slice(0, -1) : (n + b.dataset.n).slice(0, 3); $('bv').textContent = n || '···'; });
  function go() { n = ''; fim = 0; $('bv').textContent = '···'; msg('bm', ''); $('bf').innerHTML = `<div style="font-size:72px;line-height:1.2">${L[k][0]}</div><div style="font-size:18px">${L[k][1]}</div>`; }
  $('bok').onclick = () => { if (n.length < 3) { msg('bm', 'Disque os três números primeiro. É de brincadeira: a página não liga de verdade.', 'info'); return; } const ok = n == L[k][2]; fim = ok; msg('bm', (ok ? 'Certo! ' : 'Ainda não. Pense em quem ajuda nesse caso. ') + (ok ? L[k][3] : '192 é o SAMU, 193 são os Bombeiros e 190 é a Polícia.'), ok ? 'ok' : 'bad'); };
  $('bn').onclick = () => { k = (k + 1) % L.length; go(); }; go();
};
// ---------------------------------------------------------------- plantas (CI05): PLANTA() tem os mesmos traços de planta() em figsci.py
// o: {alt: 0 a 1, cor, flor, fruto, tomba: -30 a 30 (graus), murcha: 0 a 1, on: parte em destaque}. Base do caule em (240, 200); desenho de 480 x 300.
function PLANTA(o) {
  o = Object.assign({ alt: 1, cor: '#22A34A', tomba: 0, murcha: 0 }, o); const h = 30 + 130 * o.alt, X = k => 240 + Math.sin(o.tomba * Math.PI / 180) * h * k * k, Y = k => 200 - h * k, st = p => o.on == p ? `stroke="${OR}" stroke-width="5"` : `stroke="${NV}" stroke-width="1.5"`;
  let g = `<rect width="480" height="300" rx="12" fill="#E0F2FE"/><path d="M0 200 H480 V288 Q480 300 468 300 H12 Q0 300 0 288Z" fill="#8B5E3C"/>`;
  const rz = .35 + .65 * o.alt; g += `<g data-p="raiz" style="cursor:pointer" fill="none" stroke="${o.on == 'raiz' ? OR : '#F1DDB8'}" stroke-width="${o.on == 'raiz' ? 9 : 6}" stroke-linecap="round"><path d="M240 200 V${200 + 80 * rz} M240 ${200 + 20 * rz} Q${240 - 40 * rz} ${200 + 34 * rz} ${240 - 66 * rz} ${200 + 62 * rz} M240 ${200 + 26 * rz} Q${240 + 40 * rz} ${200 + 38 * rz} ${240 + 70 * rz} ${200 + 58 * rz} M240 ${200 + 50 * rz} L${240 - 28 * rz} ${200 + 80 * rz} M240 ${200 + 50 * rz} L${240 + 30 * rz} ${200 + 82 * rz}"/><rect x="150" y="204" width="180" height="90" fill="transparent" stroke="none"/></g>`;
  g += `<g data-p="caule" style="cursor:pointer"><path d="M240 200 Q240 ${Y(.5)} ${X(1)} ${Y(1)}" fill="none" stroke="${o.on == 'caule' ? OR : o.cor}" stroke-width="${7 + 5 * o.alt}" stroke-linecap="round"/></g>`;
  [[.35, -1], [.5, 1], [.7, -1], [.85, 1]].forEach(([k, s], i) => { if (o.alt < .15 * i) return; const L = (22 + 34 * o.alt), x = X(k), y = Y(k), a = s * (-20 + 95 * o.murcha); g += `<g data-p="folha" style="cursor:pointer" transform="translate(${x} ${y}) rotate(${a}) scale(${s} 1)"><path d="M0 0 Q${L * .5} ${-L * .55} ${L * 1.25} 0 Q${L * .5} ${L * .4} 0 0Z" fill="${o.cor}" ${st('folha')}/><path d="M4 0 H${L}" stroke="#fff" stroke-opacity=".6" stroke-width="2"/></g>`; });
  if (o.flor) { const x = X(1), y = Y(1) - 6; g += `<g data-p="flor" style="cursor:pointer">`; for (let i = 0; i < 8; i++) g += `<ellipse cx="${x}" cy="${y - 17}" rx="8" ry="14" fill="#F472B6" ${st('flor')} transform="rotate(${i * 45} ${x} ${y})"/>`; g += `<circle cx="${x}" cy="${y}" r="10" fill="${YE}" stroke="${NV}"/></g>`; }
  if (o.fruto) { const x = X(.6) + 34, y = Y(.6) + 14; g += `<g data-p="fruto" style="cursor:pointer"><path d="M${X(.62)} ${Y(.62)} Q${x - 6} ${y - 30} ${x} ${y - 12}" stroke="${o.cor}" stroke-width="4" fill="none"/><circle cx="${x}" cy="${y + 4}" r="17" fill="${RD}" ${st('fruto')}/><path d="M${x - 8} ${y - 11} l8 5 l8 -5" stroke="${GR}" stroke-width="4" fill="none"/></g>`; }
  return g;
}
const PSVG = (g, h) => `<svg viewBox="0 0 480 ${h || 300}" style="width:100%;max-width:480px;display:block;margin:auto">${g}</svg>`;
// Toque numa parte da planta. p: {partes: {raiz: [título, texto], ...}}
W.planta = function (el, p) {
  let on = 'raiz'; const N = Object.keys(p.partes); H(el, '<div class="fig" id="qf" style="display:block"></div><div class="w-row" id="qb"></div><div class="nota" id="qn"></div>');
  function go() { $('qf').innerHTML = PSVG(PLANTA({ flor: 1, fruto: 1, on })); $('qf').querySelectorAll('[data-p]').forEach(e => e.onclick = () => { on = e.dataset.p; go(); });
    $('qb').innerHTML = N.map(k => `<button class="${k == on ? 'or' : 'alt'}" data-k="${k}" style="font-size:16px">${p.partes[k][0]}</button>`).join(''); $('qb').querySelectorAll('button').forEach(b => b.onclick = () => { on = b.dataset.k; go(); }); $('qn').innerHTML = p.partes[on][1]; }
  go();
};
// Horta virtual: escolha água e luz e veja a planta por 14 dias
W.horta = function (el) {
  let ag = 1, lz = 2, d = 0, tm = 0;
  H(el, '<div class="w-row" id="ha"></div><div class="w-row" id="hl"></div><div class="fig" id="hf" style="display:block"></div><div class="big" id="hd"></div><input type="range" id="hr" min="0" max="14" value="0" style="width:100%" aria-label="dia"><div class="row"><button class="or" id="hp">Passar os dias</button></div><div id="hm"></div>');
  const bt = (id, L, v, f) => { $(id).innerHTML = L.map((t, i) => `<button class="${i == v ? 'or' : 'alt'}" data-i="${i}" style="font-size:15px">${t}</button>`).join(''); $(id).querySelectorAll('button').forEach(b => b.onclick = () => { f(+b.dataset.i); clearInterval(tm); d = 0; go(); }); };
  function go() {
    bt('ha', ['🚱 sem água', '💧 água certa', '🌊 água demais'], ag, i => ag = i); bt('hl', ['📦 no escuro', '🪟 luz de um lado', '☀️ luz de cima'], lz, i => lz = i);
    const k = d / 14; let o = { alt: .3 + .7 * k, tomba: 0, murcha: 0, cor: '#22A34A' }, t;
    if (ag == 0) { o = { alt: .3 + .06 * Math.min(1, 3 * k), murcha: Math.min(1, 1.6 * k), cor: k > .6 ? '#B98A55' : k > .3 ? '#A3B744' : '#22A34A' }; o.tomba = 42 * o.murcha; t = 'Sem água, as folhas murcham e a planta seca.'; }
    else if (ag == 2) { o = { alt: .3 + .2 * k, murcha: .8 * k, cor: k > .4 ? '#C9B93A' : '#22A34A' }; t = 'Com água demais, falta ar para a raiz, e ela apodrece.'; }
    else if (lz == 0) { o = { alt: .3 + .6 * k, murcha: .5 * k, cor: k > .3 ? '#E6E08A' : '#7CBF4B' }; t = 'No escuro, ela estica procurando a luz, fica amarela e fraca. Depois de um tempo, morre.'; }
    else if (lz == 1) { o.tomba = 32 * k; t = 'A planta se inclina para o lado da luz!'; } else t = 'Água certa e luz: a planta cresce verde e firme.';
    if (ag == 1 && lz && d >= 13) o.flor = 1;
    let g = PLANTA(o); if (lz == 0) g += '<rect width="480" height="200" fill="#0B1533" opacity=".45"/>'; if (lz == 1) g += EMJ(440, 60, '☀️', 60); if (lz == 2) g += EMJ(240, 24, '☀️', 44); if (ag) for (let i = 0; i < (ag == 2 ? 14 : 5); i++) g += EMJ(60 + (i * 97) % 380, 222 + (i * 37) % 66, '💧', 16);
    $('hf').innerHTML = PSVG(g); $('hd').innerHTML = d ? `Dia <span class="r">${d}</span>` : 'Começo'; $('hr').value = d; msg('hm', d < 5 ? 'Observe a planta por alguns dias.' : t, d < 5 ? 'info' : ag == 1 && lz ? 'ok' : 'bad'); }
  $('hr').oninput = () => { clearInterval(tm); d = +$('hr').value; go(); }; $('hp').onclick = () => { clearInterval(tm); d = 0; go(); tm = setInterval(() => { d++; go(); if (d >= 14) clearInterval(tm); }, 380); }; go();
};
// O caminho da água: flor branca em água colorida
W.corante = function (el) {
  let h = 0, c = 0, tm = 0; const C = [['azul', '#3B82F6'], ['vermelha', '#EF4444'], ['roxa', '#A855F7']];
  H(el, '<div class="w-row" id="kc"></div><div class="fig" id="kf" style="display:block"></div><div class="big" id="kh"></div><input type="range" id="kr" min="0" max="24" value="0" style="width:100%" aria-label="horas"><div class="row"><button class="or" id="kp">Passar as horas</button></div><div id="km"></div>');
  function go() { const cor = C[c][1], k = h / 24, sobe = Math.min(1, k / .4), pin = Math.max(0, (k - .35) / .65);
    $('kc').innerHTML = C.map((x, i) => `<button class="${i == c ? 'or' : 'alt'}" data-i="${i}" style="font-size:16px">água ${x[0]}</button>`).join(''); $('kc').querySelectorAll('button').forEach(b => b.onclick = () => { c = +b.dataset.i; go(); });
    let g = `<rect width="480" height="300" rx="12" fill="#EEF3FF"/><path d="M240 270 V100" stroke="#22A34A" stroke-width="14"/><path d="M240 270 V${270 - 170 * sobe}" stroke="${cor}" stroke-width="5"/><path d="M240 190 q40 -40 70 -14 q-30 30 -70 14z" fill="#22A34A" stroke="${NV}"/>`;
    for (let i = 0; i < 10; i++) g += `<g transform="rotate(${i * 36} 240 82)"><ellipse cx="240" cy="50" rx="13" ry="26" fill="#fff" stroke="#9AA8C7" stroke-width="2"/><ellipse cx="240" cy="50" rx="13" ry="26" fill="${cor}" opacity="${.75 * pin}"/></g>`;
    g += `<circle cx="240" cy="82" r="15" fill="${YE}"/><path d="M190 190 V282 H290 V190" fill="none" stroke="${NV}" stroke-width="4"/><rect x="192" y="${212 + 14 * k}" width="96" height="${68 - 14 * k}" fill="${cor}" opacity=".45"/>`;
    $('kf').innerHTML = PSVG(g); $('kh').innerHTML = `<span class="r">${h}</span> ${h == 1 ? 'hora' : 'horas'}`; $('kr').value = h;
    msg('km', !h ? 'A flor branca está num copo de água colorida.' : sobe < 1 ? 'A água sobe por canudinhos muito finos dentro do caule.' : pin < .9 ? 'A cor chegou às pétalas!' : 'A flor mudou de cor, e o copo ficou com menos água.', 'info'); }
  $('kr').oninput = () => { clearInterval(tm); h = +$('kr').value; go(); }; $('kp').onclick = () => { clearInterval(tm); h = 0; go(); tm = setInterval(() => { h++; go(); if (h >= 24) clearInterval(tm); }, 260); }; go();
};
// Quem é maior? Compara dois itens em barras na mesma escala. p.itens: [[emoji, nome, medida em metros, texto da medida]]
W.altura = function (el, p) {
  let a = 0, b = p.itens.length - 1;
  H(el, '<div class="nota"><b>1.</b> Escolha o primeiro</div><div id="xa" style="text-align:center"></div><div class="nota"><b>2.</b> Escolha o segundo</div><div id="xb" style="text-align:center"></div><div class="fig" id="xf" style="display:block"></div><div id="xm"></div>');
  function go() { const L = p.itens, m = Math.max(L[a][2], L[b][2]); [['xa', a, k => a = k], ['xb', b, k => b = k]].forEach(([id, v, f]) => { $(id).innerHTML = L.map((x, k) => `<span class="w-item${k == v ? ' on' : ''}" data-k="${k}">${x[0]} ${x[1]}</span>`).join(''); $(id).querySelectorAll('span').forEach(e => e.onclick = () => { f(+e.dataset.k); go(); }); });
    const bar = (x, i, c) => { const h = Math.max(2, 200 * L[i][2] / m); return `<rect x="${x - 40}" y="${240 - h}" width="80" height="${h}" rx="4" fill="${c}"/>` + EMJ(x, Math.max(26, 218 - h), L[i][0], 36) + T(x, 264, L[i][1], { fs: 17 }) + T(x, 284, L[i][3], { fs: 16, c: OR }); };
    $('xf').innerHTML = PSVG(`<rect width="480" height="300" rx="12" fill="#F7F9FE"/><path d="M40 240 H440" stroke="${NV}" stroke-width="3"/>` + bar(150, a, GR) + bar(330, b, BL)); const r = L[a][2] / L[b][2], q = Math.round(Math.max(r, 1 / r)), g = r > 1 ? a : b, s = r > 1 ? b : a;
    msg('xm', a == b ? 'É o mesmo! Escolha outro para comparar.' : q < 2 ? `${L[g][0]} ${L[g][1]} ${p.rot == 'anos' ? 'vive um pouco mais' : 'é um pouco maior'} que ${L[s][0]} ${L[s][1]}.` : p.rot == 'anos' ? `${L[g][0]} ${L[g][1]}: ${L[g][3]}. Vive cerca de <b>${q}</b> vezes o tempo de ${L[s][0]} ${L[s][1]}.` : p.fila ? `Para dar o comprimento de ${L[g][0]} ${L[g][1]}, é preciso pôr cerca de <b>${q}</b> ${L[s][0]} em fila!` : `Uma altura de ${L[g][0]} é igual a cerca de <b>${q}</b> de ${L[s][0]} empilhados.`, 'info'); }
  go();
};
// ---------------------------------------------------------------- animais (CI06)
// Junte os animais por uma característica. p: {crit: [[nome, {valor: rótulo}]], animais: [[emoji, nome, [valor em cada critério]]]}
W.grupos = function (el, p) {
  let c = 0; const COR = ['#FFF1E4', '#E0F2FE', '#DCFCE7', '#F3E8FF', '#FEF9C3'];
  H(el, '<div class="nota"><b>Juntar por:</b></div><div class="w-row" id="yc"></div><div id="yg"></div><div class="nota" id="yn"></div>');
  function go() { $('yc').innerHTML = p.crit.map((x, j) => `<button class="${j == c ? 'or' : 'alt'}" data-j="${j}" style="font-size:16px">${x[0]}</button>`).join(''); $('yc').querySelectorAll('button').forEach(b => b.onclick = () => { c = +b.dataset.j; go(); });
    const G = p.crit[c][1].map((t, v) => [t, p.animais.filter(a => a[2][c] == v)]).filter(g => g[1].length);
    $('yg').innerHTML = G.map((g, i) => `<div style="background:${COR[i % 5]};border-radius:14px;padding:8px 12px;margin:8px 0"><b>${g[0]}</b> (${g[1].length})<div style="font-size:34px;line-height:1.35">${g[1].map(a => `<span title="${a[1]}">${a[0]}</span>`).join(' ')}</div><div style="font-size:15px">${g[1].map(a => a[1]).join(', ')}</div></div>`).join('');
    $('yn').innerHTML = `São sempre os mesmos <b>${p.animais.length}</b> animais. Mudou a característica, mudaram os grupos: agora são <b>${G.length}</b>.`; }
  go();
};
// Adivinhe o animal com perguntas de sim ou não. p: {perg: [texto], animais: [[emoji, nome, [0/1 em cada pergunta]]]}
W.adivinha = function (el, p) {
  let alvo, fora, feitas, fim;
  H(el, '<div id="vb" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:6px"></div><div class="nota" id="vn"></div><div id="vp" style="text-align:center"></div><div class="row"><button class="or" id="vno">Outro animal</button></div><div id="vm"></div>');
  function novo() { alvo = p.animais[rnd(0, p.animais.length - 1)]; fora = new Set(); feitas = []; fim = 0; msg('vm', ''); go(); }
  function go() { $('vb').innerHTML = p.animais.map((a, i) => `<div data-i="${i}" style="text-align:center;border:2px solid ${fim && a == alvo ? GR : '#D7DEEA'};border-radius:12px;padding:4px;cursor:pointer;opacity:${fora.has(i) ? .2 : 1}"><div style="font-size:34px;line-height:1.2">${a[0]}</div><div style="font-size:14px">${a[1]}</div></div>`).join('');
    $('vb').querySelectorAll('[data-i]').forEach(e => e.onclick = () => { if (fim) return; const i = +e.dataset.i; if (fora.has(i)) return; if (p.animais[i] == alvo) { fim = 1; go(); msg('vm', `Isso! É ${alvo[1]}. Você fez ${feitas.length} ${feitas.length == 1 ? 'pergunta' : 'perguntas'}.`, 'ok'); } else { fora.add(i); go(); msg('vm', `Não é ${p.animais[i][1]}. Faça mais perguntas.`, 'bad'); } });
    $('vn').innerHTML = `Pensei num animal. Faça perguntas e toque nele quando souber. Ainda há <b>${p.animais.length - fora.size}</b> possíveis.`;
    $('vp').innerHTML = p.perg.map((t, i) => { const f = feitas.find(x => x == i) !== undefined; return `<span class="w-item${f ? ' on' : ''}" data-q="${i}">${t}${f ? (alvo[2][i] ? ' <b>Sim</b>' : ' <b>Não</b>') : ''}</span>`; }).join('');
    $('vp').querySelectorAll('span[data-q]').forEach(e => e.onclick = () => { const q = +e.dataset.q; if (fim || feitas.includes(q)) return; feitas.push(q); p.animais.forEach((a, i) => { if (!!a[2][q] != !!alvo[2][q]) fora.add(i); }); go(); msg('vm', alvo[2][q] ? 'Sim!' : 'Não!', 'info'); }); }
  $('vno').onclick = novo; novo();
};
// Corrida dos animais: velocidades em km por hora; a pista tem 100 metros. p.itens: [[emoji, nome, km/h, como se move]]
W.corrida = function (el, p) {
  let a = 1, b = 3, id = 0; H(el, '<div class="nota"><b>Raia 1</b></div><div id="wa" style="text-align:center"></div><div class="nota"><b>Raia 2</b></div><div id="wb" style="text-align:center"></div><div class="fig" id="wf" style="display:block"></div><div class="row"><button class="or" id="wk">Já!</button></div><div id="wm"></div>');
  const seg = i => 100 / (p.itens[i][2] / 3.6), tx = s => s < 90 ? `${Math.round(s)} segundos` : s < 5400 ? `${Math.round(s / 60)} minutos` : `${Math.round(s / 3600)} horas`;
  function pinta(t) { const L = [a, b].map(i => Math.min(1, t / seg(i))); let g = `<rect width="480" height="200" rx="12" fill="#CDEBB8"/>` + [55, 145].map((y, k) => `<rect x="10" y="${y - 34}" width="460" height="68" rx="8" fill="#E9C99B"/>` + T(34, y - 18, `raia ${k + 1}`, { fs: 13 })).join('') + `<path d="M440 21 V179" stroke="#fff" stroke-width="8" stroke-dasharray="10 10"/>`;
    [a, b].forEach((i, k) => g += `<g transform="translate(${50 + 380 * L[k]} ${[60, 150][k]}) scale(-1 1)">${EMJ(0, 0, p.itens[i][0], 44)}</g>`); $('wf').innerHTML = PSVG(g, 200); }
  function go() { id++; [['wa', a, k => a = k], ['wb', b, k => b = k]].forEach(([d, v, f]) => { $(d).innerHTML = p.itens.map((x, k) => `<span class="w-item${k == v ? ' on' : ''}" data-k="${k}">${x[0]} ${x[1]}</span>`).join(''); $(d).querySelectorAll('span').forEach(e => e.onclick = () => { f(+e.dataset.k); go(); }); }); msg('wm', ''); pinta(0); }
  $('wk').onclick = () => { const me = ++id, t0 = performance.now(), m = Math.min(seg(a), seg(b)); msg('wm', ''); (function f(t) { if (me != id) return; const k = Math.min(1, Math.max(0, (t - t0) / 2600)); pinta(m * k); if (k < 1) requestAnimationFrame(f); else msg('wm', [a, b].map(i => `${p.itens[i][0]} ${p.itens[i][1]}: ${p.itens[i][2]} km por hora. Faz 100 metros em cerca de <b>${tx(seg(i))}</b>, ${p.itens[i][3]}.`).join('<br>'), 'info'); })(t0); }; go();
};
// ---------------------------------------------------------------- ciclos de vida (CI07)
// Roda da vida: toque numa fase ou em Próxima fase. p.animais: [{n, fases: [[desenho, nome, quando, texto]]}]
W.roda = function (el, p) {
  let c = 0, k = 0, v = 0;
  H(el, '<div class="w-row" id="yc"></div><div id="yr" style="position:relative;width:100%;max-width:400px;aspect-ratio:1;margin:8px auto"></div><div class="row" style="justify-content:center"><button class="or" id="yp">Próxima fase</button></div><div id="ym"></div>');
  function go() { const F = p.animais[c].fases, n = F.length;
    $('yc').innerHTML = p.animais.map((x, j) => `<button class="${j == c ? 'or' : 'alt'}" data-j="${j}" style="font-size:16px">${x.n}</button>`).join(''); $('yc').querySelectorAll('button').forEach(b => b.onclick = () => { c = +b.dataset.j; k = v = 0; go(); });
    let h = ''; F.forEach((f, j) => { const a = 2 * Math.PI * j / n, b = a + Math.PI / n, on = j == k;
      h += `<div style="position:absolute;left:${50 + 37 * Math.sin(b)}%;top:${50 - 37 * Math.cos(b)}%;transform:translate(-50%,-50%) rotate(${b * 180 / Math.PI}deg);color:${OR};font-size:26px;font-weight:700;line-height:1">→</div><div data-f="${j}" style="position:absolute;left:${50 + 37 * Math.sin(a)}%;top:${50 - 37 * Math.cos(a)}%;transform:translate(-50%,-50%);width:84px;height:84px;border-radius:50%;background:${on ? '#FFF1E4' : '#fff'};border:3px solid ${on ? OR : '#D7DEEA'};display:flex;align-items:center;justify-content:center;font-size:42px;line-height:1;cursor:pointer">${f[0]}</div>`; });
    $('yr').innerHTML = h + `<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;width:36%;line-height:1.25"><div class="big" style="font-size:20px">${F[k][1]}</div><div style="font-size:15px">${F[k][2]}</div></div>`;
    $('yr').querySelectorAll('[data-f]').forEach(e => e.onclick = () => { k = +e.dataset.f; go(); });
    msg('ym', F[k][3] + (v && k == 0 ? ' <b>A roda recomeça!</b>' : ''), 'info'); }
  $('yp').onclick = () => { k++; if (k == p.animais[c].fases.length) { k = 0; v = 1; } go(); }; go();
};
// Ovo por dentro: dia 0 a 21. p.dias: [[dia inicial, texto]]
W.ovo = function (el, p) {
  let d = 0; H(el, '<div class="fig" id="of" style="display:block"></div><div class="big" id="oh" style="text-align:center"></div><input type="range" id="or" min="0" max="21" value="0" style="width:100%" aria-label="Dia"><div class="row" style="justify-content:center"><button class="alt" id="oa">Um dia antes</button><button class="or" id="ob">Mais um dia</button></div><div id="om"></div>');
  function go() { const f = d / 21, r = 62 * (1 - .8 * f * f), e = Math.min(1, d / 20); let g = '<rect width="480" height="300" rx="12" fill="#FDF3DC"/><path d="M70 262 Q240 300 410 262" stroke="#C08A4B" stroke-width="12" fill="none" stroke-linecap="round"/>';
    if (d == 21) g += `<path d="M150 190 L172 172 L194 194 L216 172 L240 196 L264 172 L286 194 L308 172 L330 190 Q320 270 240 272 Q160 270 150 190Z" fill="#FFFDF7" stroke="${NV}" stroke-width="4"/>` + EMJ(240, 128, '🐥', 130);
    else { g += `<path d="M240 24 C310 24 344 120 340 176 C336 240 292 272 240 272 C188 272 144 240 140 176 C136 120 170 24 240 24Z" fill="#FFFDF7" stroke="${NV}" stroke-width="4"/><path d="M168 86 Q240 ${52 + 40 * f} 312 86 Q296 34 240 32 Q184 34 168 86Z" fill="#DCEBFA"/><circle cx="${240 - 30 * f}" cy="${166 + 40 * f}" r="${r}" fill="#FFC83D" stroke="#E0A400" stroke-width="2"/>`;
      if (d < 3) g += `<circle cx="240" cy="${130 + 6 * d}" r="${4 + 2 * d}" fill="#fff" stroke="#C9A227"/>`;
      else { const s = .28 + .82 * e; g += `<g transform="translate(248 158) scale(${s})"><path d="M-30 20 Q-60 70 0 76 Q62 74 58 20 Q54 -14 14 -14 Q-16 -10 -30 20Z" fill="${d > 12 ? '#F7D774' : '#F2B8A8'}" stroke="${NV}" stroke-width="3"/><circle cx="-16" cy="-24" r="32" fill="${d > 12 ? '#F7D774' : '#F2B8A8'}" stroke="${NV}" stroke-width="3"/><circle cx="-24" cy="-28" r="${d > 6 ? 7 : 11}" fill="${NV}"/>${d > 6 ? '<path d="M-46 -26 L-62 -16 L-44 -10Z" fill="#F7821F"/>' : ''}${d > 9 ? `<path d="M8 26 Q40 14 46 44 Q24 58 8 26Z" fill="#fff" opacity=".6" stroke="${NV}" stroke-width="2"/><path d="M-6 74 l-10 18 M14 74 l-4 20" stroke="#F7821F" stroke-width="5" stroke-linecap="round"/>` : ''}${d < 9 ? '<circle cx="-2" cy="22" r="8" fill="#DC2626"/>' : ''}</g>`; } }
    $('of').innerHTML = PSVG(g); $('oh').innerHTML = `Dia <span class="r">${d}</span>`; $('or').value = d; $('oa').disabled = d == 0; $('ob').disabled = d == 21; msg('om', p.dias.filter(x => x[0] <= d).pop()[1], 'info'); }
  $('or').oninput = e => { d = +e.target.value; go(); }; $('oa').onclick = () => { d--; go(); }; $('ob').onclick = () => { d++; go(); }; go();
};
// Crescer: idade de 0 a 20 anos, altura média aproximada em cm. p.alt: [[idade, cm]], p.fases: [[idade inicial, nome, texto]]
W.cresce = function (el, p) {
  let d = 0; H(el, '<div class="fig" id="gf" style="display:block"></div><div class="big" id="gh" style="text-align:center"></div><input type="range" id="gr" min="0" max="20" value="0" style="width:100%" aria-label="Idade"><div class="row" style="justify-content:center"><button class="alt" id="ga">Um ano antes</button><button class="or" id="gb">Mais um ano</button></div><div id="gm"></div>');
  const alt = i => { const L = p.alt, j = L.findIndex(x => x[0] >= i); if (L[j][0] == i) return L[j][1]; const a = L[j - 1], b = L[j]; return Math.round(a[1] + (b[1] - a[1]) * (i - a[0]) / (b[0] - a[0])); };
  function go() { const h = alt(d), k = 1.36, H1 = h * k, cab = H1 / (4 + 3.5 * Math.min(1, d / 18)), y0 = 280, top = y0 - H1, x = 300, w = H1 * (.2 - .02 * Math.min(1, d / 18)); let g = '<rect width="480" height="300" rx="12" fill="#EEF3FF"/><path d="M40 280 H450" stroke="#9AA8C7" stroke-width="4"/>';
    for (let c = 0; c <= 180; c += 20) g += `<path d="M96 ${y0 - c * k} H112" stroke="${NV}" stroke-width="2"/>` + T(70, y0 - c * k + 5, c + '', { fs: 14 }); g += `<path d="M112 ${y0} V30" stroke="${NV}" stroke-width="3"/><path d="M112 ${top} H400" stroke="${OR}" stroke-width="2.5" stroke-dasharray="7 6"/>`;
    const q = top + cab, qd = q + (y0 - q) * .5; g += `<path d="M${x - w * .28} ${qd - 4} V${y0 - 4} M${x + w * .28} ${qd - 4} V${y0 - 4}" stroke="${NV}" stroke-width="${w * .42}" stroke-linecap="round"/><path d="M${x - w * .5} ${q + w * .3} L${x - w * .95} ${qd} M${x + w * .5} ${q + w * .3} L${x + w * .95} ${qd}" stroke="#C68A5E" stroke-width="${w * .3}" stroke-linecap="round"/><rect x="${x - w * .55}" y="${q}" width="${w * 1.1}" height="${qd - q}" rx="${w * .25}" fill="${OR}"/><ellipse cx="${x}" cy="${top + cab / 2}" rx="${cab * .42}" ry="${cab / 2}" fill="#C68A5E" stroke="${NV}" stroke-width="2"/><path d="M${x - cab * .42} ${top + cab * .42} Q${x} ${top - cab * .22} ${x + cab * .42} ${top + cab * .42} Q${x} ${top + cab * .18} ${x - cab * .42} ${top + cab * .42}Z" fill="#3B2417"/><circle cx="${x - cab * .15}" cy="${top + cab * .55}" r="${cab * .045}" fill="${NV}"/><circle cx="${x + cab * .15}" cy="${top + cab * .55}" r="${cab * .045}" fill="${NV}"/><path d="M${x - cab * .12} ${top + cab * .74} Q${x} ${top + cab * .84} ${x + cab * .12} ${top + cab * .74}" stroke="${NV}" stroke-width="2" fill="none"/>`;
    const f = p.fases.filter(z => z[0] <= d).pop(); $('gf').innerHTML = PSVG(g); $('gh').innerHTML = `${d == 0 ? 'Ao nascer' : d == 1 ? '1 ano' : d + ' anos'}: cerca de <span class="r">${h} cm</span>`; $('gr').value = d; $('ga').disabled = d == 0; $('gb').disabled = d == 20; msg('gm', `<b>${f[1]}.</b> ${f[2]}`, 'info'); }
  $('gr').oninput = e => { d = +e.target.value; go(); }; $('ga').onclick = () => { d--; go(); }; $('gb').onclick = () => { d++; go(); }; go();
};
// ---------------------------------------------------------------- Sol, sombras e pontos cardeais (CI08)
// Direção do Sol [leste, norte, altura] na hora solar h
const SOLD = (h, lat, dec) => { const r = Math.PI / 180, H = (h - 12) * 15 * r, L = lat * r, D = dec * r; return [-Math.cos(D) * Math.sin(H), Math.cos(L) * Math.sin(D) - Math.sin(L) * Math.cos(D) * Math.cos(H), Math.sin(L) * Math.sin(D) + Math.cos(L) * Math.cos(D) * Math.cos(H)]; };
const HM = h => { const m = Math.round((h % 1) * 60); return Math.floor(h) + ' h' + (m ? ' ' + m : ''); };
// Sombra de uma pessoa ao longo do dia (de quem olha para o norte: leste à direita)
W.sombra = function (el, p) {
  let h = 8, tm = 0; H(el, '<div class="fig" id="sf" style="display:block"></div><div class="big" id="sh" style="text-align:center"></div><input type="range" id="sr" min="6.5" max="17.5" step="0.5" value="8" style="width:100%" aria-label="hora"><div class="row" style="justify-content:center"><button class="or" id="sp">Passar o dia</button></div><div id="sm"></div>');
  function go() { const [e, n, a] = SOLD(h, -15, 0), X = 240 + 200 * e, Y = 210 - 176 * a, tx = 240 - e / a * 62, ty = 246 + n / a * 40; const cor = a < .35 ? '#FBC58E' : '#BFE3FB';
    let g = `<defs><clipPath id="sc"><rect width="480" height="300" rx="12"/></clipPath></defs><g clip-path="url(#sc)"><rect width="480" height="300" fill="${cor}"/><path d="M40 210 A200 176 0 0 1 440 210" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 9"/><circle cx="${X}" cy="${Y}" r="27" fill="#FACC15" stroke="${OR}" stroke-width="5"/><rect y="212" width="480" height="88" fill="#A7D48C"/><path d="M240 246 L${tx} ${ty}" stroke="${NV}" stroke-opacity=".5" stroke-width="20" stroke-linecap="round"/><path d="M232 246 V214 M248 246 V214" stroke="${NV}" stroke-width="9" stroke-linecap="round"/><rect x="224" y="176" width="32" height="44" rx="9" fill="${OR}"/><path d="M226 184 L212 210 M254 184 L268 210" stroke="#C68A5E" stroke-width="7" stroke-linecap="round"/><circle cx="240" cy="160" r="17" fill="#C68A5E" stroke="${NV}" stroke-width="2"/><path d="M223 158 Q240 132 257 158 Q240 148 223 158Z" fill="#3B2417"/>` + T(56, 288, 'OESTE', { fs: 17 }) + T(428, 288, 'LESTE', { fs: 17 }) + '</g>';
    const c = Math.hypot(e, n) / a * 1.3; $('sf').innerHTML = PSVG(g); $('sr').value = h; $('sh').innerHTML = `${HM(h)}: sombra de <span class="r">${c.toFixed(1).replace('.', ',')} m</span>`;
    msg('sm', (h < 11 ? 'De manhã, o Sol está do lado leste, e a sombra vai para o <b>oeste</b>.' : h > 13 ? 'De tarde, o Sol está do lado oeste, e a sombra vai para o <b>leste</b>.' : 'Perto do meio-dia, o Sol está alto, e a sombra é a <b>menor</b> do dia.') + (c > 4 ? ' Sol baixo, sombra comprida!' : ''), 'info'); }
  $('sr').oninput = e => { clearInterval(tm); h = +e.target.value; go(); }; $('sp').onclick = () => { clearInterval(tm); h = 6.5; go(); tm = setInterval(() => { h += .5; go(); if (h >= 17.5) clearInterval(tm); }, 330); }; go();
};
// Superfícies ao Sol. p.itens: [[emoji ou cor, nome, temperatura final, comentário]]; todas começam em 25 graus
W.aquece = function (el, p) {
  let a = 0, b = 1, m = 0, id = 0; H(el, '<div class="nota"><b>1.</b> Escolha a primeira</div><div id="qa" style="text-align:center"></div><div class="nota"><b>2.</b> Escolha a segunda</div><div id="qb" style="text-align:center"></div><div class="fig" id="qf" style="display:block"></div><div class="big" id="qh" style="text-align:center"></div><input type="range" id="qr" min="0" max="60" value="0" step="5" style="width:100%" aria-label="minutos ao Sol"><div class="row" style="justify-content:center"><button class="or" id="qp">Deixar 1 hora ao Sol</button></div><div id="qm"></div>');
  const tp = i => Math.round(25 + (p.itens[i][2] - 25) * (1 - Math.exp(-m / 18)) / (1 - Math.exp(-60 / 18)));
  function go() { [['qa', a, k => a = k], ['qb', b, k => b = k]].forEach(([d, v, f]) => { $(d).innerHTML = p.itens.map((x, k) => `<span class="w-item${k == v ? ' on' : ''}" data-k="${k}">${x[1]}</span>`).join(''); $(d).querySelectorAll('span').forEach(e => e.onclick = () => { f(+e.dataset.k); go(); }); });
    const bl = (x, i) => { const t = tp(i), hh = (t - 15) * 2.6; return `<rect x="${x - 78}" y="196" width="156" height="62" rx="10" fill="${p.itens[i][0]}" stroke="${NV}" stroke-width="3"/><rect x="${x - 11}" y="40" width="22" height="146" rx="11" fill="#fff" stroke="${NV}" stroke-width="3"/><rect x="${x - 6}" y="${176 - hh}" width="12" height="${hh + 4}" rx="6" fill="${RD}"/>` + T(x + 50, 116, t + ' °C', { fs: 24, c: t > 44 ? RD : NV, w: 700 }) + T(x, 284, p.itens[i][1], { fs: 17 }); };
    $('qf').innerHTML = PSVG(`<rect width="480" height="300" rx="12" fill="#E0F2FE"/>` + EMJ(240, 40, '☀️', 56) + bl(130, a) + bl(340, b)); $('qh').innerHTML = `<span class="r">${m}</span> minutos ao Sol`; $('qr').value = m; const A = tp(a), B = tp(b);
    msg('qm', m < 5 ? 'As duas começam com a mesma temperatura. Passe o tempo.' : a == b ? 'É a mesma superfície. Escolha outra para comparar.' : `${p.itens[A > B ? a : b][1]}: <b>${Math.abs(A - B)} graus</b> a mais. ${p.itens[A > B ? a : b][3]}`, 'info'); }
  $('qr').oninput = e => { id++; m = +e.target.value; go(); }; $('qp').onclick = () => { const me = ++id; m = 0; go(); const tm = setInterval(() => { if (me != id) return clearInterval(tm); m += 5; go(); if (m >= 60) clearInterval(tm); }, 200); }; go();
};
// Refletir a luz do Sol num alvo, com espelho, papel branco ou papel preto
W.espelho = function (el) {
  let g0 = 0, s = 0, alvo = 150; const S = [['espelho', '#C9E4F5'], ['papel branco', '#FFFFFF'], ['papel preto', '#1F2937']];
  H(el, '<div class="w-row" id="es"></div><div class="fig" id="ef" style="display:block"></div><input type="range" id="er" min="-30" max="30" value="0" style="width:100%" aria-label="inclinação"><div class="row" style="justify-content:center"><button class="alt" id="ea">Mudar o alvo</button></div><div id="em"></div>');
  function go() { $('es').innerHTML = S.map((x, k) => `<button class="${k == s ? 'or' : 'alt'}" data-k="${k}" style="font-size:16px">${x[0]}</button>`).join(''); $('es').querySelectorAll('button').forEach(b => b.onclick = () => { s = +b.dataset.k; go(); });
    const M = [230, 240], dx = 170, dy = 190, n = Math.hypot(dx, dy), d = [dx / n, dy / n], a = g0 * Math.PI / 180, N = [Math.sin(a), -Math.cos(a)], k = d[0] * N[0] + d[1] * N[1], r = [d[0] - 2 * k * N[0], d[1] - 2 * k * N[1]];
    let g = `<rect width="480" height="300" rx="12" fill="#22304F"/><rect x="450" y="10" width="20" height="280" fill="#D8B48A"/>` + EMJ(60, 50, '☀️', 62) + `<circle cx="452" cy="${alvo}" r="20" fill="#fff" stroke="${RD}" stroke-width="7"/><circle cx="452" cy="${alvo}" r="6" fill="${RD}"/><path d="M${M[0] - d[0] * 200} ${M[1] - d[1] * 200} L${M[0]} ${M[1]}" stroke="#FDE047" stroke-width="7"/>`, hit = false;
    if (s == 0) { let q = r[0] > .02 ? (450 - M[0]) / r[0] : 1e4, y = M[1] + r[1] * q; if (y < 0) { q = -M[1] / r[1]; } g += `<path d="M${M[0]} ${M[1]} L${M[0] + r[0] * q} ${M[1] + r[1] * q}" stroke="#FDE047" stroke-width="7"/>`; hit = Math.abs(y - alvo) < 20; }
    if (s == 1) for (let t = -70; t <= 70; t += 20) { const b = a + t * Math.PI / 180; g += `<path d="M${M[0]} ${M[1]} l${Math.sin(b) * 90} ${-Math.cos(b) * 90}" stroke="#FDE047" stroke-opacity=".6" stroke-width="3"/>`; }
    g += `<g transform="translate(${M[0]} ${M[1]}) rotate(${g0})"><rect x="-56" y="0" width="112" height="14" rx="4" fill="${S[s][1]}" stroke="#fff" stroke-width="2"/></g>`; $('ef').innerHTML = PSVG(g); $('er').value = g0;
    msg('em', s == 1 ? 'O papel branco devolve a luz, mas <b>espalhada</b> para todo lado. Por isso ele parece claro e não forma um raio.' : s == 2 ? 'O papel preto <b>quase não devolve</b> luz. Ele fica com ela e esquenta.' : hit ? 'Acertou o alvo! A luz bate no espelho e sai do outro lado, com a mesma inclinação.' : 'Incline o espelho até a luz acertar o alvo.', s == 0 && hit ? 'ok' : 'info'); }
  $('er').oninput = e => { g0 = +e.target.value; go(); }; $('ea').onclick = () => { let v; do v = rnd(40, 210); while (Math.abs(v - alvo) < 40); alvo = v; go(); }; go();
};
// Gnômon visto de cima: a ponta da sombra cruza o círculo de manhã e de tarde
W.gnomon = function (el) {
  let h = 8, ma = 0, mt = 0, tr = 0, tm = 0; const C = [240, 84], L = 84, tip = h => { const s = SOLD(h, -23, 23); return [C[0] - s[0] / s[2] * L, C[1] + s[1] / s[2] * L]; }, A = tip(9), B = tip(15), R = Math.hypot(A[0] - C[0], A[1] - C[1]); let mx = 8;
  H(el, '<div class="fig" id="nf" style="display:block"></div><div class="big" id="nh" style="text-align:center"></div><input type="range" id="nr" min="8" max="16" step="0.25" value="8" style="width:100%" aria-label="hora"><div class="row" style="justify-content:center"><button class="or" id="np">Passar o dia</button><button class="alt" id="nt">Traçar as linhas</button></div><div id="nm"></div>');
  function go() { mx = Math.max(mx, h); if (mx >= 9) ma = 1; if (mx >= 15) mt = 1; const t = tip(h); let P = ''; for (let k = 8; k <= mx + .001; k += .25) { const q = tip(k); P += (P ? ' L' : 'M') + q[0] + ' ' + q[1]; }
    let g = `<defs><clipPath id="nc"><rect width="480" height="300" rx="12"/></clipPath></defs><g clip-path="url(#nc)"><rect width="480" height="300" fill="#F4E3BE"/><circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#9A7B3F" stroke-width="3" stroke-dasharray="8 7"/><path d="${P}" fill="none" stroke="${BL}" stroke-width="3"/><path d="M${C[0]} ${C[1]} L${t[0]} ${t[1]}" stroke="${NV}" stroke-opacity=".5" stroke-width="11" stroke-linecap="round"/>`;
    if (tr) g += `<path d="M20 ${A[1]} H460" stroke="${RD}" stroke-width="4"/><path d="M${C[0]} 6 V294" stroke="${GR}" stroke-width="4"/>` + T(30, A[1] - 10, 'OESTE', { fs: 17, a: 'start' }) + T(422, A[1] - 10, 'LESTE', { fs: 17 }) + T(C[0] + 40, 22, 'NORTE', { fs: 17 }) + T(C[0] + 28, 290, 'SUL', { fs: 17 });
    if (ma) g += `<circle cx="${A[0]}" cy="${A[1]}" r="8" fill="${RD}" stroke="#fff" stroke-width="2"/>` + (tr ? '' : T(A[0], A[1] + 28, 'manhã', { fs: 16 })); if (mt) g += `<circle cx="${B[0]}" cy="${B[1]}" r="8" fill="${RD}" stroke="#fff" stroke-width="2"/>` + (tr ? '' : T(B[0], B[1] + 28, 'tarde', { fs: 16 }));
    g += `<circle cx="${C[0]}" cy="${C[1]}" r="11" fill="#8B5A2B" stroke="${NV}" stroke-width="3"/></g>`; $('nf').innerHTML = PSVG(g); $('nh').innerHTML = HM(h); $('nr').value = h; $('nt').disabled = !(ma && mt);
    msg('nm', tr ? 'A linha vermelha une as marcas: é <b>leste e oeste</b>. A verde passa pela estaca e cruza a vermelha bem de frente: é <b>norte e sul</b>.' : mt ? 'Duas marcas no círculo! Toque em <b>Traçar as linhas</b>.' : ma ? 'Primeira marca: a sombra da manhã tocou o círculo. Espere a da tarde.' : 'A estaca está no centro, vista de cima. Passe as horas.', tr ? 'ok' : 'info'); }
  $('nr').oninput = e => { clearInterval(tm); h = +e.target.value; go(); }; $('np').onclick = () => { clearInterval(tm); h = mx = 8; ma = mt = tr = 0; go(); tm = setInterval(() => { h += .25; go(); if (h >= 16) clearInterval(tm); }, 160); }; $('nt').onclick = () => { tr = 1; go(); }; go();
};
// Bússola: vire o corpo até a direção pedida; o ímã por perto engana a agulha
W.bussola = function (el) {
  const D = ['norte', 'leste', 'sul', 'oeste']; let a = 40, im = 0, q = 1, ac = 0;
  H(el, '<div class="nota" id="bn" style="text-align:center"></div><div class="fig" id="bf" style="display:block"></div><input type="range" id="br" min="0" max="355" step="5" value="40" style="width:100%" aria-label="virar o corpo"><div class="row" style="justify-content:center"><button class="or" id="bk">OK</button><button class="alt" id="bi"></button></div><div id="bm"></div>');
  function go() { const ag = -a + (im ? 75 : 0); let g = `<rect width="480" height="300" rx="12" fill="#EEF3FF"/><path d="M240 8 l16 24 h-32z" fill="${GR}"/>` + T(350, 26, 'para onde você olha', { fs: 15 }) + `<circle cx="240" cy="168" r="122" fill="#fff" stroke="${NV}" stroke-width="8"/><g transform="translate(240 168) rotate(${ag})">` + ['N', 'L', 'S', 'O'].map((t, k) => `<g transform="rotate(${k * 90}) translate(0 -88) rotate(${-k * 90 - ag})">${T(0, 10, t, { fs: 28, c: k ? NV : RD, w: 700 })}</g>`).join('') + `<path d="M0 -68 L14 0 H-14Z" fill="${RD}"/><path d="M0 68 L14 0 H-14Z" fill="#9AA8C7"/><circle r="8" fill="${NV}"/></g>` + (im ? EMJ(420, 168, '🧲', 58) : '');
    $('bn').innerHTML = `Vire o corpo para o <b>${D[q]}</b> e toque em OK.`; $('bf').innerHTML = PSVG(g); $('br').value = a; $('bi').textContent = im ? 'Tirar o ímã' : 'Aproximar um ímã'; }
  $('br').oninput = e => { a = +e.target.value; msg('bm', ''); go(); }; $('bi').onclick = () => { im = !im; go(); msg('bm', im ? 'O ímã puxou a agulha! Agora a bússola está errada. Tire o ímã.' : 'Sem o ímã, a agulha voltou para o norte.', 'info'); };
  $('bk').onclick = () => { if (im) { msg('bm', 'Tire o ímã primeiro: com ele, a bússola engana.', 'bad'); return; } const d = Math.abs((a - q * 90 + 540) % 360 - 180); if (d <= 10) { ac++; msg('bm', `Certo! Você está olhando para o ${D[q]}. Acertos: ${ac}.`, 'ok'); q = (q + rnd(1, 3)) % 4; go(); } else msg('bm', `Ainda não. O ${D[q]} é a letra ${D[q][0].toUpperCase()}: ela precisa ficar em cima, na seta verde.`, 'bad'); }; go();
};
// Mapa do tesouro com pontos cardeais
W.mapa = function (el) {
  let x, y, tx, ty, ps, N = 7; H(el, '<div class="nota" id="ma" style="text-align:center"></div><div class="fig" id="mf" style="display:block"></div><div style="display:grid;grid-template-columns:repeat(3,96px);gap:6px;justify-content:center"><i></i><button class="or" id="mN">Norte</button><i></i><button class="or" id="mO">Oeste</button><i></i><button class="or" id="mL">Leste</button><i></i><button class="or" id="mS">Sul</button><i></i></div><div class="row" style="justify-content:center;margin-top:8px"><button class="alt" id="mk">Cavar aqui</button><button class="alt" id="mz">Outro mapa</button></div><div id="mm"></div>');
  let pista = ''; function novo() { do { x = rnd(0, 6); y = rnd(0, 6); tx = rnd(0, 6); ty = rnd(0, 6); } while (Math.abs(tx - x) < 1 || Math.abs(ty - y) < 1 || Math.abs(tx - x) + Math.abs(ty - y) < 3); const c = (n, d) => `<b>${n}</b> ${n == 1 ? 'passo' : 'passos'} para o <b>${d}</b>`; pista = c(Math.abs(ty - y), ty < y ? 'norte' : 'sul') + ' e ' + c(Math.abs(tx - x), tx > x ? 'leste' : 'oeste'); ps = [[x, y]]; msg('mm', ''); go(0); }
  function go(f) { const u = 40, ox = 60, oy = 10; let g = `<rect width="480" height="300" rx="12" fill="#CDEBB8"/>`; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) g += `<rect x="${ox + i * u}" y="${oy + j * u}" width="${u}" height="${u}" fill="${(i + j) % 2 ? '#F4E3BE' : '#EBD5A5'}"/>`;
    g += `<path d="M${ps.map(q => (ox + q[0] * u + 20) + ' ' + (oy + q[1] * u + 20)).join(' L')}" fill="none" stroke="${BL}" stroke-width="4" stroke-dasharray="6 5"/>` + (f ? EMJ(ox + tx * u + 20, oy + ty * u + 20, '💎', 30) : '') + EMJ(ox + x * u + 20, oy + y * u + 18, '🧭', 28) + `<g transform="translate(410 110)"><path d="M0 -44 L10 0 H-10Z" fill="${RD}"/><path d="M0 44 L10 0 H-10Z" fill="${NV}"/><path d="M-44 0 L0 -10 V10Z M44 0 L0 -10 V10Z" fill="#9AA8C7"/></g>` + T(410, 58, 'N', { fs: 18 }) + T(410, 176, 'S', { fs: 18 }) + T(464, 116, 'L', { fs: 18 }) + T(356, 116, 'O', { fs: 18 });
    $('ma').innerHTML = 'Pista: ande ' + pista + '.'; $('mf').innerHTML = PSVG(g); }
  [['mN', 0, -1], ['mS', 0, 1], ['mL', 1, 0], ['mO', -1, 0]].forEach(([b, a, c]) => $(b).onclick = () => { const X = x + a, Y = y + c; if (X < 0 || Y < 0 || X >= N || Y >= N) return; x = X; y = Y; ps.push([x, y]); msg('mm', ''); go(0); });
  $('mk').onclick = () => { const ok = x == tx && y == ty; go(ok); msg('mm', ok ? 'Achou o tesouro! Você sabe usar os pontos cardeais.' : 'Nada aqui. Leia a pista de novo, contando do começo da linha azul.', ok ? 'ok' : 'bad'); }; $('mz').onclick = novo; novo();
};
// ---------------------------------------------------------------- som e audição (CI09)
// Toca um tom de f vibrações por segundo por d segundos, com volume v (0 a 1). Só roda depois de um toque na tela; sem áudio, o desenho continua valendo.
let _ac = null;
function SOM(f, d, v, tipo) {
  try {
    _ac = _ac || new (window.AudioContext || window.webkitAudioContext)(); _ac.resume && _ac.resume();
    const o = _ac.createOscillator(), g = _ac.createGain(), t = _ac.currentTime; o.type = tipo || 'triangle'; o.frequency.value = f;
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(.0002, .22 * v), t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(_ac.destination); o.start(t); o.stop(t + d + .05);
  } catch (e) { }
}
// Roda f(k), com k de 0 a 1, durante ms milissegundos; um novo ANDA cancela o anterior
let _anda = 0;
function ANDA(ms, f, fim) { const id = ++_anda, t0 = performance.now(); (function q(t) { if (id != _anda) return; const k = Math.max(0, Math.min(1, (t - t0) / ms)); f(k); if (k < 1) requestAnimationFrame(q); else fim && fim(); })(t0); }
// Tambor com arroz: a força da batida muda o tamanho da vibração
W.tambor = function (el) {
  let fo = 2; H(el, '<div class="w-row" id="ab"></div><div class="fig" id="af" style="display:block"></div><div class="row" style="justify-content:center"><button class="or" id="at">Bater no tambor</button></div><div id="am"></div>');
  const N = ['bem fraco', 'médio', 'bem forte'];
  function des(k) { const A = [0, 7, 16, 30][fo] * (k ? (1 - k) : 0), y = A * Math.sin(k * 60); let g = `<rect width="480" height="300" rx="12" fill="#FEF3D6"/><path d="M110 170 V262 Q240 296 370 262 V170" fill="${RD}" stroke="${NV}" stroke-width="4"/><path d="M110 170 Q240 ${190 + 2 * y} 370 170 Q240 ${150 + 2 * y} 110 170Z" fill="#fff" stroke="${NV}" stroke-width="4"/>`;
    for (let i = 0; i < 26; i++) { const x = 140 + (i * 53 % 200), h = Math.abs(Math.sin(k * 22 + i)) * A * 3.2 * (.5 + (i * 7 % 10) / 14); g += `<ellipse cx="${x}" cy="${168 - h}" rx="6" ry="3" fill="#F8F4E3" stroke="#8B7A4B" stroke-width="1.5" transform="rotate(${i * 40} ${x} ${168 - h})"/>`; }
    if (k && k < .8) for (let r = 0; r < fo; r++) g += `<path d="M${392 + r * 22} ${130 - r * 12} q${14 + r * 5} ${36 + r * 12} 0 ${72 + r * 24}" fill="none" stroke="${BL}" stroke-width="5" stroke-linecap="round"/>`;
    $('af').innerHTML = PSVG(g); }
  function go() { $('ab').innerHTML = N.map((n, i) => `<button class="${i + 1 == fo ? 'or' : 'alt'}" data-k="${i + 1}" style="font-size:16px">${n}</button>`).join(''); $('ab').querySelectorAll('button').forEach(b => b.onclick = () => { fo = +b.dataset.k; _anda++; msg('am', ''); go(); }); des(0); }
  $('at').onclick = () => { SOM(95, .9, [0, .25, .6, 1][fo], 'sine'); ANDA(1500, des, () => msg('am', ['', 'Vibração pequena, som <b>fraco</b>. O arroz quase não pula.', 'O couro vibra e o arroz pula.', 'Vibração grande, som <b>forte</b>. Olhe a altura do arroz!'][fo], 'info')); }; go();
};
// Corda: comprimento, aperto e grossura mudam o tom (f proporcional a 1/comprimento; valores ilustrativos)
W.corda = function (el) {
  let L = 80, ap = 1, gr = 0, ult = 0; H(el, '<div class="fig" id="cf" style="display:block"></div><div class="nota">Tamanho da corda</div><input type="range" id="cr" min="30" max="100" step="5" value="80" style="width:100%" aria-label="tamanho da corda"><div class="row" style="justify-content:center"><button class="alt" id="ca"></button><button class="alt" id="cg"></button></div><div class="row" style="justify-content:center"><button class="or" id="ct">Tocar a corda</button></div><div id="cm"></div>');
  const fr = () => 165 * 100 / L * [.8, 1, 1.3][ap] * (gr ? .6 : 1);
  function des(k) { const x0 = 40, x1 = 40 + 4 * L, A = k ? 34 * (1 - k) : 0, e = gr ? 11 : 4, y = 130 + A * Math.sin(k * fr() / 3.2), c = (x0 + x1) / 2; let g = `<rect width="480" height="300" rx="12" fill="#EEF3FF"/><rect x="20" y="180" width="440" height="60" rx="10" fill="#D8A062" stroke="${NV}" stroke-width="3"/><circle cx="240" cy="210" r="22" fill="#5B3A1E"/>`;
    if (A > 2) g += `<path d="M${x0} 130 Q${c} ${130 + 2 * A} ${x1} 130 Q${c} ${130 - 2 * A} ${x0} 130Z" fill="${BL}" opacity=".18"/>`;
    g += `<path d="M${x0} 130 Q${c} ${130 + 2 * (y - 130)} ${x1} 130" fill="none" stroke="${NV}" stroke-width="${e}"/>` + [x0, x1].map(x => `<path d="M${x} 118 V182" stroke="${OR}" stroke-width="10" stroke-linecap="round"/>`).join('') + T(240, 276, `${Math.round(fr())} vibrações por segundo`, { fs: 20, w: 700 }); $('cf').innerHTML = PSVG(g); }
  function go() { $('ca').textContent = ['Corda frouxa', 'Corda normal', 'Corda esticada'][ap]; $('cg').textContent = gr ? 'Corda grossa' : 'Corda fina'; des(0); }
  $('cr').oninput = e => { L = +e.target.value; _anda++; go(); }; $('ca').onclick = () => { ap = (ap + 1) % 3; _anda++; go(); }; $('cg').onclick = () => { gr = 1 - gr; _anda++; go(); };
  $('ct').onclick = () => { const f = fr(); SOM(f, 1.4, .8); msg('cm', !ult ? 'Agora mude só <b>uma</b> coisa e toque de novo.' : Math.abs(f - ult) < 1 ? 'O mesmo tom de antes.' : f > ult ? 'Ficou mais <b>agudo</b> (fino): a corda vibra mais depressa.' : 'Ficou mais <b>grave</b> (grosso): a corda vibra mais devagar.', 'info'); ult = f; ANDA(1600, des); }; go();
};
// Garrafas com água: soprar (vibra o ar: mais água, mais agudo) ou bater com a colher (vibra a garrafa: mais água, mais grave)
W.garrafas = function (el) {
  let so = 1; const N = [10, 25, 40, 55, 70, 85], F = { 1: [220, 247, 277, 311, 370, 466], 0: [1047, 988, 932, 880, 784, 698] };
  H(el, '<div class="w-row" id="ub"></div><div class="fig" id="uf" style="display:block"></div><div id="um"></div>');
  function des(q, k) { let g = `<rect width="480" height="300" rx="12" fill="#EEF3FF"/><path d="M10 262 H470" stroke="#8B5A2B" stroke-width="8"/>`; N.forEach((n, i) => { const x = 44 + i * 78, tr = q == i ? 3 * Math.sin(k * 90) * (1 - k) : 0, h = n * 1.4;
      g += `<g data-i="${i}" style="cursor:pointer" transform="translate(${so ? 0 : tr} 0)"><rect x="${x - 34}" y="40" width="68" height="222" fill="transparent"/><path d="M${x - 25} ${256 - h} V250 Q${x - 25} 256 ${x - 19} 256 H${x + 19} Q${x + 25} 256 ${x + 25} 250 V${256 - h}Z" fill="${BL}" opacity=".5"/><path d="M${x - 9} 62 V92 Q${x - 27} 102 ${x - 27} 122 V250 Q${x - 27} 258 ${x - 19} 258 H${x + 19} Q${x + 27} 258 ${x + 27} 250 V122 Q${x + 27} 102 ${x + 9} 92 V62Z" fill="none" stroke="${NV}" stroke-width="4"/>` + (q == i && k < 1 ? EMJ(x + (so ? 0 : 22), so ? 36 : 104, so ? '💨' : '🥄', 34) : '') + `</g>`; });
    $('uf').innerHTML = PSVG(g); $('uf').querySelectorAll('g[data-i]').forEach(e => e.onclick = () => toca(+e.dataset.i)); }
  function toca(i) { SOM(F[so][i], so ? .9 : .7, .8, so ? 'sine' : 'triangle'); msg('um', so ? 'Soprando, quem vibra é o <b>ar</b>. Mais água deixa menos ar: som mais <b>agudo</b>.' : 'Batendo, quem vibra é a <b>garrafa com a água</b>. Mais água: som mais <b>grave</b>.', 'info'); ANDA(800, k => des(i, k)); }
  function go() { $('ub').innerHTML = ['🥄 Bater', '💨 Soprar'].map((n, i) => `<button class="${i == so ? 'or' : 'alt'}" data-k="${i}">${n}</button>`).join(''); $('ub').querySelectorAll('button').forEach(b => b.onclick = () => { so = +b.dataset.k; _anda++; msg('um', 'Toque em cada garrafa e compare.', 'info'); go(); }); des(-1, 1); }
  msg('um', 'Toque em cada garrafa e compare.', 'info'); go();
};
// Desenho do som: N ondas (tom) e altura (volume)
const ONDA = (f, v, cy, cor, x0 = 20, x1 = 460) => { let d = ''; for (let x = x0; x <= x1; x += 3) d += (d ? 'L' : 'M') + x + ' ' + (cy - v * Math.sin((x - x0) / (x1 - x0) * 2 * Math.PI * f)).toFixed(1); return `<path d="${d}" fill="none" stroke="${cor}" stroke-width="4" stroke-linejoin="round"/>`; };
W.onda = function (el) {
  let f = 5, v = 40; H(el, '<div class="fig" id="of" style="display:block"></div><div class="nota">Força</div><input type="range" id="ov" min="8" max="90" value="40" style="width:100%" aria-label="força"><div class="nota">Tom: do grave ao agudo</div><input type="range" id="ot" min="2" max="14" value="5" style="width:100%" aria-label="tom"><div class="row" style="justify-content:center"><button class="or" id="ok2">Ouvir este som</button></div><div id="om"></div>');
  function go() { $('of').innerHTML = PSVG(`<rect width="480" height="300" rx="12" fill="#EEF3FF"/><path d="M20 150 H460" stroke="#9AA8C7" stroke-width="2" stroke-dasharray="6 6"/>` + ONDA(f, v * 1.4, 150, BL)); msg('om', `Som <b>${v < 30 ? 'fraco' : v > 60 ? 'forte' : 'médio'}</b> e <b>${f < 5 ? 'grave' : f > 9 ? 'agudo' : 'nem grave nem agudo'}</b>. A altura da onda mostra a força; a quantidade de ondas mostra o tom.`, 'info'); }
  $('ov').oninput = e => { v = +e.target.value; go(); }; $('ot').oninput = e => { f = +e.target.value; go(); }; $('ok2').onclick = () => SOM(90 * f, .9, v / 90); go();
};
// Qual é o mais agudo? Dois sons; depois do OK aparecem as ondas (também dá para jogar sem áudio, olhando as ondas)
W.agudo = function (el) {
  let F, es = -1, ve = 0, ac = 0, n = 0; H(el, '<div class="row" style="justify-content:center"><button class="alt" id="g0">▶ Som 1</button><button class="alt" id="g1">▶ Som 2</button></div><div class="nota" style="text-align:center">Qual é o mais <b>agudo</b>?</div><div id="gc" style="text-align:center"></div><div class="fig" id="gf" style="display:block"></div><div class="row" style="justify-content:center"><button class="or" id="gk">OK</button><button class="alt" id="gv">Ver as ondas</button><button class="alt" id="gn">Outro</button></div><div id="gm"></div>');
  function go() { $('gc').innerHTML = [0, 1].map(k => `<span class="w-item${k == es ? ' on' : ''}" data-k="${k}">Som ${k + 1}</span>`).join(''); $('gc').querySelectorAll('span').forEach(b => b.onclick = () => { es = +b.dataset.k; go(); }); $('gf').innerHTML = PSVG(`<rect width="480" height="300" rx="12" fill="#EEF3FF"/>` + (ve ? T(60, 30, 'Som 1', { fs: 18 }) + ONDA(F[0], 40, 88, BL) + T(60, 170, 'Som 2', { fs: 18 }) + ONDA(F[1], 40, 228, OR) : EMJ(240, 150, '👂', 110))); }
  function novo() { const a = rnd(3, 9), b = a + rnd(2, 5); F = shuffle([a, b]); es = -1; ve = 0; msg('gm', ''); go(); }
  [0, 1].forEach(k => $('g' + k).onclick = () => SOM(F[k] * 85, .8, .7)); $('gv').onclick = () => { ve = 1; go(); }; $('gn').onclick = novo;
  $('gk').onclick = () => { if (es < 0) return msg('gm', 'Escolha um dos sons.', 'bad'); const ok = F[es] == Math.max(...F); ve = 1; n++; if (ok) ac++; go(); msg('gm', (ok ? 'Isso! ' : 'Ainda não. ') + `O mais agudo tem <b>mais ondas</b> no mesmo espaço. Acertos: ${ac} de ${n}.`, ok ? 'ok' : 'bad'); }; novo();
};
// Sino na redoma: sem ar, o som some (a luz continua passando)
W.vacuo = function (el) {
  let ar = 100; H(el, '<div class="fig" id="vf" style="display:block"></div><div class="nota">Quanto ar há na redoma</div><input type="range" id="vr" min="0" max="100" step="10" value="100" style="width:100%" aria-label="quantidade de ar"><div class="row" style="justify-content:center"><button class="or" id="vt">Tocar o sino</button></div><div id="vm"></div>');
  function des(k) { const s = k && k < 1 ? 9 * Math.sin(k * 40) * (1 - k) : 0; let g = `<rect width="480" height="300" rx="12" fill="#EEF3FF"/><rect x="110" y="254" width="260" height="22" rx="6" fill="#8B5A2B"/>`; for (let i = 0; i < ar * .6; i++) g += `<circle cx="${148 + (i * 67 % 184)}" cy="${70 + (i * 43 % 176)}" r="4" fill="${BL}" opacity=".45"/>`;
    g += `<path d="M130 254 V130 Q130 30 240 30 Q350 30 350 130 V254Z" fill="none" stroke="${NV}" stroke-width="5"/><path d="M240 34 V84" stroke="${NV}" stroke-width="3"/><g transform="rotate(${s} 240 84)">` + EMJ(240, 130, '🔔', 88) + '</g>';
    if (k && k < 1 && ar) for (let r = 0; r < 3; r++) g += `<path d="M${368 + r * 24} ${110 - r * 14} q${16 + r * 6} ${40 + r * 14} 0 ${80 + r * 28}" fill="none" stroke="${OR}" stroke-width="5" opacity="${ar / 100}"/>`; $('vf').innerHTML = PSVG(g); }
  $('vr').oninput = e => { ar = +e.target.value; _anda++; des(0); msg('vm', ''); };
  $('vt').onclick = () => { if (ar) SOM(880, 1.1, ar / 100); ANDA(1300, des); msg('vm', ar == 0 ? 'O sino balança, mas <b>ninguém ouve</b>! Sem ar, não há quem leve a vibração.' : ar < 50 ? 'Pouco ar: o som chega bem fraquinho.' : 'O ar leva a vibração até você. Agora tire o ar e toque de novo.', 'info'); }; des(0);
};
// Raio e trovão: 3 segundos para cada quilômetro (tempo de verdade)
W.trovao = function (el) {
  let d = 2, on = 0, tm = 0, seg = 0; H(el, '<div class="fig" id="hf" style="display:block"></div><div class="row" style="justify-content:center"><button class="or" id="hr">Ver o raio</button><button class="alt" id="ho">Ouvi o trovão!</button></div><div id="hc" style="text-align:center"></div><div class="row" style="justify-content:center"><button class="or" id="hk">OK</button></div><div id="hm"></div>'); let es = 0, fim = 0;
  function des(f, tr) { $('hf').innerHTML = PSVG(`<rect width="480" height="300" rx="12" fill="${f ? '#C7D2FE' : '#22304F'}"/><path d="M0 250 H480 V300 H0Z" fill="#14532D"/>` + EMJ(330, 60, '☁️', 110) + (f ? `<path d="M330 90 L300 160 H326 L304 236 L366 144 H338 L356 90Z" fill="${YE}" stroke="${OR}" stroke-width="3"/>` : '') + EMJ(80, 226, '🏠', 70) + T(120, 46, on || fim ? seg.toFixed(0) + ' s' : '0 s', { fs: 36, c: f ? NV : '#fff', w: 700 }) + (tr ? T(330, 150, 'BRUUUM!', { fs: 30, c: '#fff', w: 700 }) : '')); }
  function chips() { $('hc').innerHTML = [1, 2, 3, 4].map(k => `<span class="w-item${k == es ? ' on' : ''}" data-k="${k}">${k} km</span>`).join(''); $('hc').querySelectorAll('span').forEach(b => b.onclick = () => { es = +b.dataset.k; chips(); }); }
  function para() { clearInterval(tm); on = 0; }
  $('hr').onclick = () => { para(); let v; do v = rnd(1, 4); while (v == d); d = v; seg = 0; es = 0; fim = 0; on = 1; chips(); msg('hm', 'Conte os segundos até o trovão…', 'info'); des(1); const t0 = Date.now(); let bum = 0; tm = setInterval(() => { seg = (Date.now() - t0) / 1000; if (!bum && seg >= 3 * d) { bum = 1; SOM(55, 1.6, 1, 'sawtooth'); } des(seg < .4, bum && seg < 3 * d + 1.5); if (seg > 3 * d + 1.5) { seg = 3 * d; para(); fim = 1; des(0); msg('hm', `O trovão chegou depois de <b>${3 * d} segundos</b>. A quantos quilômetros caiu o raio?`, 'info'); } }, 100); };
  $('ho').onclick = () => { if (!on) return msg('hm', 'Toque primeiro em Ver o raio.', 'bad'); if (seg < 3 * d) return msg('hm', 'Ainda não trovejou. Continue contando.', 'bad'); seg = 3 * d; para(); fim = 1; des(0); msg('hm', `Você contou <b>${3 * d} segundos</b>. A quantos quilômetros caiu o raio?`, 'info'); };
  $('hk').onclick = () => { if (!fim) return msg('hm', 'Primeiro veja o raio e espere o trovão.', 'bad'); if (!es) return msg('hm', 'Escolha a distância.', 'bad'); msg('hm', es == d ? `Certo! ${3 * d} ÷ 3 = ${d}. O raio caiu a ${d} km.` : 'Ainda não. Cada quilômetro gasta 3 segundos: divida por 3.', es == d ? 'ok' : 'bad'); }; chips(); des(0);
};
// Medidor de som. p.itens: [[emoji, nome, decibéis, tempo seguro por semana, comentário]] (Organização Mundial da Saúde)
W.decibel = function (el, p) {
  let i = 0; H(el, '<div id="di" style="text-align:center"></div><div class="fig" id="df" style="display:block"></div><div id="dm"></div>');
  function go() { $('di').innerHTML = p.itens.map((x, k) => `<span class="w-item${k == i ? ' on' : ''}" data-k="${k}">${x[0]} ${x[1]}</span>`).join(''); $('di').querySelectorAll('span').forEach(e => e.onclick = () => { i = +e.dataset.k; go(); }); const x = p.itens[i], c = x[2] < 80 ? GR : x[2] < 100 ? OR : RD; let g = `<rect width="480" height="300" rx="12" fill="#EEF3FF"/>` + EMJ(90, 110, x[0], 90) + T(90, 206, x[2] + ' dB', { fs: 34, c, w: 700 });
    for (let k = 0; k < 15; k++) g += `<rect x="190" y="${270 - k * 17.5}" width="${60 + k * 13}" height="13" rx="4" fill="${k * 10 < x[2] ? (k < 8 ? GR : k < 10 ? OR : RD) : '#D7DEEA'}"/>`; $('df').innerHTML = PSVG(g);
    msg('dm', `<b>${x[3]}</b><br>${x[4]}`, x[2] < 80 ? 'ok' : x[2] < 100 ? 'info' : 'bad'); } go();
};
// Morcego: o grito vai e volta; o tempo do eco diz a distância (340 m por segundo; mostrado bem devagar)
W.morcego = function (el) {
  let d = 5; H(el, '<div class="fig" id="nf" style="display:block"></div><div class="nota">Distância até a mariposa</div><input type="range" id="nr" min="2" max="10" value="5" style="width:100%" aria-label="distância em metros"><div class="row" style="justify-content:center"><button class="or" id="nt">Gritar</button></div><div id="nm"></div>');
  function des(k) { const X = 90 + 34 * d, L = X - 100; let g = `<rect width="480" height="300" rx="12" fill="#1B2545"/>` + EMJ(56, 150, '🦇', 64) + EMJ(X + 26, 150, '🦋', 46) + `<path d="M90 240 H${X + 10}" stroke="#fff" stroke-width="3"/><path d="M90 232 V248 M${X + 10} 232 V248" stroke="#fff" stroke-width="3"/>` + T(50 + X / 2, 272, d + ' metros', { fs: 20, c: '#fff' });
    if (k && k < 1) { const v = k < .5; const x = v ? 100 + L * k * 2 : X - L * (k - .5) * 2; for (let r = 0; r < 3; r++) { const q = x - (v ? 1 : -1) * r * 14; if (q > 92 && q < X + 6) g += `<path d="M${q} ${120 + r * 6} q${v ? 16 : -16} ${30 - r * 6} 0 ${60 - r * 12}" fill="none" stroke="${v ? YE : '#7DD3FC'}" stroke-width="5" stroke-linecap="round"/>`; } } $('nf').innerHTML = PSVG(g); }
  $('nr').oninput = e => { d = +e.target.value; _anda++; des(0); msg('nm', ''); };
  $('nt').onclick = () => { msg('nm', 'O grito vai em amarelo e o eco volta em azul…', 'info'); ANDA(350 * d, des, () => msg('nm', `O som andou ${d} metros para ir e ${d} para voltar: <b>${2 * d} metros</b>. ${d <= 4 ? 'O eco voltou depressa: a mariposa está <b>perto</b>!' : d >= 8 ? 'O eco demorou: a mariposa está <b>longe</b>.' : 'Mude a distância e compare o tempo do eco.'}`, 'ok')); }; des(0);
};
// ---------------------------------------------------------------- luz e visão (CI10)
// Câmara escura: a luz entra reta pelo furo e a imagem aparece de cabeça para baixo; furo maior = imagem clara e borrada
W.camara = function (el) {
  let f = 2, q = 0; const O = [['🌳', 'árvore'], ['🏠', 'casa'], ['🐈', 'gato']]; H(el, '<div id="ko" style="text-align:center"></div><div class="fig" id="kf" style="display:block"></div><div class="nota">Tamanho do furo</div><input type="range" id="kr" min="1" max="10" value="2" style="width:100%" aria-label="tamanho do furo"><div id="km"></div>');
  function go() { $('ko').innerHTML = O.map((x, k) => `<span class="w-item${k == q ? ' on' : ''}" data-k="${k}">${x[0]} ${x[1]}</span>`).join(''); $('ko').querySelectorAll('span').forEach(e => e.onclick = () => { q = +e.dataset.k; go(); });
    const cl = Math.min(1, .25 + f * .12), bo = Math.max(0, f - 2) * 1.1; let g = `<rect width="480" height="300" rx="12" fill="#BFE3FB"/><path d="M0 230 H230 V300 H0Z" fill="#7CC36A"/><rect x="230" y="30" width="230" height="240" fill="#1B2545" stroke="${NV}" stroke-width="6"/>` + EMJ(80, 156, O[q][0], 130) + `<rect x="226" y="${156 - f * 2}" width="10" height="${f * 4}" fill="#BFE3FB"/>`;
    g += `<path d="M80 96 L230 156 L440 240 M80 216 L230 156 L440 72" fill="none" stroke="${YE}" stroke-width="3" opacity=".9"/><g opacity="${cl}" style="filter:blur(${bo}px)"><g transform="rotate(180 400 156)">${EMJ(400, 156, O[q][0], 120)}</g></g>`; $('kf').innerHTML = PSVG(g);
    msg('km', f <= 3 ? 'Furo pequeno: imagem <b>nítida</b>, mas escura. E de cabeça para baixo, porque a luz anda reto e se cruza no furo!' : f <= 6 ? 'O furo cresceu: a imagem ficou mais clara e começou a <b>borrar</b>.' : 'Furo grande: entra muita luz, e a imagem fica <b>toda borrada</b>.', 'info'); }
  $('kr').oninput = e => { f = +e.target.value; go(); }; go();
};
// Teatro de sombras: lâmpada parada, parede parada; a sombra cresce quando o boneco chega perto da lâmpada
const GATO = c => `<path d="M-26 40 V-14 L-32 -46 L-14 -34 H14 L32 -46 L26 -14 V40Z" fill="${c}"/><path d="M24 34 Q52 30 44 -2" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`;
W.teatro = function (el) {
  let d = 50; H(el, '<div class="fig" id="xf" style="display:block"></div><div class="nota">Mova o gato: perto da luz ou perto da parede</div><input type="range" id="xr" min="25" max="90" value="50" style="width:100%" aria-label="posição do gato"><div id="xm"></div>');
  function go() { const x = 40 + 3.5 * d, m = 100 / d, h = .55; let g = `<rect width="480" height="300" rx="12" fill="#22304F"/><rect x="390" y="10" width="80" height="280" fill="#FDE68A"/><path d="M40 160 L${390} ${160 - 46 * h * m} V${160 + 46 * h * m}Z" fill="#0E2354" opacity=".45"/><circle cx="40" cy="160" r="20" fill="${YE}"/><path d="M40 160 L390 10 M40 160 L390 290" stroke="${YE}" stroke-width="2" opacity=".6"/>`;
    g += `<g transform="translate(${x} 160) scale(${h})">${GATO(OR)}</g><g transform="translate(428 160) scale(${.5 * h * m + .02} ${h * m})">${GATO('#0E2354')}</g>`; $('xf').innerHTML = PSVG(g); const r = Math.round(m * 10) / 10;
    msg('xm', `A sombra é <b>${String(r).replace('.', ',')} ${r < 2 ? 'vez' : 'vezes'}</b> o tamanho do gato. ${d < 40 ? 'Perto da luz: sombra <b>gigante</b>!' : d > 75 ? 'Perto da parede: sombra quase do tamanho dele.' : d >= 48 && d <= 52 ? 'No meio do caminho: o <b>dobro</b>.' : 'Mova mais e compare.'}`, 'info'); }
  $('xr').oninput = e => { d = +e.target.value; go(); }; go();
};
// Laser e espelhos: toque nos espelhos para virar. Níveis: fonte (linha), espelhos [x, y, posição inicial], alvo, paredes
W.laser = function (el) {
  const N = [{ s: 1, m: [[3, 1, 0]], a: [3, 4], p: [[5, 1]] }, { s: 0, m: [[4, 0, 0], [4, 3, 1]], a: [1, 3], p: [[2, 2]] }, { s: 4, m: [[2, 4, 1], [2, 1, 1], [5, 1, 0]], a: [5, 3], p: [[4, 4], [3, 2]] }, { s: 2, m: [[1, 2, 1], [1, 0, 1], [4, 0, 0], [4, 4, 0]], a: [6, 4], p: [[3, 2], [5, 2]] }]; let n = 0, M;
  H(el, '<div class="nota" id="ln" style="text-align:center"></div><div class="fig" id="lf" style="display:block"></div><div class="row" style="justify-content:center"><button class="alt" id="lr">Recomeçar</button><button class="or" id="lp">Próxima fase</button></div><div id="lm"></div>');
  function ini() { M = N[n].m.map(x => x.slice()); msg('lm', 'Toque nos espelhos para virar.', 'info'); go(); }
  function go() { const L = N[n], u = 58, C = (x, y) => [37 + x * u + 29, 5 + y * u + 29]; let x = -1, y = L.s, dx = 1, dy = 0, P = [[10, C(0, L.s)[1]]], ok = false;
    for (let k = 0; k < 60; k++) { x += dx; y += dy; if (x < 0 || x > 6 || y < 0 || y > 4) { const c = C(x - dx, y - dy); P.push([c[0] + dx * 29, c[1] + dy * 29]); break; } P.push(C(x, y)); if (x == L.a[0] && y == L.a[1]) { ok = true; break; } if (L.p.some(p => p[0] == x && p[1] == y)) break; const e = M.find(m => m[0] == x && m[1] == y); if (e) { [dx, dy] = e[2] ? [dy, dx] : [-dy, -dx]; } }
    let g = `<rect width="480" height="300" rx="12" fill="#1B2545"/>`; for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) g += `<rect x="${38 + i * u}" y="${6 + j * u}" width="56" height="56" rx="6" fill="#2A3A66"/>`;
    L.p.forEach(p => { const c = C(...p); g += `<rect x="${c[0] - 28}" y="${c[1] - 28}" width="56" height="56" rx="6" fill="#8B5A2B"/>` + T(c[0], c[1] + 5, 'opaco', { fs: 14, c: '#fff' }); }); const t = C(...L.a); g += EMJ(t[0], t[1], ok ? '💡' : '🎯', 40) + `<path d="M${P.map(p => p.join(' ')).join(' L')}" fill="none" stroke="${ok ? '#4ADE80' : '#FDE047'}" stroke-width="6" stroke-linejoin="round"/>` + `<rect x="0" y="${C(0, L.s)[1] - 11}" width="32" height="22" rx="5" fill="${OR}"/>`;
    M.forEach((m, i) => { const c = C(m[0], m[1]), s = m[2] ? 1 : -1; g += `<g data-i="${i}" style="cursor:pointer"><rect x="${c[0] - 28}" y="${c[1] - 28}" width="56" height="56" fill="transparent"/><path d="M${c[0] - 20} ${c[1] - 20 * s} L${c[0] + 20} ${c[1] + 20 * s}" stroke="#7DD3FC" stroke-width="9" stroke-linecap="round"/></g>`; });
    $('lf').innerHTML = PSVG(g); $('lf').querySelectorAll('g[data-i]').forEach(e => e.onclick = () => { M[+e.dataset.i][2] ^= 1; msg('lm', 'Toque nos espelhos para virar.', 'info'); go(); }); $('ln').innerHTML = `Fase <b>${n + 1}</b> de ${N.length}: leve a luz até o alvo.`; if (ok) msg('lm', 'Acertou! A luz bateu em cada espelho e mudou de direção.', 'ok'); }
  $('lr').onclick = ini; $('lp').onclick = () => { n = (n + 1) % N.length; ini(); }; ini();
};
// Palavra vista no espelho. p.itens: [[palavra, [opções], comentário]]; a resposta certa é a própria palavra
W.espelhada = function (el, p) {
  let i = -1, es = -1, op = [], fila = [], ac = 0, n = 0, on = 0; H(el, '<div class="nota" style="text-align:center">Que palavra está no espelho?</div><div class="fig" id="yf" style="display:block"></div><div id="yo" style="text-align:center"></div><div class="row" style="justify-content:center"><button class="or" id="yk">OK</button><button class="alt" id="yn">Outra</button></div><div id="ym"></div>');
  function go() { $('yf').innerHTML = PSVG(`<rect x="20" y="10" width="440" height="180" rx="14" fill="#C9E4F5" stroke="${OR}" stroke-width="10"/><path d="M50 60 L90 30 M50 90 L130 30" stroke="#fff" stroke-width="6" opacity=".8"/><g transform="${on ? '' : 'translate(480 0) scale(-1 1)'}">` + T(240, 122, p.itens[i][0], { fs: 60, w: 700 }) + '</g>', 200); $('yo').innerHTML = op.map((o, k) => `<span class="w-item${k == es ? ' on' : ''}" data-k="${k}">${o}</span>`).join(''); $('yo').querySelectorAll('span').forEach(e => e.onclick = () => { if (on) return; es = +e.dataset.k; go(); }); }
  function nova() { if (!fila.length) fila = shuffle(p.itens.map((_, k) => k)); i = fila.pop(); op = shuffle(p.itens[i][1].slice()); es = -1; on = 0; msg('ym', ''); go(); }
  $('yk').onclick = () => { if (on) return; if (es < 0) return msg('ym', 'Escolha uma palavra.', 'bad'); const ok = op[es] == p.itens[i][0]; on = 1; n++; if (ok) ac++; go(); msg('ym', (ok ? 'Isso! ' : `Era <b>${p.itens[i][0]}</b>. `) + p.itens[i][2] + ` Acertos: ${ac} de ${n}.`, ok ? 'ok' : 'bad'); }; $('yn').onclick = nova; nova();
};
// Canudo na água: a parte de baixo parece mais rasa (profundidade aparente = 3/4 da verdadeira)
W.canudo = function (el) {
  let h = 60, v = 0; H(el, '<div class="fig" id="jf" style="display:block"></div><div class="nota">Quanta água há no copo</div><input type="range" id="jr" min="0" max="100" step="5" value="60" style="width:100%" aria-label="altura da água"><div class="row" style="justify-content:center"><button class="or" id="jv"></button></div><div id="jm"></div>');
  function go() { const yb = 262, ya = yb - 1.9 * h, X = y => 330 - (y - 20) * .7; let g = `<rect width="480" height="300" rx="12" fill="#EEF3FF"/>`; if (h) g += `<path d="M${137 + (262 - ya) * -.06 + 12} ${ya} H${343 - 12 + (262 - ya) * .06} L332 262 H148Z" fill="${BL}" opacity=".3"/>`;
    g += `<path d="M134 50 L148 266 H332 L346 50" fill="none" stroke="${NV}" stroke-width="5" stroke-linejoin="round"/><path d="M${X(20)} 20 L${X(ya)} ${ya}" stroke="${RD}" stroke-width="13" stroke-linecap="round"/>`;
    if (h) { const y2 = ya + (yb - 6 - ya) * .75; g += `<path d="M${X(ya) + 7} ${ya} L${X(yb - 6) + 7} ${y2}" stroke="${RD}" stroke-width="15"/><path d="M${142} ${ya} H338" stroke="${BL}" stroke-width="3"/>`; if (v) g += `<path d="M${X(ya)} ${ya} L${X(yb - 6)} ${yb - 6}" stroke="${NV}" stroke-width="3" stroke-dasharray="8 6"/>`; } $('jf').innerHTML = PSVG(g); $('jv').textContent = v ? 'Esconder o canudo de verdade' : 'Mostrar o canudo de verdade';
    msg('jm', !h ? 'Sem água, o canudo está inteiro. Ponha água!' : v ? 'A linha tracejada é onde o canudo está <b>de verdade</b>. Ele não quebrou: a luz é que dobrou ao sair da água.' : 'O canudo parece <b>quebrado</b> bem na linha da água.', 'info'); }
  $('jr').oninput = e => { h = +e.target.value; go(); }; $('jv').onclick = () => { v = !v; go(); }; go();
};
// Lupa: aumento = f / (f - d), com f = 10 cm. Perto aumenta; perto de 10 cm borra; longe vira de cabeça para baixo
W.lupa = function (el) {
  let d = 4, q = 0; const O = ['🐜', '🌸', '🍓', '🐞']; H(el, '<div id="zo" style="text-align:center"></div><div class="fig" id="zf" style="display:block"></div><div class="nota">Distância da lupa ao objeto: <b id="zd"></b></div><input type="range" id="zr" min="0" max="30" value="4" style="width:100%" aria-label="distância da lupa"><div id="zm"></div>');
  function go() { $('zo').innerHTML = O.map((x, k) => `<span class="w-item${k == q ? ' on' : ''}" data-k="${k}">${x}</span>`).join(''); $('zo').querySelectorAll('span').forEach(e => e.onclick = () => { q = +e.dataset.k; go(); }); const b = Math.abs(d - 10) < 2.5, m = b ? 4.5 : 10 / (10 - d), s = Math.max(-4, Math.min(4.5, m)); $('zd').textContent = d + ' cm';
    let g = `<rect width="480" height="300" rx="12" fill="#EEF3FF"/>` + EMJ(74, 150, O[q], 44) + T(74, 200, 'sem lupa', { fs: 16 }) + `<defs><clipPath id="zc"><circle cx="300" cy="130" r="108"/></clipPath></defs><path d="M378 212 L440 280" stroke="#8B5A2B" stroke-width="24" stroke-linecap="round"/><circle cx="300" cy="130" r="112" fill="#fff"/><g clip-path="url(#zc)"><g transform="translate(300 130) scale(${Math.abs(s)}) rotate(${s < 0 ? 180 : 0})" style="filter:blur(${b ? 5 : 0}px)">${EMJ(0, 0, O[q], 44)}</g></g><circle cx="300" cy="130" r="112" fill="none" stroke="${NV}" stroke-width="10"/>`; $('zf').innerHTML = PSVG(g);
    msg('zm', b ? 'Nessa distância fica tudo <b>borrado</b>.' : d < 10 ? `A lupa mostra o objeto <b>${String(Math.round(m * 10) / 10).replace('.', ',')} ${m < 2 ? 'vez' : 'vezes'}</b> ${m < 1.05 ? 'o tamanho dele: encostada, quase não aumenta' : 'maior no comprimento'}.` : 'Longe do objeto, a lente mostra tudo de <b>cabeça para baixo</b>!', 'info'); }
  $('zr').oninput = e => { d = +e.target.value; go(); }; go();
};
// Prisma de Newton: 1 prisma abre a luz branca em cores; o segundo recebe só uma cor e não muda nada
const ARCO = [['vermelho', '#EF4444'], ['laranja', '#F97316'], ['amarelo', '#FACC15'], ['verde', '#22C55E'], ['azul', '#3B82F6'], ['anil', '#4338CA'], ['violeta', '#A855F7']];
W.prisma = function (el) {
  let s = 0, c = 0; H(el, '<div class="row" style="justify-content:center"><button id="p0">1 prisma</button><button id="p1">2 prismas</button></div><div class="fig" id="pf" style="display:block"></div><div id="pc" style="text-align:center"></div><div id="pm"></div>');
  function go() { $('p0').className = s ? 'alt' : 'or'; $('p1').className = s ? 'or' : 'alt'; const tri = (x, y) => `<path d="M${x} ${y - 52} L${x + 54} ${y + 42} H${x - 54}Z" fill="#DBEAFE" opacity=".85" stroke="#fff" stroke-width="3"/>`; let g = `<rect width="480" height="300" rx="12" fill="#111A36"/><path d="M0 ${s ? 190 : 200} L${s ? 82 : 130} ${s ? 152 : 158}" stroke="#fff" stroke-width="9"/>`;
    if (!s) { ARCO.forEach((k, i) => g += `<path d="M185 ${148 + i * 3} L440 ${100 + i * 24} v24 L185 ${151 + i * 3}Z" fill="${k[1]}"/>`); g += tri(158, 160); }
    else { ARCO.forEach((k, i) => g += `<path d="M134 ${144 + i * 3} L236 ${96 + i * 20} v20 L134 ${147 + i * 3}Z" fill="${k[1]}"/>`); const y = 106 + c * 20; g += tri(108, 156) + `<path d="M236 80 V${y - 7} M236 ${y + 7} V256" stroke="#8B5A2B" stroke-width="14"/><path d="M243 ${y} L330 ${150}" stroke="${ARCO[c][1]}" stroke-width="9"/><path d="M350 150 L470 ${205 + c * 5}" stroke="${ARCO[c][1]}" stroke-width="11"/>` + tri(340, 160); }
    $('pf').innerHTML = PSVG(g); $('pc').innerHTML = s ? ARCO.map((k, i) => `<span class="w-item${i == c ? ' on' : ''}" data-k="${i}">${k[0]}</span>`).join('') : ''; $('pc').querySelectorAll('span').forEach(e => e.onclick = () => { c = +e.dataset.k; go(); });
    msg('pm', s ? `Só o <b>${ARCO[c][0]}</b> passou pelo furo. No segundo prisma ele entorta, mas <b>continua ${ARCO[c][0]}</b>. O prisma não pinta a luz!` : 'A luz branca entra, e saem as <b>cores</b>. Será que o prisma pintou a luz? Teste com 2 prismas.', 'info'); }
  $('p0').onclick = () => { s = 0; go(); }; $('p1').onclick = () => { s = 1; go(); }; go();
};
// Disco de cores: girando depressa, o olho mistura e vê quase branco
W.disco = function (el) {
  let v = 1, a = 0, vivo = 1; H(el, '<div class="fig" id="sf" style="display:block"></div><div class="nota">Velocidade do disco</div><input type="range" id="sr" min="0" max="10" value="1" style="width:100%" aria-label="velocidade"><div id="sm"></div>');
  const fat = i => { const p = t => [240 + 130 * Math.cos(t), 150 + 130 * Math.sin(t)], w = 2 * Math.PI / 7, A = p(i * w), B = p((i + 1) * w); return `<path d="M240 150 L${A} A130 130 0 0 1 ${B}Z" fill="${ARCO[i][1]}"/>`; };
  function des() { $('sf').innerHTML = PSVG(`<rect width="480" height="300" rx="12" fill="#EEF3FF"/><g transform="rotate(${a} 240 150)">${ARCO.map((_, i) => fat(i)).join('')}</g><circle cx="240" cy="150" r="130" fill="#F5F1E6" opacity="${Math.max(0, (v - 3) / 7.5)}"/><circle cx="240" cy="150" r="8" fill="${NV}"/><circle cx="240" cy="150" r="130" fill="none" stroke="${NV}" stroke-width="3"/>`); }
  function txt() { msg('sm', v == 0 ? 'Parado: sete cores.' : v < 4 ? 'Devagar, ainda dá para ver cada cor.' : v < 8 ? 'As cores começam a se <b>misturar</b> no seu olho.' : 'Bem depressa, o disco parece quase <b>branco</b>!', 'info'); }
  (function roda() { if (!document.body.contains($('sf'))) return; if (v) { a = (a + v * 3.4) % 360; des(); } requestAnimationFrame(roda); })(); $('sr').oninput = e => { v = +e.target.value; des(); txt(); }; des(); txt();
};
// Luzes coloridas da tela: vermelho, verde e azul se somam
W.luzes = function (el) {
  const L = [['vermelha', '#FF0000'], ['verde', '#00FF00'], ['azul', '#0000FF']], on = [1, 1, 0], R = { '000': 'Tudo apagado: <b>preto</b>.', '100': 'Só a luz vermelha.', '010': 'Só a luz verde.', '001': 'Só a luz azul.', '110': 'Vermelha com verde dá <b>amarelo</b>!', '101': 'Vermelha com azul dá <b>rosa-choque</b>, o magenta.', '011': 'Verde com azul dá <b>azul-claro</b>, o ciano.', '111': 'As três juntas dão <b>branco</b>!' };
  H(el, '<div class="row" id="ib" style="justify-content:center"></div><div class="fig" id="if" style="display:block"></div><div id="im"></div>');
  function go() { $('ib').innerHTML = L.map((x, k) => `<button class="${on[k] ? 'or' : 'alt'}" data-k="${k}">${x[0]}</button>`).join(''); $('ib').querySelectorAll('button').forEach(b => b.onclick = () => { on[+b.dataset.k] ^= 1; go(); }); const P = [[190, 115], [290, 115], [240, 195]]; $('if').innerHTML = PSVG('<rect width="480" height="300" rx="12" fill="#000"/><g style="isolation:isolate">' + L.map((x, k) => on[k] ? `<circle cx="${P[k][0]}" cy="${P[k][1]}" r="88" fill="${x[1]}" style="mix-blend-mode:screen"/>` : '').join('') + '</g>'); msg('im', R[on.join('')], 'info'); } go();
};
// Pupila: muita luz fecha, pouca luz abre
W.pupila = function (el) {
  let l = 50; H(el, '<div class="fig" id="ef2" style="display:block"></div><div class="nota">Luz do lugar: do escuro ao Sol forte</div><input type="range" id="er2" min="0" max="100" value="50" style="width:100%" aria-label="luz do lugar"><div id="em2"></div>');
  function go() { const r = 50 - .36 * l, k = l / 100, bg = `rgb(${27 + 226 * k | 0},${37 + 193 * k | 0},${69 + 69 * k | 0})`; $('ef2').innerHTML = PSVG(`<rect width="480" height="300" rx="12" fill="${bg}"/><path d="M60 150 Q240 -10 420 150 Q240 310 60 150Z" fill="#fff" stroke="${NV}" stroke-width="6"/><circle cx="240" cy="150" r="72" fill="#8B5A2B" stroke="${NV}" stroke-width="3"/>` + Array.from({ length: 24 }, (_, i) => `<path d="M240 ${150 - r - 2} V84" stroke="#5B3A1E" stroke-width="3" transform="rotate(${i * 15} 240 150)"/>`).join('') + `<circle cx="240" cy="150" r="${r}" fill="#000"/><circle cx="262" cy="126" r="9" fill="#fff"/>`);
    msg('em2', l < 30 ? 'Pouca luz: a pupila <b>abre</b> para deixar entrar mais luz.' : l > 70 ? 'Muita luz: a pupila <b>fecha</b> para proteger o fundo do olho.' : 'Luz média: pupila média.', 'info'); }
  $('er2').oninput = e => { l = +e.target.value; go(); }; go();
};
// ---------------------------------------------------------------- o planeta Terra (CI11). Contorno: Natural Earth 1:110m simplificado, domínio público
const _PT = s => s.split(' ').map(q => q.split(',').map(Number));
const TERRA = [[1,"-180,-90 -90,-90 0,-90 90,-90 180,-90 180,-79 90,-79 0,-79 -90,-79 -180,-79"],[1,"-43,-80 -54,-81 -49,-78 -45,-78"],[1,"-69,-72 -71,-72 -75,-72 -74,-71 -72,-71 -70,-69 -68,-71"],[1,"-170,-84 -158,-85 -143,-85 -154,-84 -153,-82 -157,-81 -146,-80 -155,-79 -158,-77 -151,-77 -146,-76 -145,-75 -114,-74 -112,-75 -101,-75 -104,-73 -76,-74 -69,-73 -67,-72 -68,-70 -67,-67 -58,-63 -62,-65 -62,-66 -66,-68 -62,-71 -61,-74 -71,-77 -77,-77 -74,-78 -78,-78 -75,-80 -58,-83 -50,-82 -43,-82 -29,-80 -30,-79 -36,-80 -36,-78 -20,-76 -10,-71 0,-72 8,-70 11,-71 27,-70 34,-68 39,-70 54,-66 61,-68 69,-68 70,-70 68,-70 69,-71 68,-72 70,-72 74,-70 88,-66 96,-67 103,-66 107,-67 114,-66 120,-67 135,-66 135,-65 138,-67 146,-67 149,-68 171,-72 164,-76 165,-78 167,-79 162,-79 160,-81 169,-84 178,-84 -180,-85"],[0,"-66,-55 -72,-54 -75,-53 -71,-54 -69,-53 -68,-54"],[0,"174,-41 173,-44 168,-47 167,-46 167,-45 173,-41"],[0,"176,-38 178,-38 175,-41 174,-40 175,-37 173,-34 175,-36"],[0,"50,-16 47,-25 44,-25 43,-21 44,-16 48,-15 49,-12 50,-14"],[0,"145,-15 146,-19 153,-25 154,-28 149,-38 146,-39 145,-38 144,-39 141,-38 138,-34 137,-35 138,-33 136,-35 134,-33 131,-32 117,-35 115,-34 116,-32 115,-28 113,-26 114,-26 114,-22 121,-20 126,-14 130,-15 132,-11 136,-12 136,-15 140,-18 142,-11 144,-14"],[0,"116,-8 111,-8 105,-7 106,-6 109,-7"],[0,"136,-3 138,-2 145,-4 151,-10 148,-10 145,-8 143,-9 138,-8 139,-7 138,-5 133,-4 132,-3 134,-2 130,-1 134,-1"],[0,"124,0 120,0 121,-1 123,-1 122,-2 123,-5 122,-5 121,-3 120,-6 119,-5 119,-3 120,1 125,1"],[0,"103,-4 95,5 98,5 104,0 106,-3 106,-6"],[0,"119,1 118,1 116,-4 115,-4 110,-3 109,0 110,2 117,7 119,5 117,3 118,2"],[0,"122,17 122,14 124,14 124,12 123,13 121,14 120,15 121,18"],[0,"-74,20 -78,20 -77,20 -79,22 -83,23 -85,22 -82,23 -80,23"],[0,"140,35 136,34 135,35 131,34 132,33 131,31 129,33 139,38 140,41 141,41 142,40 141,37"],[0,"145,44 146,43 140,42 142,46 144,44"],[0,"-57,50 -53,49 -53,47 -54,48 -55,47 -59,48 -57,51 -56,52 -56,51"],[0,"145,49 143,49 143,48 144,46 142,46 142,50 142,54 144,51"],[0,"-10,52 -10,54 -8,55 -6,55 -7,52"],[0,"-4,58 -2,58 -3,56 2,53 1,51 -6,50 -3,51 -5,52 -3,54 -6,57 -5,59 -3,59"],[0,"-14,65 -19,64 -23,64 -22,64 -24,65 -22,65 -24,66 -14,66"],[0,"-174,66 -170,66 -173,64 -180,66 -183,65 -181,62 -186,62 -190,60 -196,60 -198,58 -197,56 -203,51 -204,57 -196,63 -200,60 -201,62 -203,61 -206,60 -205,59 -218,59 -225,55 -220,54 -219,52 -220,48 -223,45 -232,40 -230,37 -231,35 -234,34 -233,37 -235,38 -235,40 -239,39 -238,41 -242,39 -241,37 -238,38 -241,35 -238,32 -238,28 -244,23 -249,21 -250,20 -252,22 -254,20 -251,15 -251,12 -255,9 -255,10 -260,13 -261,9 -257,5 -256,1 -259,3 -260,6 -262,8 -261,11 -263,17 -266,16 -266,20 -269,23 -273,22 -280,16 -280,10 -282,8 -286,16 -287,21 -290,21 -294,25 -303,26 -303,27 -306,27 -310,30 -312,30 -308,24 -306,24 -304,26 -303,24 -300,22 -305,17 -316,13 -317,17 -325,28 -325,29 -326,28 -328,30 -323,22 -322,19 -317,13 -317,12 -315,10 -309,12 -309,11 -311,5 -320,-3 -321,-6 -320,-11 -320,-15 -325,-20 -324,-24 -327,-26 -328,-29 -334,-34 -340,-35 -342,-34 -342,-32 -348,-18 -346,-12 -347,-9 -351,-1 -350,3 -352,5 -353,4 -357,6 -368,4 -372,7 -377,12 -378,15 -376,18 -377,22 -374,26 -370,30 -369,33 -366,36 -362,35 -350,37 -349,37 -350,34 -341,30 -338,33 -331,31 -326,31 -324,37 -330,36 -332,37 -334,40 -326,42 -322,41 -318,42 -323,45 -321,47 -325,46 -324,45 -326,44 -328,45 -326,46 -329,47 -332,43 -331,41 -337,40 -336,38 -338,36 -341,42 -347,46 -347,44 -342,40 -343,40 -344,38 -345,40 -351,44 -357,43 -362,37 -365,36 -369,37 -369,43 -361,44 -361,46 -365,49 -362,49 -362,50 -359,50 -355,53 -352,54 -352,57 -349,58 -350,56 -349,54 -340,54 -339,55 -338,57 -336,57 -337,59 -331,60 -339,61 -338,63 -335,65 -336,66 -342,63 -343,61 -341,60 -344,56 -347,55 -350,60 -352,58 -354,59 -355,62 -341,70 -332,71 -320,68 -319,67 -322,66 -327,67 -325,66 -325,64 -323,64 -323,65 -320,64 -318,66 -316,66 -316,69 -314,68 -314,67 -306,69 -300,68 -299,69 -299,70 -292,68 -291,69 -293,70 -293,71 -290,73 -287,73 -288,71 -286,68 -289,66 -288,66 -285,68 -287,71 -285,73 -285,71 -282,72 -278,72 -280,74 -256,78 -246,76 -251,74 -233,74 -229,71 -228,72 -220,72 -221,72 -220,73 -201,71 -199,69 -190,69 -189,69 -190,70 -180,69"],[0,"186,66 190,66 187,64 180,66 177,65 179,62 174,62 170,60 164,60 162,58 163,56 157,51 156,57 164,63 160,60 159,62 157,61 154,60 155,59 142,59 135,55 140,54 141,52 140,48 137,45 128,40 130,37 129,35 126,34 127,37 125,38 125,40 121,39 122,41 118,39 119,37 122,38 119,35 122,32 122,28 116,23 111,21 110,20 108,22 106,20 109,15 109,12 105,9 105,10 100,13 99,9 103,5 104,1 101,3 100,6 98,8 99,11 97,17 94,16 94,20 91,23 87,22 80,16 80,10 78,8 74,16 73,21 70,21 66,25 57,26 57,27 54,27 50,30 48,30 52,24 54,24 56,26 57,24 60,22 55,17 44,13 43,17 35,28 35,29 34,28 32,30 37,22 38,19 43,13 43,12 45,10 51,12 51,11 49,5 40,-3 39,-6 40,-11 40,-15 35,-20 36,-24 33,-26 32,-29 26,-34 20,-35 18,-34 18,-32 12,-18 14,-12 13,-9 9,-1 10,3 8,5 7,4 3,6 -8,4 -12,7 -17,12 -18,15 -16,18 -17,22 -14,26 -10,30 -9,33 -6,36 -2,35 10,37 11,37 10,34 19,30 22,33 29,31 34,31 36,37 30,36 28,37 26,40 34,42 38,41 42,42 37,45 39,47 35,46 36,45 34,44 32,45 34,46 31,47 28,43 29,41 23,40 24,38 22,36 19,42 13,46 13,44 18,40 17,40 16,38 15,40 9,44 3,43 -2,37 -5,36 -9,37 -9,43 -1,44 -1,46 -5,49 -2,49 -2,50 1,50 5,53 8,54 8,57 11,58 10,56 11,54 20,54 21,55 22,57 24,57 23,59 29,60 21,61 22,63 25,65 24,66 18,63 17,61 19,60 16,56 13,55 10,60 8,58 6,59 5,62 19,70 28,71 40,68 41,67 38,66 33,67 35,66 35,64 37,64 37,65 40,64 42,66 44,66 44,69 46,68 46,67 54,69 60,68 61,69 61,70 68,68 69,69 67,70 67,71 70,73 73,73 72,71 74,68 71,66 72,66 75,68 73,71 75,73 75,71 78,72 82,72 80,74 104,78 114,76 109,74 127,74 131,71 132,72 140,72 139,72 140,73 159,71 161,69 170,69 171,69 170,70 180,69"],[0,"50,40 49,38 52,37 54,37 53,41 55,41 54,42 53,41 50,45 53,46 51,47 47,45 49,41"],[0,"-90,68 -89,69 -87,67 -86,70 -83,70 -81,69 -81,68 -86,67 -93,62 -95,59 -93,59 -92,57 -82,55 -80,51 -79,53 -80,55 -76,56 -78,59 -77,60 -78,62 -74,62 -70,61 -69,59 -68,58 -65,60 -62,56 -57,55 -56,52 -60,50 -66,50 -71,47 -65,49 -64,46 -62,46 -60,47 -60,46 -65,44 -66,44 -64,45 -67,45 -71,43 -70,42 -76,40 -76,37 -76,39 -76,36 -81,31 -80,25 -84,30 -93,30 -97,28 -98,22 -96,19 -94,18 -91,19 -90,21 -87,21 -89,16 -83,15 -84,11 -81,9 -79,10 -77,9 -75,11 -72,12 -72,9 -70,12 -68,11 -62,11 -62,10 -58,7 -51,4 -50,0 -45,-2 -45,-3 -40,-3 -36,-5 -35,-7 -39,-14 -41,-22 -48,-25 -49,-29 -54,-34 -58,-34 -57,-37 -58,-38 -62,-39 -62,-41 -65,-41 -64,-43 -67,-46 -66,-47 -69,-51 -68,-52 -71,-54 -75,-52 -76,-49 -74,-47 -76,-47 -73,-42 -74,-43 -74,-37 -71,-32 -70,-21 -70,-18 -76,-15 -81,-6 -80,-3 -81,-2 -80,1 -77,4 -78,8 -80,9 -81,7 -86,10 -88,13 -104,18 -106,20 -106,23 -114,32 -115,32 -115,30 -109,23 -112,25 -112,26 -115,28 -114,29 -117,33 -121,35 -124,40 -125,48 -123,47 -123,49 -127,51 -134,58 -147,61 -152,59 -151,61 -158,56 -165,54 -157,59 -162,59 -166,62 -165,63 -161,64 -161,65 -165,64 -168,66 -162,66 -167,68 -157,71 -136,69 -124,70 -109,67 -108,69 -106,69 -102,68 -98,69 -96,67 -94,69 -96,70 -95,72 -90,70"],[0,"-110,73 -108,72 -108,73 -105,73 -104,71 -101,70 -107,69 -116,69 -117,70 -112,70 -118,70 -116,71 -119,72 -114,73"],[0,"-86,72 -82,74 -81,72 -78,73 -72,72 -68,70 -67,69 -69,69 -62,67 -64,65 -68,66 -65,63 -69,64 -66,62 -75,65 -79,65 -74,66 -73,68 -79,70 -89,70 -90,72 -87,73"],[0,"-97,74 -98,73 -97,72 -98,71 -102,72 -100,73 -102,73 -100,74"],[0,"-126,72 -124,74 -125,74 -122,74 -116,74 -120,71"],[1,"-106,76 -106,75 -116,75 -118,75 -115,76 -111,76 -109,76 -110,76 -110,77 -108,76"],[0,"52,72 56,75 61,76 69,76 58,74 55,72 58,71"],[1,"-89,76 -81,76 -80,75 -92,75 -93,76 -97,77 -95,77"],[1,"22,79 17,77 13,78 10,80 18,80"],[1,"91,80 96,81 100,80 100,79"],[1,"-86,79 -91,78 -96,80 -95,81 -92,81 -87,80"],[1,"-62,82 -77,79 -75,78 -80,77 -78,77 -90,76 -88,77 -88,78 -85,78 -88,78 -85,79 -87,80 -82,80 -88,80 -92,82 -68,83"],[1,"-21,83 -31,82 -12,81 -20,80 -18,80 -20,79 -18,77 -22,77 -20,76 -21,75 -19,74 -24,73 -22,72 -25,72 -22,71 -26,71 -26,70 -22,70 -40,66 -43,63 -43,60 -46,61 -49,61 -54,66 -54,67 -51,70 -55,70 -54,71 -51,71 -56,72 -55,73 -57,75 -61,76 -68,76 -71,77 -67,77 -73,78 -66,79 -68,80 -63,82 -44,82 -47,83 -43,83 -27,84"]].map(([c, s]) => [c, _PT(s)]);
const BRAS = _PT("-67,1 -66,1 -63,2 -65,4 -63,4 -61,5 -59,1 -56,3 -53,2 -52,4 -50,1 -53,-2 -51,-1 -50,-3 -47,-1 -45,-2 -45,-3 -43,-2 -40,-3 -35,-6 -35,-8 -39,-13 -39,-18 -41,-22 -49,-25 -50,-29 -52,-32 -51,-30 -51,-30 -54,-34 -54,-32 -58,-30 -54,-26 -56,-22 -58,-22 -57,-18 -58,-16 -60,-16 -61,-14 -65,-12 -65,-10 -70,-11 -71,-9 -73,-9 -74,-8 -73,-5 -70,-4 -70,2 -67,2 -67,1"), SAARA = _PT("-16,28 -5,32 10,33 25,31 32,30 40,31 48,29 56,23 52,17 44,14 36,20 32,17 15,16 -5,17 -16,18"), OUTBACK = _PT("116,-24 124,-20 134,-19 142,-23 141,-30 128,-31 118,-29");
// Ponto do globo visto de (lo0, la0): devolve x, y e se está na frente
const ORT = (lo0, la0, R, X, Y) => (lo, la) => { const r = Math.PI / 180, a = la * r, b = (lo - lo0) * r, c = la0 * r, x = Math.cos(a) * Math.sin(b), y = Math.cos(c) * Math.sin(a) - Math.sin(c) * Math.cos(a) * Math.cos(b), z = Math.sin(c) * Math.sin(a) + Math.cos(c) * Math.cos(a) * Math.cos(b); return [X + R * x, Y - R * y, z]; };
// Corta o contorno em ladrilhos de 15 graus: cada um fica quase plano, e o corte na borda do globo sai certo
const _corta = (P, e, v, m) => { const O = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length], A = m * (a[e] - v) >= 0, B = m * (b[e] - v) >= 0; if (A) O.push(a); if (A != B) { const t = (v - a[e]) / (b[e] - a[e]), q = [0, 0]; q[e] = v; q[1 - e] = a[1 - e] + t * (b[1 - e] - a[1 - e]); O.push(q); } }); return O; };
const _lad = new Map();
function LADR(P) {
  if (_lad.has(P)) return _lad.get(P); const X = P.map(q => q[0]), S = [];
  for (let a = Math.floor(Math.min(...X) / 15) * 15; a < Math.max(...X); a += 15) { const C = _corta(_corta(P, 0, a, 1), 0, a + 15, -1); if (C.length > 2) for (let b = -90; b < 90; b += 15) { const D = _corta(_corta(C, 1, b, 1), 1, b + 15, -1); if (D.length > 2) S.push(D); } }
  _lad.set(P, S); return S;
}
function GPOL(P0, f, R, X, Y, cor) {
  let d = ''; for (const P of LADR(P0)) { const Q = []; let v = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) / 5)); for (let k = 0; k < n; k++) { const q = f(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n); if (q[2] > 0) v = 1; else { const h = Math.hypot(q[0] - X, q[1] - Y) || 1; q[0] = X + (q[0] - X) * R / h; q[1] = Y + (q[1] - Y) * R / h; } Q.push(q[0].toFixed(1) + ' ' + q[1].toFixed(1)); } } if (v) d += `M${Q.join('L')}Z`; }
  return d ? `<path d="${d}" fill="${cor}" stroke="${cor}" stroke-width=".8"/>` : '';
}
const GLOBO = (lo, la, R, X, Y, o) => { o = o || {}; const f = ORT(lo, la, R, X, Y); let g = `<circle cx="${X}" cy="${Y}" r="${R}" fill="#2F7FD8"/>` + TERRA.map(([c, P]) => GPOL(P, f, R, X, Y, c ? '#F8FAFC' : '#3FA34D')).join('') + (o.simples ? '' : GPOL(SAARA, f, R, X, Y, '#E2BE7A') + GPOL(OUTBACK, f, R, X, Y, '#DDA765')) + (o.br ? GPOL(BRAS, f, R, X, Y, '#FACC15') : '');
  if (o.rede) for (let i = -180; i < 180; i += 30) { let s = '', on = 0; for (let a = -90; a <= 90; a += 6) { const q = f(i, a); if (q[2] > 0) { s += (on ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); on = 1; } else on = 0; } g += `<path d="${s}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.2"/>`; }
  return g + `<circle cx="${X}" cy="${Y}" r="${R}" fill="none" stroke="#9CCBFF" stroke-width="${o.b || 4}"/>`; };
const _DENTRO = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) != (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
const NATERRA = (x, y) => TERRA.some(([c, P]) => _DENTRO(P, x, y));
// O navio vai embora: no mar curvo o casco some primeiro; numa mesa plana, só diminui
W.navio = function (el) {
  let d = 0, c = 1; H(el, '<div class="w-row" id="vs"></div><div class="fig" id="vf" style="display:block"></div><input type="range" id="vr" min="0" max="100" value="0" style="width:100%" aria-label="distância do navio"><div class="row" style="justify-content:center"><button class="or" id="vp">Partir</button></div><div id="vm"></div>');
  function go() { $('vs').innerHTML = [['Mar curvo', 1], ['Mesa plana', 0]].map(x => `<button class="${x[1] == c ? 'or' : 'alt'}" data-c="${x[1]}" style="font-size:16px">${x[0]}</button>`).join(''); $('vs').querySelectorAll('button').forEach(b => b.onclick = () => { _anda++; c = +b.dataset.c; d = 0; go(); });
    const e = 1.25 - .0085 * d, s = c ? Math.max(0, d - 35) * 1.42 : 0, y = 150; $('vr').value = d;
    let g = `<defs><clipPath id="vk"><rect width="480" height="${y}"/></clipPath></defs><rect width="480" height="300" rx="12" fill="#CDE8FB"/><g clip-path="url(#vk)"><g transform="translate(240 ${y + s}) scale(${e})"><path d="M-46 -20 H46 L34 0 H-34Z" fill="#8B5A2B" stroke="${NV}" stroke-width="2"/><path d="M0 -20 V-96" stroke="${NV}" stroke-width="4"/><path d="M4 -92 Q40 -62 4 -28Z M-4 -86 Q-36 -58 -4 -28Z" fill="#fff" stroke="${NV}" stroke-width="2"/><path d="M0 -110 V-96 M0 -110 h18 l-5 5 5 5 h-18" fill="${RD}" stroke="${RD}" stroke-width="2"/></g></g><rect y="${y}" width="480" height="${300 - y}" fill="${c ? '#2F7FD8' : '#D8B48A'}"/>` + T(240, 180, c ? 'linha do horizonte' : 'beira da mesa', { fs: 15, c: c ? '#fff' : NV });
    if (c) g += `<path d="M20 292 Q240 196 460 292" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>` + EMJ(74, 262, '🧍', 26) + `<g transform="translate(${100 + d * 3.1} ${292 - 48 * (1 - Math.pow((100 + d * 3.1 - 240) / 220, 2)) - 10})">${EMJ(0, 0, '⛵', 24)}</g>`; $('vf').innerHTML = PSVG(g);
    msg('vm', !c ? (d < 60 ? 'Na mesa plana, o barquinho só fica <b>menor</b>, mas aparece inteiro.' : 'Pequenininho, mas <b>inteiro</b>. No mar de verdade não é assim!') : d < 35 ? 'O navio está perto: vemos tudo.' : s < 25 * e ? 'O <b>casco</b> começou a sumir.' : s < 112 * e ? 'O casco sumiu, mas a <b>vela</b> ainda aparece. O mar faz uma curva!' : 'Sumiu tudo! Ele não caiu: está do outro lado da curva.', 'info'); }
  $('vr').oninput = e => { _anda++; d = +e.target.value; go(); }; $('vp').onclick = () => ANDA(5000, k => { d = Math.round(100 * k); go(); }); go();
};
// Solte a bola em qualquer lugar da Terra: ela cai para o centro
W.cai = function (el) {
  const L = [['Brasil', 102, '🇧🇷'], ['Polo Norte', 0, '🧊'], ['Japão', 306, '🗾'], ['Polo Sul', 180, '🐧'], ['Austrália', 245, '🦘']]; let q = 0, k = 0; H(el, '<div id="qi" style="text-align:center"></div><div class="fig" id="qf" style="display:block"></div><div class="row" style="justify-content:center"><button class="or" id="qp">Soltar a bola</button></div><div id="qm"></div>');
  function go() { $('qi').innerHTML = L.map((x, i) => `<span class="w-item${i == q ? ' on' : ''}" data-i="${i}">${x[2]} ${x[0]}</span>`).join(''); $('qi').querySelectorAll('span').forEach(e => e.onclick = () => { _anda++; q = +e.dataset.i; k = 0; msg('qm', 'Para que lado a bola vai cair? Pense e solte.', 'info'); go(); });
    let g = `<rect width="480" height="300" rx="12" fill="#0B1533"/>` + [30, 80, 150, 330, 400, 450].map((x, i) => `<circle cx="${x}" cy="${(i * 97) % 260 + 20}" r="2" fill="#fff"/>`).join('') + GLOBO(-140, 0, 88, 240, 150, { simples: 1, br: 1 });
    g += L.map((x, i) => `<g transform="translate(240 150) rotate(${x[1]})" opacity="${i == q ? 1 : .45}"><circle cx="0" cy="-122" r="7" fill="#B97A4B"/><path d="M-6 -88 L-6 -113 H6 L6 -88Z" fill="${i == q ? OR : '#9AA8C7'}"/></g>`).join('') + `<g transform="translate(240 150) rotate(${L[q][1]})"><path d="M20 -128 V-96 m-5 -8 l5 8 l5 -8" stroke="${YE}" stroke-width="2.5" fill="none" opacity="${k ? 1 : 0}"/><circle cx="20" cy="${-130 + 36 * k * k}" r="6" fill="${RD}" stroke="#fff" stroke-width="1.5"/></g>`; $('qf').innerHTML = PSVG(g); }
  $('qp').onclick = () => ANDA(1100, x => { k = x; go(); }, () => msg('qm', `No lugar escolhido (${L[q][0]}), a bola caiu no chão, na direção do <b>centro da Terra</b>. ${q == 3 || q == 4 ? 'Ninguém fica de ponta-cabeça: para todos, embaixo é o chão!' : 'Experimente os outros lugares.'}`, 'ok')); msg('qm', 'Para que lado a bola vai cair? Pense e solte.', 'info'); go();
};
// Globo para girar
W.globo = function (el, p) {
  let lo = -50, la = -10, tm = 0; const L = [['Brasil', -52, -12], ['África', 20, 4], ['Europa', 12, 50], ['Ásia', 95, 42], ['Austrália', 134, -25], ['Oceano Pacífico', -160, 0], ['Polo Sul', 0, -88], ['Polo Norte', 0, 88]];
  H(el, '<div class="fig" id="of" style="display:block;touch-action:none;cursor:grab"></div><div class="nota" style="text-align:center">Arraste o globo com o dedo ou escolha um lugar.</div><div id="oi" style="text-align:center"></div><div class="row" style="justify-content:center"><button class="or" id="op">Girar sozinho</button></div><div id="om"></div>');
  const go = () => { $('of').innerHTML = PSVG(`<rect width="480" height="300" rx="12" fill="#0B1533"/>` + GLOBO(lo, la, 132, 240, 150, { br: 1 })); };
  $('oi').innerHTML = L.map((x, i) => `<span class="w-item" data-i="${i}">${x[0]}</span>`).join(''); const F = { 0: 'O Brasil está em amarelo. De um lado, o oceano Atlântico.', 1: 'O norte da África é cor de areia: é o deserto do <b>Saara</b>.', 2: 'A Europa fica ao norte da África.', 3: 'A Ásia é o maior continente.', 4: 'A Austrália é cercada de mar.', 5: 'Quase só água! O Pacífico é o <b>maior oceano</b>.', 6: 'A <b>Antártida</b>, coberta de gelo, é branca.', 7: 'No Polo Norte não há continente: é mar gelado.' };
  $('oi').querySelectorAll('span').forEach(e => e.onclick = () => { clearInterval(tm); tm = 0; const [n, a, b] = L[+e.dataset.i], a0 = lo, b0 = la, dl = ((a - lo + 540) % 360) - 180; ANDA(900, k => { lo = a0 + dl * k; la = b0 + (b - b0) * k; go(); }, () => msg('om', F[e.dataset.i], 'info')); });
  let ax = null; $('of').onpointerdown = e => { ax = [e.clientX, e.clientY, lo, la]; clearInterval(tm); tm = 0; _anda++; try { $('of').setPointerCapture(e.pointerId); } catch (_) { } }; $('of').onpointermove = e => { if (!ax) return; lo = ax[2] - (e.clientX - ax[0]) * .5; la = Math.max(-90, Math.min(90, ax[3] + (e.clientY - ax[1]) * .5)); go(); }; $('of').onpointerup = $('of').onpointercancel = () => { ax = null; };
  $('op').onclick = () => { if (tm) { clearInterval(tm); tm = 0; return; } _anda++; tm = setInterval(() => { if (!$('of')) return clearInterval(tm); lo -= 3; go(); }, 70); }; go();
};
// Descascar o globo: gomos que se esticam até virar um mapa retangular
W.gomos = function (el) {
  let k = 0, n = 8; H(el, '<div class="fig" id="uf" style="display:block"></div><div class="nota" style="text-align:center">Estique a casca até virar um mapa</div><input type="range" id="ur" min="0" max="100" value="0" style="width:100%" aria-label="esticar"><div class="w-row" id="un"></div><div id="um"></div>');
  const C = P => P.map((q, i) => { const b = P[(i + 1) % P.length], m = Math.max(1, Math.ceil(Math.abs(b[1] - q[1]) / 10)), o = []; for (let j = 0; j < m; j++) o.push([q[0] + (b[0] - q[0]) * j / m, q[1] + (b[1] - q[1]) * j / m]); return o; }).flat(), D = TERRA.map(([c, P]) => [c, C(P)]);
  function go() { const W0 = 360 / n, X = (lo, la, c) => 240 + 1.27 * (c + (lo - c) * (k + (1 - k) * Math.cos(la * Math.PI / 180))), Y = la => 150 - 1.4 * la; let g = `<rect width="480" height="300" rx="12" fill="#0B1533"/><defs>`, h = '';
    for (let i = 0; i < n; i++) { const c = -180 + W0 * (i + .5); let a = '', b = ''; for (let l = -90; l <= 90; l += 6) { a += (a ? 'L' : 'M') + X(c - W0 / 2, l, c).toFixed(1) + ' ' + Y(l).toFixed(1); b = 'L' + X(c + W0 / 2, l, c).toFixed(1) + ' ' + Y(l).toFixed(1) + b; } g += `<clipPath id="ug${i}"><path d="${a + b}Z"/></clipPath>`; h += `<g clip-path="url(#ug${i})"><rect width="480" height="300" fill="#2F7FD8"/>`;
      for (const [t, P] of D) { if (P.every(q => q[0] < c - W0 / 2) || P.every(q => q[0] > c + W0 / 2)) continue; h += `<path d="M${P.map(q => X(q[0], q[1], c).toFixed(1) + ' ' + Y(q[1]).toFixed(1)).join('L')}Z" fill="${t ? '#F8FAFC' : '#3FA34D'}"/>`; } h += '</g>'; }
    $('uf').innerHTML = PSVG(g + '</defs>' + h); $('un').innerHTML = [4, 8, 12].map(x => `<button class="${x == n ? 'or' : 'alt'}" data-n="${x}" style="font-size:16px">${x} gomos</button>`).join(''); $('un').querySelectorAll('button').forEach(b => b.onclick = () => { n = +b.dataset.n; go(); });
    msg('um', k < .1 ? 'A casca aberta tem <b>rasgos</b>. Os gomos só se tocam no meio.' : k < .95 ? 'Para fechar os rasgos, é preciso <b>esticar</b> perto dos polos.' : 'Virou um mapa retangular, sem rasgos. Mas a <b>Antártida</b> ficou enorme, esticada embaixo!', 'info'); }
  $('ur').oninput = e => { k = +e.target.value / 100; go(); }; go();
};
// Brasil e Groenlândia: no mapa plano e no tamanho de verdade
W.tamanho = function (el) {
  let q = 0; const GR0 = TERRA.find(([c, P]) => c && _DENTRO(P, -40, 72))[1], r = Math.PI / 180; H(el, '<div class="w-row" id="zs"></div><div class="fig" id="zf" style="display:block"></div><div id="zm"></div>');
  function go() { $('zs').innerHTML = ['No mapa plano', 'No globo'].map((x, i) => `<button class="${i == q ? 'or' : 'alt'}" data-i="${i}" style="font-size:16px">${x}</button>`).join(''); $('zs').querySelectorAll('button').forEach(b => b.onclick = () => { q = +b.dataset.i; go(); });
    const M = la => Math.log(Math.tan(Math.PI / 4 + la * r / 2)) / r, pr = (P, lo0, la0, X, Y, s) => { const f = q ? ORT(lo0, la0, s / r, X, Y) : (lo, la) => [X + (lo - lo0) * s, Y - (M(la) - M(la0)) * s]; return 'M' + P.map(a => f(a[0], a[1]).slice(0, 2).map(v => v.toFixed(1)).join(' ')).join('L') + 'Z'; };
    $('zf').innerHTML = PSVG(`<rect width="480" height="300" rx="12" fill="#2F7FD8"/><path d="${pr(BRAS, -53, -14, 120, 150, 2.6)}" fill="#FACC15" stroke="${NV}" stroke-width="2"/><path d="${pr(GR0, -42, q ? 72 : 74, 350, 150, 2.6)}" fill="#F8FAFC" stroke="${NV}" stroke-width="2"/>` + T(120, 290, 'Brasil', { fs: 18, c: '#fff' }) + T(q ? 350 : 440, 290, 'Groenlândia', { fs: 18, c: '#fff', a: q ? 'middle' : 'end' }));
    msg('zm', q ? 'No globo, o tamanho é o de verdade: o Brasil é quase <b>4 vezes</b> maior que a Groenlândia.' : 'Neste tipo de mapa, a Groenlândia parece maior que o Brasil. Será? Toque em <b>No globo</b>.', q ? 'ok' : 'info'); } go();
};
// Jogar o globo de praia: onde o dedo caiu, na água ou na terra?
W.arremesso = function (el) {
  let a = 0, t = 0, lo = -30, la = 0, u = null; H(el, '<div class="fig" id="af" style="display:block"></div><div class="big" id="ab" style="text-align:center;font-size:20px"></div><div class="row" style="justify-content:center"><button class="or" id="a1">Jogar 1 vez</button><button class="alt" id="ad">Jogar 10 vezes</button><button class="alt" id="az">Zerar</button></div><div id="am"></div>');
  const joga = () => { lo = Math.random() * 360 - 180; la = Math.asin(2 * Math.random() - 1) * 180 / Math.PI; u = NATERRA(lo, la); u ? t++ : a++; };
  function go() { const n = a + t; let g = `<rect width="480" height="300" rx="12" fill="#CDE8FB"/>` + GLOBO(lo, la, 118, 150, 150, { simples: 1 }) + (u === null ? '' : `<circle cx="150" cy="150" r="9" fill="${RD}" stroke="#fff" stroke-width="3"/>`), h = n ? 220 * a / n : 0, i = n ? 220 * t / n : 0; g += `<path d="M300 260 H470" stroke="${NV}" stroke-width="3"/><rect x="318" y="${260 - h}" width="54" height="${h}" fill="#2F7FD8"/><rect x="400" y="${260 - i}" width="54" height="${i}" fill="#3FA34D"/>` + T(345, 282, 'água', { fs: 17 }) + T(427, 282, 'terra', { fs: 17 }) + (n ? T(345, 252 - h, a, { fs: 20 }) + T(427, 252 - i, t, { fs: 20 }) : ''); $('af').innerHTML = PSVG(g); $('ab').innerHTML = n ? `Água: <span class="r">${a}</span> de ${n}` : 'Jogue o globo para o alto e agarre!';
    msg('am', !n ? 'O ponto vermelho é o seu dedo. Onde você acha que ele vai cair mais vezes?' : n < 30 ? `O dedo caiu ${u ? 'na <b>terra</b>' : 'na <b>água</b>'}. Jogue mais: com poucas vezes, a sorte engana.` : `De ${n} vezes, ${a} caíram na água. Na Terra de verdade, são cerca de <b>7 em cada 10</b>.`, n < 30 ? 'info' : 'ok'); }
  $('a1').onclick = () => { joga(); go(); }; $('ad').onclick = () => { for (let i = 0; i < 10; i++) joga(); go(); }; $('az').onclick = () => { a = t = 0; u = null; go(); }; go();
};
// Medir o fundo do mar com o navio e o eco (perfil inventado, com uma cordilheira e uma fossa)
W.fundomar = function (el) {
  const D = [0, 1, 3, 5, 5, 4, 2, 3, 2, 4, 5, 6, 10, 6, 3, 0], N = D.length, v = {}; let i = 1; H(el, '<div class="fig" id="ff" style="display:block"></div><input type="range" id="fr" min="1" max="14" value="1" style="width:100%" aria-label="posição do navio"><div class="row" style="justify-content:center"><button class="or" id="fk">Medir aqui</button><button class="alt" id="ft">Medir tudo</button></div><div id="fm"></div>');
  const X = k => 15 + k * 30, Y = d => 60 + d * 22; let eco = 0;
  function go() { let g = `<rect width="480" height="300" rx="12" fill="#DDF0FC"/><path d="M0 60 H480 V288 Q480 300 468 300 H12 Q0 300 0 288Z" fill="#1E4E8C"/>`; const K = Object.keys(v).map(Number).sort((a, b) => a - b); if (K.length > 13) g += `<path d="M0 60 L${D.map((d, k) => X(k) + ' ' + Y(d)).join('L')} L480 60 V300 H0Z" fill="#8B6B45"/>`; g += K.map(k => `<circle cx="${X(k)}" cy="${Y(D[k])}" r="7" fill="${YE}" stroke="${NV}" stroke-width="2"/>` + (K.length < 14 ? T(X(k), Y(D[k]) + 25, D[k] + ' km', { fs: 13, c: '#fff' }) : '')).join('') + (eco ? `<path d="M${X(i)} 60 V${60 + (Y(D[i]) - 60) * Math.min(1, eco * 2)}" stroke="${YE}" stroke-width="4" stroke-dasharray="7 6"/>` : '') + EMJ(X(i), 42, '🚢', 42); $('ff').innerHTML = PSVG(g); return K.length; }
  const fim = n => msg('fm', n > 13 ? 'O fundo apareceu! No meio há uma <b>cadeia de montanhas</b> e, à direita, um buraco bem fundo: uma <b>fossa</b>.' : `Aqui o mar tem <b>${D[i]} km</b> de fundura. Ande com o navio e meça outros pontos.`, n > 13 ? 'ok' : 'info');
  $('fr').oninput = e => { _anda++; eco = 0; i = +e.target.value; go(); }; $('fk').onclick = () => ANDA(900, k => { eco = k || .01; go(); }, () => { eco = 0; v[i] = 1; fim(go()); }); $('ft').onclick = () => { _anda++; eco = 0; for (let k = 1; k < 15; k++) v[k] = 1; fim(go()); }; msg('fm', 'O fundo está escondido. Mande o som e espere o eco.', 'info'); go();
};
// Balão que sobe: frio e pouco ar
W.balao = function (el) {
  let h = 0; const M = [[0, 'praia', '🏖️'], [3, 'Pico da Neblina', '⛰️'], [8.8, 'monte Everest', '🏔️'], [11, 'avião de viagem', '✈️']]; H(el, '<div class="fig" id="hf" style="display:block"></div><input type="range" id="hr" min="0" max="12" step="0.5" value="0" style="width:100%" aria-label="altura"><div class="big" id="hb" style="text-align:center;font-size:19px"></div><div id="hm"></div>');
  function go() { const tp = Math.max(-55, Math.round(25 - 6.5 * h)), ar = Math.round(100 * Math.exp(-h / 8)), y = q => 270 - q * 20, m = h / 12, c = [Math.round(174 - 140 * m), Math.round(220 - 150 * m), Math.round(251 - 90 * m)]; let g = `<rect width="480" height="300" rx="12" fill="rgb(${c})"/><path d="M0 282 H480 V290 Q480 300 468 300 H12 Q0 300 0 290Z" fill="#3FA34D"/>` + M.map(([a, n, e]) => `<path d="M262 ${y(a)} H290" stroke="#fff" stroke-width="3"/>` + EMJ(310, y(a), e, 28) + T(332, y(a) + 5, n, { fs: 14, a: 'start', c: h > 6 ? '#fff' : NV })).join('');
    for (let i = 0; i < 40; i++) if (i < ar * .4) g += `<circle cx="${20 + (i * 61) % 110}" cy="${70 + (i * 37) % 160}" r="4" fill="#fff" stroke="${NV}" stroke-width=".8"/>`; g += `<rect x="12" y="60" width="126" height="180" rx="10" fill="none" stroke="#fff" stroke-width="3"/>` + T(75, 52, 'quanto ar há', { fs: 14, c: h > 6 ? '#fff' : NV }) + EMJ(202, y(h) - 14, '🎈', 58); $('hf').innerHTML = PSVG(g); $('hb').innerHTML = `${String(h).replace('.', ',')} km · ${tp < 0 ? '−' + -tp : tp} °C · ar: ${ar} de 100`;
    msg('hm', h < 2 ? 'Aqui embaixo o ar é bom de respirar.' : h < 5 ? 'Está ficando frio, e o ar está <b>mais ralo</b>.' : h < 8 ? 'Muito frio! Respirar é difícil. Alpinistas levam oxigênio.' : 'Aqui Glaisher <b>desmaiou</b>. Dentro do avião, uma máquina põe mais ar para os passageiros.', h < 8 ? 'info' : 'bad'); }
  $('hr').oninput = e => { h = +e.target.value; go(); }; go();
};
// Viagem ao centro da Terra
W.camadas = function (el) {
  let d = 0; const L = [[35, 'crosta', 'É a casca de rocha onde moramos. É fininha!'], [2900, 'manto', 'Rocha muito quente, que se move bem devagar.'], [5150, 'núcleo de fora', 'Metal derretido, líquido.'], [6371, 'núcleo de dentro', 'Uma bola de metal sólido, quente como a superfície do Sol!']], P = [0, 12, 35, 500, 1500, 2900, 4000, 5150, 6000, 6371], TP = ['20', '200', '600', '1 700', '2 500', '3 500', '4 500', '5 000', '5 400', '5 500'];
  H(el, '<div class="fig" id="jf" style="display:block"></div><input type="range" id="jr" min="0" max="9" value="0" style="width:100%" aria-label="profundidade"><div class="big" id="jb" style="text-align:center;font-size:19px"></div><div id="jm"></div>');
  function go() { const q = P[d], c = q == 0 ? null : L.find(x => q <= x[0]), R = 270, r = x => R * (6371 - x) / 6371; let g = `<defs><clipPath id="jc"><rect width="480" height="300" rx="12"/></clipPath></defs><g clip-path="url(#jc)"><rect width="480" height="300" fill="#0B1533"/>` + [[0, '#8B5A2B'], [60, '#D9572B'], [2900, '#F59E0B'], [5150, '#FDE68A']].map(([x, k]) => `<circle cx="60" cy="300" r="${r(x)}" fill="${k}"/>`).join('');
    const a = -.72, x = 60 + r(q) * Math.cos(a), y = 300 + r(q) * Math.sin(a), x0 = 60 + R * Math.cos(a), y0 = 300 + R * Math.sin(a); g += `<path d="M${x0} ${y0} L${x} ${y}" stroke="#fff" stroke-width="5"/><circle cx="${x}" cy="${y}" r="10" fill="${RD}" stroke="#fff" stroke-width="3"/>` + EMJ(x0 + 14, y0 - 16, '🏠', 28) + [[1500, 'manto'], [4000, 'núcleo de fora'], [5750, 'de dentro']].map(([z, n]) => T(66, 300 - r(z) + 5, n, { fs: 13.5, a: 'start', c: z < 2000 ? '#fff' : NV })).join('') + `<path d="M72 28 L110 20" stroke="#fff" stroke-width="2"/>` + T(116, 24, 'crosta', { fs: 15, a: 'start', c: '#fff' }) + '</g>'; $('jf').innerHTML = PSVG(g);
    $('jb').innerHTML = `${q.toLocaleString('pt-BR').replace('.', ' ')} km · cerca de ${TP[d]} °C`; msg('jm', !c ? 'Você está na superfície. Desça!' : q == 12 ? '12 km: o <b>buraco mais fundo</b> que já cavaram, na Rússia. E ainda é a crosta!' : `<b>${c[1][0].toUpperCase() + c[1].slice(1)}</b>. ${q == 6371 ? 'Você chegou ao centro da Terra! Aqui é quente como a superfície do Sol.' : c[2]}`, 'info'); }
  $('jr').oninput = e => { d = +e.target.value; go(); }; go();
};
// O vulcão que nasceu na roça (Parícutin): alturas registradas
W.vulcao = function (el) {
  const A = [['de manhã, no dia 20/2/1943', 0], ['1 dia depois', 50], ['1 semana', 125], ['4 meses', 200], ['8 meses', 365], ['9 anos', 424]]; let i = 0, h = 0, f = 0; H(el, '<div class="fig" id="lf" style="display:block"></div><div class="big" id="lb" style="text-align:center;font-size:19px"></div><input type="range" id="lr" min="0" max="5" value="0" style="width:100%" aria-label="tempo"><div class="row" style="justify-content:center"><button class="or" id="lp">Passar o tempo</button></div><div id="lm"></div>');
  function go() { const e = .52, y = 262 - h * e, w = h * e * 1.0 + 14; let g = `<rect width="480" height="300" rx="12" fill="${i && i < 5 ? '#C9CED8' : '#CDE8FB'}"/>`; if (i && i < 5) for (let k = 0; k < 9; k++) g += `<circle cx="${200 + 24 * Math.sin(k * 2 + f * 6)}" cy="${y - 14 - k * 16}" r="${12 + k * 3}" fill="#6B7280" opacity="${.65 - k * .06}"/>`;
    if (h) g += `<path d="M${200 - w - 10} 264 L188 ${y} H212 L${200 + w + 10} 264Z" fill="#4B3A33"/>` + (i < 5 ? `<path d="M190 ${y} H210 L${206 + w * .35} ${y + h * e * .45} L198 ${y + h * e * .3}Z" fill="${RD}"/>` : ''); g += `<path d="M0 262 H480 V290 Q480 300 468 300 H12 Q0 300 0 290Z" fill="#A9793F"/>` + [30, 60, 420, 450].map(x => EMJ(x, 252, i < 2 ? '🌽' : '🪨', 24)).join('') + `<path d="M390 262 V${262 - 38 * e} " stroke="${NV}" stroke-width="10"/>` + T(382, 262 - 38 * e - 8, 'Cristo Redentor: 38 m', { fs: 13 }); $('lf').innerHTML = PSVG(g); $('lb').innerHTML = `${A[i][0]}: <span class="r">${Math.round(h)} metros</span>`; $('lr').value = i;
    msg('lm', ['Dionisio está na roça de milho. A terra começa a tremer…', 'Em um dia, já é mais alto que o Cristo Redentor!', 'As cinzas cobrem a roça. As famílias começam a ir embora.', 'A lava avança devagar até as casas. Todos saem a tempo.', 'A lava já cobriu dois povoados. De um deles sobrou a torre da igreja.', 'O vulcão parou. Virou um lugar para estudar e visitar.'][i], 'info'); }
  const vai = n => { const a = h, b = A[n][1]; i = n; ANDA(900, k => { f = k; h = a + (b - a) * k; go(); }); }; $('lr').oninput = e => vai(+e.target.value); $('lp').onclick = () => vai(i > 4 ? 0 : i + 1); go();
};
// Duas fotos de satélite: ache os lugares em que a floresta sumiu
W.satelite = function (el) {
  const n = 6; let S, M, v, ac = 0; H(el, '<div class="nota" id="sn" style="text-align:center"></div><div class="fig" id="sf" style="display:block"></div><div class="row" style="justify-content:center"><button class="or" id="sk">OK</button><button class="alt" id="sz">Outras fotos</button></div><div id="sm"></div>');
  function novo() { S = Array.from({ length: n * n }, (_, i) => i % n == 2 + (i > 17) ? 2 : Math.random() < .14 ? 1 : 0); const L = shuffle(S.map((x, i) => i).filter(i => !S[i])).slice(0, rnd(3, 5)); M = new Set(L); v = new Set(); msg('sm', '', 'info'); $('sn').innerHTML = `Ache os <b>${M.size}</b> quadrados em que a floresta sumiu. Toque na foto de <b>hoje</b>.`; go(0); }
  function go(f) { const u = 36, C = ['#1F7A3A', '#C99A5B', '#2F7FD8'], q = (X, h) => S.map((c, i) => { const x = X + (i % n) * u, y = 44 + (i / n | 0) * u, k = h && M.has(i) ? 1 : c; return `<rect ${h ? `data-i="${i}" style="cursor:pointer"` : ''} x="${x}" y="${y}" width="${u}" height="${u}" fill="${C[k]}" stroke="#fff" stroke-opacity=".25"/>` + (k == 0 ? `<circle cx="${x + 11}" cy="${y + 12}" r="6" fill="#2F9E4F" pointer-events="none"/><circle cx="${x + 24}" cy="${y + 23}" r="7" fill="#2F9E4F" pointer-events="none"/>` : '') + (h && v.has(i) ? `<rect x="${x + 3}" y="${y + 3}" width="${u - 6}" height="${u - 6}" fill="none" stroke="${f ? (M.has(i) ? YE : RD) : '#fff'}" stroke-width="4" pointer-events="none"/>` : ''); }).join('');
    $('sf').innerHTML = PSVG(`<rect width="480" height="300" rx="12" fill="#0B1533"/>` + T(124, 30, 'ano passado', { fs: 17, c: '#fff' }) + T(356, 30, 'hoje', { fs: 17, c: '#fff' }) + q(16, 0) + q(248, 1) + T(240, 285, 'verde: floresta · marrom: sem mata · azul: rio', { fs: 14, c: '#fff' })); $('sf').querySelectorAll('[data-i]').forEach(r => r.onclick = () => { const i = +r.dataset.i; v.has(i) ? v.delete(i) : v.add(i); go(0); }); }
  $('sk').onclick = () => { if (!v.size) return msg('sm', 'Toque nos quadrados da foto de hoje.', 'info'); go(1); const c = [...v].filter(i => M.has(i)).length, e = v.size - c; if (c == M.size && !e) { ac++; msg('sm', `Achou todos! Com fotos assim, os fiscais sabem aonde ir. Acertos: ${ac}.`, 'ok'); } else msg('sm', `Você achou ${c} de ${M.size}${e ? ` e marcou ${e} que não ${e == 1 ? 'mudou' : 'mudaram'}` : ''}. Compare de novo.`, 'bad'); }; $('sz').onclick = novo; novo();
};
