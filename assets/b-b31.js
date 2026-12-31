// B31 · Sangue e Outras Heranças
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');
const IL = ' (Valores ilustrativos.)', VE = '#8FCFA0', VF = '#2F7A4A', TE = '#A67B45', OR = '#F7821F';
const hem = (x, y, r, t, c = '#E3483A') => { let g = ''; const p = t.replace('O', '').split(''); for (let i = 0; i < (p.length ? 8 : 0); i++) { const a = i * Math.PI / 4 + .2, k = p[i % p.length], u = x + (r + 3.4) * Math.cos(a), v = y + (r + 3.4) * Math.sin(a); g += k == 'A' ? Pa(`M${u} ${v - 4} l4 7 h-8 Z`, '#F5B700', NV, .9) : R(u - 3.2, v - 3.2, 6.4, 6.4, '#4A6FC9', { s: NV, w: .9 }); } return g + C(x, y, r, c, NV, 1.5) + C(x, y, r * .45, '#C2372B'); };
const chance = (a, b) => { const o = {}; for (const p of a) for (const q of b) { const k = [p, q].sort().join(''); o[k] = (o[k] || 0) + 25; } return o; };
const fen = g => g == 'OO' ? 'O' : g.includes('A') && g.includes('B') ? 'AB' : g.includes('A') ? 'A' : 'B';
// 1
BW.mistura = function (el) {
  const S = ['A', 'B', 'AB', 'O'];
  cena(el, [{ id: 'q', r: 'Hemácias de quem é', op: S }, { id: 'p', r: 'Plasma de quem é', op: S }], s => {
    const h = S[s.q], p = S[s.p], bad = h.replace('O', '').split('').filter(k => !p.includes(k)), g0 = bad.length > 0; let g = Pa('M20 26 V88 Q20 104 106 104 Q192 104 192 88 V26', '#FFF4DC', NV, 1.8); const Q = g0 ? [[90, 62], [112, 58], [101, 80], [124, 78], [79, 82]] : [[46, 48], [92, 44], [146, 50], [66, 82], [120, 80], [166, 82]]; for (const [x, y] of Q) g += hem(x, y, 9.5, h); g += T(278, 48, g0 ? 'grudou!' : 'tudo solto', { fs: 18, c: g0 ? VM : VD }) + T(278, 68, h + ' no plasma de ' + p, { fs: 11.5, c: CZ }); return { f: [360, 114, g], n: g0 ? 'O plasma de ' + p + ' tem <b>anti-' + bad.join(' e anti-') + '</b>, que agarra essas hemácias.' : h == 'O' ? 'A hemácia O não tem A nem B: <b>nada</b> para agarrar.' : 'Esse plasma não tem anticorpo contra ela.' };
  });
};
BW.doador = function (el) {
  const S = ['A', 'B', 'AB', 'O'];
  cena(el, [{ id: 'q', r: 'Quem recebe', op: S }, { id: 'f', r: 'Fator Rh', op: ['positivo', 'negativo'] }], s => {
    const r = S[s.q], T0 = ['O−', 'O+', 'A−', 'A+', 'B−', 'B+', 'AB−', 'AB+']; let g = '', n = 0; T0.forEach((d, i) => { const t = d.slice(0, -1), ok = (t == 'O' || t.split('').every(k => r.includes(k))) && (d.endsWith('−') || !s.f); n += ok; const x = 50 + (i % 4) * 86, y = 32 + Math.floor(i / 4) * 48; g += Pa(`M${x} ${y - 20} Q${x + 19} ${y + 4} ${x + 15} ${y + 10} Q${x} ${y + 24} ${x - 15} ${y + 10} Q${x - 19} ${y + 4} ${x} ${y - 20} Z`, ok ? '#E3483A' : '#ECEEF3', ok ? NV : '#B9BECB', 1.6) + T(x, y + 8, d, { fs: 11, c: ok ? '#fff' : '#9AA1B2' }); }); return { f: [360, 114, g], n: 'Em vermelho, quem pode doar hemácias: <b>' + n + '</b> tipo' + (n > 1 ? 's' : '') + '. ' + (r == 'O' ? 'O tipo O só recebe de O.' : r == 'AB' ? 'O AB aceita todas as letras.' : 'O tipo O serve para todas as letras.') };
  });
};
// 2
BW.anti = function (el) {
  cena(el, [{ id: 'q', r: 'Injeção anti-D', op: ['não tomou', 'tomou'] }, { id: 'k', r: 'gravidez de bebê Rh+', a: 1, b: 4, v: 1, st: 1 }], s => {
    const a = s.q ? 0 : [0, .45, .75, 1][s.k - 1]; let g = El(104, 58, 92, 49, '#FCE3E6', NV, 1.8) + Pa('M150 58 Q172 52 194 58', 'none', '#D99AA6', 5) + C(98, 42, 17, a > .5 ? '#F7DE8A' : '#F2C4A6', NV, 1.7) + Pa('M84 56 Q62 62 70 82 Q92 98 116 84 Q124 66 110 55 Z', a > .5 ? '#F7DE8A' : '#F2C4A6', NV, 1.7) + C(104, 41, 1.8, NV) + Pa('M100 49 q5 3 8 0', 'none', NV, 1.3); for (let i = 0; i < Math.round(a * 16); i++) { const x = 26 + (i * 47) % 156, y = 24 + (i * 31) % 68; g += Pa(`M${x} ${y + 6} v-6 l-5 -5 M${x} ${y} l5 -5`, 'none', '#8E4B9E', 2); } g += T(284, 32, 'anticorpos da mãe', { fs: 11 }) + barra(222, 40, 124, 12, a, '#8E4B9E') + T(284, 80, a ? 'risco para o bebê' : 'bebê protegido', { fs: 13, c: a ? VM : VD }); return { f: [360, 114, g], n: (s.q ? 'A injeção limpa as hemácias do bebê <b>antes</b> de a mãe aprender a atacá-las.' : s.k == 1 ? 'No primeiro bebê, quase sempre, a mãe ainda <b>não</b> tem anticorpos. No parto, ela aprende.' : 'Os anticorpos atravessam a placenta e <b>destroem</b> as hemácias do bebê.') + IL };
  });
};
BW.casal = function (el) {
  const S = ['AA', 'AO', 'BB', 'BO', 'AB', 'OO'], K = { A: '#F5B700', B: '#4A6FC9', AB: '#8E4B9E', O: '#E3483A' };
  cena(el, [{ id: 'p', r: 'Pai', op: S, v: 1 }, { id: 'm', r: 'Mãe', op: S, v: 3 }], s => {
    const a = S[s.p], b = S[s.m], o = {}; let g = ''; for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const k = [a[i], b[j]].sort().join(''), f = fen(k); o[f] = (o[f] || 0) + 25; g += R(52 + i * 60, 28 + j * 40, 60, 40, K[f], { s: NV, w: 1.4 }) + T(82 + i * 60, 53 + j * 40, k, { fs: 15, c: f == 'A' ? NV : '#fff' }); } for (let i = 0; i < 2; i++) g += T(82 + i * 60, 20, a[i], { fs: 14, c: AZ }) + T(38, 53 + i * 40, b[i], { fs: 14, c: OR }); Object.keys(o).forEach((f, i) => { g += T(222, 34 + i * 24, 'tipo ' + f, { fs: 13, a: 'start', c: f == 'A' ? '#A87B00' : K[f] }) + T(340, 34 + i * 24, o[f] + '%', { fs: 14, a: 'end' }); }); return { f: [360, 114, g], n: 'A e B aparecem <b>juntos</b> quando se encontram. O só aparece em dose dupla.' };
  });
};
// 3
BW.escada = function (el) {
  const S = ['AO', 'BO', 'AB', 'OO'];
  cena(el, [{ id: 'h', r: 'Gene H', op: ['HH ou Hh', 'hh'] }, { id: 'q', r: 'Gene ABO', op: S }], s => {
    const f = fen(S[s.q]), t = s.h ? 'O' : f; let g = C(70, 58, 40, '#E3483A', NV, 2) + C(70, 58, 19, '#C2372B'); for (let i = 0; i < 6; i++) { const a = -1.3 + i * .52, x = 70 + 40 * Math.cos(a), y = 58 + 40 * Math.sin(a), u = Math.cos(a), v = Math.sin(a); g += Ln(x, y, x + 13 * u, y + 13 * v, NV, 1.6); if (!s.h) { g += C(x + 16 * u, y + 16 * v, 4.6, '#8FCFA0', NV, 1.1); const k = t == 'O' ? '' : t.length == 2 ? t[i % 2] : t; if (k) { const X = x + 28 * u, Y = y + 28 * v; g += k == 'A' ? Pa(`M${X} ${Y - 5} l5 9 h-10 Z`, '#F5B700', NV, 1) : R(X - 4, Y - 4, 8, 8, '#4A6FC9', { s: NV, w: 1 }); } } } g += T(268, 40, 'no exame: ' + t, { fs: 18, c: s.h ? VM : AZ }) + T(268, 64, s.h ? 'fenótipo Bombaim' : 'com o degrau H', { fs: 12, c: CZ }); return { f: [360, 114, g], n: s.h ? 'Sem o <b>degrau H</b> (verde), A e B não têm onde se prender. O gene ' + S[s.q] + ' está lá, <b>calado</b>.' : 'Primeiro o degrau H. Sobre ele, a enzima do gene ABO põe A, B ou <b>nada</b>.' };
  });
};
BW.busca = function (el) {
  cena(el, [{ id: 'n', r: 'pessoas testadas', a: 1000, b: 50000, v: 10000, st: 1000 }, { id: 'c', r: 'Lugar', op: ['Mumbai: 1 em 7 600', 'mais raro: 1 em 1 milhão'] }], s => {
    const f = s.c ? 1e6 : 7600, e = s.n / f, p = 1 - Math.exp(-e); let g = ''; for (let i = 0; i < 50; i++) { const x = 18 + (i % 10) * 19.5, y = 18 + Math.floor(i / 10) * 20, on = i < s.n / 1000; g += C(x, y - 4, 3.8, on ? '#CFE0F7' : '#F1F2F6', on ? NV : '#C9CDD8', 1) + R(x - 5, y, 10, 9, on ? '#CFE0F7' : '#F1F2F6', { s: on ? NV : '#C9CDD8', w: 1, r: 3 }); } g += T(284, 40, dec(e, e < .1 ? 3 : 1), { fs: 22, c: AZ }) + T(284, 56, 'doadores esperados', { fs: 10.5, c: CZ }) + T(284, 86, Math.round(p * 100) + '% de chance de achar', { fs: 11, c: p > .6 ? VD : VM }); return { f: [360, 114, g], n: 'Cada boneco vale mil pessoas. Por isso existem <b>cadastros</b> de sangue raro no mundo todo.' };
  });
};
// 4
BW.foice = function (el) {
  const N = ['AA', 'AS', 'SS'], D = ['Hemácias redondas. Sem defesa extra contra a <b>malária</b> grave.', 'Traço falciforme: em geral, sem sintomas, e com <b>proteção</b> contra a malária grave.', '<b>Doença falciforme</b>: a hemácia entorta, entope vasos e dura pouco. Tem tratamento.'];
  cena(el, [{ id: 'k', r: 'Genótipo', op: N }], s => {
    const k = s.k; let g = R(8, 14, 196, 86, '#FBE3E0', { s: '#E3483A', w: 3, r: 10 }); for (let i = 0; i < 12; i++) { const x = 28 + (i % 6) * 31, y = 38 + Math.floor(i / 6) * 38, f = k == 2 && i % 3 != 1; g += f ? Pa(`M${x - 12} ${y + 5} Q${x} ${y - 15} ${x + 12} ${y + 5} Q${x} ${y - 5} ${x - 12} ${y + 5} Z`, '#B3261E', NV, 1.4) : C(x, y, 10, '#E3483A', NV, 1.4) + C(x, y, 4.4, '#C2372B'); } g += T(284, 28, 'proteção à malária', { fs: 10.5 }) + barra(222, 35, 124, 11, [.05, .9, .5][k], VD) + T(284, 72, 'saúde do sangue', { fs: 10.5 }) + barra(222, 79, 124, 11, [1, .95, .25][k], VM); return { f: [360, 114, g], n: D[k] + IL };
  });
};
BW.balanca = function (el) {
  cena(el, [{ id: 'q', r: 'Malária na região', op: ['não há', 'muita'] }, { id: 'n', r: 'gerações', a: 0, b: 60, v: 20, st: 2 }], s => {
    let q = .1; const P = [q]; for (let i = 0; i < 60; i++) { const p = 1 - q, a = s.q ? .87 : 1, b = 1, c = .15, w = p * p * a + 2 * p * q * b + q * q * c; q = (p * q * b + q * q * c) / w; P.push(q); } const X = i => 40 + i * 2.7, Y = v => 94 - v * 420; let g = Ln(40, 94, 206, 94, NV, 1.6) + Ln(40, 94, 40, 10, NV, 1.6) + Pt(P.slice(0, s.n + 1).concat(s.n ? [] : [P[0]]).map((v, i) => [X(i), Y(v)]), VM, 2.8) + C(X(s.n), Y(P[s.n]), 4.5, VM, NV, 1.2) + T(122, 110, 'gerações', { fs: 10 }) + T(284, 48, dec(P[s.n] * 100, 1) + '%', { fs: 22, c: VM }) + T(284, 66, 'de alelos S', { fs: 11, c: CZ }); return { f: [360, 116, g], n: (s.q ? 'O AS leva vantagem, e o alelo S <b>se mantém</b>, mesmo fazendo mal em dose dupla.' : 'Sem malária, o S só atrapalha e vai ficando <b>raro</b>.') + IL };
  });
};
// 5
BW.crista = function (el) {
  cena(el, [{ id: 'r', r: 'Gene R', op: ['rr', 'Rr ou RR'] }, { id: 'p', r: 'Gene P', op: ['pp', 'Pp ou PP'] }], s => {
    const k = s.r + s.p * 2, N = ['simples', 'rosa', 'ervilha', 'noz'], c = '#D7263D', D = ['Sem nenhum dominante: crista em <b>serra</b>.', 'Só o R: crista larga, cheia de <b>pontinhos</b>.', 'Só o P: três <b>fileiras</b> baixas.', 'R e P <b>juntos</b> fazem uma forma nova, que nenhum faz sozinho.']; let g = ''; if (k == 0) g += Pa('M66 46 Q58 26 64 14 L76 28 L84 6 L94 26 L106 6 L112 28 L126 16 Q126 36 118 48 Z', c, NV, 1.8); if (k == 1) { g += Pa('M58 46 Q54 26 86 24 Q118 22 146 12 Q134 40 116 48 Z', c, NV, 1.8); for (let i = 0; i < 9; i++) g += C(68 + (i % 5) * 12, 31 + Math.floor(i / 5) * 8, 2.2, '#F7A6AE', NV, .8); } if (k == 2) g += [0, 1, 2].map(i => Pa(`M${66 + i * 3} ${46 - i * 8} q6 -9 12 0 q6 -9 12 0 q6 -9 12 0 q6 -9 12 0`, c, NV, 1.6)).join('') + R(66, 40, 52, 9, c, { s: 'none' }); if (k == 3) g += Pa('M66 48 Q56 24 84 20 Q92 14 102 20 Q126 24 118 48 Z', c, NV, 1.8) + Pa('M78 40 q4 -9 11 -7 M94 30 q8 -3 11 7 M86 44 q6 -5 13 0', 'none', NV, 1.3); g += C(92, 70, 28, '#F0C987', NV, 1.9) + Pa('M66 62 L42 72 L66 78 Z', '#F5B700', NV, 1.7) + C(82, 64, 4, '#fff', NV, 1.3) + C(81, 64, 1.9, NV) + Pa('M72 84 q-6 20 6 22 q10 -4 4 -20 Z', c, NV, 1.6); g += T(272, 56, N[k], { fs: 20, c: AZ }) + T(272, 74, 'crista', { fs: 11, c: CZ }); return { f: [360, 114, g], n: D[k] };
  });
};
BW.fabrica = function (el) {
  cena(el, [{ id: 'c', r: 'Gene C', op: ['cc', 'Cc ou CC'], v: 1 }, { id: 'p', r: 'Gene P', op: ['pp', 'Pp ou PP'], v: 1 }], s => {
    const ok = s.c && s.p, X = [30, 118, 206], K = ['#fff', s.c ? '#E3D3EE' : '#F1F2F6', ok ? '#8E4B9E' : '#F1F2F6']; let g = ''; X.forEach((x, i) => { g += C(x, 40, 18, K[i], i == 1 && !s.c || i == 2 && !ok ? '#C9CDD8' : NV, 1.7); }); [[52, 96, s.c, 'enzima C'], [140, 184, s.p, 'enzima P']].forEach(([a, b, on, t]) => { g += Ln(a, 40, b, 40, on ? VD : '#C9CDD8', 2.6, on ? '' : '4 4') + (on ? Pa(`M${b - 7} 35 l7 5 l-7 5`, 'none', VD, 2.6) : T((a + b) / 2, 45, '✕', { fs: 14, c: VM })) + T((a + b) / 2, 76, t, { fs: 10, c: on ? VD : VM }); }); const f = ok ? '#8E4B9E' : '#fff'; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 1.257; g += C(300 + 15 * Math.cos(a), 50 + 15 * Math.sin(a), 13, f, NV, 1.5); } g += C(300, 50, 7, '#F7C948', NV, 1.4) + T(300, 104, ok ? 'roxa' : 'branca', { fs: 14, c: ok ? '#8E4B9E' : CZ }); return { f: [360, 114, g], n: ok ? 'As duas enzimas trabalham em <b>fila</b>. A cor sai.' : 'Falta uma etapa, e a fila <b>para</b>. Por isso duas brancas diferentes podem ter filhas roxas.' };
  });
};
// 6
const binom = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r; };
const tri = q => `rgb(${Math.round(250 - 110 * q)},${Math.round(236 - 196 * q)},${Math.round(212 - 172 * q)})`;
BW.trigo = function (el) {
  cena(el, [{ id: 'n', r: 'genes', a: 1, b: 6, v: 3, st: 1 }], s => {
    const m = s.n * 2, M = binom(m, s.n), w = Math.min(28, 190 / (m + 1)); let g = Ln(8, 98, 214, 98, NV, 1.6); for (let k = 0; k <= m; k++) { const h = Math.max(1.5, binom(m, k) / M * 82); g += R(111 - w * (m + 1) / 2 + k * w, 98 - h, w - 2, h, tri(k / m), { s: NV, w: 1.1 }); } g += T(284, 44, (m + 1) + ' cores', { fs: 19, c: AZ }) + T(284, 64, 'branco: 1 em ' + fmt(4 ** s.n), { fs: 11.5, c: CZ }) + T(24, 110, 'claro', { fs: 9.5, a: 'start' }) + T(200, 110, 'escuro', { fs: 9.5, a: 'end' }); return { f: [360, 116, g], n: s.n == 1 ? 'Um gene: três tons, na conta 1, 2, 1.' : s.n == 3 ? 'Três genes: só <b>1 em 64</b> netos sai branco. Bate com o trigo.' : 'Mais genes, mais tons. A figura vira um <b>sino</b>.' };
  });
};
BW.grao = function (el) {
  cena(el, [{ id: 'k', r: 'alelos que pintam', a: 0, b: 6, v: 3, st: 1 }, { id: 'n', bt: 'Mudar a ordem', c: 'alt', on: s => { s.o = ((s.o || 0) + 1) % 5; } }], s => {
    const o = s.o || 0; let g = El(70, 54, 34, 45, tri(s.k / 6), NV, 2) + Pa('M70 14 Q62 54 70 95', 'none', NV, 1.6); for (let i = 0; i < 6; i++) { const on = (i * [1, 5, 1, 5, 1][o] + o * 2) % 6 < s.k, x = 160 + (i % 2) * 40, y = 26 + Math.floor(i / 2) * 31; g += R(x - 16, y - 12, 32, 25, on ? '#D7263D' : '#fff', { s: NV, w: 1.5, r: 6 }) + T(x, y + 5, on ? '+' : '−', { fs: 15, c: on ? '#fff' : CZ }); } g += T(290, 52, s.k + ' de 6', { fs: 20, c: VM }) + T(290, 70, 'doses de cor', { fs: 11, c: CZ }); return { f: [360, 114, g], n: 'Não importa <b>quais</b> são, só <b>quantos</b>. Cada alelo soma um pouquinho.' };
  });
};
// 7
BW.altura = function (el) {
  cena(el, [{ id: 'g', r: 'soma dos genes', a: -10, b: 10, v: 2, st: 1 }, { id: 'c', r: 'Infância', op: ['fome e doença', 'comida e saúde'], v: 1 }], s => {
    const h = 170 + s.g * 1.6 - (s.c ? 0 : 9), H = (h - 130) * 1.5; let g = Ln(8, 104, 204, 104, TE, 3); for (let v = 140; v <= 190; v += 10) g += Ln(18, 104 - (v - 130) * 1.5, 28, 104 - (v - 130) * 1.5, NV, 1.3) + T(32, 108 - (v - 130) * 1.5, '' + v, { fs: 9, a: 'start', c: CZ }); const k = H / 60, y = 104 - H; g += C(120, y + 8 * k, 8 * k, '#E8B48C', NV, 1.6) + R(120 - 11 * k, y + 17 * k, 22 * k, 23 * k, '#4A6FC9', { s: NV, w: 1.6, r: 5 }) + R(120 - 9 * k, y + 40 * k, 8 * k, 20 * k, NV, { r: 2 }) + R(120 + k, y + 40 * k, 8 * k, 20 * k, NV, { r: 2 }) + T(284, 56, Math.round(h) + ' cm', { fs: 23, c: AZ }); return { f: [360, 114, g], n: (s.c ? 'Os genes marcam até onde <b>dá</b> para ir. A infância boa deixa chegar lá.' : 'Mesmos genes, menos comida: a pessoa <b>não alcança</b> a altura que podia.') + IL };
  });
};
BW.hortensia = function (el) {
  cena(el, [{ id: 'p', r: 'pH do solo', a: 4.5, b: 7.5, v: 5, st: .1 }], s => {
    const f = lim((s.p - 5.2) / 1.4, 0, 1), c = `rgb(${Math.round(80 + 150 * f)},${Math.round(120 + 10 * f)},${Math.round(215 - 35 * f)})`; let g = R(8, 92, 196, 16, TE, { s: 'none' }) + Ln(106, 94, 106, 60, VF, 4) + Pa('M106 84 Q70 88 62 68 Q92 62 106 84 Z M106 84 Q142 88 150 68 Q120 62 106 84 Z', VE, NV, 1.5); for (let i = 0; i < 22; i++) { const r = i < 1 ? 0 : i < 8 ? 14 : 27, a = i < 8 ? i * .9 : i * .449, x = 106 + r * Math.cos(a) * 1.2, y = 36 + r * Math.sin(a) * .9; g += [0, 1, 2, 3].map(j => C(x + 3.6 * Math.cos(j * 1.571 + i), y + 3.6 * Math.sin(j * 1.571 + i), 3.7, c, NV, .6)).join('') + C(x, y, 1.6, '#fff'); } g += T(284, 48, f < .3 ? 'azul' : f > .7 ? 'rosa' : 'lilás', { fs: 21, c }) + T(284, 68, s.p < 6.8 ? 'solo ácido' : 'solo neutro ou básico', { fs: 11, c: CZ }); return { f: [360, 114, g], n: 'Mesmo pé, mesmos <b>genes</b>. No solo ácido, a planta absorve alumínio, e a flor fica azul.' };
  });
};
// 8
BW.tesoura = function (el) {
  cena(el, [{ id: 'q', r: 'Sangue do doador', op: ['A', 'B'] }, { id: 'm', r: 'minutos com a enzima', a: 0, b: 60, v: 0, st: 5 }], s => {
    const n = 14, f = lim(s.m / 45, 0, 1), c = Math.round(n * f), k = s.q ? 'B' : 'A'; let g = C(92, 58, 34, '#E3483A', NV, 2) + C(92, 58, 16, '#C2372B'); for (let i = 0; i < n; i++) { const a = i * 6.283 / n, u = Math.cos(a), v = Math.sin(a), X = 92 + 45 * u, Y = 58 + 45 * v; g += Ln(92 + 34 * u, 58 + 34 * v, 92 + 40 * u, 58 + 40 * v, NV, 1.5); if ((i * 5) % n >= c) g += k == 'A' ? Pa(`M${X} ${Y - 5} l5 9 h-10 Z`, '#F5B700', NV, 1) : R(X - 4, Y - 4, 8, 8, '#4A6FC9', { s: NV, w: 1 }); } g += T(272, 44, f >= 1 ? 'virou O' : 'tipo ' + k, { fs: 20, c: f >= 1 ? VD : VM }) + T(272, 64, (n - c) + ' marcas na hemácia', { fs: 11.5, c: CZ }); return { f: [360, 114, g], n: (f >= 1 ? 'Sem a marca, o anticorpo não tem o que agarrar. Ainda falta <b>testar</b> em pessoas.' : 'A enzima corta as pontinhas ' + k + ', uma a uma.') + IL };
  });
};
