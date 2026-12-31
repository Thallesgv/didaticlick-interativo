// B33 · Biotecnologia
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');
const IL = ' (Valores ilustrativos.)', VE = '#8FCFA0', VF = '#2F7A4A', TE = '#A67B45', OR = '#F7821F';
const KB = { A: '#2F7A4A', T: '#D7263D', G: '#F5B700', C: '#4A6FC9' }, PB = { A: 'T', T: 'A', G: 'C', C: 'G' };
const base = (x, y, l, w = 15, f) => R(x, y, w - 1.5, 17, f || KB[l], { s: NV, w: .8, r: 3 }) + T(x + (w - 1.5) / 2, y + 13, l, { fs: 11, c: l == 'G' && !f ? NV : '#fff' });
const bact = (x, y, k, f, anel) => G(x, y, k, R(-26, -14, 52, 28, f, { s: NV, w: 1.8, r: 14 }) + Pa('M-14 -2 q5 -7 10 0 q5 7 10 0', 'none', '#6B7A99', 1.8) + (anel ? C(14, 2, 6, 'none', anel, 2.6) : ''));
// 1
BW.corta = function (el) {
  const S = 'TAGAATTCCG', Z = 'CCGGAATTCA';
  cena(el, [{ id: 'k', r: 'Passo', op: ['procurar', 'cortar', 'emendar'] }, { id: 'q', r: 'Procurar por', op: ['GAATTC', 'GGATCC'] }], s => {
    const ok = !s.q, w = 15; let g = ''; const D = s.k == 1 && ok ? 26 : 0; for (let i = 0; i < 10; i++) { const m = ok && i >= 2 && i < 8, a = i > 2 ? D : 0, b = i > 6 ? D : 0; g += base(16 + i * w + a, 30, S[i], w) + base(16 + i * w + b, 52, PB[S[i]], w); if (m && s.k == 0) g += Ln(16 + i * w, 26, 30 + i * w, 26, OR, 3); } if (s.k == 2 && ok) g += Ln(16 + 3 * w - 1, 22, 16 + 3 * w - 1, 72, VD, 2.4) + T(90, 92, 'emendado pela ligase', { fs: 11, c: VD }); g += T(278, 46, !ok ? 'não achou' : ['achou!', 'pontas soltas', 'colou'][s.k], { fs: 18, c: ok ? VD : VM }) + T(278, 66, ok ? 'enzima EcoRI' : 'a enzima passa direto', { fs: 11.5, c: CZ }); return { f: [360, 104, g], n: !ok ? 'Cada enzima só reconhece a <b>sua</b> palavra. Sem ela, não corta.' : s.k == 0 ? 'A palavra <b>GAATTC</b> se lê igual na outra fita, de trás para a frente.' : s.k == 1 ? 'O corte sai em <b>degrau</b>. As pontas AATT grudam em qualquer DNA cortado com a mesma enzima.' : 'A <b>ligase</b> fecha a emenda. Pode ser DNA de outro ser vivo.' };
  });
};
BW.emenda = function (el) {
  cena(el, [{ id: 'p', r: 'A bactéria recebeu', op: ['nada', 'só o anel', 'anel com o pedaço novo'], v: 2 }, { id: 'a', r: 'Remédio na placa', op: ['nenhum', 'tetraciclina', 'os dois'], v: 2 }], s => {
    const v = s.p >= s.a, cor = v ? '#BFE3C8' : '#E3E6EE'; let g = C(104, 57, 50, '#FFF8E6', NV, 2); const Q = [[84, 38], [124, 44], [78, 72], [122, 76]]; for (const [x, y] of Q) g += v ? bact(x, y, .62, cor, s.p == 2 ? '#D7263D' : s.p ? '#2457D6' : 0) : Pa(`M${x - 8} ${y - 6} l16 12 M${x + 8} ${y - 6} l-16 12`, 'none', '#B9BECB', 2.4); g += T(280, 50, v ? 'cresceu' : 'morreu', { fs: 20, c: v ? VD : VM }) + T(280, 70, ['sem remédio', 'com tetraciclina', 'tetraciclina e canamicina'][s.a], { fs: 10.5, c: CZ }); return { f: [360, 114, g], n: s.a == 2 ? v ? 'Só sobrevive quem levou o anel <b>com a emenda</b>. O remédio faz a triagem.' : 'Falta a defesa contra um dos dois remédios.' : s.a ? v ? 'O anel dá a defesa contra a tetraciclina.' : 'Sem o anel, não há defesa.' : 'Sem remédio, todas crescem, e não dá para saber quem recebeu o quê.' };
  });
};
// 2
BW.insulina = function (el) {
  const N = ['gene', 'anel', 'bactéria', 'colônia', 'insulina'], D = ['Os cientistas <b>montam</b>, letra por letra, a receita da insulina humana.', 'Cortam um <b>plasmídeo</b> e colam a receita nele.', 'A bactéria <b>aceita</b> o anel.', 'Ela se divide e <b>copia</b> o anel junto.', 'As proteínas são retiradas e <b>purificadas</b>. É igual à nossa.'];
  cena(el, [{ id: 'k', r: 'passo', a: 1, b: 5, v: 1, st: 1 }], s => {
    const k = s.k - 1; let g = ''; if (k == 0) g += [...'ATGTTTGTG'].map((l, i) => base(34 + i * 16, 48, l, 16)).join(''); if (k == 1) g += C(104, 57, 36, 'none', '#4A6FC9', 8) + Pa('M80 30 A36 36 0 0 1 128 30', 'none', OR, 9) + T(104, 61, 'plasmídeo', { fs: 10 }); if (k == 2) g += bact(104, 57, 2.6, '#CFE8D6') + C(136, 62, 14, 'none', '#4A6FC9', 5) + Pa('M126 52 A14 14 0 0 1 146 52', 'none', OR, 6); if (k >= 3) for (let i = 0; i < 12; i++) { const x = 34 + (i % 4) * 47, y = 28 + Math.floor(i / 4) * 30; g += bact(x, y, .72, '#CFE8D6', OR); if (k == 4) g += C(x + 22, y - 9, 4, '#8E4B9E', NV, 1) + C(x + 26, y + 2, 4, '#8E4B9E', NV, 1); } g += T(284, 50, N[k], { fs: 19, c: AZ }) + T(284, 70, 'passo ' + s.k + ' de 5', { fs: 11.5, c: CZ }); return { f: [360, 114, g], n: D[k] };
  });
};
BW.tanque = function (el) {
  cena(el, [{ id: 'h', r: 'horas', a: 0, b: 12, v: 4, st: 1 }], s => {
    const n = Math.min(2 ** (s.h * 2), 2 ** 20), f = s.h / 12; let g = R(60, 14, 90, 86, '#EEF3FF', { s: NV, w: 2, r: 12 }) + R(62, 34, 86, 64, `rgba(143,207,160,${.15 + .8 * Math.min(1, f * 1.15)})`, { s: 'none', r: 10 }) + Ln(105, 6, 105, 78, NV, 2.4) + Pa('M88 78 h34 M94 70 h22', 'none', NV, 3); for (let i = 0; i < Math.min(30, s.h * 4); i++) g += bact(72 + acaso(i) * 66, 42 + acaso(i + 40) * 50, .2, '#2F7A4A'); g += T(278, 48, fmt(n), { fs: 19, c: AZ }) + T(278, 66, s.h > 10 ? 'acabou a comida' : 'bactérias, vindas de uma', { fs: 10.5, c: CZ }); return { f: [360, 108, g], n: s.h > 10 ? 'Sem comida e sem espaço, elas <b>param</b>. É hora de colher.' : 'Dobrando a cada 30 minutos, <b>' + s.h * 2 + '</b> vezes. Cada uma é uma fabriquinha.' + IL };
  });
};
// 3
BW.ciclo = function (el) {
  const Z = [['94 °C', 'As fitas se <b>soltam</b> com o calor.'], ['55 °C', 'Os <b>iniciadores</b> grudam: marcam onde começar e onde parar.'], ['72 °C', 'A <b>polimerase</b> completa cada fita. De uma, duas.']];
  cena(el, [{ id: 'k', r: 'Etapa', op: ['separar', 'marcar', 'copiar'] }], s => {
    const k = s.k; let g = Ln(20, 30, 190, 30, '#2457D6', 6) + Ln(20, 82, 190, 82, '#D7263D', 6); for (let i = 0; i < 14; i++) g += Ln(28 + i * 12, 30, 28 + i * 12, 39, '#2457D6', 2) + Ln(28 + i * 12, 82, 28 + i * 12, 73, '#D7263D', 2); if (k > 0) g += Ln(154, 46, 190, 46, OR, 6) + Ln(20, 66, 56, 66, OR, 6); if (k > 1) g += Ln(20, 46, 152, 46, '#8FCFA0', 6) + Ln(58, 66, 190, 66, '#8FCFA0', 6) + C(30, 46, 9, '#F7C948', NV, 1.5) + C(180, 66, 9, '#F7C948', NV, 1.5); const q = [94, 55, 72][k]; g += R(246, 12, 12, 84, '#fff', { s: NV, w: 1.6, r: 6 }) + R(248.5, 94 - q * .78, 7, q * .78, VM, { r: 3 }) + T(306, 62, Z[k][0], { fs: 18, c: VM }); return { f: [360, 106, g], n: Z[k][1] };
  });
};
BW.copias = function (el) {
  cena(el, [{ id: 'n', r: 'ciclos', a: 0, b: 30, v: 5, st: 1 }], s => {
    const n = 2 ** s.n, m = Math.min(n, 256), ca = Math.ceil(Math.sqrt(m * 2)), li = Math.ceil(m / ca), w = Math.min(24, 192 / ca), h = Math.min(20, 90 / li); let g = ''; for (let i = 0; i < m; i++) { const x = 12 + (i % ca) * w, y = 10 + Math.floor(i / ca) * h; g += R(x, y, w * .8, h * .3, '#2457D6', {}) + R(x, y + h * .4, w * .8, h * .3, '#D7263D', {}); } g += T(280, 48, fmt(n), { fs: n > 1e8 ? 16 : 19, c: AZ }) + T(280, 66, 'cópias' + (n > 256 ? ' (o desenho parou)' : ''), { fs: 11, c: CZ }) + T(280, 92, '≈ ' + dec(s.n * 4 / 60, 1) + ' h', { fs: 12, c: OR }); return { f: [360, 106, g], n: 'Cada ciclo <b>dobra</b>. ' + (s.n >= 30 ? 'Trinta ciclos: mais de <b>um bilhão</b>, de uma molécula só.' : 'São ' + s.n + ' dobras.') + IL };
  });
};
// 4
BW.gel = function (el) {
  cena(el, [{ id: 't', r: 'minutos ligado', a: 0, b: 60, v: 30, st: 5 }, { id: 'p', r: 'Pedaços na amostra', op: ['misturados', 'só grandes', 'só pequenos'] }], s => {
    const P = [[2000, 1000, 500, 200], [2000, 1500], [300, 200]][s.p], y = b => 18 + s.t * 1.25 * (1 - Math.log(b / 100) / Math.log(40)); let g = R(20, 8, 176, 98, '#E6EEFB', { s: NV, w: 1.8, r: 6 }); for (const x of [50, 108]) g += R(x - 14, 13, 40, 5, NV, { r: 1 }); for (const b of [4000, 2000, 1000, 500, 200]) if (s.t) g += R(36, y(b), 40, 3, '#6B7A99', { r: 1.5 }) + T(20 + 60, y(b) + 4, '', {}); for (const b of P) g += R(94, y(b), 40, 4.5, '#F7821F', { r: 2 }); g += T(56, 102, 'régua', { fs: 9, c: CZ }) + T(166, 20, '−', { fs: 16 }) + T(166, 102, '+', { fs: 16, c: VM }) + T(284, 44, s.t ? P.length + ' faixas' : 'no poço', { fs: 18, c: AZ }) + T(284, 64, 'pequeno anda mais', { fs: 11, c: CZ }); return { f: [360, 114, g], n: s.t ? 'O DNA tem carga <b>negativa</b> e corre para o polo positivo. O pedaço pequeno passa fácil pela malha.' : 'Ligue a corrente: aumente os minutos.' };
  });
};
BW.avo = function (el) {
  const V = [3, 7], Vo = [5, 7], cr = [[7, 2], [4, 9], [3, 8]];
  cena(el, [{ id: 'k', r: 'Pessoa que procura a família', op: ['pessoa 1', 'pessoa 2', 'pessoa 3'] }, { id: 'm', r: 'marcadores testados', a: 1, b: 12, v: 1, st: 1 }], s => {
    const c = cr[s.k], ok = c.some(x => V.includes(x) || Vo.includes(x)), fam = s.k == 0, p = fam ? 100 : Math.round(100 * Math.pow(.45, s.m - (ok ? 1 : 0))) ; const L = [['avó', V], ['avô', Vo], ['neto?', c]]; let g = ''; L.forEach(([t, v], i) => { const x = 22 + i * 64; g += R(x, 20, 48, 84, '#E6EEFB', { s: NV, w: 1.6, r: 5 }) + T(x + 24, 14, t, { fs: 11 }); for (const b of v) { const h = i == 2 ? V.includes(b) || Vo.includes(b) : c.includes(b); g += R(x + 7, 22 + b * 8, 34, 5, h ? '#15803D' : '#6B7A99', { r: 2 }); } }); const bate = fam ? s.m : ok ? Math.max(1, Math.round(s.m * .4)) : Math.round((s.m - 1) * .4); g += T(286, 46, bate + ' de ' + s.m, { fs: 20, c: bate == s.m ? VD : VM }) + T(286, 64, 'marcadores combinam', { fs: 10.5, c: CZ }) + T(286, 92, bate == s.m ? (s.m > 8 ? 'é da família' : 'pode ser') : 'não é da família', { fs: 12.5, c: bate == s.m ? VD : VM }); return { f: [360, 112, g], n: s.m < 4 ? 'Um marcador só <b>engana</b>: muita gente tem a mesma faixa. Teste mais.' : bate == s.m ? 'O neto tem, em cada marcador, uma faixa que veio dos <b>avós</b>.' + IL : 'Faltam faixas da família. As coincidências eram <b>acaso</b>.' + IL };
  });
};
// 5
const mam = (x, y, k, doente) => G(x, y, k, Ln(0, 46, 0, -4, '#A67B45', 7) + [-70, -40, -10, 20, 50, 80].map(a => G(0, -6, 1, Pa('M0 0 Q-10 -16 -4 -34 L0 -28 L4 -34 Q10 -16 0 0 Z', doente ? '#D9D27A' : '#5FAE77', NV, 1.2), a - 5)).join('') + [[-7, 4], [7, 4], [0, 12]].map(([u, v]) => El(u, v, 6, 8, doente ? '#B9B04A' : '#F5A623', NV, 1.2) + (doente ? C(u, v, 2.6, 'none', '#6B5A12', 1) : '')).join(''));
BW.mamao = function (el) {
  cena(el, [{ id: 'q', r: 'Mamoeiros', op: ['comuns', 'com o gene do vírus'] }, { id: 'm', r: 'meses após o vírus chegar', a: 0, b: 12, v: 6, st: 1 }], s => {
    const n = s.q ? 0 : Math.min(8, Math.round(s.m * .75)); let g = Ln(6, 106, 216, 106, TE, 3); for (let i = 0; i < 8; i++) g += mam(28 + (i % 4) * 54, 34 + Math.floor(i / 4) * 52, .74, i < n); g += T(286, 48, (8 - n) + ' de 8', { fs: 20, c: n ? VM : VD }) + T(286, 66, 'pés sadios', { fs: 11.5, c: CZ }); return { f: [360, 112, g], n: (s.q ? 'O pedaço do vírus no DNA ensina a planta a <b>picotar</b> o RNA do invasor. É parecido com uma vacina.' : 'O pulgão leva o vírus de pé em pé. As folhas amarelam, e a fruta sai com <b>anéis</b>.') + IL };
  });
};
BW.refugio = function (el) {
  cena(el, [{ id: 'r', r: 'refúgio, em %', a: 0, b: 40, v: 0, st: 5 }, { id: 'a', r: 'safras', a: 0, b: 15, v: 6, st: 1 }], s => {
    let q = .02; const P = [q]; for (let i = 0; i < 15; i++) { const p = 1 - q, a = s.r / 100, wR = 1, wh = a + (1 - a) * .1, wS = a + .001; const w = q * q * wR + 2 * p * q * wh + p * p * wS; q = (q * q * wR + p * q * wh) / w; P.push(q); } const X = i => 32 + i * 11.6, Y = v => 94 - v * 80; const v = P[s.a]; let g = Ln(32, 94, 210, 94, NV, 1.6) + Ln(32, 94, 32, 10, NV, 1.6) + Pt(P.slice(0, s.a + 1).concat(s.a ? [] : [P[0]]).map((v, i) => [X(i), Y(v)]), VM, 2.8) + C(X(s.a), Y(v), 4.5, VM, NV, 1.2) + T(122, 110, 'safras', { fs: 10 }) + T(286, 48, Math.round(v * 100) + '%', { fs: 21, c: v > .5 ? VM : VD }) + T(286, 66, 'de alelos resistentes', { fs: 10.5, c: CZ }); return { f: [360, 116, g], n: (s.r < 10 ? 'Sem refúgio, só a lagarta <b>resistente</b> se reproduz, e a lavoura perde a defesa.' : 'No refúgio sobram lagartas comuns, que cruzam com as resistentes e <b>diluem</b> o alelo.') + IL };
  });
};
// 6
const vaca = (x, y, k, c, m) => G(x, y, k, El(0, 0, 40, 22, c, NV, 2) + (m ? El(-12, -4, 12, 9, m) + El(16, 4, 10, 8, m) : '') + [-28, -14, 14, 28].map(u => R(u - 4, 14, 8, 24, c, { s: NV, w: 1.6, r: 2 })).join('') + El(48, -16, 15, 12, c, NV, 2) + El(58, -10, 8, 7, '#F9CFCB', NV, 1.4) + C(47, -19, 2.2, NV) + Pa('M38 -26 l-6 -8 M54 -27 l5 -8', 'none', NV, 2.4) + Pa('M-40 -4 q-10 14 -4 26', 'none', NV, 2.4));
BW.clone = function (el) {
  const K = [['#D9A066', '#fff', 'malhada'], ['#fff', '#3B3F4C', 'preta e branca'], ['#A65E2E', 0, 'marrom']];
  cena(el, [{ id: 'n', r: 'Quem dá o núcleo', op: K.map(k => k[2]) }, { id: 'o', r: 'Quem dá o óvulo sem núcleo', op: K.map(k => k[2]), v: 1 }, { id: 'b', r: 'Quem empresta a barriga', op: K.map(k => k[2]), v: 2 }], s => {
    const a = K[s.n], b = K[s.o], c = K[s.b]; const g = vaca(40, 34, .5, a[0], a[1]) + T(40, 70, 'núcleo', { fs: 9.5, c: CZ }) + vaca(110, 34, .5, b[0], b[1]) + T(110, 70, 'óvulo', { fs: 9.5, c: CZ }) + vaca(180, 34, .5, c[0], c[1]) + T(180, 70, 'barriga', { fs: 9.5, c: CZ }) + Ln(222, 40, 248, 40, OR, 2.6) + Pa('M241 34 l7 6 l-7 6', 'none', OR, 2.6) + vaca(300, 38, .62, a[0], a[1]) + T(300, 84, 'o clone', { fs: 13, c: AZ }); return { f: [360, 96, g], n: 'O clone sai como quem deu o <b>núcleo</b>: ' + a[2] + '. Do óvulo vêm só as mitocôndrias, e da barriga, nenhum gene.' };
  });
};
BW.tentativas = function (el) {
  cena(el, [{ id: 'n', r: 'óvulos reconstruídos', a: 20, b: 400, v: 277, st: 1 }], s => {
    let g = ''; const v = Math.floor(s.n / 277); for (let i = 0; i < s.n; i++) { const x = 12 + (i % 30) * 6.9, y = 10 + Math.floor(i / 30) * 7; g += C(x, y, 2.7, i == 138 && v ? '#15803D' : '#F6C28B', NV, .5); } g += T(288, 42, v ? '1 ovelha' : 'nenhuma', { fs: 19, c: v ? VD : VM }) + T(288, 60, 'em ' + s.n + ' óvulos', { fs: 11.5, c: CZ }) + T(288, 86, dec(100 / 277, 2) + '% no caso real', { fs: 11, c: AZ }); return { f: [360, 108, g], n: 'Com Dolly foram <b>277</b> tentativas para uma ovelha (ponto verde). Clonar assim tem muita perda.' };
  });
};
// 7
BW.guia = function (el) {
  const D = 'CATGGACTTACCGGA';
  cena(el, [{ id: 'g', r: 'RNA guia', op: ['ACTTAC', 'GGACTT', 'CCCAAA'] }, { id: 'p', r: 'posição', a: 0, b: 9, v: 0, st: 1 }], s => {
    const q = ['ACTTAC', 'GGACTT', 'CCCAAA'][s.g], w = 13.4; let ok = 0, g = ''; for (let i = 0; i < 15; i++) g += base(8 + i * w, 58, D[i], w); for (let i = 0; i < 6; i++) { const m = D[s.p + i] == q[i]; ok += m; g += base(8 + (s.p + i) * w, 34, q[i], w, m ? '#15803D' : '#9AA1B2'); } const x = 8 + s.p * w; g = El(x + 40, 53, 50, 32, '#FFE9C9', OR, 1.8) + g; if (ok == 6) g += Pa(`M${x + 54} 80 l0 20 M${x + 48} 94 l6 6 l6 -6`, 'none', VM, 2.8); g += T(284, 48, ok + ' de 6', { fs: 20, c: ok == 6 ? VD : VM }) + T(284, 68, ok == 6 ? 'corta aqui!' : 'letras batem', { fs: 12, c: ok == 6 ? VD : CZ }); return { f: [360, 106, g], n: ok == 6 ? 'O guia <b>achou</b> o endereço, e a Cas9 corta as duas fitas.' : s.g == 2 ? 'Esse guia não tem par neste trecho. A tesoura não corta <b>nada</b>.' : 'Arraste. Só com <b>tudo</b> certo ela corta. (O guia de verdade tem cerca de 20 letras.)' };
  });
};
BW.conserto = function (el) {
  cena(el, [{ id: 'k', r: 'Depois do corte', op: ['a célula emenda sozinha', 'há um molde junto'] }], s => {
    const A = [...'ATGCCTGAA'], w = 20; let g = A.map((l, i) => base(14 + i * w, 14, l, w)).join('') + Ln(14 + 4 * w - 1, 8, 14 + 4 * w - 1, 38, VM, 2.4) + T(104, 52, '↓', { fs: 16, c: OR }); if (s.k == 0) g += [...'ATGCTGAA'].map((l, i) => base(24 + i * w, 66, l, w)).join('') + T(104, 104, 'perdeu uma letra', { fs: 11.5, c: VM }); else g += [...'ATGCATGAA'].map((l, i) => base(14 + i * w, 66, l, w, i == 4 ? OR : 0)).join('') + T(104, 104, 'letra trocada de propósito', { fs: 11.5, c: VD }); g += T(286, 52, s.k ? 'corrigido' : 'desligado', { fs: 18, c: s.k ? VD : VM }) + T(286, 72, s.k ? 'o molde foi copiado' : 'a leitura desanda', { fs: 11, c: CZ }); return { f: [360, 112, g], n: s.k ? 'Com um molde, a célula <b>copia</b> a versão desejada no lugar do corte.' : 'A emenda apressada costuma perder ou ganhar letras. O gene <b>para</b> de funcionar.' };
  });
};
// 8
BW.figado = function (el) {
  cena(el, [{ id: 'e', r: 'células corrigidas, em %', a: 0, b: 60, v: 0, st: 5 }], s => {
    const a = Math.max(.12, 1 - s.e / 40), N = 60; let g = Pa('M14 30 Q60 4 130 14 Q204 20 206 48 Q190 76 128 78 Q90 108 44 98 Q4 80 14 30 Z', '#E9B6A6', NV, 2); const ord = [...Array(N).keys()].sort((x, y) => acaso(x) - acaso(y)), S = new Set(ord.slice(0, Math.round(N * s.e / 100))); let k = 0; for (let i = 0; i < N; i++) { const x = 30 + (i % 12) * 14, y = 32 + Math.floor(i / 12) * 13; if (y > 74 && x > 122 || y > 60 && x > 184) continue; g += C(x, y, 5, S.has(i) ? '#15803D' : '#C9806A', NV, .8); } g += T(286, 36, 'amônia no sangue', { fs: 11 }) + barra(226, 43, 120, 13, a, a > .5 ? VM : '#15803D') + T(286, 86, a > .5 ? 'perigo' : 'sob controle', { fs: 15, c: a > .5 ? VM : VD }); return { f: [360, 112, g], n: 'Não é preciso consertar <b>todas</b> as células. Uma parte delas já limpa a amônia.' + IL };
  });
};
