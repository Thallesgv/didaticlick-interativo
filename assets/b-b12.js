// B12 · Embriologia: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');
const EC = '#5B8DEF', ME = '#E4574F', EN = '#F5B700';
const mix = (a, b, t) => a + (b - a) * lim(t, 0, 1);
const bolas = (cx, cy, R0, n, f = '#F9B27A') => { let g = ''; const r = Math.max(2.1, R0 * .92 / Math.sqrt(n) * (n < 3 ? .72 : .95)); for (let i = 0; i < n; i++) { const a = i * 2.39996, d = n == 1 ? 0 : n == 2 ? R0 * .46 : n == 4 ? R0 * .54 : (R0 - r) * Math.sqrt((i + .5) / n), t = n <= 4 ? i * 2 * Math.PI / n + (n == 4 ? .78 : 0) : a; g += C(cx + d * Math.cos(t), cy + d * Math.sin(t), n == 1 ? R0 * .9 : n == 2 ? R0 * .47 : n == 4 ? R0 * .42 : r, f, NV, n > 20 ? .6 : 1.2); } return g; };
const larva = (x, y, k, c = '#FBD3AE') => G(x, y, k, Pa('M-4 -20 L-16 16 M4 -20 L16 16', 'none', NV, 2.4) + Pa('M0 -24 Q18 6 0 18 Q-18 6 0 -24 Z', c, NV, 1.8) + Pa('M0 14 V-4', 'none', LJ, 3));

BW.segmenta = function (el) {
  cena(el, [{ id: 'k', r: 'divisões', a: 0, b: 7, v: 0 }], s => {
    const n = 2 ** s.k; let g = C(80, 66, 50, '#FFF7DC', AM, 3) + bolas(80, 66, 45, n) + T(178, 34, 'células', { fs: 11, c: CZ }) + T(178, 66, n, { fs: 28, c: LJ }) + T(284, 34, 'tamanho de cada', { fs: 11, c: CZ }) + T(284, 66, n == 1 ? 'inteiro' : '1/' + n, { fs: 24 }) + T(230, 102, 'volume total: o mesmo', { fs: 12, c: VD });
    return { f: [360, 132, g], n: ['Uma célula enorme: o zigoto.', 'Duas metades. São os <b>blastômeros</b>.', 'Quatro.', 'Oito.', 'Dezesseis: a <b>mórula</b>, uma amorinha maciça.', 'Trinta e duas. Entre as células começa a juntar líquido.', 'A bola ficou oca: é a <b>blástula</b>.', 'Mais de cem células, e <b>nenhum crescimento</b>. Só repartição.'][s.k] };
  });
};
BW.separa = function (el) {
  cena(el, [{ id: 'q', r: 'O que fazer', op: ['deixar junto', 'separar em 2', 'separar em 4'] }, { id: 'm', r: 'tempo', a: 0, b: 2, v: 0 }], s => {
    const n = [1, 2, 4][s.q], P = [[[180, 60]], [[120, 60], [240, 60]], [[60, 60], [140, 60], [220, 60], [300, 60]]][s.q], k = [1.5, 1.15, .85][s.q]; let g = ''; P.forEach(p => g += s.m == 0 ? (n == 1 ? bolas(p[0], p[1], 38, s.q ? 1 : 4) : C(p[0], p[1], n == 2 ? 28 : 18, '#F9B27A', NV, 1.4)) : s.m == 1 ? bolas(p[0], p[1], 38 * k / 1.5, 16) : larva(p[0], p[1] + 4, k * 1.3)); g += T(180, 126, s.m == 2 ? (n == 1 ? '1 larva normal' : `${n} larvas inteiras, menores`) : s.m ? 'dividindo…' : 'ouriço-do-mar', { fs: 13, c: s.m == 2 ? VD : NV });
    return { f: [360, 136, g], n: s.m < 2 ? 'Vai sair metade de um ouriço? Avance o tempo.' : ['Tudo normal.', 'Cada metade fez um animal <b>inteiro</b>! O destino ainda não estava selado.', 'Até um quarto dá conta. Em estágios mais tardios, isso já não acontece.'][s.q] };
  });
};
BW.blasto = function (el) {
  const E = [[5, 'Blastocisto solto. Por fora, a camada azul; dentro, o <b>botão</b> laranja.'], [7, 'Gruda no forro. A camada azul começa a invadir.'], [9, 'Afunda. O botão vira um disco de <b>duas</b> camadas.'], [12, 'Todo coberto pelo forro. Lagos de sangue da mãe encostam nele.'], [14, 'Disco pronto. Amanhã surge a linha que marca cabeça e cauda.']];
  cena(el, [{ id: 'k', r: 'etapa', a: 0, b: 4, v: 0 }], s => {
    const e = E[s.k], y = [30, 46, 66, 82, 84][s.k], r = [22, 24, 26, 28, 32][s.k]; let g = R(10, 58, 230, 76, '#F8C9C3', { r: 0 }) + [40, 80, 170, 215].map((x, i) => Pa(`M${x} 58 q${i % 2 ? 6 : -6} 18 0 34 t0 34`, 'none', '#E3857C', 3)).join('');
    if (s.k > 2) g += [-1, 1].map(d => El(125 + d * (r + 12), y + 8, 7, 12, '#C0392B')).join('') + El(125, y + r + 10, 14, 6, '#C0392B'); g += C(125, y, r, '#fff', EC, s.k ? 7 : 5); if (s.k < 2) g += [[-6, 6], [2, 9], [8, 4], [0, 3], [-10, 11]].map(p => C(125 + p[0], y + p[1] + 4, 4.6, LJ, NV, .8)).join(''); else g += R(125 - r * .6, y - 1, r * 1.2, 5, LJ, { r: 2 }) + R(125 - r * .6, y + 5, r * 1.2, 5, EN, { r: 2 });
    g += T(300, 46, 'dia', { fs: 12, c: CZ }) + T(300, 84, e[0], { fs: 34, c: LJ }) + T(160, 128, 'forro do útero', { fs: 10, a: 'start' });
    return { f: [360, 140, g], n: e[1] + ' (Dias aproximados.)' };
  });
};
BW.gemeos = function (el) {
  cena(el, [{ id: 'd', r: 'dia da separação', a: 1, b: 15, v: 2 }], s => {
    const t = s.d <= 3 ? 0 : s.d <= 8 ? 1 : s.d <= 13 ? 2 : 3, be = (x, y) => C(x, y - 9, 8, '#F4D9B8', NV, 1.4) + Pa(`M${x} ${y - 1} q12 4 6 18 q-10 8 -14 -4 z`, '#F4D9B8', NV, 1.4), pl = (x, w) => El(x, 18, w, 8, '#B5574B', NV, 1.2); let g = '';
    if (t == 0) g += [100, 226].map(x => pl(x, 30) + El(x, 70, 50, 46, '#FDEDEA', LJ, 3) + El(x, 70, 42, 38, '#E3F0FD', AZ, 2) + be(x, 70)).join(''); else { g += pl(163, 44) + El(163, 70, 104, 46, '#FDEDEA', LJ, 3); if (t == 1) g += [116, 210].map(x => El(x, 70, 44, 38, '#E3F0FD', AZ, 2) + be(x, 70)).join(''); else g += El(163, 70, 94, 38, '#E3F0FD', AZ, 2) + (t == 2 ? be(128, 70) + be(198, 70) : be(154, 70) + be(171, 70)); }
    g += T(310, 44, 'placentas', { fs: 11, c: CZ }) + T(310, 66, t ? 1 : 2, { fs: 20 }) + T(310, 92, 'bolsas', { fs: 11, c: AZ }) + T(310, 114, t < 2 ? 2 : 1, { fs: 20 });
    return { f: [360, 124, g], n: ['Separou cedo: cada um faz a <b>própria placenta</b> e a própria bolsa.', 'Dividem <b>uma placenta</b>, mas cada um tem a sua bolsa.', 'Dividem tudo: uma placenta e <b>uma bolsa</b>. Pede atenção médica.', 'Tarde demais: a separação não se completa. São os <b>siameses</b>.'][t] + ' Todos têm o mesmo DNA.' };
  });
};
BW.gastrula = function (el) {
  cena(el, [{ id: 'k', r: 'tempo', a: 0, b: 10, v: 0 }], s => {
    const t = s.k / 10, cx = 110, cy = 70, n = 34; let g = ''; const p = Math.min(1, t / .8); for (let i = 0; i < n; i++) { const a = Math.PI / 2 + (i + .5) / n * 2 * Math.PI, d = Math.abs(((i + .5) / n) * 2 - 1), dentro = d > .72; let x = cx + 52 * Math.cos(a), y = cy + 52 * Math.sin(a); if (dentro) { const q = (d - .72) / .28; const sx = Math.cos(a) > 0 ? 1 : -1; x = mix(x, cx + sx * mix(15, 20, Math.sin(q * Math.PI)) * (q > .9 ? .5 : 1), p); y = mix(y, cy + 50 - q * 74, p); } g += C(x, y, 5.6, dentro && p > .1 ? EN : EC, NV, .9); }
    if (t > .5) { const m = (t - .5) / .5, k = Math.round(8 * m); for (let i = 0; i < k; i++) g += [-1, 1].map(d => C(cx + d * (32 + (i % 2) * 4), cy + 26 - i * 7, 4.4, ME, NV, .8)).join(''); }
    g += T(cx, 138, t > .3 ? 'boca primitiva (blastóporo)' : 'blástula oca', { fs: 10.5, c: CZ }) + C(226, 34, 6, EC, NV, 1) + T(240, 38, 'ectoderma: fora', { fs: 11, a: 'start' }) + C(226, 62, 6, ME, NV, 1) + T(240, 66, 'mesoderma: meio', { fs: 11, a: 'start' }) + C(226, 90, 6, EN, NV, 1) + T(240, 94, 'endoderma: dentro', { fs: 11, a: 'start' });
    return { f: [360, 144, g], n: s.k == 0 ? 'Uma bola oca, com uma só camada. Avance.' : t < .5 ? 'Como um dedo num balão murcho, um lado <b>afunda</b>.' : t < .95 ? 'No meio surgem células soltas: é a terceira camada.' : '<b>Três camadas</b> e um tubo no centro: o futuro intestino.' };
  });
};
BW.organiza = function (el) {
  cena(el, [{ id: 'q', r: 'O que foi enxertado', op: ['nada', 'pele da barriga', 'lábio de cima'] }, { id: 'k', r: 'dias', a: 0, b: 2, v: 0 }], s => {
    let g = ''; const c = '#8C7A5B', cl = '#F4E9CF'; if (s.k == 0) g += C(110, 66, 50, c, NV, 2) + Pa('M92 40 Q110 30 128 40', 'none', NV, 2.6) + (s.q ? C(110, 104, 10, cl, NV, 1.6) + T(170, 108, 'enxerto claro', { fs: 11, a: 'start' }) : '') + T(170, 40, 'lábio próprio', { fs: 11, a: 'start', c: CZ }); else { const L = s.k == 1 ? .75 : 1, bi = (r, cor, extra) => G(110, 70, L, Pa('M-52 0 Q-60 -20 -40 -22 Q0 -28 30 -14 Q56 -10 76 -24 Q74 0 76 14 Q50 6 30 12 Q0 24 -36 18 Q-54 16 -52 0 Z', c, NV, 2) + C(-42, -8, 3.4, '#fff', NV, 1.4) + Pa('M-30 -20 Q0 -30 40 -14', 'none', LJ, 3), r) + (extra || ''); g += bi(0, c, s.q == 2 ? G(110, 86, L, Pa('M-46 8 Q-56 30 -34 34 Q0 40 34 26 Q56 24 72 36 Q74 16 60 10 Z', c, NV, 2) + C(-38, 22, 3.4, '#fff', NV, 1.4) + Pa('M-26 32 Q0 38 38 24', 'none', LJ, 3) + Pa('M-10 24 Q8 26 24 20', 'none', cl, 5)) : s.q == 1 ? C(108, 80, 7, cl, NV, 1) : ''); }
    g += T(280, 70, s.k == 2 ? ['um embrião', 'um embrião', 'dois embriões!'][s.q] : '', { fs: 15, c: s.q == 2 ? VM : NV });
    return { f: [360, 134, g], n: s.k == 0 ? 'Escolha o enxerto e avance dois dias.' : ['Um girino de tritão, com um eixo só.', 'O pedaço de pele virou pele. Obedeceu aos vizinhos.', 'Surge um <b>segundo corpo</b>, feito quase todo de células <b>escuras</b>, da hospedeira. O enxerto deu a ordem: é o <b>organizador</b>.'][s.q] };
  });
};
BW.tubo = function (el) {
  cena(el, [{ id: 'k', r: 'tempo', a: 0, b: 10, v: 0 }, { id: 'f', r: 'Ácido fólico', op: ['suficiente', 'pouco'] }], s => {
    const t = Math.min(s.k / 10, s.f ? .72 : 1), cx = 130, fe = t >= .95; let g = ''; const h = t * 44, w = mix(54, 4, t), L = [[-118, 40], [-w - 22, 40 - h * .2], [-w * .9, 40 - h * .25]], y0 = 44;
    if (!fe) g += Pa(`M12 ${y0} H${cx - 60} Q${cx - w - 12} ${y0} ${cx - w} ${y0 - h * .35} Q${cx - w * 1.25 - 8 * t} ${y0 + h * .9} ${cx} ${y0 + h} Q${cx + w * 1.25 + 8 * t} ${y0 + h * .9} ${cx + w} ${y0 - h * .35} Q${cx + w + 12} ${y0} ${cx + 60} ${y0} H248`, 'none', EC, 9) + [-1, 1].map(d => C(cx + d * w, y0 - h * .35, 6, VD, NV, 1)).join(''); else g += Ln(12, y0 - 14, 248, y0 - 14, EC, 9) + El(cx, y0 + 18, 16, 20, '#fff', EC, 9) + [[-34, 2], [34, 2], [-46, 26], [46, 26], [-58, 48], [58, 48]].map(p => C(cx + p[0], y0 + p[1], 6, VD, NV, 1)).join('');
    g += C(cx, 108, 8, ME, NV, 1.2) + T(cx, 130, 'notocorda', { fs: 10, c: ME }) + T(306, 40, fe ? 'tubo fechado' : 'aberto', { fs: 13, c: fe ? VD : s.f && s.k == 10 ? VM : NV }) + C(270, 72, 6, VD, NV, 1) + T(282, 76, 'crista neural', { fs: 10.5, a: 'start' }) + C(270, 96, 6, EC, NV, 1) + T(282, 100, 'ectoderma', { fs: 10.5, a: 'start' });
    return { f: [360, 138, g], n: s.k == 0 ? 'Uma placa lisa nas costas do embrião. Avance.' : fe ? 'Fechou, por volta do <b>dia 28</b>. Dele saem cérebro e medula. As células verdes partem em <b>viagem</b>.' : s.f && s.k == 10 ? 'Não fechou: pode ser <b>espinha bífida</b> ou anencefalia. O ácido fólico antes da gravidez reduz esse risco.' : 'As bordas sobem e se procuram.' };
  });
};
BW.dedos = function (el) {
  cena(el, [{ id: 'q', r: 'Animal', op: ['galinha', 'pato'] }, { id: 'k', r: 'tempo', a: 0, b: 10, v: 0 }], s => {
    const t = s.k / 10, L = [[-46, 22], [-16, 6], [16, 4], [46, 20]], c = '#FBD3AE'; let g = El(120, 92, 26, 34, c, NV, 0); const len = 1, pele = s.q ? 1 : 1 - t; const P = L.map(l => [120 + l[0] * 1.35, l[1] + 6]); g += Pa(`M96 96 L${P[0][0]} ${P[0][1]} Q${120 - 26} ${mix(8, 60, 1 - pele)} ${P[1][0]} ${P[1][1]} Q120 ${mix(4, 64, 1 - pele)} ${P[2][0]} ${P[2][1]} Q${120 + 26} ${mix(8, 60, 1 - pele)} ${P[3][0]} ${P[3][1]} L144 96 Z`, c, NV, 1.8); P.forEach(p => g += Ln(120 + (p[0] - 120) * .3, 96, p[0], p[1] + 4, '#C98B52', 9)); g += R(106, 92, 28, 40, c, { r: 6 });
    if (!s.q && t > 0 && t < 1) [[-32, 40], [0, 34], [32, 40], [-26, 58], [26, 58]].forEach((p, i) => g += C(120 + p[0], p[1], 3.4, VM) + C(120 + p[0] + 5, p[1] + 6, 2, VM)); g += T(284, 50, s.q ? 'pele fica' : t < 1 ? 'células entre os dedos' : 'dedos livres', { fs: 12 }) + T(284, 74, s.q ? 'sinal bloqueado' : t && t < 1 ? 'desmontando' : '', { fs: 12, c: VM });
    return { f: [360, 138, g], n: s.k == 0 ? 'O pé começa como uma <b>raquete</b>, nos dois.' : s.q ? 'No pato, uma proteína <b>tapa o ouvido</b> da pele à ordem de morrer. Sobra a nadadeira.' : t < 1 ? 'Um sinal manda a pele do meio se desmontar: é a <b>apoptose</b>.' : 'Dedos soltos. Os seus também foram <b>esculpidos</b> assim.' };
  });
};
BW.polariza = function (el) {
  cena(el, [{ id: 'q', r: 'Enxerto na frente', op: ['nenhum', 'zona de trás'] }, { id: 'k', r: 'tempo', a: 0, b: 1, v: 0 }], s => {
    const D = s.q ? [4, 3, 2, 2, 3, 4] : [2, 3, 4], c = ['', '', '#9CC6F0', '#F9B27A', '#D7263D'], cor = { 2: '#9CC6F0', 3: '#F9B27A', 4: '#C76BA8' }; let g = ''; if (!s.k) { g += Pa('M30 30 H90 Q170 26 170 70 Q170 114 90 112 H30 Z', '#FBE3D2', NV, 2) + El(120, 98, 20, 10, VM) + (s.q ? El(120, 42, 20, 10, VM) : '') + T(200, 104, 'zona de trás: dá o sinal', { fs: 11, a: 'start', c: VM }) + T(200, 46, s.q ? 'segunda fonte' : 'frente', { fs: 11, a: 'start', c: s.q ? VM : CZ }); } else { g += Pa('M20 62 H100 V80 H20 Z', '#FBE3D2', NV, 2) + El(110, 71, 24, 34, '#FBE3D2', NV, 2); D.forEach((d, i) => { const a = (i - (D.length - 1) / 2) * .36, L = { 2: 58, 3: 78, 4: 52 }[d], x = 126, y = 71; g += Ln(x + 8 * Math.cos(a), y + 26 * Math.sin(a), x + L * Math.cos(a) + 10, y + (L + 6) * Math.sin(a), cor[d], 11) + T(x + (L + 24) * Math.cos(a), y + (L + 18) * Math.sin(a) + 4, d, { fs: 12 }); }); g += T(300, 74, D.join(' '), { fs: 16, c: LJ }); }
    return { f: [360, 142, g], n: s.k == 0 ? 'O botão da asa, antes dos dedos. Avance.' : s.q ? 'Duas fontes, uma de cada lado: <b>asa em espelho</b>. Perto do sinal nasce o 4; longe, o 2.' : 'A asa da galinha tem três dedos: 2, 3 e 4, da frente para trás.' };
  });
};
BW.mosca = function (el) {
  cena(el, [{ id: 'q', r: 'Gene quebrado', op: ['nenhum', 'de região', 'de par', 'de segmento'] }], s => {
    const n = 14, falta = i => s.q == 1 ? i >= 4 && i <= 9 : s.q == 2 ? i % 2 == 1 : false; let x = 20, g = '', m = 0; for (let i = 0; i < n; i++) { if (falta(i)) continue; const h = 26 + 16 * Math.sin((i + 1) / (n + 1) * Math.PI); g += R(x, 62 - h, 17, h * 2, ['#9CC6F0', '#FBD3AE', '#BFE3CB'][i < 3 ? 0 : i < 8 ? 1 : 2], { s: NV, r: 5, w: 1.2 }); for (let j = 0; j < 4; j++) g += Ln(x + (s.q == 3 ? 4 + (j % 2) * 8 : 5), 40 + j * 13, x + (s.q == 3 ? 4 + (j % 2) * 8 : 5), 46 + j * 13, NV, 2); if (s.q == 3) for (let j = 0; j < 4; j++) g += Ln(x + 12, 40 + j * 13, x + 12, 46 + j * 13, NV, 2); x += 18; m++; } g += T(312, 46, 'segmentos', { fs: 11, c: CZ }) + T(312, 78, m, { fs: 26, c: m < n ? VM : VD });
    return { f: [360, 124, g], n: ['Larva normal: faixas em ordem, da cabeça à cauda.', 'Falta um <b>pedaço inteiro</b> do meio.', 'Some uma faixa <b>sim, outra não</b>.', 'As faixas estão lá, mas cada uma tem o <b>desenho estragado</b>.'][s.q] + ' (Esquema.)' };
  });
};
BW.hox = function (el) {
  const c = ['#5B8DEF', '#4FB3A5', '#8CCB5E', '#F5B700', '#F7821F', '#D7263D', '#8E5BB5'], n = ['cabeça', 'pescoço', 'peito', 'peito', 'lombo', 'bacia', 'cauda'];
  cena(el, [{ id: 'q', r: 'Animal', op: ['camundongo', 'mosca'] }, { id: 'k', r: 'gene', a: 1, b: 7, v: 1 }], s => {
    const k = s.k - 1; let g = Ln(30, 26, 330, 26, NV, 2); c.forEach((f, i) => g += R(38 + i * 41, 15, 34, 22, f, { r: 5, s: i == k ? NV : 'none', w: 3 })); g += seta(55 + k * 41, 42, 55 + k * 41, 58, c[k], 2.4); if (s.q == 0) { g += Pa('M330 96 q20 -4 24 -20', 'none', NV, 3); c.forEach((f, i) => g += El(55 + i * 41, 92, 24, [17, 15, 24, 27, 26, 24, 14][i], f, i == k ? NV : 'none', 2.6)); g += C(44, 86, 3, '#fff', NV, 1.4) + C(62, 72, 9, c[0], NV, 1); } else { c.forEach((f, i) => g += El(55 + i * 41, 92, 21, [18, 22, 26, 25, 22, 19, 14][i], f, i == k ? NV : 'none', 2.6)); g += C(46, 86, 7, VM, NV, 1.2) + El(150, 66, 44, 9, '#E8EEF9', NV, 1.4); } g += T(180, 134, s.q ? ['cabeça', 'cabeça', 'tórax', 'tórax', 'abdome', 'abdome', 'ponta'][k] : n[k], { fs: 13, c: LJ });
    return { f: [360, 140, g], n: s.q ? 'Na mosca, a <b>mesma família</b> de genes, na mesma ordem! Um ancestral comum já a usava.' : 'A ordem dos genes no cromossomo é a <b>ordem do corpo</b>. (Esquema simplificado.)' };
  });
};
BW.anexos = function (el) {
  const I = [['âmnio', 'A bolsa com líquido: protege de pancada e impede de secar.', 'A bolsa que “estoura” no parto.'], ['saco vitelínico', 'Guarda o vitelo, a gema: comida para semanas.', 'Pequeno. Faz as primeiras células do sangue.'], ['alantoide', 'Guarda os restos e troca gases junto à casca.', 'Pequeno. Seus vasos entram no cordão.'], ['córion', 'A capa de fora, encostada na casca: deixa passar o ar.', 'Forma a <b>placenta</b>, com o útero.']];
  cena(el, [{ id: 'o', r: 'Embrião', op: ['ave', 'gente'] }, { id: 'q', r: 'Anexo', op: I.map(i => i[0]) }], s => {
    const w = i => s.q == i ? 5 : 1.6, f = (i, c) => s.q == i ? c : '#F4F6FB', h = s.o; let g = h ? '' : El(130, 70, 118, 64, '#FBF3E3', '#B98B52', 3); g += h ? El(130, 70, 78, 62, f(3, '#FBD3AE'), LJ, w(3)) + Array.from({ length: 9 }, (_, i) => Ln(60 + i * 5, 34 - i * 3.4 + 4, 48 + i * 6, 22 - i * 3 + 4, LJ, 3)).join('') : El(130, 70, 108, 56, f(3, '#FBD3AE'), LJ, w(3)); g += h ? El(140, 74, 58, 46, f(0, '#D6E8FB'), AZ, w(0)) : El(100, 62, 50, 38, f(0, '#D6E8FB'), AZ, w(0)); g += h ? C(88, 50, 8, f(1, '#F7D66B'), AM, w(1)) + El(80, 70, 9, 5, f(2, '#CFE8D4'), VD, w(2)) + Pa('M92 62 Q112 70 126 84', 'none', '#B5574B', 5) : El(184, 78, 42, 34, f(1, '#F7D66B'), AM, w(1)) + El(124, 110, 32, 13, f(2, '#CFE8D4'), VD, w(2)) + Pa('M118 80 Q136 80 146 78 M116 84 Q120 92 120 98', 'none', '#B5574B', 3.4); const x = h ? 142 : 98, y = h ? 74 : 60; g += C(x, y - 12, 13, '#F4D9B8', NV, 1.8) + Pa(`M${x + 8} ${y - 2} q18 12 2 28 q-20 8 -24 -10 q8 2 10 -8`, '#F4D9B8', NV, 1.8) + C(x - 4, y - 14, 2, NV);
    g += T(304, 62, I[s.q][0], { fs: 14, c: LJ }) + T(304, 86, h ? 'em gente' : 'no ovo', { fs: 11, c: CZ });
    return { f: [360, 140, g], n: I[s.q][h ? 2 : 1] };
  });
};
BW.janela = function (el) {
  const O = [['cérebro e medula', 3, 6, 38], ['coração', 3.5, 6.5, 8], ['braços e pernas', 4.5, 8, 8], ['olhos', 4.5, 8.5, 8.5], ['ouvidos', 4.5, 9.5, 9.5], ['céu da boca', 6.9, 9, 9]];
  cena(el, [{ id: 'w', r: 'semana', a: 1, b: 38, v: 1 }], s => {
    const X = w => 112 + (w - 1) / 37 * 236; let g = ''; O.forEach((o, i) => { const y = 14 + i * 18; g += T(104, y + 9, o[0], { fs: 10.5, a: 'end' }) + R(X(o[1]), y, X(o[3]) - X(o[1]), 11, '#F7D66B', { r: 3 }) + R(X(o[1]), y, X(o[2]) - X(o[1]), 11, VM, { r: 3 }); }); g += Ln(X(s.w), 8, X(s.w), 124, NV, 2.6) + [1, 10, 20, 30, 38].map(w => T(X(w), 138, w, { fs: 10, c: CZ })).join('');
    const a = O.filter(o => s.w >= o[1] && s.w < o[2]).map(o => o[0]); return { f: [360, 144, g], n: s.w <= 2 ? 'Nas duas primeiras semanas, ou o embrião se perde, ou se recupera por inteiro.' : a.length ? `Em <b>formação</b>, e em maior risco: ${a.join(', ')}.` : 'As partes já existem. Agora crescem, mas o <b>cérebro</b> segue sensível até o fim.' };
  });
};
BW.volta = function (el) {
  cena(el, [{ id: 'n', r: 'genes usados', a: 0, b: 4, v: 0 }, { id: 'q', r: 'Depois, tratar para virar', op: ['nada', 'coração', 'neurônio'] }], s => {
    const ok = s.n == 4; let g = R(8, 20, 88, 88, '#EEF3FB', { r: 44, s: '#B9C6DE', w: 2 }) + [[34, 50], [56, 76], [68, 46], [40, 84]].map((p, i) => Pa(`M${p[0] - 16} ${p[1]} Q${p[0]} ${p[1] - 9} ${p[0] + 16} ${p[1]} Q${p[0]} ${p[1] + 9} ${p[0] - 16} ${p[1]} Z`, '#FBD3AE', NV, 1.4) + C(p[0], p[1], 3, NV)).join('') + T(52, 126, 'pele', { fs: 11 }) + seta(102, 64, 132, 64, LJ, 2.6) + Array.from({ length: 4 }, (_, i) => R(104 + i * 8, 40, 6, 10, i < s.n ? VM : '#E6EBF5', { r: 1 })).join('');
    g += R(138, 20, 88, 88, '#EEF3FB', { r: 44, s: '#B9C6DE', w: 2 }) + (ok ? bolas(182, 64, 26, 19, '#F7D66B') : [[166, 50], [188, 76], [198, 46]].map(p => Pa(`M${p[0] - 16} ${p[1]} Q${p[0]} ${p[1] - 9} ${p[0] + 16} ${p[1]} Q${p[0]} ${p[1] + 9} ${p[0] - 16} ${p[1]} Z`, '#FBD3AE', NV, 1.4)).join('')) + T(182, 126, ok ? 'volta ao começo' : 'continua pele', { fs: 11, c: ok ? VD : VM });
    if (s.q) g += seta(232, 64, 258, 64, LJ, 2.6) + R(264, 20, 88, 88, '#EEF3FB', { r: 44, s: '#B9C6DE', w: 2 }) + (!ok ? T(308, 68, '?', { fs: 26, c: CZ }) : s.q == 1 ? G(308, 66, 1, Pa('M0 24 C-40 0 -20 -30 0 -12 C20 -30 40 0 0 24 Z', ME, NV, 2)) : G(308, 64, 1, C(0, 0, 9, '#B79AE0', NV, 1.6) + [0, 1, 2, 3, 4].map(i => Pa(`M${9 * Math.cos(i * 1.256)} ${9 * Math.sin(i * 1.256)} l${20 * Math.cos(i * 1.256 + .2)} ${20 * Math.sin(i * 1.256 + .2)}`, 'none', NV, 2)).join(''))) + T(308, 126, ok ? ['', 'bate!', 'faz ligações'][s.q] : '', { fs: 11 });
    return { f: [360, 134, g], n: ok ? 'Quatro genes ligados juntos, e a célula <b>esquece</b> que era pele.' + (s.q ? ' Agora aprende outro ofício.' : ' Pode virar quase tudo.') : 'Faltam ingredientes. Yamanaka começou com 24 e foi tirando até sobrarem quatro.' };
  });
};
BW.ritmo = function (el) {
  const D = [[4, .4, 'O coração já bate.'], [8, 3.4, 'Tem dedos e rosto. Passa a se chamar <b>feto</b>.'], [12, 8.1, 'Fecha a mão.'], [20, 28, 'Ouve sons e engole.'], [28, 40, 'Abre os olhos.'], [36, 50, 'Quase pronto para nascer.']];
  cena(el, [{ id: 'k', r: 'etapa', a: 0, b: 5, v: 0 }], s => {
    const d = D[s.k], k = .28 + d[1] / 50 * 1.35; let g = G(90, 72, k, C(-4, -20, 21, '#F4D9B8', NV, 2 / k) + Pa('M10 -6 Q38 12 18 36 Q-6 46 -22 24 Q-8 26 -4 10', '#F4D9B8', NV, 2 / k) + C(-13, -22, 2.4, NV)) + T(236, 32, 'semanas', { fs: 11, c: CZ }) + T(236, 60, d[0], { fs: 24, c: LJ }) + T(312, 32, 'tamanho', { fs: 11, c: CZ }) + T(312, 60, dec(d[1]) + ' cm', { fs: 20 }) + barra(196, 88, 150, 10, d[1] / 50, AZ);
    return { f: [360, 140, g], n: d[2] + ' (Semanas desde a fecundação; medidas aproximadas; até a 12ª, sem contar as pernas.)' };
  });
};
