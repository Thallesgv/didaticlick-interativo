// B26 · Grupos de Plantas
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');
const IL = ' (Valores ilustrativos.)';
const VE = '#8FCFA0', VF = '#2F7A4A', TE = '#A67B45';
const solo = y => R(0, y, 360, 112 - y, '#F0E3CF', { s: 'none' }) + Ln(4, y, 356, y, TE, 2.4);
const folha = (x, y, a, k, c) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">` + Pa('M0 0 Q9 -10 0 -24 Q-9 -10 0 0', c || VE, NV, 1.2) + '</g>';
// 1 · quem tem o quê
BW.quatro = function (el) {
  const N = ['musgo', 'samambaia', 'araucária', 'mangueira'], V = [[0, 0, 0, 0], [1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 1]], L = ['vasos', 'semente', 'flor', 'fruto'];
  const D = ['Sem vasos: fica <b>baixinho</b>. Precisa de água para se reproduzir.', 'Ganhou <b>vasos</b> e altura. Ainda precisa de água para se reproduzir.', 'Ganhou a <b>semente</b>, mas ela fica nua, sem fruto. O pólen dispensa a água.', 'Ganhou <b>flor e fruto</b>. É o grupo com mais espécies hoje.'];
  cena(el, [{ id: 'k', r: 'Planta', op: N }], s => {
    let g = solo(96);
    if (s.k == 0) for (let i = 0; i < 9; i++) { g += Ln(50 + i * 10, 96, 50 + i * 10, 84, VF, 2.2) + folha(50 + i * 10, 92, -35, .5) + folha(50 + i * 10, 92, 35, .5); if (i % 3 == 1) g += Ln(50 + i * 10, 84, 50 + i * 10, 70, TE, 1.6) + El(50 + i * 10, 68, 3, 5, TE, NV, 1); }
    if (s.k == 1) for (const a of [-60, -30, 0, 30, 60]) { g += `<g transform="translate(90 96) rotate(${a})">` + Ln(0, 0, 0, -70, VF, 2.2); for (let i = 1; i < 8; i++) g += folha(0, -i * 8.5, -70, .75 - i * .05) + folha(0, -i * 8.5, 70, .75 - i * .05); g += '</g>'; }
    if (s.k == 2) { g += R(87, 26, 6, 70, TE, { s: NV, w: 1.3, r: 1 }); for (const [y, w] of [[52, 40], [42, 34], [32, 25]]) for (const d of [-1, 1]) g += Pa(`M90 ${y} Q${90 + d * w * .7} ${y + 2} ${90 + d * w} ${y - 9}`, 'none', TE, 2) + El(90 + d * w, y - 11, 9, 5, VF, NV, 1.1) + El(90 + d * w * .5, y - 4, 7, 4, VF, NV, 1); g += El(90, 25, 10, 5.5, VF, NV, 1.1); }
    if (s.k == 3) { g += R(85, 58, 10, 38, TE, { s: NV, w: 1.4, r: 1 }) + C(90, 38, 32, VE, NV, 1.8); for (const [x, y] of [[74, 34], [100, 28], [106, 48], [84, 54]]) g += El(x, y, 5, 7, '#F7C948', NV, 1.1); }
    L.forEach((t, i) => { const o = V[s.k][i]; g += C(212, 24 + i * 21, 8, o ? VD : '#E6E9F2', o ? NV : '#B9C1D6', 1.3) + (o ? Pa(`M208 ${24 + i * 21} l3 4 l6 -8`, 'none', '#fff', 2) : '') + T(228, 28 + i * 21, t, { a: 'start', fs: 12, c: o ? NV : '#9AA5C0' }); });
    return { f: [360, 112, g], n: D[s.k] };
  });
};
// 1 · alternância
BW.vaivem = function (el) {
  const N = ['planta que faz esporos', 'esporo', 'planta que faz gametas', 'gametas', 'embrião'], P = ['2n', 'n', 'n', 'n', '2n'];
  const D = ['Tem cromossomos em <b>pares</b> (2n). É a samambaia que você conhece.', 'Nasce por <b>meiose</b>: metade dos cromossomos (n). O vento leva.', 'O esporo cresce e vira um <b>coraçãozinho</b> verde, do tamanho de uma unha.', 'O gameta masculino <b>nada</b> até o feminino. Sem água, nada feito.', 'Os dois se juntam: volta a ser <b>2n</b> e cresce a samambaia.'];
  cena(el, [{ id: 'k', r: 'etapa', a: 1, b: 5, v: 1, st: 1 }], s => {
    const k = s.k - 1; let g = '';
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 1.2566, x = 78 + 42 * Math.cos(a), y = 58 + 42 * Math.sin(a); g += C(x, y, i == k ? 13 : 9, i == k ? LJ : (P[i] == '2n' ? VE : '#CFE0F7'), NV, 1.5) + T(x, y + 3.5, P[i], { fs: 10, c: i == k ? '#fff' : NV }); }
    g += T(245, 48, N[k], { fs: 13, c: AZ }) + T(245, 70, P[k] == '2n' ? 'cromossomos em pares' : 'metade dos cromossomos', { fs: 11, c: CZ }); return { f: [360, 116, g], n: D[k] };
  });
};
// 2 · musgo
BW.esponja = function (el) {
  cena(el, [{ id: 'q', r: 'Tempo', op: ['chuva', 'seca'] }, { id: 'd', r: 'dias', a: 0, b: 30, v: 4, st: 1 }], s => {
    const v = s.q ? 20 * Math.exp(-s.d / 5) : 20 * (1 - Math.exp(-(s.d + .4) / 1.2)), w = v / 20; let g = solo(96);
    for (let i = 0; i < 14; i++) { const x = 22 + i * 12, h = 14 + 14 * w; g += Ln(x, 96, x, 96 - h, w > .3 ? VF : TE, 2.4); for (let j = 0; j < 3; j++) g += folha(x, 94 - j * h / 3.4, -20 - 40 * w, .5, w > .3 ? VE : '#D8C79A') + folha(x, 94 - j * h / 3.4, 20 + 40 * w, .5, w > .3 ? VE : '#D8C79A'); }
    if (!s.q) for (let i = 0; i < 12; i++) g += Ln(20 + i * 15, 12 + (i * 13) % 34, 17 + i * 15, 22 + (i * 13) % 34, AZ, 1.8); else g += C(100, 28, 13, '#F7C948', NV, 1.5);
    g += T(278, 40, fmt(Math.round(v * 10) / 10) + ' g', { fs: 20, c: AZ }) + T(278, 58, 'de água por grama seco', { fs: 10, c: CZ }) + barra(220, 64, 116, 10, w, AZ) + T(278, 90, w > .3 ? 'verde e ativo' : 'dormindo, vivo', { fs: 12, c: w > .3 ? VD : LJ }); return { f: [360, 112, g], n: (w > .3 ? 'Sem raiz nem vaso, ele bebe pelo <b>corpo todo</b>.' : 'Encolhido e pardo, ele <b>não morreu</b>: espera a chuva.') + IL };
  });
};
BW.gelo = function (el) {
  cena(el, [{ id: 'p', r: 'fundo da amostra', a: 0, b: 110, v: 30, st: 5, u: ' cm' }, { id: 'e', r: 'semanas na estufa', a: 0, b: 8, v: 0, st: 1 }], s => {
    const idade = Math.round(s.p / 110 * 1530 / 10) * 10; let g = R(40, 8, 44, 98, '#D9ECF7', { s: NV, w: 1.6, r: 3 }); for (let i = 0; i < 40; i++) g += Pa(`M${44 + acaso(i) * 34} ${12 + acaso(i + 60) * 88} q3 -4 6 0`, 'none', i < 7 ? VF : '#8C7A55', 1.6); const y = 10 + s.p / 110 * 88; g += Ln(30, y, 94, y, VM, 2.6) + T(26, y + 4, '▸', { fs: 11, c: VM, a: 'end' });
    g += El(178, 78, 44, 13, '#EEF4FF', NV, 1.7) + El(178, 74, 36, 8, '#A08C62', NV, 1); const n = s.e < 3 ? 0 : (s.e - 2) * 3; for (let i = 0; i < n; i++) { const x = 150 + (i * 17) % 57; g += Ln(x, 74 + (i % 3) * 2, x, 62 + (i % 3) * 2, VF, 2) + folha(x, 68 + (i % 3) * 2, -35, .4) + folha(x, 68 + (i % 3) * 2, 35, .4); }
    g += T(290, 38, s.p ? fmt(idade) + ' anos' : 'de hoje', { fs: 16, c: AZ }) + T(290, 55, 'idade do musgo', { fs: 10, c: CZ }) + T(290, 86, n ? 'brotou!' : 'nada ainda', { fs: 13, c: n ? VD : CZ }); return { f: [360, 114, g], n: 'Quanto mais fundo, mais <b>velho</b>. O musgo do fundo brotou sem ninguém plantar nada.' + IL };
  });
};
// 3 · samambaia
BW.garrafa = function (el) {
  cena(el, [{ id: 'q', r: 'Vidro', op: ['fechado', 'aberto'] }, { id: 'd', r: 'dias', a: 0, b: 60, v: 10, st: 2 }], s => {
    const a = s.q ? Math.max(0, 1 - s.d / 24) : 1, v = a > .12; let g = Pa('M58 106 V44 Q58 32 74 28 V14 H106 V28 Q122 32 122 44 V106 Z', '#EEF7FF', NV, 1.8) + R(59, 86, 62, 19, '#8C6A3F', { s: 'none', r: 1 }); if (!s.q) g += R(72, 7, 36, 8, TE, { s: NV, w: 1.3, r: 2 });
    for (const r of [-42, -14, 14, 42]) { const rr = v ? r : r * 1.9; g += `<g transform="translate(90 87) rotate(${rr})">` + Ln(0, 0, 0, -36, v ? VF : TE, 2); for (let i = 1; i < 5; i++) g += folha(0, -i * 8, -65, .45, v ? VE : '#D8C79A') + folha(0, -i * 8, 65, .45, v ? VE : '#D8C79A'); g += '</g>'; }
    if (!s.q) for (let i = 0; i < 8; i++) g += C(64 + (i * 23) % 54, 38 + (i * 11) % 40, 1.9, AZ, 'none', 0); else if (v) for (const x of [80, 90, 100]) g += Pa(`M${x} 10 q3 -4 0 -7`, 'none', AZ, 1.6);
    g += T(250, 40, 'água na terra', { fs: 11 }) + barra(185, 50, 130, 11, a, AZ) + T(250, 88, v ? 'viva' : 'murchou', { fs: 14, c: v ? VD : VM }); return { f: [360, 114, g], n: (s.q ? 'O vapor <b>vai embora</b>, e a terra seca.' : 'A água evapora, bate no vidro e <b>volta</b>. Uma chuva particular.') + IL };
  });
};
BW.altura = function (el) {
  cena(el, [{ id: 'q', r: 'Por dentro', op: ['sem vasos', 'com vasos'] }, { id: 'h', r: 'altura', a: 1, b: 100, v: 20, st: 1, u: ' cm' }], s => {
    const m = s.q ? 1 : Math.min(1, 8 / s.h), H = 12 + s.h * .78; let g = solo(100) + R(84, 100 - H, 13, H, '#E8F5EA', { s: NV, w: 1.5, r: 3 }) + R(86, 100 - H * m + 1, 9, Math.max(1, H * m - 2), AZ, { s: 'none', r: 2 }); if (s.q) g += Ln(90.5, 100 - H, 90.5, 100, NV, 1.2); for (const a of [-60, 0, 60]) g += folha(90, 101 - H, a, .75, m > .95 ? VE : '#D8C79A');
    g += T(250, 44, m > .95 ? 'chega ao topo' : 'não chega', { fs: 16, c: m > .95 ? VD : VM }) + T(250, 64, 'água que sobe', { fs: 11, c: CZ }) + barra(185, 74, 130, 11, m, AZ); return { f: [360, 114, g], n: (s.q ? 'Um <b>encanamento</b> leva água da raiz à folha.' : 'Passando de célula em célula, a água anda <b>pouco</b>. Por isso musgo é baixinho.') + IL };
  });
};
// 4 · gimnospermas
BW.canion = function (el) {
  const N = ['folha', 'pinha', 'fóssil'], D = ['Folhas de conífera, mas em fileiras estranhas. Pista: é parente da <b>araucária</b>.', 'A pinha não cabe em nenhum gênero conhecido. É preciso <b>criar um novo</b>.', 'Uma folha quase igual, em pedra do tempo dos <b>dinossauros</b>.'];
  cena(el, [{ id: 'k', r: 'Pista', op: N }], s => {
    let g = Pa('M8 14 H60 L74 106 H8 Z', '#E2B98C', NV, 1.7) + Pa('M196 14 H146 L132 106 H196 Z', '#E2B98C', NV, 1.7) + Pa('M16 40 H62 M16 68 H67 M190 34 H144 M190 62 H140', 'none', '#B98A5A', 1.4);
    for (const x of [88, 103, 118]) g += Ln(x, 106, x, 36 + (x % 7) * 3, TE, 3) + Pa(`M${x} ${32 + (x % 7) * 3} L${x - 8} 84 H${x + 8} Z`, VF, NV, 1.2);
    if (s.k == 0) { g += Ln(230, 96, 320, 26, TE, 2.4); for (let i = 0; i < 9; i++) g += folha(236 + i * 9.4, 91 - i * 7.3, -10, .8, VE) + folha(236 + i * 9.4, 91 - i * 7.3, 118, .8, VE); }
    if (s.k == 1) { g += C(276, 58, 32, '#A6C48A', NV, 1.8); for (let i = 0; i < 28; i++) { const a = i * 2.4, r = 5.6 * Math.sqrt(i); g += Pa(`M${276 + r * Math.cos(a)} ${58 + r * Math.sin(a)} l${5 * Math.cos(a)} ${5 * Math.sin(a)}`, 'none', NV, 1.7); } }
    if (s.k == 2) { g += Pa('M226 40 L262 20 L324 32 L330 82 L286 100 L234 88 Z', '#C9BFB0', NV, 1.8) + Ln(248, 84, 306, 40, '#6B5B45', 2); for (let i = 0; i < 7; i++) g += folha(252 + i * 8, 81 - i * 6, -10, .62, '#A08C72') + folha(252 + i * 8, 81 - i * 6, 118, .62, '#A08C72'); }
    return { f: [360, 114, g], n: D[s.k] };
  });
};
BW.gralha = function (el) {
  cena(el, [{ id: 'q', r: 'Colheita', op: ['deixa um pouco', 'leva tudo'] }, { id: 'a', r: 'anos', a: 0, b: 100, v: 20, st: 5 }], s => {
    const n = Math.round(s.q ? 12 * Math.exp(-s.a / 60) : Math.min(40, 12 * Math.exp(s.a / 75))); let g = solo(100); for (let i = 0; i < n; i++) { const x = 16 + (i * 37) % 196, y = 98 - (i % 4) * 5; g += Ln(x, y, x, y - 28, TE, 2.4) + Pa(`M${x - 12} ${y - 34} Q${x} ${y - 20} ${x + 12} ${y - 34} M${x - 8} ${y - 27} Q${x} ${y - 16} ${x + 8} ${y - 27}`, 'none', VF, 3); }
    g += T(288, 50, n + '', { fs: 26, c: s.q ? VM : VD }) + T(288, 68, 'araucárias', { fs: 11, c: CZ }); return { f: [360, 114, g], n: (s.q ? 'Sem pinhão no chão, <b>não nasce</b> árvore nova.' : 'Bichos enterram pinhões e <b>esquecem</b> alguns. Esses brotam.') + IL };
  });
};
// 5 · flor
BW.baunilha = function (el) {
  const N = ['flor fechada', 'rasgar', 'levantar', 'apertar', 'a vagem'], D = ['A flor abre por <b>poucas horas</b>. No México, abelhas ajudam. Longe dali, nada.', 'Com um palitinho, abre-se a flor de lado.', 'Uma <b>aba</b> separa a parte masculina da feminina. O palito a levanta.', 'O polegar encosta o <b>pólen</b> no lugar certo. Pronto!', 'A flor cai, e cresce a vagem. Dentro, milhares de sementinhas.'];
  cena(el, [{ id: 'k', r: 'passo', a: 1, b: 5, v: 1, st: 1 }], s => {
    const k = s.k - 1; let g = Ln(100, 112, 100, 92, VF, 5);
    if (k < 4) { for (const a of [-75, -40, 40, 75]) g += `<g transform="translate(100 84) rotate(${a})">` + El(0, -36, 9, 30, '#F3F3C4', NV, 1.6) + '</g>'; g += Pa(k ? 'M82 84 Q74 40 88 22 L98 60 L100 88 Z' : 'M82 84 Q74 40 100 20 Q126 40 118 84 Z', '#FBE9A6', NV, 1.7) + (k ? Pa('M118 84 Q130 44 122 24 L106 60 L100 88 Z', '#FBE9A6', NV, 1.7) + R(97, 42, 6, 44, '#fff', { s: NV, w: 1.3, r: 3 }) + C(100, k == 3 ? 56 : 44, 5, '#F7C948', NV, 1.3) + C(100, 64, 4.4, VM, NV, 1.2) : ''); if (k == 1) g += Ln(146, 20, 108, 52, TE, 3.4); if (k == 1) g += R(92, 51, 16, 5, LJ, { s: NV, w: 1, r: 2 }); if (k == 2) g += Ln(146, 36, 104, 54, TE, 3.4) + `<g transform="rotate(-58 104 53)">` + R(104, 50, 16, 5, LJ, { s: NV, w: 1, r: 2 }) + '</g>'; if (k == 3) g += El(134, 56, 24, 9, '#F0C7AE', NV, 1.6); }
    else for (const x of [84, 100, 116]) g += Pa(`M100 92 Q${x} 80 ${x} 24 q5 -4 8 0 Q${x + 9} 82 100 92 Z`, '#7FA65A', NV, 1.6);
    g += T(262, 52, N[k], { fs: 17, c: AZ }) + T(262, 72, 'passo ' + s.k + ' de 5', { fs: 11, c: CZ }); return { f: [360, 114, g], n: D[k] };
  });
};
BW.visita = function (el) {
  const N = ['abelha', 'beija-flor', 'morcego', 'vento'], F = [['amarela ou azul', 'de dia', 'néctar e pólen'], ['vermelha, em tubo', 'de dia', 'muito néctar'], ['clara e grande', 'à noite', 'cheiro forte'], ['miúda, sem cor', 'dia e noite', 'nada: solta muito pólen']], K = ['#F7C948', '#E3483A', '#F6F1DC', '#B9C98A'];
  cena(el, [{ id: 'k', r: 'Quem visita?', op: N }], s => {
    const k = s.k; let g = Ln(80, 110, 80, 62, VF, 3);
    if (k == 0) { for (let i = 0; i < 7; i++) g += `<g transform="translate(80 54) rotate(${i * 51.4})">` + El(0, -18, 8, 13, K[0], NV, 1.4) + '</g>'; g += C(80, 54, 8, '#C98B2E', NV, 1.4); }
    if (k == 1) g += Pa('M76 64 L58 26 Q80 14 102 26 L84 64 Z', K[1], NV, 1.6) + Ln(80, 24, 80, 12, NV, 1.6) + C(80, 11, 3, '#F7C948', NV, 1);
    if (k == 2) g += Pa('M72 64 Q44 40 46 22 Q62 30 68 20 Q80 28 92 20 Q98 30 114 22 Q116 40 88 64 Z', K[2], NV, 1.7) + Pa('M80 60 V18 M74 58 L68 24 M86 58 L92 24', 'none', '#C9A94A', 1.6);
    if (k == 3) { for (let i = 0; i < 9; i++) g += El(80 + (i % 2 ? 6 : -6), 60 - i * 5, 5, 3.4, K[3], NV, 1); for (let i = 0; i < 22; i++) g += C(98 + acaso(i) * 80, 16 + acaso(i + 30) * 48, 1.5, '#D9A62E', 'none', 0); }
    F[k].forEach((t, i) => g += T(258, 40 + i * 22, t, { fs: i ? 11.5 : 14, c: i ? NV : AZ })); return { f: [360, 114, g], n: k == 3 ? 'O vento não vê nem cheira. Vale mais <b>quantidade</b>. É o caso do milho e do capim.' : 'A flor <b>anuncia</b> para quem a serve. São tendências, com exceções.' };
  });
};
// 6 · fruto e semente
BW.garrafas = function (el) {
  cena(el, [{ id: 'a', r: 'ano', a: 1879, b: 2021, v: 1879, st: 1 }], s => {
    const t = s.a - 1879, E = Math.round(21 * (t < 40 ? 1 - t / 40 * .6 : Math.max(.05, .4 - (t - 40) / 100 * .35))); let g = solo(38) + T(20, 28, 'árvore e mapa secreto', { fs: 10, c: CZ, a: 'start' });
    for (let i = 0; i < 20; i++) { const ab = i < Math.round(t / 142 * 16), x = 26 + (i % 10) * 19, y = 58 + Math.floor(i / 10) * 30; g += Pa(`M${x - 5} ${y - 8} H${x + 5} V${y + 12} H${x - 5} Z M${x - 2.5} ${y - 14} H${x + 2.5} V${y - 8} H${x - 2.5} Z`, ab ? '#fff' : '#C9DDB9', ab ? '#B9A98C' : NV, 1.3); }
    g += T(292, 60, t + ' anos', { fs: 19, c: AZ }) + T(292, 78, 'debaixo da terra', { fs: 10.5, c: CZ }) + T(292, 100, Math.max(1, E) + (E > 1 ? ' espécies vivas' : ' espécie viva'), { fs: 12, c: VD }); return { f: [360, 116, g], n: 'Cada garrafa aberta diz <b>quanto tempo</b> uma semente espera.' + IL };
  });
};
BW.viagem = function (el) {
  const N = ['vento', 'pelo de bicho', 'barriga', 'água'], F = ['dente-de-leão', 'carrapicho', 'goiaba', 'coco'], D = ['Leve e com <b>paraquedas</b>.', 'Tem <b>ganchinhos</b>. Pega carona na meia também.', 'O fruto doce é o <b>pagamento</b>. A semente sai inteira, com adubo.', 'A casca <b>boia</b>. A semente atravessa o mar.'], X = [70, 45, 60, 95];
  cena(el, [{ id: 'k', r: 'Carona', op: N }], s => {
    const k = s.k; let g = k == 3 ? R(0, 78, 360, 36, '#CFE0F7', { s: 'none' }) + Pa('M0 78 q15 -7 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0', 'none', AZ, 1.8) : solo(98);
    if (k == 0) for (const [x, y] of [[40, 60], [95, 34], [160, 52]]) { g += Ln(x, y, x, y + 18, NV, 1.3) + El(x, y + 21, 2.4, 5, TE, NV, 1); for (const a of [-60, -30, 0, 30, 60]) g += Ln(x, y, x + 13 * Math.sin(a / 57.3), y - 13 * Math.cos(a / 57.3), '#8FA3C7', 1.5); }
    if (k == 1) { g += C(100, 58, 17, '#9DB36B', NV, 1.7); for (let i = 0; i < 18; i++) { const a = i * .349; g += Pa(`M${100 + 17 * Math.cos(a)} ${58 + 17 * Math.sin(a)} l${10 * Math.cos(a)} ${10 * Math.sin(a)} q${4 * Math.cos(a + 1)} ${4 * Math.sin(a + 1)} ${3 * Math.cos(a + 2)} ${3 * Math.sin(a + 2)}`, 'none', NV, 1.4); } }
    if (k == 2) { g += C(100, 56, 30, '#BFD77A', NV, 1.8) + C(100, 56, 22, '#F2A08F', NV, 1.2); for (let i = 0; i < 12; i++) g += El(100 + 13 * Math.cos(i * .52), 56 + 13 * Math.sin(i * .52), 2.4, 3.2, '#F6E7B8', NV, .9); }
    if (k == 3) g += El(100, 72, 34, 22, '#A67B45', NV, 1.9) + El(100, 72, 20, 12, '#fff', NV, 1.4) + El(100, 72, 13, 7, '#D9ECF7', 'none', 0);
    g += T(272, 50, F[k], { fs: 16, c: AZ }) + T(272, 68, 'vai de ' + N[k], { fs: 11, c: CZ }); return { f: [360, 114, g], n: D[k] };
  });
};
// 7 · folha
BW.vitoria = function (el) {
  cena(el, [{ id: 'q', r: 'Nervuras', op: ['com', 'sem'] }, { id: 'p', r: 'peso no centro', a: 0, b: 40, v: 10, st: 1, u: ' kg' }], s => {
    const lim_ = s.q ? 4 : 30, af = s.p > lim_, d = Math.min(26, s.p * (s.q ? 3 : .5)); let g = R(0, 52, 214, 60, '#CFE0F7', { s: 'none' }) + Ln(0, 52, 214, 52, AZ, 1.6) + Pa(`M24 40 V50 Q107 ${50 + d * 2} 190 50 V40`, af ? '#C9B27A' : VE, NV, 2); if (!s.q) for (let i = 1; i < 8; i++) { const t = i / 8, x = 24 + 166 * t, y = 50 + d * 2 * 2 * t * (1 - t); g += Ln(x, y, x, y + 11 * Math.sin(Math.PI * t) + 3, NV, 1.8); } if (s.p) g += R(107 - 9 - s.p * .2, 50 + d - 18, 18 + s.p * .4, 18, LJ, { s: NV, w: 1.4, r: 3 });
    g += T(286, 50, s.p + ' kg', { fs: 20, c: AZ }) + T(286, 72, af ? 'afundou' : 'aguenta', { fs: 14, c: af ? VM : VD }); return { f: [360, 114, g], n: (s.q ? 'Uma folha lisa <b>dobra</b> logo.' : 'As nervuras por baixo são <b>vigas</b>. Espalham o peso.') + IL };
  });
};
BW.duas = function (el) {
  const L = [['1 folhinha na semente', 'nervuras lado a lado', 'raiz em cabeleira', 'flor em partes de 3'], ['2 folhinhas na semente', 'nervuras em rede', 'raiz principal grossa', 'flor em partes de 4 ou 5']];
  cena(el, [{ id: 'q', r: 'Grupo', op: ['milho', 'feijão'] }], s => {
    let g = solo(74); if (!s.q) { g += Ln(80, 74, 80, 18, VF, 3.4); for (const [y, d] of [[60, 1], [46, -1], [32, 1]]) g += Pa(`M80 ${y} Q${80 + d * 24} ${y - 26} ${80 + d * 44} ${y - 4} Q${80 + d * 22} ${y - 14} 80 ${y}`, VE, NV, 1.4) + Pa(`M80 ${y} Q${80 + d * 23} ${y - 20} ${80 + d * 44} ${y - 4}`, 'none', NV, .9); for (let i = -4; i < 5; i++) g += Pa(`M80 75 Q${80 + i * 6} 86 ${80 + i * 8} ${106 - Math.abs(i) * 2}`, 'none', TE, 1.7); } else { g += Ln(80, 74, 80, 22, VF, 3.4); for (const [y, d] of [[54, 1], [44, -1], [26, 1], [26, -1]]) g += `<g transform="translate(80 ${y}) rotate(${d * 62}) scale(1.35)">` + Pa('M0 0 Q14 -12 0 -28 Q-14 -12 0 0', VE, NV, 1.1) + Pa('M0 0 V-26 M0 -8 L6 -13 M0 -8 L-6 -13 M0 -15 L5 -20 M0 -15 L-5 -20', 'none', NV, .7) + '</g>'; g += Pa('M80 75 V110', 'none', TE, 4.4) + Pa('M80 84 L62 94 M80 88 L98 98 M80 98 L68 106', 'none', TE, 1.6); }
    L[s.q].forEach((t, i) => g += T(168, 24 + i * 22, t, { fs: 12, a: 'start', c: i ? NV : AZ })); return { f: [360, 114, g], n: s.q ? '<b>Eudicotiledônea</b>: feijão, mangueira, roseira, ipê.' : '<b>Monocotiledônea</b>: milho, arroz, coqueiro, orquídea.' };
  });
};
// 8 · banco
BW.cofre = function (el) {
  cena(el, [{ id: 'c', r: 'temperatura', a: -20, b: 30, v: 25, st: 5, u: ' °C' }, { id: 'u', r: 'umidade da semente', a: 4, b: 14, v: 12, st: 1, u: '%' }], s => {
    const an = Math.min(200, 2 * Math.pow(2, (30 - s.c) / 5 * .55) * Math.pow(2, (14 - s.u) * .35)), f = an < 1.5; let g = R(26, 14, 150, 92, '#C4CBDA', { s: NV, w: 1.9, r: 6 }) + R(36, 24, 130, 72, s.c < 0 ? '#DDF0FB' : '#FFF6E3', { s: NV, w: 1.2, r: 3 }); for (let i = 0; i < 10; i++) g += R(44 + (i % 5) * 24, 32 + Math.floor(i / 5) * 31, 17, 24, '#E9D9B6', { s: NV, w: 1.1, r: 2 }) + El(52.5 + (i % 5) * 24, 45 + Math.floor(i / 5) * 31, 3, 4.6, TE, NV, .8); if (s.c < 0) for (let i = 0; i < 6; i++) g += T(40 + i * 23, 65, '❄', { fs: 9, c: AZ });
    g += T(274, 54, an >= 10 ? Math.round(an / 10) * 10 + ' anos' : fmt(Math.round(an)) + ' anos', { fs: 21, c: an > 40 ? VD : VM }) + T(274, 73, 'dura a semente', { fs: 11, c: CZ }); return { f: [360, 114, g], n: 'Frio e seco deixam a semente em <b>espera</b>. De tempos em tempos, planta-se para renovar.' + IL };
  });
};
