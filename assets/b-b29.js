// B29 · Vertebrados
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');
const IL = ' (Valores ilustrativos.)', VE = '#8FCFA0', VF = '#2F7A4A', TE = '#A67B45', OR = '#F7821F';
const peixe = (x, y, k, c, d = 1) => `<g transform="translate(${x} ${y}) scale(${k * d} ${k})">` + Pa('M-34 0 Q-14 -20 16 -13 Q32 -7 38 0 Q32 9 16 13 Q-14 18 -34 0 Z M-33 0 L-50 -13 L-46 0 L-50 13 Z', c, NV, 1.8) + Pa('M-6 -15 q6 -13 18 -12 l-4 14', c, NV, 1.6) + C(25, -3, 2.6, NV) + Pa('M14 -8 q-5 8 0 16', 'none', NV, 1.3) + '</g>';
const tub = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">` + Pa('M-52 -3 Q-20 -19 18 -16 Q50 -12 58 0 Q46 12 14 13 Q-22 13 -52 3 L-70 -20 L-62 0 L-68 15 Z', '#8794AD', NV, 1.7) + Pa('M-6 -17 L-14 -30 L10 -17 Z M8 12 L-6 28 L22 12 Z', '#8794AD', NV, 1.6) + C(44, -5, 2.6, NV) + [24, 28, 32].map(d => Ln(d, -7, d - 2, 5, NV, 1.2)).join('') + Pa('M48 6 q-6 3 -12 2', 'none', NV, 1.3) + '</g>';
const ra = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})">` + Pa('M18 2 l9 11 h7 M-16 6 l-14 7 h20', 'none', NV, 6) + Pa('M18 2 l9 11 h7 M-16 6 l-14 7 h20', 'none', c, 3.4) + Pa('M-26 4 Q-20 -18 6 -25 Q32 -28 34 -12 Q34 4 10 8 Q-14 12 -26 4 Z', c, NV, 1.8) + El(-13, -3, 13, 9, c, NV, 1.7) + C(20, -24, 5.5, '#fff', NV, 1.4) + C(21, -24, 2.4, NV) + Pa('M34 -10 q-8 5 -16 3', 'none', NV, 1.3) + '</g>';
const tart = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})">` + El(24, 0, 7, 5.5, '#8FCFA0', NV, 1.4) + [[-10, -13, -30], [10, -13, 30], [-10, 13, 30], [10, 13, -30]].map(([a, b, r]) => `<g transform="translate(${a} ${b}) rotate(${r})">` + El(0, 0, 4.4, 9, '#8FCFA0', NV, 1.3) + '</g>').join('') + El(0, 0, 19, 14, c, NV, 1.7) + Pa('M-9 -11 L-4 0 L-9 11 M9 -11 L4 0 L9 11 M-4 0 H4', 'none', NV, 1.1) + '</g>';
const ping = (x, y, k, c = '#23365E') => `<g transform="translate(${x} ${y}) scale(${k})">` + El(0, 0, 9, 15, c, NV, 1.2) + El(0, 3, 6, 11, '#fff', 'none', 0) + C(0, -16, 6, c, NV, 1.2) + Pa('M4 -17 l7 2 l-7 2 Z', '#F5B700', NV, .9) + El(-4, -12, 2.4, 3, '#F5B700') + '</g>';
// 1
BW.idade = function (el) {
  cena(el, [{ id: 'c', r: 'comprimento', a: 80, b: 500, v: 300, st: 20, u: ' cm' }], s => {
    const i = Math.round(s.c < 400 ? 156 * Math.pow(s.c / 400, 1.5) : 156 + (s.c - 400) * 2.31), n = 2026 - i, k = .4 + s.c / 500 * .85; let g = R(8, 6, 196, 102, '#DDEBFA', { s: NV, w: 1.4, r: 5 }) + tub(110, 58, k); g += T(284, 44, '≈ ' + i + ' anos', { fs: 18, c: AZ }) + T(284, 64, 'nasceu por volta de ' + n, { fs: 10.5, c: CZ }); return { f: [360, 114, g], n: (s.c < 230 ? 'Pequeno e ainda <b>jovem</b>, mesmo com muitos anos.' : s.c < 400 ? 'Ainda pode nem ser adulto. A maturidade vem perto dos <b>156</b> anos.' : 'O maior estudado tinha 502 cm e cerca de <b>392</b> anos, com erro de 120.') + IL };
  });
};
BW.flutua = function (el) {
  cena(el, [{ id: 'g', r: 'gás na bexiga', a: 0, b: 10, v: 5, st: 1 }], s => {
    const y = 88 - s.g * 6.6; let g = R(8, 6, 196, 102, '#CFE0F7', { s: NV, w: 1.4, r: 5 }) + peixe(108, lim(y, 26, 86), 1, '#F7C948') + El(103, lim(y, 26, 86) - 3, 7 + s.g * 1.1, 2 + s.g * .55, '#fff', AZ, 1.4); g += T(284, 52, s.g < 5 ? 'afunda' : s.g > 5 ? 'sobe' : 'fica parado', { fs: 18, c: s.g == 5 ? VD : AZ }) + T(284, 70, 'sem bater a cauda', { fs: 10.5, c: CZ }); return { f: [360, 114, g], n: 'O peixe ósseo regula o gás da <b>bexiga natatória</b>. O tubarão não tem: usa fígado cheio de óleo e nadadeiras.' };
  });
};
// 2
BW.congela = function (el) {
  cena(el, [{ id: 'q', r: 'temperatura', a: -18, b: 10, v: 4, st: 1, u: ' °C' }], s => {
    const f = lim((-1 - s.q) / 6, 0, 1), c = `rgb(${Math.round(166 - 20 * f)},${Math.round(123 + 90 * f)},${Math.round(69 + 170 * f)})`; let g = Ln(8, 98, 204, 98, TE, 3) + ra(104, 82, 1.6, c); if (f > 0) for (let i = 0; i < Math.round(f * 12); i++) { const x = 24 + (i * 53) % 166, y = 18 + (i * 29) % 36; g += [0, 60, 120].map(a => Ln(x - 5 * Math.cos(a / 57.3), y - 5 * Math.sin(a / 57.3), x + 5 * Math.cos(a / 57.3), y + 5 * Math.sin(a / 57.3), AZ, 1.3)).join(''); }
    g += T(284, 30, 'gelo no corpo', { fs: 11 }) + barra(222, 38, 124, 11, f * .65, AZ) + T(284, 76, f > .3 ? 'coração parado' : 'coração batendo', { fs: 13, c: f > .3 ? VM : VD }); return { f: [360, 114, g], n: (f > .3 ? 'Dura como pedra, e viva. O <b>açúcar</b> protege as células por dentro.' : f > 0 ? 'O gelo começa pela pele. O fígado solta <b>açúcar</b> no sangue.' : 'Acordada. O corpo segue a temperatura de fora.') + IL };
  });
};
BW.girino = function (el) {
  const N = ['ovos', 'girino', 'com pernas', 'quase rã', 'adulta'], D = ['Sem casca. Fora da água, <b>secam</b>.', 'Respira por <b>brânquias</b> e raspa algas.', 'Nascem as pernas de trás. O <b>pulmão</b> se forma.', 'Nascem os braços, e a cauda é <b>reabsorvida</b>.', 'Respira por pulmão <b>e pela pele</b> úmida. Come bicho.'];
  cena(el, [{ id: 'k', r: 'etapa', a: 1, b: 5, v: 1, st: 1 }], s => {
    const k = s.k - 1; let g = k < 4 ? R(8, 26, 196, 82, '#CFE0F7', { s: 'none', r: 4 }) + Ln(8, 26, 204, 26, AZ, 1.8) : Ln(8, 100, 204, 100, TE, 3); if (k == 0) for (let i = 0; i < 12; i++) g += C(76 + (i % 4) * 19, 50 + Math.floor(i / 4) * 18, 9, '#EEF4FF', NV, 1.2) + C(76 + (i % 4) * 19, 50 + Math.floor(i / 4) * 18, 3.6, NV); if (k > 0 && k < 4) { g += Pa(`M94 68 Q${k == 3 ? 78 : 58} 54 ${k == 3 ? 68 : 40} 68 Q${k == 3 ? 78 : 58} 82 94 72 Z`, '#7D9A4A', NV, 1.6) + El(114, 68, 25, 18, '#7D9A4A', NV, 1.8) + C(128, 62, 3.6, '#fff', NV, 1.2) + C(129, 62, 1.7, NV); if (k > 1) g += Pa('M96 80 l-12 12 l12 6 M104 84 l-6 14 l12 2', 'none', NV, 3); if (k > 2) g += Pa('M126 82 l8 12 l8 -2 M118 84 l4 14', 'none', NV, 3); } if (k == 4) g += ra(108, 84, 1.5, '#7D9A4A'); g += T(284, 50, N[k], { fs: 18, c: AZ }) + T(284, 70, 'etapa ' + s.k + ' de 5', { fs: 11, c: CZ }); return { f: [360, 114, g], n: D[k] };
  });
};
// 3
BW.ninho = function (el) {
  cena(el, [{ id: 'q', r: 'areia', a: 25, b: 34, v: 29, st: .5, u: ' °C' }], s => {
    const f = 1 / (1 + Math.exp(-(s.q - 29.3) * 1.9)), n = Math.round(f * 20); let g = R(8, 6, 196, 102, '#F0DDAE', { s: NV, w: 1.4, r: 5 }); for (let i = 0; i < 20; i++) g += tart(30 + (i % 5) * 37, 21 + Math.floor(i / 5) * 25, .56, (i * 7) % 20 < n ? '#E58AB0' : '#4A6FC9'); g += T(284, 40, Math.round(f * 100) + '%', { fs: 24, c: '#B8447C' }) + T(284, 58, 'fêmeas (rosa)', { fs: 11, c: CZ }) + T(284, 82, 'machos em azul', { fs: 11, c: AZ }); return { f: [360, 114, g], n: (s.q > 31 ? 'Areia quente: quase só <b>fêmeas</b>. Quem vai ser pai?' : s.q < 27.5 ? 'Areia fresca: quase só <b>machos</b>.' : 'Perto dos 29 °C, nascem dos dois.') + IL };
  });
};
BW.ovo = function (el) {
  const N = ['casca', 'âmnio', 'gema', 'alantoide'], D = ['Segura a água e deixa passar <b>gases</b>.', 'Uma <b>bolsa de água</b>: o lago particular do filhote.', 'A <b>comida</b> da viagem.', 'Guarda o <b>lixo</b> e ajuda a respirar.'];
  cena(el, [{ id: 'k', r: 'Parte', op: N }], s => {
    const k = s.k, o = i => i == k ? 1 : .3; let g = El(106, 57, 78, 48, '#FFF8E6', k == 0 ? VM : NV, k == 0 ? 5 : 1.8) + `<g opacity="${o(2)}">` + C(142, 66, 25, '#F7C948', NV, 1.7) + '</g>' + `<g opacity="${o(3)}">` + El(56, 70, 17, 19, '#C9B6E4', NV, 1.6) + '</g>' + `<g opacity="${o(1)}">` + El(88, 45, 35, 25, '#A9C4F2', NV, 1.7) + '</g>' + Pa('M70 48 Q74 30 92 34 Q98 26 107 32 Q111 40 101 43 Q104 58 86 59 Q72 60 70 48 Z', '#8FCFA0', NV, 1.5) + C(101, 35, 1.9, NV) + Ln(84, 58, 124, 66, NV, 1.5); g += T(284, 52, N[k], { fs: 18, c: AZ }); return { f: [360, 114, g], n: D[k] };
  });
};
// 4
BW.viagem = function (el) {
  cena(el, [{ id: 'd', r: 'dias de voo', a: 0, b: 11, v: 3, st: 1 }], s => {
    const f = s.d / 11, x = 178 - f * 128 + 26 * Math.sin(f * 3.1), y = 16 + f * 82; let g = R(8, 6, 196, 102, '#CFE0F7', { s: NV, w: 1.4, r: 5 }) + Pa('M150 7 H203 V24 Q186 30 174 20 Q160 20 150 7 Z', '#8FCFA0', NV, 1.4) + Pa('M9 70 Q34 62 46 78 Q50 92 34 96 Q18 94 9 96 Z', '#F0C987', NV, 1.4) + El(52, 102, 7, 4.4, '#F0C987', NV, 1.2); let p = 'M178 16'; for (let i = 1; i <= 22; i++) { const q = i / 22; p += ` L${(178 - q * 128 + 26 * Math.sin(q * 3.1)).toFixed(1)} ${(16 + q * 82).toFixed(1)}`; } g += Pa(p, 'none', '#fff', 2) + Pa(`M${x - 12} ${y - 7} Q${x - 5} ${y - 8} ${x} ${y} Q${x + 5} ${y - 8} ${x + 12} ${y - 7}`, 'none', VM, 3); g += T(154, 36, 'Alasca', { fs: 9.5 }) + T(92, 104, 'Tasmânia', { fs: 9.5 }) + T(284, 46, fmt(Math.round(f * 13560 / 10) * 10) + ' km', { fs: 19, c: AZ }) + T(284, 66, s.d == 11 ? 'chegou!' : 'sem pousar', { fs: 11.5, c: s.d == 11 ? VD : CZ }); return { f: [360, 114, g], n: 'Um filhote de <b>quatro meses</b> voou 11 dias sem parar. São mais de 1 200 km por dia.' };
  });
};
BW.bico = function (el) {
  const N = ['gavião', 'beija-flor', 'pato', 'papagaio'], D = ['Gancho para <b>rasgar</b> carne.', 'Tubo fino para buscar <b>néctar</b>.', 'Achatado, <b>peneira</b> a água.', 'Quebra-nozes: abre <b>sementes</b> duras.'], K = ['#A67B45', '#2F9E6E', '#C98B4A', '#3FA04A'];
  cena(el, [{ id: 'k', r: 'Ave', op: N }], s => {
    const k = s.k; let g = C(76, 58, 32, K[k], NV, 2); if (k == 0) g += Pa('M103 42 Q136 42 138 68 Q132 78 128 66 Q116 66 105 72 Z', '#F5B700', NV, 1.8); if (k == 1) g += Pa('M106 54 L190 60 L106 62 Z', NV, NV, 1.4); if (k == 2) g += Pa('M103 48 Q130 58 160 58 Q170 64 158 69 Q130 72 103 72 Z', '#F5B700', NV, 1.8) + Ln(110, 63, 160, 63, NV, 1.3); if (k == 3) g += Pa('M100 36 Q140 34 136 78 Q126 72 122 64 Q112 60 106 62 Z', '#5B5F6B', NV, 1.8) + Pa('M106 64 Q118 64 122 74 Q114 84 102 76 Z', '#5B5F6B', NV, 1.8); g += C(86, 48, 5, '#fff', NV, 1.5) + C(87, 48, 2.3, NV) + T(284, 60, N[k], { fs: 18, c: AZ }); return { f: [360, 114, g], n: D[k] };
  });
};
// 5
BW.canto = function (el) {
  cena(el, [{ id: 'n', r: 'navios por perto', a: 0, b: 10, v: 2, st: 1 }], s => {
    const d = Math.round(100 / (1 + s.n * .55)); let g = R(8, 6, 196, 102, '#BCD3F2', { s: NV, w: 1.4, r: 5 }); g += Pa('M22 66 Q30 44 62 46 Q92 48 102 64 L116 54 L114 68 L118 80 L102 72 Q80 84 48 82 Q24 80 22 66 Z', '#3B4C7A', NV, 1.7) + Pa('M26 72 Q48 84 76 78', 'none', '#fff', 2) + C(40, 62, 2.4, '#fff'); const m = Math.max(1, Math.round(d / 14)); for (let i = 0; i < m; i++) g += Pa(`M${126 + i * 9} ${66 - 8 - i * 3} q7 ${8 + i * 3} 0 ${16 + i * 6}`, 'none', VM, 2.2); for (let i = 0; i < Math.min(s.n, 10); i++) g += Pa(`M${18 + (i % 10) * 18.5} 16 h13 l-3 6 h-7 Z`, CZ, NV, .8); g += T(284, 30, 'alcance do canto', { fs: 11 }) + barra(222, 38, 124, 12, d / 100, AZ) + T(284, 76, d + '% do silêncio', { fs: 12, c: CZ }); return { f: [360, 114, g], n: (s.n ? 'O motor <b>cobre</b> o canto. A outra baleia deixa de ouvir.' : 'Mar calado: o canto vai longe.') + IL };
  });
};
BW.mamas = function (el) {
  const N = ['ornitorrinco', 'gambá', 'capivara'], G = ['monotremado', 'marsupial', 'placentário'], D = ['Põe <b>ovo</b>, e o leite escorre pela pele: não tem mamilo.', 'Nasce miúdo e termina de crescer no <b>marsúpio</b>, a bolsa.', 'Cresce no útero, ligado pela <b>placenta</b>. É o caso da maioria.'];
  cena(el, [{ id: 'k', r: 'Mamífero', op: N }], s => {
    const k = s.k; let g = Ln(8, 100, 204, 100, TE, 3); if (k == 0) g += Pa('M48 88 L20 82 Q12 94 24 98 H52', '#8A6A5A', NV, 1.7) + El(92, 84, 48, 17, '#8A6A5A', NV, 1.9) + Pa('M136 76 Q164 74 172 82 Q166 92 136 90 Z', '#5B5F6B', NV, 1.7) + C(132, 76, 2.5, NV) + El(182, 93, 8, 6, '#FFF8E6', NV, 1.4); if (k == 1) g += Pa('M54 84 Q20 86 22 62 Q26 52 34 60', 'none', NV, 3.4) + El(94, 78, 42, 20, '#B9BECB', NV, 1.9) + Pa('M130 62 L172 80 L132 90 Z', '#fff', NV, 1.8) + C(134, 60, 6, NV) + C(147, 74, 2.5, NV) + C(172, 80, 3, '#E58AB0', NV, 1) + Pa('M74 90 q14 12 30 0', '#E8CFC0', NV, 1.6) + C(88, 92, 3.4, '#E58AB0', NV, 1) + Pa('M66 96 v4 M118 96 v4', 'none', NV, 4); if (k == 2) g += Pa('M36 90 Q30 46 82 46 Q118 46 132 40 L166 42 Q178 48 174 64 L146 70 Q136 92 120 90 Z', '#A67B45', NV, 1.9) + C(150, 50, 2.6, NV) + Pa('M134 40 q0 -9 8 -8 l2 8', '#A67B45', NV, 1.6) + Pa('M52 88 v11 M74 90 v9 M112 90 v9', 'none', NV, 5) + C(84, 70, 11, '#F2B8AE', NV, 1.5) + Pa('M80 68 q6 -5 8 3 q-3 6 -8 1', '#E58AB0', NV, 1); g += T(284, 50, N[k], { fs: 16, c: AZ }) + T(284, 70, G[k], { fs: 12, c: CZ }); return { f: [360, 114, g], n: D[k] };
  });
};
// 6
BW.roda = function (el) {
  cena(el, [{ id: 'n', r: 'pinguins na roda', a: 1, b: 37, v: 7, st: 1 }], s => {
    const P = []; for (let r = 0; r < 4; r++) { const m = r ? r * 6 : 1; for (let i = 0; i < m; i++) P.push([106 + r * 21 * Math.cos(i / m * 6.283 + r * .3), 58 + r * 13.5 * Math.sin(i / m * 6.283 + r * .3), r]); } const Q = P.slice(0, s.n).sort((a, b) => a[1] - b[1]), e = 30 + 70 / Math.sqrt(s.n); let g = R(8, 6, 196, 102, '#EEF4FF', { s: NV, w: 1.4, r: 5 }); for (const [x, y, r] of Q) g += ping(x, y + 4, .58, r == 0 && s.n > 6 ? '#D7263D' : '#23365E'); g += T(284, 32, 'calor perdido por ave', { fs: 11 }) + barra(222, 40, 124, 12, e / 100, OR) + T(284, 78, Math.round(e) + '%', { fs: 17, c: OR }); return { f: [360, 114, g], n: (s.n < 7 ? 'Sozinho, o vento leva o calor por <b>todos</b> os lados.' : 'No meio faz calor. Todos se <b>revezam</b>, passinho a passinho.') + IL };
  });
};
BW.termo = function (el) {
  cena(el, [{ id: 'k', r: 'Animal', op: ['lagarto', 'rato'] }, { id: 'q', r: 'temperatura do ar', a: 0, b: 40, v: 20, st: 1, u: ' °C' }], s => {
    const c = s.k ? 37 : s.q, e = s.k ? .25 + Math.abs(30 - s.q) / 30 * .75 : .03 + s.q / 40 * .13; let g = Ln(8, 100, 204, 100, TE, 3); const cor = `rgb(${Math.round(90 + c * 3.8)},${Math.round(150 - c * 1.3)},${Math.round(200 - c * 3.4)})`; if (s.k) g += Pa('M58 88 Q22 92 18 70', 'none', NV, 3) + Pa('M54 94 Q48 60 92 58 Q124 58 150 86 Q152 94 144 95 Z', cor, NV, 1.9) + C(116, 58, 9, cor, NV, 1.7) + C(132, 74, 2.6, NV) + Ln(150, 88, 164, 84, NV, 1) + Ln(150, 90, 164, 92, NV, 1) + Pa('M72 95 v5 M124 95 v5', 'none', NV, 4); else g += Pa('M66 86 Q34 84 18 98 Q40 74 70 74 H124 Q142 64 160 72 Q172 80 156 86 Q138 90 124 87 Z', cor, NV, 1.9) + C(150, 74, 2.4, NV) + Pa('M80 86 l-8 13 M116 87 l8 12 M90 86 l2 13 M126 86 l12 12', 'none', NV, 3); g += T(284, 26, 'corpo: ' + c + ' °C', { fs: 15, c: VM }) + T(284, 56, 'energia gasta', { fs: 11 }) + barra(222, 64, 124, 12, e, OR); return { f: [360, 114, g], n: (s.k ? '<b>Endotermo</b>: faz calor por dentro. Vive no frio, mas come muito.' : '<b>Ectotermo</b>: usa o calor de fora. Come pouco, mas no frio fica lento.') + IL };
  });
};
// 7
BW.arvore = function (el) {
  const N = ['tubarão', 'sardinha', 'sapo', 'lagarto', 'galinha', 'gato'], M = [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3], [0, 1, 2, 3, 4], [0, 1, 2, 3, 5]], L = ['mandíbula', 'osso', '4 membros', 'âmnio', 'penas', 'pelos e leite'];
  cena(el, [{ id: 'k', r: 'Animal', op: N }], s => {
    const m = M[s.k]; let g = ''; L.forEach((t, i) => { const x = 62 + (i % 3) * 118, y = 30 + Math.floor(i / 3) * 50, on = m.includes(i); g += R(x - 54, y - 16, 108, 32, on ? '#DFF3E4' : '#F1F2F6', { s: on ? VD : CZ, w: on ? 2.2 : 1.1, r: 8 }) + T(x, y + 4, (on ? '✓ ' : '') + t, { fs: 11.5, c: on ? VD : CZ }); }); return { f: [360, 114, g], n: ['O mais <b>antigo</b> dos seis galhos.', 'Esqueleto de osso, como o seu.', 'Quatro membros: chegou à <b>terra</b>.', 'Ovo com âmnio: ficou <b>livre</b> da água.', 'Divide mais traços com o <b>lagarto</b> que com o gato.', 'Do nosso galho.'][s.k] };
  });
};
BW.fossil = function (el) {
  const T0 = ['penas', 'dentes', 'cauda de osso', 'garras na asa'], V = [1, 0, 0, 0];
  cena(el, [{ id: 'k', r: 'Traço', op: T0 }], s => {
    const k = s.k, h = i => i == k ? VM : NV, w = i => i == k ? 3.4 : 1.8; let g = R(8, 6, 196, 102, '#EAD9B0', { s: NV, w: 1.4, r: 5 }); g += Pa('M104 60 Q70 70 28 98', 'none', h(2), w(2) + 1) + [0, 1, 2, 3, 4].map(i => Ln(90 - i * 13, 65 + i * 6, 84 - i * 13, 78 + i * 6, h(0), i && k == 0 ? 2.6 : 1.3)).join(''); g += Pa('M108 54 Q118 24 158 16 M108 58 Q80 34 50 24', 'none', NV, 3); for (let i = 0; i < 8; i++) g += Ln(116 + i * 5, 40 - i * 3, 124 + i * 7, 58 - i * 2, h(0), k == 0 ? 2.4 : 1.2) + Ln(94 - i * 5.4, 45 - i * 2.8, 84 - i * 6, 62 - i * 3, h(0), k == 0 ? 2.4 : 1.2); g += Pa('M158 16 l8 -4 M158 16 l9 3 M50 24 l-8 -3 M50 24 l-7 5', 'none', h(3), w(3)); g += El(110, 62, 11, 15, '#C9A66B', NV, 1.8) + Pa('M116 52 Q132 48 134 66', 'none', NV, 3) + Pa('M128 66 Q136 60 146 66 L166 74 L142 78 Q130 78 128 66 Z', '#C9A66B', NV, 1.7) + C(139, 69, 2, NV) + [148, 153, 158].map(x => Pa(`M${x} 76 l1.5 4 l1.5 -4`, k == 1 ? VM : '#fff', h(1), k == 1 ? 2 : .8)).join('') + Pa('M106 76 l-6 22 l-9 3 M114 76 l5 22 l9 3', 'none', NV, 2.4); g += T(284, 48, T0[k], { fs: 15, c: VM }) + T(284, 68, V[k] ? 'de ave' : 'de réptil', { fs: 13, c: V[k] ? AZ : VD }); return { f: [360, 114, g], n: 'Um corpo só, com traços dos dois grupos. É o que se espera de um parente da <b>transição</b>.' };
  });
};
// 8
BW.pressao = function (el) {
  cena(el, [{ id: 'q', r: 'Remédio', op: ['sem', 'com captopril'] }, { id: 'a', r: 'sinal de aperto', a: 0, b: 10, v: 7, st: 1 }], s => {
    const e = s.a / 10 * (s.q ? .25 : 1), r = 34 - e * 18, p = Math.round(115 + e * 60); let g = R(8, 56 - r - 7, 196, 7, '#E3483A', { s: NV, w: 1.2 }) + R(8, 56 + r, 196, 7, '#E3483A', { s: NV, w: 1.2 }) + R(8, 56 - r, 196, r * 2, '#FBE3E0', { s: 'none' }); for (let i = 0; i < 14; i++) g += El(20 + (i * 41) % 180, 56 + ((i * 23) % 21 - 10) / 10 * (r - 8), 6.4, 4, VM, NV, .9); g += T(284, 48, p + '', { fs: 26, c: p > 139 ? VM : VD }) + T(284, 66, 'pressão máxima (mmHg)', { fs: 10.5, c: CZ }); return { f: [360, 114, g], n: (s.q ? 'O remédio trava a <b>enzima</b> que fabrica o sinal de aperto. O vaso relaxa.' : 'O sinal faz o vaso <b>apertar</b>. A pressão sobe.') + IL };
  });
};
