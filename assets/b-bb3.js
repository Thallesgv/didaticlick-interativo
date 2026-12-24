// BB3 · Célula e DNA: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', RX = '#7A4BB5';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const CB = { A: VD, T: VM, G: '#B26A00', C: AZ, U: RX }, PAR = { A: 'T', T: 'A', G: 'C', C: 'G' };
// uma letra do DNA ou RNA num quadradinho
const Lt = (x, y, c, k = 20, b = '') => R(x, y, k - 2, k, CB[c] || '#EEF1F6', { r: 4, s: b || NV, w: b ? 3 : .8 }) + (c ? T(x + k / 2 - 1, y + k * .73, c, { fs: k * .62, c: '#fff', w: 700 }) : '');
const Mt = (x, y, k = 1, r = 0) => G(x, y, k, El(0, 0, 16, 9, '#F9B4A6', '#B4442F', 1.5) + Pa('M-11 0 l4 -5 l4 10 l4 -10 l4 10 l4 -7', 'none', '#B4442F', 1.3), r);

BW.fabrica = function (el) {
  const K = [['pâncreas', 'insulina', 'sai para o sangue e manda guardar açúcar'], ['glândula de saliva', 'amilase', 'sai na saliva e corta o amido'], ['defesa', 'anticorpo', 'sai para o sangue e gruda no invasor']];
  const E = [['No <b>núcleo</b>, sai uma cópia da receita', 72, 78], ['No <b>ribossomo</b>, os aminoácidos são ligados em corrente', 138, 58], ['No <b>retículo</b>, a corrente se dobra', 160, 104], ['No <b>Golgi</b>, a proteína é embalada e ganha endereço', 232, 92], ['A bolsinha viaja pelos trilhos', 282, 70], ['Na <b>membrana</b>, a bolsinha se abre', 338, 60]];
  cena(el, [{ id: 'q', r: 'Célula', op: K.map(x => x[0]) }, { id: 'e', r: 'etapa', a: 1, b: 6, v: 1 }], s => {
    let g = R(4, 8, 322, 146, '#FFF6E6', { r: 44, s: LJ, w: 3 }) + C(66, 84, 38, '#E6DBF6', RX, 2.4) + C(56, 96, 9, '#B79AE0') + T(66, 140, 'núcleo', { fs: 11 });
    g += [0, 1, 2].map(i => Pa(`M${126 + i * 16} 48 q18 18 0 36 q-16 18 2 38`, 'none', '#4F8FCB', 6)).join('') + [0, 1, 2, 3, 4, 5].map(i => C(118 + (i % 2) * 5, 50 + i * 13, 3, VM)).join('') + T(146, 142, 'retículo', { fs: 11 }) + [0, 1, 2].map(i => Pa(`M${216 + i * 11} 66 q14 26 0 52`, 'none', '#E2A52B', 6)).join('') + T(232, 138, 'Golgi', { fs: 11 }) + Mt(268, 118, .9, 20) + Mt(196, 34, .8, -15);
    const [n, x, y] = E[s.e - 1], p = 1 + .12 * Math.sin(s.t * .12); g += C(x, y, 17 * p, 'none', VM, 2.6);
    if (s.e == 1) g += Pa(`M${x - 11} ${y} q5 -8 10 0 t12 0`, 'none', RX, 3.4); else if (s.e == 2) g += [0, 1, 2, 3].map(i => C(x - 9 + i * 6, y + (i % 2) * 4, 3.6, LJ, NV)).join(''); else { if (s.e > 3 && s.e < 6) g += C(x, y, 11, '#FCE9B5', '#B07A10', 2); g += s.e < 6 ? Pa(`M${x - 5} ${y + 3} q-3 -9 5 -7 q8 2 2 7 q-4 4 -3 -3`, 'none', LJ, 3) : [0, 1, 2, 3, 4].map(i => C(332 + i % 3 * 9, 38 + i * 11, 4, LJ, NV)).join(''); }
    return { f: [364, 162, g], n: `<b>${s.e}.</b> ${n}. ` + (s.e == 6 ? `A <b>${K[s.q][1]}</b> ${K[s.q][2]}.` : s.e == 1 ? 'O DNA fica guardado.' : `Produto: ${K[s.q][1]}.`) };
  }, true);
};
BW.engole = function (el) {
  cena(el, [{ id: 'q', r: 'Que bactéria foi engolida?', op: ['a que usa oxigênio', 'a que faz fotossíntese'] }, { id: 'm', r: 'tempo', a: 0, b: 4, v: 0, fmt: v => ['antes', 'o jantar', 'moram juntas', 'muitas gerações', 'hoje'][v] }], s => {
    const f = s.q ? '#A9D67F' : '#F9B4A6', c = s.q ? '#3F7D2B' : '#B4442F', bac = (x, y, k, d) => G(x, y, k, (d ? El(0, 0, 25, 16, '#fff', NV, 1.6) : '') + El(0, 0, 20, 11, f, c, 2) + (s.q ? [-9, 0, 9].map(i => Ln(i, -6, i, 6, c, 2)).join('') : Pa('M-13 0 l5 -5 l5 10 l5 -10 l5 10 l4 -6', 'none', c, 1.4)) + C(0, 0, 3.6, 'none', AZ, 2)), m = s.m, W = Math.sin(s.t * .05) * 3; let g = '';
    if (m < 2) g += Pa(m ? 'M250 30 q-60 -30 -130 0 q-70 40 -30 90 q60 44 130 16 q46 -20 40 -46 q-50 8 -60 -14 q10 -26 50 -46z' : 'M210 30 q-60 -30 -120 0 q-60 40 -30 90 q50 44 120 16 q50 -40 30 -106z', '#FFF2DC', LJ, 3); else g += El(170, 82, 140, 72, '#FFF2DC', LJ, 3);
    g += C(120, 84, 26, '#E6DBF6', RX, 2.4) + T(120, 88, 'núcleo', { fs: 10.5 });
    if (m == 0) g += bac(298 + W, 80, 1.3, 0); else if (m == 1) g += bac(246 + W, 88, 1.2, 0); else g += [[220, 84], [176, 38], [186, 126], [262, 60], [256, 112], [90, 38], [104, 128]].slice(0, m == 2 ? 1 : m == 3 ? 3 : 7).map(([x, y], i) => bac(x, y + W * .4, m == 2 ? 1.2 : .9, 1)).join('');
    const nm = s.q ? 'cloroplasto' : 'mitocôndria';
    return { f: [350, 162, g], n: [`Há cerca de 2 bilhões de anos, uma célula grande e uma bactéria ${s.q ? 'que faz açúcar com luz' : 'que tira muita energia com oxigênio'}.`, 'A célula a abraça com a membrana. Ia ser o jantar.', 'Não foi digerida. Ficou com <b>duas membranas</b>: a sua e a da bolsa. Uma dá abrigo; a outra, ' + (s.q ? 'açúcar.' : 'energia.'), 'A hóspede se divide sozinha, e as filhas da célula já nascem com ela. Aos poucos, perde genes e não vive mais fora.', `Hoje a chamamos de <b>${nm}</b>. O anel azul é o DNA dela, lembrança da vida livre.` + (s.q ? ' Isso veio depois: a célula já tinha mitocôndrias. Por isso a planta tem as duas.' : '')][m] };
  }, true);
};
BW.usina = function (el) {
  // número de mitocôndrias: ordem de grandeza, arredondada
  const K = [['pele', 200, 'gasta pouco'], ['fígado', 1500, 'trabalha em centenas de reações'], ['coração', 5000, 'bate sem descanso; um terço da célula é mitocôndria'], ['glóbulo vermelho', 0, 'não tem nenhuma: assim não gasta o oxigênio que carrega']];
  cena(el, [{ id: 'q', r: 'Célula (números aproximados)', op: K.map(x => x[0]), v: 2 }, { id: 'o', r: 'oxigênio', a: 0, b: 100, v: 100, st: 10, u: '%' }], s => {
    const [n, m, p] = K[s.q], N = m ? Math.max(3, Math.round(m / 200)) : 0, atp = m ? 2 + 28 * s.o / 100 : 2; let g = El(108, 82, 100, 70, s.q == 3 ? '#F2A7A0' : '#FFF2DC', LJ, 3) + (s.q == 3 ? El(108, 82, 44, 28, '#E58A82') : C(108, 82, 19, '#E6DBF6', RX, 2));
    for (let i = 0, k = 0; k < N && i < 400; i++) { const a = i * 2.4, r = 27 + 50 * Math.sqrt((k + .5) / N), x = 108 + r * 1.2 * Math.cos(a), y = 82 + r * .78 * Math.sin(a); g += `<g opacity="${.35 + .65 * s.o / 100}">` + Mt(x, y, .52, (a * 57) % 180) + '</g>'; k++; }
    g += T(290, 24, 'ATP por glicose', { fs: 12.5 }) + R(262, 34, 54, 104, '#EEF1F6', { r: 6 }) + R(262, 138 - 104 * atp / 30, 54, 104 * atp / 30, atp > 15 ? VD : atp > 5 ? '#F5B700' : VM, { r: 6 }) + T(289, 156, dec(atp, atp == Math.round(atp) ? 0 : 1), { fs: 14 });
    return { f: [360, 164, g], n: `${m ? `Cerca de <b>${fmt(m)} mitocôndrias</b>` : '<b>Nenhuma mitocôndria</b>'}: ${p}. ` + (!m ? 'Vive dos 2 ATP feitos no citoplasma, com ou sem oxigênio.' : s.o == 0 ? 'Sem oxigênio, as usinas param: só 2 ATP por glicose.' : s.o < 60 ? 'Falta ar: parte do açúcar segue o caminho de 2 ATP.' : 'Com ar, cada glicose rende perto de 30.') };
  });
};
BW.alga = function (el) {
  const op = ['chapéu liso', 'chapéu em dedos'], z = s => { s.k = 0; };
  cena(el, [{ id: 'q', r: 'Espécie do pé (tem o núcleo)', op, on: z }, { id: 'h', r: 'Espécie da haste', op, v: 1, on: z }, { id: 'co', bt: 'Cortar o chapéu e esperar', on: s => { s.k = Math.min(2, (s.k || 0) + 1); s.t0 = s.t; } }, { id: 'ze', bt: 'Recomeçar', c: 'alt', on: z }], s => {
    const k = s.k || 0, x = 110, cr = k ? lim((s.t - s.t0) / 70, 0, 1) : 0, cor = ['#6DB56D', '#3E9C8F'], y0 = 138, topo = 46;
    let g = R(4, 142, 352, 16, '#E8D9B5', { r: 4 }) + Pa(`M${x - 22} 142 q10 -10 22 -6 q12 -4 22 6z`, cor[s.q], NV, 1.6) + C(x, y0 - 1, 5.5, RX, NV, 1) + Ln(x, y0 - 6, x, 112, cor[s.q], 9) + Ln(x, 112, x, topo, cor[s.h], 9) + Ln(x - 9, 112, x + 9, 112, VM, 1.6, '3 3');
    const liso = c => El(x, topo - 2, 40 * cr, 13 * cr, c, NV, 1.8), dedo = c => [-3, -2, -1, 0, 1, 2, 3].map(i => El(x + i * 11.5 * cr, topo - 3 - (3 - Math.abs(i)) * 3 * cr, 5 * cr, 13 * cr, c, NV, 1.5)).join(''), mis = k == 1 && s.q != s.h;
    if (k) g += mis ? El(x - 14 * cr, topo - 2, 26 * cr, 12 * cr, cor[0], NV, 1.8) + [1, 2, 3].map(i => El(x + i * 11 * cr, topo - 5, 5 * cr, 13 * cr, cor[1], NV, 1.5)).join('') : s.q ? dedo(cor[1]) : liso(cor[0]);
    g += T(134, 134, 'núcleo do pé: ' + (s.q ? 'dedos' : 'liso'), { fs: 12, a: 'start' }) + T(134, 84, 'haste: ' + (s.h ? 'dedos' : 'liso'), { fs: 12, a: 'start', c: CZ }) + T(162, 38, k ? `${k}º chapéu` : 'sem chapéu ainda', { fs: 13, a: 'start' });
    return { f: [360, 162, g], n: !k ? 'O enxerto está pronto. Que chapéu vai nascer? Pense antes de apertar.' : cr < 1 ? 'Crescendo…' : mis ? '<b>Misturado!</b> Na haste ainda havia recados antigos. Corte outra vez.' : `Chapéu <b>${s.q ? 'em dedos' : 'liso'}</b>, da espécie do <b>pé</b>. ` + (s.q != s.h ? 'Os recados da haste acabaram: manda o núcleo.' : 'Pé e haste são iguais. Experimente misturar.') };
  }, true);
};
BW.clone = function (el) {
  const op = ['cara branca', 'cara preta'], ov = (x, y, k, p, e = '') => G(x, y, k, [[-16, 2], [-5, -8], [9, -8], [19, 2], [8, 9], [-8, 9]].map(([a, b]) => C(a, b, 11, '#FAF7EF', '#9AA6BD', 1.4)).join('') + R(-15, 14, 5, 15, NV) + R(12, 14, 5, 15, NV) + El(-28, -7, 10, 8, p ? '#2B2B33' : '#fff', NV, 1.6) + C(-31, -9, 1.6, p ? '#fff' : NV) + El(-20, -13, 5, 2.6, p ? '#2B2B33' : '#fff', NV, 1.2) + e);
  cena(el, [{ id: 'n', r: 'De quem é o núcleo?', op }, { id: 'o', r: 'De quem é o óvulo?', op, v: 1 }, { id: 'g', r: 'Quem carrega na barriga?', op, v: 1 }], s => {
    const g = ov(52, 40, 1, s.n) + T(52, 84, 'núcleo', { fs: 11.5 }) + ov(52, 122, 1, s.o) + T(52, 166, 'óvulo sem núcleo', { fs: 11.5 }) + seta(92, 44, 122, 70) + seta(92, 118, 122, 94) + C(150, 82, 21, '#FFF2DC', LJ, 2.4) + C(150, 82, 8, s.n ? '#2B2B33' : '#fff', RX, 3) + seta(176, 82, 192, 82) + ov(242, 74, 1.1, s.g) + T(242, 122, 'gestação', { fs: 11.5 }) + seta(278, 82, 296, 82) + ov(334, 84, .72, s.n) + T(330, 122, 'nasce', { fs: 11.5 });
    return { f: [364, 172, g], n: `Nasce de <b>${op[s.n]}</b>, como a dona do <b>núcleo</b>. ` + (s.n == s.o && s.n == s.g ? 'Com as três iguais, não se descobre quem manda. Mude uma.' : s.n != s.o ? 'O óvulo só deu o citoplasma, com as mitocôndrias e o pouco DNA delas.' : 'A barriga dá abrigo e alimento, não os genes.') };
  });
};
BW.conta = function (el) {
  const H = [30, 29, 26, 25, 24, 23, 22, 21, 20, 20, 20, 19, 16, 15.5, 15, 14, 13.5, 13, 11, 11, 9, 9.5]; let xy = 0, L = new Set();
  const X = (x, y, h, c) => Pa(`M${x - 3} ${y - h / 2} L${x} ${y} L${x - 3} ${y + h / 2} M${x + 3} ${y - h / 2} L${x} ${y} L${x + 3} ${y + h / 2}`, 'none', c, 4);
  el.innerHTML = chipsQ('sx', ['XX', 'XY'], 0) + '<div class="fig" id="fg"></div><div class="row" style="margin-top:8px"><button type="button" class="or" id="td">Contar todos</button><button type="button" class="alt" id="zr">Zerar</button></div><div class="nota" id="nt"></div>';
  const go = () => {
    let g = ''; for (let i = 0; i < 23; i++) { const x = 25 + (i % 8) * 44, y = 32 + Math.floor(i / 8) * 54, on = L.has(i), h1 = i < 22 ? H[i] : 24, h2 = i < 22 ? H[i] : xy ? 10 : 24; g += `<g class="pr" data-i="${i}" style="cursor:pointer">` + R(x - 20, y - 25, 40, 50, on ? '#FFE9D2' : '#F7F9FC', { r: 6, s: on ? LJ : '#D7DCE5', w: on ? 2.4 : 1 }) + X(x - 8, y - 4, h1, AZ) + X(x + 8, y - 4 + (h1 - h2) / 2, h2, VM) + T(x, y + 22, i < 22 ? i + 1 : xy ? 'XY' : 'XX', { fs: 9.5, c: CZ }) + '</g>'; }
    $('fg').innerHTML = SVG(360, 172, g); document.querySelectorAll('.pr').forEach(p => p.onclick = () => { const i = +p.dataset.i; L.has(i) ? L.delete(i) : L.add(i); go(); });
    const n = L.size; $('nt').innerHTML = !n ? 'Toque nos pares. Azul veio de um dos pais; vermelho, do outro.' : `<b>${n} ${n == 1 ? 'par' : 'pares'} = ${2 * n} cromossomos.</b> ` + (n == 23 ? 'Quarenta e seis! Foi o que Tjio viu às duas da manhã.' : 'Continue até acabar.');
  };
  chipsOn('sx', v => { xy = v; go(); }); $('td').onclick = () => { for (let i = 0; i < 23; i++) L.add(i); go(); }; $('zr').onclick = () => { L.clear(); go(); }; go();
};
BW.enrola = function (el) {
  // encurtamento aproximado de cada nível; 2 m é o DNA de uma célula inteira (46 cromossomos)
  const N = [['fio solto', 1, 'O DNA nu. Finíssimo: 2 nm de grossura.'], ['voltas nas histonas', 6, 'Quase duas voltas em cada bolinha de proteína, como um colar de contas.'], ['colar dobrado', 40, 'O colar se dobra sobre si mesmo.'], ['alças', 700, 'Alças presas a um eixo de proteínas.'], ['cromossomo pronto para a divisão', 10000, 'O máximo da compactação. Nessa hora, quase nenhum gene é lido.']];
  cena(el, [{ id: 'e', r: 'enrolar', a: 0, b: 4, v: 0, fmt: v => v + ' de 4' }], s => {
    const [n, k, tx] = N[s.e], mm = 2000 / k; let g = '';
    if (s.e == 0) { const p = [[], []]; for (let x = 10; x <= 350; x += 4) { p[0].push([x, 70 + 14 * Math.sin(x * .07)]); p[1].push([x, 70 - 14 * Math.sin(x * .07)]); } for (let x = 16; x < 350; x += 9) g += Ln(x, 70 + 14 * Math.sin(x * .07), x, 70 - 14 * Math.sin(x * .07), '#B8C2D6', 2); g += Pt(p[0], AZ, 3.4) + Pt(p[1], LJ, 3.4); }
    else if (s.e == 1) for (let i = 0; i < 7; i++) { const x = 34 + i * 49; g += Ln(x + 17, 74, x + 33, 74, AZ, 3.4) + C(x, 72, 17, '#F5C98A', '#A8660A', 1.6) + Pa(`M${x - 17} 66 q17 10 34 0 M${x - 17} 78 q17 10 34 0`, 'none', AZ, 3.4); }
    else if (s.e == 2) for (let i = 0; i < 30; i++) { const x = 24 + i * 10.8, y = 72 + 22 * Math.sin(i * 1.25); g += C(x, y, 10, '#F5C98A', '#A8660A', 1.2) + Pa(`M${x - 10} ${y - 1} q10 6 20 0`, 'none', AZ, 2.6); }
    else if (s.e == 3) { g += Ln(20, 72, 340, 72, '#8C96AB', 7); for (let i = 0; i < 14; i++) { const x = 30 + i * 23; g += Pa(`M${x} 72 q-22 -58 6 -58 q26 0 0 58 q-22 58 6 58 q26 0 0 -58`, 'none', i % 2 ? AZ : '#5B86E8', 5); } }
    else g += G(180, 72, 1, [-1, 1].map(q => Pa(`M${q * 20} -56 Q${q * 14} -14 ${q * 6} 0 Q${q * 14} 14 ${q * 20} 56`, 'none', AZ, 22)).join('') + C(0, 0, 8, NV)) + T(228, 76, 'duas cópias unidas', { fs: 11, a: 'start', c: CZ });
    return { f: [360, 146, g], n: `<b>${n[0].toUpperCase() + n.slice(1)}.</b> ${tx} Os 2 metros agora medem cerca de <b>${mm >= 1000 ? dec(mm / 1000, 0) + ' m' : mm >= 10 ? fmt(Math.round(mm / 10)) + ' cm' : dec(mm, 1) + ' mm'}</b>` + (s.e == 4 ? ', somando os 46 cromossomos em fila.' : s.e ? ` (${fmt(k)} vezes mais curto).` : '.') };
  });
};
BW.pares = function (el) {
  const n = 10; let q, i, er, t0, fim, rec = 0;
  el.innerHTML = '<div class="fig" id="fg"></div><div class="row" style="margin-top:8px">' + [...'ATGC'].map(c => `<button type="button" class="or" data-l="${c}" style="min-width:56px;background:${CB[c]}">${c}</button>`).join('') + '</div><div class="row" style="margin-top:8px"><button type="button" class="alt" id="nv">Nova fita</button></div><div class="nota" id="nt"></div>';
  const go = m => { let g = Ln(8, 22, 352, 22, '#B8C2D6', 5) + Ln(8, 100, 352, 100, '#B8C2D6', 5); q.forEach((c, k) => { const x = 14 + k * 34; g += Lt(x, 26, c, 32) + (k < i ? Lt(x, 64, PAR[c], 32) : R(x, 64, 30, 32, '#fff', { r: 4, s: k == i ? LJ : '#C9D1E0', w: k == i ? 3 : 1.4 })); }); $('fg').innerHTML = SVG(360, 116, g); $('nt').innerHTML = m; };
  const nova = () => { q = Array.from({ length: n }, () => 'ATGC'[rnd(0, 3)]); i = er = 0; fim = false; t0 = 0; go('Toque na letra que encaixa no quadro laranja. O relógio começa no primeiro toque.'); };
  el.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { if (fim) return; if (!t0) t0 = Date.now(); const c = q[i]; if (b.dataset.l == PAR[c]) { i++; if (i == n) { fim = true; const d = (Date.now() - t0) / 1000; if (!er && (!rec || d < rec)) rec = d; return go(`<b>Fita completa em ${dec(d)} s</b>, com ${er} ${er == 1 ? 'erro' : 'erros'}. ` + (rec ? `Seu recorde sem erro: ${dec(rec)} s. ` : '') + 'Nesse tempo, a máquina de uma bactéria copiaria ' + fmt(Math.round(d) * 1000) + ' letras.'); } go(`${c} com ${PAR[c]}. Faltam ${n - i}.`); } else { er++; go(`<b>${b.dataset.l} não encaixa com ${c}.</b> Lembre: A com T, G com C.`); } }); $('nv').onclick = nova; nova();
};
BW.chargaff = function (el) {
  // % de A, valores arredondados; T = A e G = C
  const K = [['ser humano', 30], ['levedura', 31], ['bactéria do intestino', 25], ['bactéria da tuberculose', 17]];
  cena(el, [{ id: 'q', r: 'Ser vivo (valores arredondados)', op: K.map(x => x[0]), on: s => s.poe('p', K[s.q][1]) }, { id: 'p', r: 'letra A', a: 10, b: 40, v: 30, u: '%' }], s => {
    const a = s.p, c = 50 - a, k = K.find(x => x[1] == a); let g = ''; [['A', a], ['T', a], ['G', c], ['C', c]].forEach(([l, v], i) => { const x = 40 + i * 78; g += R(x, 122 - v * 2.4, 50, v * 2.4, CB[l], { r: 5 }) + T(x + 25, 114 - v * 2.4, v + '%', { fs: 14 }) + T(x + 25, 142, l, { fs: 17, c: CB[l], w: 700 }); }); g += Ln(20, 122, 340, 122, CZ, 2) + T(103, 158, 'iguais', { fs: 11, c: CZ }) + T(259, 158, 'iguais', { fs: 11, c: CZ });
    return { f: [360, 164, g], n: `A = T = <b>${a}%</b> e G = C = <b>${c}%</b>. A soma é sempre 100%. ` + (k ? `É o caso de: ${k[0]}. ` : '') + (c > 28 ? 'Com muito G e C, o zíper é mais difícil de abrir.' : '') };
  });
};
BW.helice = function (el) {
  const Q = 'ATGCCGTAAGCTTACGGATCATGCTTAGCA';
  cena(el, [{ id: 'n', r: 'pares', a: 5, b: 30, v: 20 }, { id: 'g', r: 'girar', a: 0, b: 360, v: 0, st: 5, u: '°' }, { id: 'z', r: 'destorcer', a: 0, b: 100, v: 0, st: 5, u: '%' }], s => {
    const st = 340 / 30, x0 = 10, a = i => (i / 10) * 2 * Math.PI * (1 - s.z / 100) + s.g * Math.PI / 180 + Math.PI / 2, y = (i, k) => 74 + k * 42 * Math.sin(a(i)), W = s.n * st; let g = '';
    for (let i = 0; i < s.n; i++) { const x = x0 + (i + .5) * st, u = y(i + .5, 1), v = y(i + .5, -1), m = (u + v) / 2; if (Math.abs(u - v) > 6) g += Ln(x, u, x, m, CB[Q[i]], 5) + Ln(x, m, x, v, CB[PAR[Q[i]]], 5); }
    const P = [[], []]; for (let i = 0; i <= s.n + .001; i += .2) { P[0].push([x0 + i * st, y(i, 1)]); P[1].push([x0 + i * st, y(i, -1)]); } g += Pt(P[0], AZ, 5) + Pt(P[1], LJ, 5) + Ln(x0, 128, x0 + W, 128, NV, 1.6) + Ln(x0, 123, x0, 133, NV, 1.6) + Ln(x0 + W, 123, x0 + W, 133, NV, 1.6) + T(x0 + Math.max(W / 2, 60), 148, `${dec(s.n * .34, 1)} nm`, { fs: 13 });
    return { f: [360, 156, g], n: `<b>${s.n} pares = ${dec(s.n / 10, 1)} ${s.n < 20 ? 'volta' : 'voltas'}</b>, com ${dec(s.n * .34, 1)} nm. ` + (s.z ? 'Destorcida, vira uma escada comum. Na célula, ela fica torcida.' : 'Uma volta termina quando a mesma fita passa de novo no alto.') };
  });
};
BW.copia = function (el) {
  const Q = 'ATGCCGTAAC';
  cena(el, [{ id: 'k', r: 'abrir', a: 0, b: 10, v: 0, u: 'pares' }, { id: 'e', r: 'encaixar', a: 0, b: 10, v: 0, u: 'letras' }], s => {
    const e = Math.min(s.e, s.k); let g = ''; const d = 42; for (let i = 0; i < 10; i++) { const x = 14 + i * 33, o = i < s.k, p = PAR[Q[i]]; g += Lt(x, 54 - (o ? d : 0), Q[i], 30) + Lt(x, 86 + (o ? d : 0), p, 30); if (o) g += i < e ? Lt(x, 54 - d + 32, p, 30, LJ) + Lt(x, 86 + d - 32, Q[i], 30, LJ) : ''; }
    return { f: [360, 172, g], n: e == 10 ? '<b>Duas moléculas iguais.</b> Cada uma tem uma fita antiga e uma nova, de contorno laranja.' : s.e > s.k ? 'Só dá para encaixar onde o zíper já abriu. Abra mais.' : s.k ? `O zíper abriu ${s.k} ${s.k == 1 ? 'par' : 'pares'}. Cada fita diz, sozinha, qual letra falta. Arraste “encaixar”.` : 'Uma molécula, duas fitas. Comece a abrir o zíper.' };
  });
};
// pedaço do código genético usado nas duas simulações
const COD = { AUG: 'Met', UUU: 'Fen', GGC: 'Gli', GGU: 'Gli', GCU: 'Ala', AAA: 'Lis', GAA: 'Glu', GAG: 'Glu', GUA: 'Val', GUG: 'Val', UAA: 'PARE', UAG: 'PARE', UGA: 'PARE' };
const NAA = { Met: 'metionina', Fen: 'fenilalanina', Gli: 'glicina', Ala: 'alanina', Lis: 'lisina', Glu: 'glutamato', Val: 'valina' }, CAA = { Met: '#CFE3F7', Fen: '#F7C59F', Gli: '#CFE8B8', Ala: '#F9E08B', Lis: '#E3CFF5', Glu: '#F9B4B9', Val: '#A9DDD6' };
BW.traduz = function (el) {
  const W = ['UUU', 'GGC', 'GCU', 'AAA', 'GAA', 'GUA', 'UAA'];
  cena(el, [{ id: 'p', r: '2ª palavra', op: W }, { id: 'q', r: '3ª palavra', op: W, v: 4 }, { id: 'e', r: 'ribossomo', a: 0, b: 4, v: 0, fmt: v => v ? 'palavra ' + v : 'chegando' }], s => {
    const L = ['AUG', W[s.p], W[s.q], 'UAA'], pa = L.findIndex(c => COD[c] == 'PARE') + 1, e = Math.min(s.e, pa); let g = ''; const x = i => 40 + i * 76;
    if (e) g += El(x(e - 1) + 35, 98, 50, 42, '#DCE6FA', '#7C98D6', 2) + T(x(e - 1) + 35, 134, 'ribossomo', { fs: 10, c: CZ }); L.forEach((c, i) => { [...c].forEach((l, k) => g += Lt(x(i) + k * 23, 94, l, 23)); });
    const aa = L.slice(0, Math.min(e, pa - 1)).map(c => COD[c]); aa.forEach((n, i) => { const X = x(i) + 35; if (i) g += Ln(x(i - 1) + 52, 36, X - 17, 36, NV, 3); g += C(X, 36, 18, CAA[n], NV, 1.6) + T(X, 40, n, { fs: 12 }); if (i == e - 1) g += Ln(X, 58, X, 88, LJ, 2.4, '4 4'); }); if (e == pa) g += T(x(e - 1) + 35, 40, 'PARE', { fs: 14, c: VM });
    return { f: [360, 146, g], n: !e ? 'Escolha as palavras e arraste o ribossomo.' : e == pa ? `<b>Pare.</b> Pronta: ${aa.map(n => NAA[n]).join(', ')}. ${aa.length} ${aa.length == 1 ? 'aminoácido' : 'aminoácidos'}.` + (pa < 4 ? ' A parada veio cedo: o resto do recado nem foi lido.' : '') : `<b>${L[e - 1]}</b> chama a <b>${NAA[COD[L[e - 1]]]}</b>.` + (e == 1 ? ' É sempre o começo.' : '') };
  });
};
BW.mutacao = function (el) {
  const O = 'AUGGAGGGCAAAGCUUAA', M = [['nenhuma', O, -1, 'O recado original.'], ['GGC → GGU', 'AUGGAGGGUAAAGCUUAA', 8, 'Silenciosa: GGU também é glicina.'], ['GAG → GUG', 'AUGGUGGGCAAAGCUUAA', 4, 'Troca de peça: glutamato virou valina, como na anemia falciforme.'], ['GAG → UAG', 'AUGUAGGGCAAAGCUUAA', 3, 'Parada antes da hora: a proteína acaba na primeira peça.'], ['tirar o G nº 4', 'AUGAGGGCAAAGCUUAA', 3, 'Todas as trincas depois escorregam.'], ['tirar GAG inteiro', 'AUGGGCAAAGCUUAA', 3, 'Falta uma peça, e as outras continuam certas.']], ext = Object.assign({}, COD, { AGG: 'Arg', GCA: 'Ala', AAG: 'Lis', CUU: 'Leu' });
  const pr = q => { const r = []; for (let i = 0; i + 3 <= q.length; i += 3) { const a = ext[q.substr(i, 3)]; r.push(a); if (a == 'PARE') break; } return r; };
  cena(el, [{ id: 'm', r: 'Mudança no recado', op: M.map(x => x[0]) }], s => {
    const [n, q, pos, t] = M[s.m], a = pr(O), b = pr(q); let g = ''; const lin = (y, q, r, p) => { [...q].forEach((c, i) => g += Lt(8 + i * 17.4 + Math.floor(i / 3) * 5, y, c, 17.4, i == p ? '#111' : '')); r.forEach((A, i) => { const x = 8 + i * 57.2 + 25; g += A == 'PARE' ? T(x, y + 42, 'PARE', { fs: 12, c: VM }) : R(x - 21, y + 25, 42, 24, CAA[A] || '#E5E7EB', { r: 12, s: p != null && A != a[i] ? VM : NV, w: p != null && A != a[i] ? 3 : 1.2 }) + T(x, y + 42, A, { fs: 12 }); }); };
    g += T(8, 14, 'original', { fs: 11, a: 'start', c: CZ }); lin(20, O, a); g += T(8, 92, 'mudado', { fs: 11, a: 'start', c: CZ }); lin(98, q, b, pos);
    return { f: [360, 152, g], n: `<b>${t}</b>` + (s.m == 4 ? ' E a parada sumiu do lugar: o ribossomo segue lendo bobagem.' : s.m ? ` A proteína ficou com ${b.length - 1} ${b.length == 2 ? 'peça' : 'peças'}; tinha ${a.length - 1}.` : ' Escolha uma mudança.') };
  });
};
BW.bandas = function (el) {
  // posições das faixas (fictícias); r = coluna certa
  const K = [['Quem é o pai?', ['mãe', 'filho', 'homem 1', 'homem 2'], [[1, 4, 7, 10], [1, 5, 7, 12], [3, 5, 8, 11], [2, 5, 9, 12]], ['homem 1', 'homem 2'], 1, 'As faixas 5 e 12 do filho não estão na mãe. Só o homem 2 tem as duas.'],
    ['De quem é o cabelo?', ['cabelo', 'pessoa 1', 'pessoa 2', 'pessoa 3'], [[2, 5, 6, 11], [2, 5, 8, 11], [2, 5, 6, 11], [1, 5, 6, 10]], ['pessoa 1', 'pessoa 2', 'pessoa 3'], 1, 'Aqui todas as faixas têm de coincidir, e só as da pessoa 2 coincidem.'],
    ['Trocados na maternidade?', ['mãe', 'pai', 'bebê 1', 'bebê 2'], [[1, 3, 8, 12], [2, 6, 9, 11], [3, 5, 8, 10], [1, 6, 8, 11]], ['bebê 1', 'bebê 2'], 1, 'Todas as faixas do bebê 2 estão na mãe ou no pai. No bebê 1 sobram a 5 e a 10.'],
    ['Que peixe é este?', ['filé', 'pescada', 'bacalhau', 'panga'], [[3, 4, 9], [2, 6, 9], [1, 5, 8], [3, 4, 9]], ['pescada', 'bacalhau', 'panga'], 2, 'Cada espécie tem o seu padrão. É assim que se pega peixe barato vendido como caro.'],
    ['Ele é culpado?', ['cena', 'suspeito', 'dono', ''], [[1, 4, 8, 11], [2, 5, 8, 12], [1, 4, 8, 11], []], ['o DNA é dele', 'o DNA não é dele'], 1, 'As faixas são do dono da casa. Como em 1986, o DNA serviu para inocentar.']];
  let k = 0;
  el.innerHTML = chipsQ('ca', ['caso 1', 'caso 2', 'caso 3', 'caso 4', 'caso 5'], 0) + '<p style="margin:8px 0 4px"><b id="tt"></b></p><div class="fig" id="fg"></div><div class="chips" id="rs"></div><div id="dm"></div>';
  const go = () => { const [t, n, F, r, c, e] = K[k]; $('tt').textContent = t; let g = ''; for (let p = 1; p < 13; p++) g += T(16, 13 + p * 11, p, { fs: 9, c: CZ, w: 500 }) + Ln(28, 10 + p * 11, 352, 10 + p * 11, '#EEF1F6', 1); n.forEach((m, i) => { if (!m) return; const x = 40 + i * 80; g += R(x, 8, 64, 146, '#F1F4FA', { r: 5, s: CZ, op: .55 }) + F[i].map(p => R(x + 8, 7 + p * 11, 48, 6, i ? NV : LJ, { r: 2 })).join('') + T(x + 32, 170, m, { fs: 12 }); }); $('fg').innerHTML = SVG(360, 176, g); msg('dm', ''); $('rs').innerHTML = r.map((x, i) => `<button type="button" data-v="${i}">${x}</button>`).join(''); chipsOn('rs', v => msg('dm', (v == c ? 'Certo! ' : 'Ainda não. ') + (v == c ? e : 'Compare faixa por faixa, seguindo os números.'), v == c ? 'ok' : 'bad')); };
  chipsOn('ca', v => { k = v; go(); }); go();
};
BW.pcr = function (el) {
  const A = [['1 molécula', 1], ['fio de cabelo: 100', 100], ['gota de sangue: 100 mil', 100000]], fala = v => v >= 1e12 ? dec(v / 1e12) + ' trilhões de' : v >= 1e9 ? dec(v / 1e9) + (v < 2e9 ? ' bilhão de' : ' bilhões de') : v >= 1e6 ? dec(v / 1e6) + (v < 2e6 ? ' milhão de' : ' milhões de') : fmt(v);
  cena(el, [{ id: 'q', r: 'Amostra (cópias no começo, ordem de grandeza)', op: A.map(x => x[0]) }, { id: 'k', r: 'ciclos', a: 0, b: 30, v: 0 }], s => {
    const n = A[s.q][1] * 2 ** s.k, m = Math.min(n, 256), c = Math.ceil(Math.sqrt(m * 1.4)), p = Math.min(26, 150 / c), l = Math.ceil(m / c); let g = ''; for (let i = 0; i < m; i++) { const x = 8 + (i % c) * p, y = 82 - l * p / 2 + Math.floor(i / c) * p; g += R(x, y + p * .15, p * .78, p * .26, AZ, { r: 1 }) + R(x, y + p * .5, p * .78, p * .26, LJ, { r: 1 }); }
    if (n > 256) g += T(84, 158, 'e muitas mais…', { fs: 11, c: CZ }); const X = v => 196 + v * 4.6, Y = v => 128 - Math.log10(v) * 8.2; g += Ln(196, 128, 340, 128, CZ, 1.6) + Ln(196, 128, 196, 14, CZ, 1.6) + T(268, 156, 'ciclos (cada risco: 10)', { fs: 10, c: CZ }) + [10, 20, 30].map(v => Ln(X(v), 125, X(v), 132, CZ) + T(X(v), 143, v, { fs: 10, c: CZ })).join('') + Ln(196, Y(1e6), 340, Y(1e6), VM, 1.6, '5 4') + T(338, Y(1e6) + 13, 'o exame enxerga', { fs: 10, c: VM, a: 'end' }) + Ln(X(0), Y(A[s.q][1]), X(s.k), Y(n), VD, 4) + C(X(s.k), Y(n), 6, VD, '#fff', 2);
    return { f: [360, 164, g], n: `<b>${fala(n)} ${n == 1 ? 'cópia' : 'cópias'}</b> em ${2 * s.k} minutos. ` + (n >= 1e6 ? 'O sinal já aparece.' : 'Ainda não dá para ver.') + ' Quanto menos havia no começo, mais ciclos são precisos.' };
  });
};
