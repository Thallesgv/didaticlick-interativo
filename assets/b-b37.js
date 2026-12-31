// B37 · Cadeias, Energia e Ciclos
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');
const IL = ' (Valores ilustrativos.)', VE = '#8FCFA0', VF = '#2F7A4A', TE = '#A67B45', OR = '#F7821F';
const flx = (x1, x2, y, c = OR) => Ln(x1, y, x2, y, c, 2.6) + Pa(`M${x2 - 6} ${y - 5} l6 5 l-6 5`, 'none', c, 2.6);
const dado = n => { let a = n * 9301 + 49297; return () => { a = (a * 9301 + 49297) % 233280; return a / 233280; }; };
const ourico = (x, y, k = 1) => G(x, y, k, Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 2 * Math.PI; return Ln(6 * Math.cos(a), 6 * Math.sin(a), 11 * Math.cos(a), 11 * Math.sin(a), '#5B2A86', 1.6); }).join('') + C(0, 0, 7, '#8E4B9E', NV, 1.2));
const kelp = (x, h) => Pa(`M${x} 100 q-6 ${-h / 4} 0 ${-h / 2} q6 ${-h / 4} 0 ${-h / 2}`, 'none', VF, 3.4) + [0.3, 0.55, 0.8].map((t, i) => h > 14 ? El(x + (i % 2 ? 7 : -7), 100 - h * t, 7, 3, VE, VF, 1) : '').join('');
const lontra = (x, y, k = 1) => G(x, y, k, El(0, 0, 17, 6.5, MR, NV, 1.5) + C(-18, -3, 6, '#A87A50', NV, 1.4) + C(-20, -4, 1, NV) + Pa('M16 1 q8 2 12 -2', 'none', MR, 4));
// 1
BW.lontras = function (el) {
  cena(el, [{ id: 'l', r: 'lontras', a: 0, b: 10, v: 0, st: 1 }], s => {
    const u = Math.max(1, 12 - Math.round(s.l * 1.2)), h = 6 + s.l * 7.4; let g = R(4, 8, 212, 100, '#DCE9FA', { r: 8 }) + R(4, 100, 212, 8, TE); for (let i = 0; i < 7; i++) g += kelp(18 + i * 31, h); for (let i = 0; i < u; i++) g += ourico(14 + i * 17.4, 97, .62); for (let i = 0; i < Math.min(4, Math.ceil(s.l / 3)); i++) g += lontra(40 + i * 48, 18, .8); g += T(288, 34, 'ouriços: ' + u, { fs: 14, c: '#8E4B9E' }) + T(288, 62, 'algas', { fs: 12, c: VF }) + barra(230, 70, 116, 13, s.l / 10 * .94 + .06, VF); return { f: [360, 114, g], n: (s.l < 3 ? 'Sem lontras, os ouriços <b>raspam</b> tudo. Fica um deserto no fundo do mar.' : s.l < 7 ? 'As lontras comem ouriços, e as algas <b>voltam</b> a crescer.' : 'Floresta de algas <b>alta</b>, cheia de peixes. A lontra nem toca na alga, mas a protege.') + IL };
  });
};
BW.teia = function (el) {
  const L = [['capim', 40, 96], ['gafanhoto', 40, 56], ['rato', 112, 66], ['sapo', 66, 22], ['cobra', 142, 26], ['gavião', 196, 12]], F = [[0, 1], [0, 2], [1, 3], [3, 4], [2, 4], [4, 5], [2, 5]];
  const M = ['Tudo se come, tudo está ligado.', 'Sem capim, <b>todos</b> caem: ele traz a energia do Sol.', 'Sem gafanhotos, os sapos passam <b>fome</b>, e sobra capim.', 'Sem ratos, a cobra depende só dos <b>sapos</b>.', 'Sem sapos, os gafanhotos <b>explodem</b> e atacam o capim.', 'Sem cobras, sapos e ratos <b>aumentam</b>. O gavião ainda come ratos.', 'Sem gaviões, cobras e ratos ficam mais <b>tranquilos</b>.'];
  cena(el, [{ id: 'k', r: 'Retire', op: ['ninguém'].concat(L.map(l => l[0])) }], s => {
    let g = F.map(([a, b]) => { const A = L[a], B = L[b], cut = s.k - 1 == a || s.k - 1 == b; const dx = B[1] - A[1], dy = B[2] - A[2], d = Math.hypot(dx, dy), x1 = A[1] + dx / d * 14, y1 = A[2] + dy / d * 12, x2 = B[1] - dx / d * 18, y2 = B[2] - dy / d * 14; const an = Math.atan2(dy, dx); return Ln(x1, y1, x2, y2, cut ? '#D5DBE8' : OR, 2) + Pa(`M${x2 - 6 * Math.cos(an - .5)} ${y2 - 6 * Math.sin(an - .5)} L${x2} ${y2} L${x2 - 6 * Math.cos(an + .5)} ${y2 - 6 * Math.sin(an + .5)}`, 'none', cut ? '#D5DBE8' : OR, 2); }).join(''); g += L.map((l, i) => { const out = s.k - 1 == i, w = l[0].length * 6.4 + 12; return R(l[1] - w / 2, l[2] - 9, w, 18, out ? '#F1F3F8' : i == 0 ? VE : '#FFF1DC', { s: out ? '#C4CBDA' : NV, w: 1.3, r: 8 }) + T(l[1], l[2] + 4, l[0], { fs: 10, c: out ? '#B3BBCB' : NV }); }).join('') + T(296, 48, s.k ? 'sem ' + L[s.k - 1][0] : 'teia completa', { fs: 12.5, c: s.k ? VM : VD }) + T(296, 66, 'seta: vai para', { fs: 9.5, c: CZ }) + T(296, 78, 'quem come', { fs: 9.5, c: CZ }); return { f: [360, 110, g], n: M[s.k] };
  });
};
// 2
BW.degraus = function (el) {
  cena(el, [{ id: 'e', r: 'plantas, em kcal', a: 1000, b: 20000, v: 10000, st: 1000 }, { id: 'p', r: 'passa adiante, em %', a: 5, b: 20, v: 10, st: 5 }], s => {
    const N = ['plantas', 'herbívoros', 'carnívoros', 'topo'], CO = [VE, AM, OR, VM]; let g = '', v = s.e; for (let i = 0; i < 4; i++) { const w = Math.max(5, 204 * Math.sqrt(v / 20000)); g += R(110 - w / 2, 84 - i * 25, w, 22, CO[i], { s: NV, w: 1.4, r: 3 }) + T(222, 99 - i * 25, N[i], { fs: 10, a: 'start' }) + T(354, 99 - i * 25, (v >= 10 ? dec(v, 0) : dec(v, 1)), { fs: 11.5, a: 'end', c: AZ }); v *= s.p / 100; } return { f: [360, 112, g], n: 'O resto vira <b>calor</b>, movimento e fezes. Por isso há tão poucos bichos no topo. (A largura não está em escala.)' };
  });
};
BW.piramide = function (el) {
  const A = [['capim, gado, gente', [[200, 60, 14], [200, 90, 24], [200, 70, 18]]], ['árvore, lagartas, aves', [[16, 190, 60], [200, 40, 12], [200, 60, 16]]], ['mar: algas, bichinhos, peixes', [[200, 90, 22], [70, 150, 60], [200, 60, 14]]]], B = ['números', 'biomassa', 'energia'];
  cena(el, [{ id: 'a', r: 'Lugar', op: ['pasto', 'uma árvore', 'mar aberto'] }, { id: 'b', r: 'Pirâmide de', op: B }], s => {
    const w = A[s.a][1][s.b], CO = [VE, AM, OR], inv = w[1] > w[0]; const g = w.map((x, i) => R(110 - x / 2, 74 - i * 30, x, 27, CO[i], { s: NV, w: 1.5, r: 3 })).join('') + T(290, 44, inv ? 'invertida!' : 'de pé', { fs: 17, c: inv ? VM : VD }) + T(290, 64, B[s.b], { fs: 11, c: CZ }); return { f: [360, 110, g], n: (s.b == 2 ? 'A de energia <b>nunca</b> se inverte: sempre se perde no caminho.' : inv ? (s.a == 1 ? 'Uma árvore só alimenta <b>milhares</b> de lagartas.' : 'As algas pesam pouco, mas se <b>multiplicam</b> depressa: são comidas e repostas todo dia.') : 'Aqui, a base é a maior.') + ' (Desenho sem escala.)' };
  });
};
// 3
BW.queda = function (el) {
  cena(el, [{ id: 't', r: 'anos no fundo', a: 0, b: 50, v: 0, st: 1 }], s => {
    const f = s.t < 2 ? 0 : s.t < 4 ? 1 : 2, m = lim(1 - s.t / 2, 0, 1); let g = R(4, 6, 212, 102, '#16305F', { r: 8 }) + R(4, 92, 212, 16, '#5B6B8C'); g += (m > 0 ? `<g opacity="${.25 + .75 * m}">` + Pa('M24 78 Q30 48 90 50 Q150 52 176 74 L202 60 L196 80 L204 94 L176 86 Q100 100 40 94 Q22 92 24 78 Z', '#7F8DA8', '#0B1B42', 1.8) + '</g>' : ''); if (m < 1) { g += Pa('M36 82 Q50 70 66 80 L176 80', 'none', '#F3E6CC', 6); for (let i = 0; i < 8; i++) g += Pa(`M${80 + i * 12} 80 q-5 8 -2 14`, 'none', '#F3E6CC', 3); } if (f == 0) g += [[60, 34], [130, 28]].map(([x, y]) => Pa(`M${x} ${y} q20 -10 42 0 l9 -6 l-1 13 l-8 -5 q-22 10 -42 -2 Z`, '#A9B4C9', '#0B1B42', 1.3)).join(''); if (f == 1) for (let i = 0; i < 16; i++) g += Pa(`M${30 + i * 11} 92 q3 -5 0 -9`, 'none', OR, 2.4); if (f == 2) for (let i = 0; i < 20; i++) g += El(46 + (i * 37) % 130, 76 + (i * 7) % 12, 4.4, 2.6, '#F7F1E3', NV, .8); g += T(288, 42, ['comilões', 'vermes', 'bactérias'][f], { fs: 16, c: [AZ, OR, VD][f] }) + T(288, 60, ['peixes e tubarões', 'no lodo e nos ossos', 'e mexilhões'][f], { fs: 10.5, c: CZ }); return { f: [360, 114, g], n: ['Limpam a <b>carne</b>.', 'Milhares de <b>vermes</b> aproveitam as migalhas e o óleo.', 'Bactérias comem o óleo dos ossos e soltam <b>enxofre</b>, que alimenta outras. É vida sem Sol, por décadas.'][f] + ' (Etapas aproximadas; elas se misturam.)' };
  });
};
BW.composto = function (el) {
  cena(el, [{ id: 'u', r: 'umidade, em %', a: 10, b: 90, v: 55, st: 5 }, { id: 'r', r: 'Revirar', op: ['nunca', 'toda semana'], v: 1 }], s => {
    const u = Math.exp(-Math.pow((s.u - 55) / 20, 2)), v = u * (s.r ? 1 : .4), d = Math.round(60 / Math.max(.12, v)), t = 25 + 40 * v; let g = Pa('M14 104 L30 34 H182 L198 104 Z', '#8A5A33', NV, 2); for (let i = 0; i < 26; i++) { const x = 34 + (i * 47) % 142, y = 44 + (i * 29) % 52; g += v > .6 ? C(x, y, 2.6, '#4A2E18') : Pa(`M${x} ${y} q6 -7 12 0 q-6 6 -12 0`, i % 2 ? VE : AM, NV, .8); } g += T(290, 36, dec(t, 0) + ' °C', { fs: 18, c: t > 45 ? VM : CZ }) + T(290, 60, d + ' dias', { fs: 14, c: AZ }) + T(290, 75, 'até virar adubo', { fs: 10, c: CZ }); return { f: [360, 112, g], n: (s.u < 35 ? 'Seco demais: fungos e bactérias <b>param</b>.' : s.u > 75 ? 'Encharcado: falta ar, e o cheiro fica <b>ruim</b>.' : s.r ? 'Úmido e arejado: a pilha <b>esquenta</b> com o trabalho dos decompositores.' : 'Boa umidade, mas falta <b>ar</b>. Revire!') + IL };
  });
};
// 4
BW.chuva = function (el) {
  cena(el, [{ id: 'f', r: 'floresta em pé, em %', a: 0, b: 100, v: 100, st: 10 }], s => {
    let g = R(4, 6, 212, 102, '#DCE9FA', { r: 8 }) + R(4, 94, 212, 14, TE), c = 100, L = []; for (let i = 0; i < 5; i++) { L.push(c); c = c * (.6 + .32 * s.f / 100); } for (let i = 0; i < 5; i++) { const x = 26 + i * 42, q = L[i]; g += El(x, 22, 15, 6 + q * .05, '#fff', AZ, 1.3); for (let j = 0; j < Math.round(q / 18); j++) g += Ln(x - 11 + j * 5, 36, x - 13 + j * 5, 48, AZ, 1.8); if (i / 5 * 100 < s.f || s.f == 100) g += C(x, 72, 10, VF, NV, 1.2) + R(x - 2, 81, 4, 13, MR); else g += Ln(x - 8, 93, x - 6, 86, '#C9A25E', 2) + Ln(x, 93, x + 2, 86, '#C9A25E', 2); } g += T(288, 40, 'chuva no fim', { fs: 11, c: CZ }) + T(288, 64, dec(L[4], 0) + '%', { fs: 20, c: L[4] > 55 ? AZ : VM }) + T(288, 80, 'da do litoral', { fs: 10, c: CZ }); return { f: [360, 114, g], n: (s.f > 70 ? 'As árvores <b>devolvem</b> a água ao ar, e ela chove de novo mais adiante.' : s.f > 30 ? 'Com menos árvores, a água <b>escorre</b> para o rio e não volta ao ar.' : 'Quase sem árvores, o interior <b>seca</b>.') + IL };
  });
};
BW.caminho = function (el) {
  const L = [['mar', 'evapora', 'O Sol <b>levanta</b> a água. O sal fica.', 34, 92], ['nuvem', 'condensa', 'O vapor esfria e vira <b>gotinhas</b>.', 80, 22], ['chuva', 'cai', 'Gotas se juntam e <b>pesam</b>.', 134, 48], ['solo', 'infiltra', 'Parte vai para a <b>raiz</b>; parte desce até o lençol de água.', 150, 88], ['árvore', 'transpira', 'A folha solta <b>vapor</b>. É a planta suando.', 190, 58]];
  cena(el, [{ id: 'k', r: 'A gota está em', op: L.map(l => l[0]) }], s => {
    const l = L[s.k]; const g = R(4, 6, 212, 102, '#EEF4FD', { r: 8 }) + Pa('M4 84 H78 L96 72 H216 V108 H4 Z', TE, NV, 1.4) + Pa('M4 84 H78 L70 108 H4 Z', '#8FB0EE', NV, 1.2) + El(80, 22, 22, 9, '#fff', AZ, 1.5) + El(122, 24, 26, 10, '#fff', AZ, 1.5) + [112, 124, 136, 148].map(x => Ln(x, 40, x - 4, 54, AZ, 2)).join('') + R(188, 50, 5, 24, MR) + C(190, 42, 15, VF, NV, 1.4) + C(20, 20, 9, AM, OR, 2) + C(l[3], l[4], 6.5, VM, NV, 1.8) + T(290, 48, l[1], { fs: 17, c: AZ }) + T(290, 66, 'e segue viagem', { fs: 10, c: CZ }); return { f: [360, 114, g], n: l[2] };
  });
};
// 5
BW.cupula = function (el) {
  cena(el, [{ id: 'm', r: 'meses fechados', a: 0, b: 16, v: 16, st: 1 }, { id: 'c', r: 'Concreto', op: ['pintado', 'nu'], v: 1 }], s => {
    const o = 20.9 - (s.c ? .4 : .32) * s.m, co = s.c ? .1 + s.m * .012 : .1 + s.m * .32; let g = Pa('M10 104 V60 Q104 -26 202 60 V104 Z', '#E3F0FB', NV, 2.2) + Pa('M58 104 V26 M106 104 V16 M154 104 V26 M10 62 H202', 'none', '#A9B8D4', 1.2) + R(10, 96, 192, 10, s.c ? '#9AA3B2' : '#C9A25E', { s: NV, w: 1.3 }) + [34, 66, 140, 176].map((x, i) => R(x - 2, 78, 4, 18, MR) + C(x, 72, 11, VF, NV, 1.2)).join('') + C(104, 72, 6, '#E9B48F', NV, 1.3) + R(98, 79, 12, 16, VM, { s: NV, w: 1.2, r: 4 }); g += T(288, 34, 'oxigênio', { fs: 10, c: CZ }) + T(288, 54, dec(o, 1) + '%', { fs: 18, c: o < 17 ? VM : AZ }) + T(288, 74, 'gás carbônico', { fs: 10, c: CZ }) + T(288, 90, dec(co, 1) + '%', { fs: 13, c: OR }); return { f: [360, 112, g], n: (s.m < 3 ? 'No começo, tudo parece normal.' : s.c ? 'O solo respira e gasta <b>oxigênio</b>. O gás carbônico que devia sobrar <b>some</b>: o concreto o prende.' : 'Sem concreto para prender, o gás carbônico <b>se acumula</b>. Aí o mistério não existiria.') + IL };
  });
};
BW.balanco = function (el) {
  cena(el, [{ id: 'q', r: 'queima', a: 0, b: 20, v: 10, st: 1 }, { id: 'a', r: 'árvores e mar tiram', a: 0, b: 20, v: 5, st: 1 }], s => {
    const d = s.q - s.a, y = lim(d, -14, 14) * 1.7; const g = Pa('M108 104 L98 60 H118 Z', '#C3C9D5', NV, 1.6) + Ln(34, 56 + y, 182, 56 - y, NV, 5) + R(18, 56 + y - 24, 34, 22, '#7A8194', { s: NV, w: 1.4, r: 3 }) + T(35, 56 + y - 9, '+' + s.q, { fs: 12, c: '#fff' }) + R(164, 56 - y - 24, 34, 22, VF, { s: NV, w: 1.4, r: 3 }) + T(181, 56 - y - 9, '−' + s.a, { fs: 12, c: '#fff' }) + T(288, 44, d > 0 ? 'sobra ' + d : d < 0 ? 'cai ' + -d : 'empata', { fs: 18, c: d > 0 ? VM : VD }) + T(288, 62, 'no ar, por ano', { fs: 10.5, c: CZ }); return { f: [360, 114, g], n: (d > 0 ? 'O que sobra se <b>acumula</b>, ano após ano, e esquenta o planeta.' : d < 0 ? 'Tira-se mais do que se põe: o ar vai se <b>limpando</b>.' : 'O gás para de subir, mas o que já estava lá <b>continua</b>.') + ' (Valores ilustrativos, em bilhões de toneladas.)' };
  });
};
// 6
BW.nitro = function (el) {
  const L = [['ar', 'N₂', 'Quase 80% do ar é nitrogênio, preso em pares que as plantas <b>não</b> conseguem abrir.'], ['raiz', 'fixação', 'Bactérias da raiz do feijão <b>abrem</b> o par e fazem amônia.'], ['solo', 'nitrificação', 'Outras bactérias passam a amônia a <b>nitrato</b>, que a raiz absorve.'], ['bicho', 'proteína', 'A planta faz proteína; o bicho come e a <b>devolve</b> na urina e ao morrer.'], ['lodo', 'desnitrificação', 'Sem ar, bactérias devolvem o <b>N₂</b> à atmosfera. O ciclo fecha.']], P = [[104, 14], [42, 78], [98, 94], [176, 74], [195, 88]];
  cena(el, [{ id: 'k', r: 'Etapa', op: L.map(l => l[0]) }], s => {
    let g = R(4, 6, 212, 76, '#E8F1FC', { r: 8 }) + R(4, 68, 212, 40, TE, { r: 4 }) + Pa('M42 68 V44 M42 56 q-12 -2 -14 -12 M42 52 q12 -2 14 -12', 'none', VF, 3) + Pa('M42 68 q-8 10 -10 24 M42 68 q6 12 8 24', 'none', '#F3E6CC', 2.4) + [[34, 82], [47, 80], [49, 90]].map(([x, y]) => C(x, y, 3.4, '#F2A7B0', NV, 1)).join('') + G(150, 56, .8, El(0, 0, 20, 11, '#fff', NV, 1.6) + C(-20, -8, 7, '#fff', NV, 1.6) + [-12, -4, 6, 13].map(x => Ln(x, 9, x, 20, NV, 2.6)).join('')) + R(178, 90, 34, 14, '#5E6F8C', { r: 5 }); P.forEach((p, i) => { g += C(p[0], p[1], i == s.k ? 7.5 : 4, i == s.k ? VM : '#fff', NV, 1.6); }); g += T(290, 48, L[s.k][1], { fs: L[s.k][1].length > 9 ? 12.5 : 17, c: AZ }) + T(290, 66, 'etapa ' + (s.k + 1) + ' de 5', { fs: 10.5, c: CZ }); return { f: [360, 114, g], n: L[s.k][2] };
  });
};
BW.adubo = function (el) {
  cena(el, [{ id: 'd', r: 'adubo, em kg', a: 0, b: 300, v: 100, st: 20 }], s => {
    const p = 2 + 7 * (1 - Math.exp(-s.d / 80)), ab = 110 * (1 - Math.exp(-s.d / 110)), per = Math.max(0, s.d - ab), h = 12 + p * 7; let g = R(4, 90, 212, 18, TE); for (let i = 0; i < 9; i++) g += Pa(`M${20 + i * 20} 90 V${90 - h}`, 'none', VF, 3) + El(20 + i * 20, 90 - h, 3.6, 8, AM, NV, 1); for (let i = 0; i < Math.round(per / 10); i++) g += C(14 + (i * 31) % 192, 95 + (i * 5) % 11, 2.2, VM); g += T(288, 30, 'colheita', { fs: 10, c: CZ }) + T(288, 48, dec(p, 1) + ' t', { fs: 17, c: VD }) + T(288, 70, 'vai para a água', { fs: 10, c: CZ }) + T(288, 88, dec(per, 0) + ' kg', { fs: 15, c: per > 60 ? VM : OR }); return { f: [360, 114, g], n: (s.d < 60 ? 'Pouco adubo: a planta passa <b>fome</b> de nitrogênio.' : s.d < 160 ? 'Dose boa: a planta <b>aproveita</b> quase tudo.' : 'Adubo demais: a colheita quase não sobe, e o resto <b>polui</b> rios e poços.') + IL };
  });
};
// 7
BW.lago = function (el) {
  cena(el, [{ id: 'a', r: 'Lado A recebe', op: ['carbono e nitrogênio', 'e também fósforo'] }, { id: 'b', r: 'Lado B recebe', op: ['carbono e nitrogênio', 'e também fósforo'], v: 1 }], s => {
    const cor = k => k ? '#5FA653' : '#4F7FD0'; const g = Pa('M108 24 Q60 2 24 28 Q2 58 30 86 Q64 112 108 90 Z', cor(s.a), NV, 2) + Pa('M108 24 Q156 4 190 30 Q214 58 186 88 Q150 112 108 90 Z', cor(s.b), NV, 2) + Ln(108, 18, 108, 96, OR, 4.5) + T(60, 62, 'A', { fs: 20, c: '#fff' }) + T(156, 62, 'B', { fs: 20, c: '#fff' }) + T(290, 38, 'cortina', { fs: 10.5, c: OR }) + T(290, 60, 'A: ' + (s.a ? 'verde' : 'azul'), { fs: 13.5, c: s.a ? VD : AZ }) + T(290, 80, 'B: ' + (s.b ? 'verde' : 'azul'), { fs: 13.5, c: s.b ? VD : AZ }); return { f: [360, 112, g], n: s.a != s.b ? 'Só muda o <b>fósforo</b>, e só um lado enche de algas. Culpado achado!' : s.a ? 'Os dois lados verdes: assim, não dá para saber <b>qual</b> nutriente foi.' : 'Sem fósforo a mais, as algas não <b>disparam</b>.' };
  });
};
BW.barril = function (el) {
  const N = ['nitrogênio', 'fósforo', 'potássio'];
  cena(el, [{ id: 'n', r: 'nitrogênio', a: 1, b: 10, v: 8, st: 1 }, { id: 'p', r: 'fósforo', a: 1, b: 10, v: 3, st: 1 }, { id: 'k', r: 'potássio', a: 1, b: 10, v: 7, st: 1 }], s => {
    const v = [s.n, s.p, s.k], m = Math.min(...v), i = v.indexOf(m), CO = ['#8FB0EE', OR, '#C9A0DC'], H = x => 14 + x * 8; const g = v.map((x, j) => R(26 + j * 52, 104 - H(x), 50, H(x), CO[j], { s: NV, w: 1.6 }) + T(51 + j * 52, 98, 'NPK'[j], { fs: 13 })).join('') + `<rect x="26" y="${104 - H(m)}" width="154" height="${H(m) - 20}" fill="#2457D6" opacity=".32"/>` + Ln(26, 104 - H(m), 180, 104 - H(m), AZ, 2.6) + T(288, 44, 'cresce ' + m, { fs: 18, c: AZ }) + T(288, 64, 'falta ' + N[i], { fs: 11, c: VM }); return { f: [360, 114, g], n: 'Quem manda é a tábua mais <b>curta</b>. Aumentar as outras não adianta.' + IL };
  });
};
// 8
BW.acumula = function (el) {
  const N = ['água', 'plâncton', 'peixinho', 'peixe grande', 'ave'];
  cena(el, [{ id: 'f', r: 'multiplica por', a: 1, b: 10, v: 5, st: 1 }, { id: 'n', r: 'Olhe em', op: N, v: 4 }], s => {
    let g = '', v = 1; for (let i = 0; i < 5; i++) { const n = Math.min(30, i == 0 ? 1 : Math.round(Math.pow(s.f, i * .9) / 1.6) + 1), w = 38; g += R(6 + i * 42, 40, w, 62, i == s.n ? '#FFF1DC' : '#EEF2FA', { s: i == s.n ? OR : '#C4CBDA', w: 1.6, r: 6 }); for (let j = 0; j < n; j++) g += C(12 + i * 42 + (j % 5) * 6.6, 95 - Math.floor(j / 5) * 8.6, 2.5, VM); } g += [0, 1, 2, 3, 4].map(i => T(25 + i * 42, 32, ['água', 'plânc.', 'peixe', 'grande', 'ave'][i], { fs: 9.5, c: i == s.n ? OR : CZ })).join(''); v = Math.pow(s.f, s.n); g += T(290, 58, fmt(v) + ' ×', { fs: v > 999 ? 15 : 19, c: VM }) + T(290, 76, 'o da água', { fs: 10.5, c: CZ }); return { f: [360, 110, g], n: (s.f == 1 ? 'Se o corpo elimina o veneno, ele <b>não</b> se acumula.' : 'O corpo não elimina o veneno. Quem come muitos <b>junta</b> o de todos.') + IL };
  });
};
