// B32 · Genes Ligados e Herança do Sexo
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');
const IL = ' (Valores ilustrativos.)', VE = '#8FCFA0', VF = '#2F7A4A', TE = '#A67B45', OR = '#F7821F';
const cromo = (x, y, h, c, marcas = [], w = 13) => { let g = R(x - w / 2, y, w, h, c, { r: w / 2, s: NV, w: 1.5 }); for (const [p, k, t] of marcas) g += R(x - w / 2, y + h * p - 3, w, 6, k, { s: NV, w: .8 }) + (t ? T(x + w / 2 + 5, y + h * p + 4, t, { fs: 11, a: 'start' }) : ''); return g; };
const mosca = (x, y, k, o, m) => G(x, y, k, Pa('M-4 -2 Q-34 -6 -42 20 Q-24 26 -5 8 Z M4 -2 Q34 -6 42 20 Q24 26 5 8 Z', '#E8EEF8', NV, 1.4) + El(0, 18, 11, 22, m ? '#C9A25E' : '#E0BE80', NV, 1.6) + (m ? Pa('M-9 30 Q0 27 9 30 Q8 41 0 42 Q-8 41 -9 30 Z', NV, NV, 1) : Pa('M-10 18 h20 M-10 26 h20 M-8 33 h16', 'none', NV, 1.6)) + El(0, -5, 12, 10, '#D9B26C', NV, 1.6) + El(0, -21, 11, 9, '#D9B26C', NV, 1.6) + C(-8, -22, 6, o, NV, 1.4) + C(8, -22, 6, o, NV, 1.4));
// 1
BW.mosca = function (el) {
  cena(el, [{ id: 'q', r: 'Cruzamento', op: ['macho branco × fêmea vermelha', 'macho vermelho × fêmea branca'] }, { id: 'n', bt: 'Nascer mais 20', c: 'alt', on: s => { s.o = ((s.o || 1) % 10) + 1; } }], s => {
    const N = (s.o || 1) * 20; let f = 0; for (let i = 0; i < N; i++) f += acaso(i + s.q * 777) < .5; const m = N - f, ob = s.q ? '#fff' : '#D7263D'; const g = mosca(66, 50, 1.15, '#D7263D', 0) + T(66, 110, f + ' fêmeas', { fs: 12.5 }) + mosca(190, 50, 1, ob, 1) + T(190, 110, m + ' machos', { fs: 12.5 }) + T(298, 48, N + ' filhas e filhos', { fs: 12.5, c: AZ }) + T(298, 68, s.q ? 'machos: olho branco' : 'todos vermelhos', { fs: 12, c: s.q ? VM : VD }); return { f: [360, 116, g], n: s.q ? 'O macho recebe o X só da <b>mãe</b>. Mãe branca, filho branco, sempre.' : 'As fêmeas levam o branco <b>escondido</b>. Ele volta nos netos machos.' };
  });
};
BW.filhos = function (el) {
  const M = [['X⁺X⁺', '+', '+'], ['X⁺Xᵃ', '+', 'a'], ['XᵃXᵃ', 'a', 'a']], P = [['X⁺Y', '+'], ['XᵃY', 'a']];
  cena(el, [{ id: 'm', r: 'Mãe', op: M.map(v => v[0]), v: 1 }, { id: 'p', r: 'Pai', op: P.map(v => v[0]) }], s => {
    const a = M[s.m].slice(1), p = [P[s.p][1], 'Y'], X = k => k == 'Y' ? 'Y' : k == '+' ? 'X⁺' : 'Xᵃ'; let g = '', fi = 0, fo = 0; for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const af = p[j] == 'Y' ? a[i] == 'a' : a[i] == 'a' && p[j] == 'a', po = p[j] != 'Y' && !af && (a[i] == 'a' || p[j] == 'a'); if (af) j ? fo += 50 : fi += 50; g += R(54 + i * 76, 28 + j * 40, 76, 40, af ? '#F7B7BD' : po ? '#FFE9A8' : '#fff', { s: NV, w: 1.4 }) + T(92 + i * 76, 53 + j * 40, X(a[i]) + X(p[j]), { fs: 15 }); } for (let i = 0; i < 2; i++) g += T(92 + i * 76, 20, X(a[i]), { fs: 13.5, c: OR }) + T(38, 53 + i * 40, X(p[i]), { fs: 13.5, c: AZ }); g += T(286, 38, 'filhas com o traço', { fs: 10.5, c: CZ }) + T(286, 58, fi + '%', { fs: 17, c: fi ? VM : VD }) + T(286, 82, 'filhos com o traço', { fs: 10.5, c: CZ }) + T(286, 102, fo + '%', { fs: 17, c: fo ? VM : VD }); return { f: [360, 114, g], n: 'Rosa: tem o traço. Amarelo: <b>portadora</b>. O pai dá o X às filhas e o Y aos filhos.' };
  });
};
// 2
BW.fio = function (el) {
  cena(el, [{ id: 'q', r: 'Os genes A e B estão em', op: ['cromossomos diferentes', 'mesmo cromossomo'] }, { id: 'r', r: 'trocas, em %', a: 0, b: 40, v: 10, st: 2 }], s => {
    const r = s.q ? s.r : 50, v = [(100 - r) / 2, r / 2, r / 2, (100 - r) / 2], N = ['AB', 'Ab', 'aB', 'ab']; let g = ''; if (s.q) g += cromo(30, 14, 84, '#8FB0EE', [[.25, OR, 'A'], [.72, VD, 'B']]) + cromo(76, 14, 84, '#F2A7B0', [[.25, '#fff', 'a'], [.72, '#fff', 'b']]); else g += cromo(18, 14, 84, '#8FB0EE', [[.4, OR, 'A']]) + cromo(48, 14, 84, '#F2A7B0', [[.4, '#fff', 'a']]) + cromo(82, 34, 52, '#8FB0EE', [[.4, VD, 'B']]) + cromo(112, 34, 52, '#F2A7B0', [[.4, '#fff', 'b']]); v.forEach((k, i) => { const x = 168 + i * 48, h = k * 1.5; g += R(x - 15, 92 - h, 30, h, i == 1 || i == 2 ? '#F7821F' : '#4A6FC9', { s: NV, w: 1.2, r: 2 }) + T(x, 107, N[i], { fs: 12 }) + T(x, 86 - h, dec(k, k % 1 ? 1 : 0) + '%', { fs: 10.5 }); }); return { f: [360, 114, g], n: s.q ? (r ? 'Os pares <b>da família</b> (azul) saem mais. Os novos (laranja) só vêm de trocas.' : 'Sem troca, só saem os dois pares da família: ligação <b>completa</b>.') : 'Separados, eles se sorteiam à vontade: <b>25%</b> de cada gameta. É a segunda lei de Mendel.' };
  });
};
BW.troca = function (el) {
  cena(el, [{ id: 'p', r: 'Onde os fios se cruzam', op: ['não cruzam', 'acima de A', 'entre A e B', 'abaixo de B'], v: 2 }], s => {
    const y0 = 12, h = 88, cut = [0, .12, .5, .9][s.p], az = '#8FB0EE', rs = '#F2A7B0'; const cr = (x, a, b, c2) => { let g = ''; if (!c2) g = cromo(x, y0, h, a, [], 15); else g = Pa(`M${x - 7.5} ${y0 + h * cut} V${y0 + 7} Q${x - 7.5} ${y0} ${x} ${y0} Q${x + 7.5} ${y0} ${x + 7.5} ${y0 + 7} V${y0 + h * cut} Z`, a, NV, 1.5) + Pa(`M${x - 7.5} ${y0 + h * cut} V${y0 + h - 7} Q${x - 7.5} ${y0 + h} ${x} ${y0 + h} Q${x + 7.5} ${y0 + h} ${x + 7.5} ${y0 + h - 7} V${y0 + h * cut} Z`, b, NV, 1.5); const A = c2 && cut < .3 ? b : a, B = c2 && cut < .7 ? b : a; return [g + T(x, y0 + h * .3 + 4, A == az ? 'A' : 'a', { fs: 12 }) + T(x, y0 + h * .72 + 4, B == az ? 'B' : 'b', { fs: 12 }), (A == az ? 'A' : 'a') + (B == az ? 'B' : 'b')]; }; const L = [[24, az, az, 0], [54, az, rs, s.p], [84, rs, az, s.p], [114, rs, rs, 0]].map(v => cr(...v)); let g = L.map(v => v[0]).join(''); const nv = s.p == 2; g += Ln(142, 56, 172, 56, OR, 2.4) + Pa('M166 51 l6 5 l-6 5', 'none', OR, 2.4); L.forEach((v, i) => { const n = v[1] == 'Ab' || v[1] == 'aB'; g += C(204 + i * 40, 46, 16, n ? '#FFD9B0' : '#DDE7FA', NV, 1.5) + T(204 + i * 40, 51, v[1], { fs: 13, c: n ? OR : AZ }); }); g += T(264, 88, nv ? '2 combinações novas' : 'nenhuma combinação nova', { fs: 12.5, c: nv ? OR : CZ }); return { f: [360, 112, g], n: s.p == 0 ? 'Sem cruzar, cada fio segue <b>inteiro</b>.' : nv ? 'O pedaço trocado separou A de B. Dois dos quatro gametas são <b>recombinantes</b>.' : 'Houve troca, mas <b>fora</b> do trecho entre A e B. Ninguém percebe.' };
  });
};
// 3
BW.mapa = function (el) {
  const C0 = [[['A–B', 5], ['B–C', 12], ['A–C', 17], 'A B C'], [['A–B', 14], ['B–C', 6], ['A–C', 8], 'A C B'], [['A–B', 4], ['B–C', 15], ['A–C', 11], 'B A C']];
  cena(el, [{ id: 'k', r: 'Dados', op: ['caso 1', 'caso 2', 'caso 3'] }, { id: 'o', r: 'Ordem que você acha', op: ['A B C', 'A C B', 'B A C'] }], s => {
    const c = C0[s.k], o = ['A B C', 'A C B', 'B A C'][s.o].split(' '), d = (a, b) => c.slice(0, 3).find(v => v[0].includes(a) && v[0].includes(b))[1], x1 = d(o[0], o[1]), x2 = d(o[1], o[2]), t = d(o[0], o[2]), ok = x1 + x2 == t, W = x1 + x2, k = 190 / Math.max(20, W); let g = R(10, 52, W * k + 28, 14, '#8FB0EE', { r: 7, s: NV, w: 1.6 }); [0, x1, W].forEach((u, i) => { g += R(21 + u * k, 49, 6, 20, [OR, VD, '#8E4B9E'][i], { s: NV, w: 1 }) + T(24 + u * k, 88, o[i], { fs: 15 }); }); g += T(24 + x1 * k / 2, 42, '' + x1, { fs: 12, c: AZ }) + T(24 + (x1 + W) * k / 2, 42, '' + x2, { fs: 12, c: AZ }); c.slice(0, 3).forEach((v, i) => { g += T(262, 24 + i * 19, v[0] + ':', { fs: 12, a: 'start', c: CZ }) + T(350, 24 + i * 19, v[1] + '%', { fs: 12.5, a: 'end' }); }); g += T(306, 92, ok ? 'fecha!' : x1 + ' + ' + x2 + ' ≠ ' + t, { fs: 14, c: ok ? VD : VM }); return { f: [360, 106, g], n: ok ? '<b>' + x1 + ' + ' + x2 + ' = ' + t + '</b>. As distâncias somam, como cidades numa estrada.' : 'As partes não somam o todo. O <b>maior</b> número separa as duas pontas.' };
  });
};
BW.distancia = function (el) {
  cena(el, [{ id: 'd', r: 'distância no mapa', a: 0, b: 50, v: 10, st: 1 }], s => {
    const n = 100, r = s.d; let g = R(8, 14, 200, 14, '#8FB0EE', { r: 7, s: NV, w: 1.6 }) + R(16, 11, 6, 20, OR, { s: NV, w: 1 }) + R(18 + s.d * 3.5, 11, 6, 20, VD, { s: NV, w: 1 }); const ord = [...Array(n).keys()].sort((a, b) => acaso(a) - acaso(b)); const S = new Set(ord.slice(0, r)); for (let i = 0; i < n; i++) g += C(14 + (i % 20) * 10, 48 + Math.floor(i / 20) * 13, 4.4, S.has(i) ? OR : '#4A6FC9', NV, .7); g += T(286, 52, r + ' em 100', { fs: 20, c: OR }) + T(286, 72, 'gametas recombinantes', { fs: 11, c: CZ }); return { f: [360, 112, g], n: r == 0 ? 'Colados: <b>nunca</b> se separam.' : r == 50 ? 'Longe assim, 50%: parece que estão em cromossomos <b>diferentes</b>.' : 'Quanto mais longe, mais espaço para uma troca cair <b>entre</b> eles.' };
  });
};
// 4
BW.reis = function (el) {
  cena(el, [{ id: 'q', r: 'O casal', op: ['mãe portadora, pai sem', 'mãe sem, pai com'] }, { id: 'n', bt: 'Outra família', c: 'alt', on: s => { s.o = (s.o || 0) + 1; } }], s => {
    const o = (s.o || 0) * 17 + 3; let g = '', h = 0; const Q = (x, y, m, f) => m ? R(x - 11, y - 11, 22, 22, f, { s: NV, w: 1.7, r: 1 }) : C(x, y, 12, f, NV, 1.7); g += Ln(120, 24, 200, 24, NV, 1.6) + Ln(160, 24, 160, 52, NV, 1.6) + Ln(40, 52, 280, 52, NV, 1.6) + Q(120, 24, 0, '#fff') + (s.q ? '' : C(120, 24, 4, VM)) + Q(200, 24, 1, s.q ? VM : '#fff'); for (let i = 0; i < 6; i++) { const x = 40 + i * 48, m = acaso(o + i) < .5, a = s.q ? 0 : acaso(o * 3 + i + 50) < .5; g += Ln(x, 52, x, 66, NV, 1.6) + Q(x, 78, m, m && a ? VM : '#fff'); if (!m && (s.q || a)) g += C(x, 78, 4, VM); h += m && a; } g += T(330, 74, h + '', { fs: 20, c: h ? VM : VD }) + T(330, 90, 'com', { fs: 10, c: CZ }); return { f: [360, 104, g], n: s.q ? 'O pai passa o Y aos filhos. Nenhum tem, mas <b>todas</b> as filhas são portadoras (ponto).' : 'Cada filho homem tem <b>50%</b> de chance. O sorteio muda de família para família.' };
  });
};
BW.coagula = function (el) {
  cena(el, [{ id: 'f', r: 'fator de coagulação, em %', a: 0, b: 100, v: 100, st: 1 }], s => {
    const k = s.f < 1 ? 'grave' : s.f <= 5 ? 'moderada' : s.f < 40 ? 'leve' : 'sem hemofilia', v = s.f < 1 ? .08 : s.f <= 5 ? .3 : s.f < 40 ? .65 : 1; let g = Pa('M8 24 H92 M122 24 H206 M8 92 H206', 'none', '#D98A90', 9); g += R(8, 29, 198, 58, '#FBE3E0', { s: 'none' }); for (let i = 0; i < 14; i++) g += C(20 + (i * 53) % 180, 42 + (i * 29) % 38, 6, '#E3483A', NV, 1); for (let i = 0; i < Math.round(v * 16); i++) g += Ln(90 + (i * 11) % 32, 14 + (i * 5) % 18, 100 + (i * 17) % 28, 32 - (i * 7) % 16, '#8E4B9E', 2); for (let i = 0; i < Math.round((1 - v) * 6); i++) g += C(98 + (i * 9) % 20, 16 - i * 1.6, 4, '#E3483A', NV, 1); g += T(284, 50, k, { fs: 17, c: s.f >= 40 ? VD : VM }) + T(284, 70, 'fator: ' + s.f + '% do comum', { fs: 11, c: CZ }); return { f: [360, 104, g], n: s.f >= 40 ? 'A rede de fibrina fecha o furo.' : 'A rede sai fraca. O sangue não corre mais <b>rápido</b>: ele corre por mais <b>tempo</b>.' };
  });
};
// 5
const gata = (c, f) => { let g = El(100, 74, 56, 27, c(0), NV, 2); f.forEach((k, i) => { g += El(62 + (i % 5) * 19, 62 + Math.floor(i / 5) * 18 + (i % 2) * 5, 11, 9, k, 'none'); }); g += Pa('M154 66 Q186 56 176 26', 'none', NV, 11) + Pa('M154 66 Q186 56 176 26', 'none', f[4] || c(0), 7.5) + R(62, 90, 12, 18, c(1), { s: NV, w: 1.8, r: 4 }) + R(124, 90, 12, 18, c(2), { s: NV, w: 1.8, r: 4 }) + Pa('M24 30 L26 6 L42 20 M56 20 L72 6 L72 30', c(1), NV, 1.8) + C(48, 40, 25, c(0), NV, 2) + El(38, 30, 10, 9, f[1] || c(0)) + C(39, 38, 3, NV) + C(57, 38, 3, NV) + Pa('M45 46 h6 l-3 4 Z M48 50 q-5 5 -9 1 M48 50 q5 5 9 1', '#F2A7B0', NV, 1.2); return g; };
BW.gata = function (el) {
  const O = '#F2A04B', P = '#3B3F4C';
  cena(el, [{ id: 'x', r: 'Sexo', op: ['fêmea XX', 'macho XY'] }, { id: 'k', r: 'Alelos do X', op: ['só laranja', 'só preto', 'um de cada'], v: 2 }], s => {
    const m = s.x == 1 && s.k == 2, F = [...Array(10).keys()].map(i => s.k == 0 ? O : s.k == 1 ? P : acaso(i + 3) < .5 ? O : P), b = s.k == 1 ? P : O, g = m ? T(110, 60, 'não dá', { fs: 22, c: VM }) + T(110, 82, 'ele só tem um X', { fs: 12, c: CZ }) : gata(() => b, F); return { f: [360, 114, g + (m ? '' : T(280, 52, s.k == 2 ? 'escama' : s.k ? 'preta' : 'laranja', { fs: 18, c: AZ }) + T(280, 72, s.k == 2 ? 'mistura de manchas' : s.x ? 'um X' : 'dois X iguais', { fs: 11.5, c: CZ }))], n: m ? 'Macho XY tem <b>uma</b> cor do X só. O raro macho de duas cores costuma ser XXY.' : s.k == 2 ? 'Em cada célula, um X <b>desliga</b>. A mancha mostra qual ficou ligado.' : 'Com um tipo só de alelo, o pelo sai de uma cor.' };
  });
};
BW.desliga = function (el) {
  cena(el, [{ id: 'k', r: 'divisões depois do sorteio', a: 0, b: 4, v: 0, st: 1 }, { id: 'n', bt: 'Sortear de novo', c: 'alt', on: s => { s.o = (s.o || 0) + 1; } }], s => {
    const o = (s.o || 0) * 31 + 5, N = 2 ** s.k, L = [0, 1, 2, 3].map(i => acaso(o + i) < .5), ca = [1, 2, 4, 4, 8][s.k], li = N / ca, W = 44; let g = '', a = 0; L.forEach((v, q) => { const x0 = 16 + (q % 2) * 98, y0 = 10 + Math.floor(q / 2) * 50; for (let i = 0; i < N; i++) g += R(x0 + (i % ca) * 88 / ca, y0 + Math.floor(i / ca) * W / li, 88 / ca, W / li, v ? '#F2A04B' : '#3B3F4C', { s: '#fff', w: 1, r: 5 / Math.sqrt(N) }); a += v; }); g += T(286, 50, a * 25 + '% laranja', { fs: 17, c: OR }) + T(286, 70, 4 * N + ' células', { fs: 12, c: CZ }); return { f: [360, 114, g], n: s.k ? 'As filhas <b>copiam</b> a escolha da mãe. Uma célula virou uma mancha.' : 'Cada célula do embrião sorteia qual X fica ligado. Outra gata, outro <b>desenho</b>.' };
  });
};
// 6
BW.chave = function (el) {
  cena(el, [{ id: 'c', r: 'Cromossomos', op: ['XX', 'XY'], v: 1 }, { id: 'k', r: 'Gene SRY', op: ['sem', 'com'], v: 1 }], s => {
    let g = cromo(30, 10, 92, '#8FB0EE') + cromo(66, s.c ? 52 : 10, s.c ? 50 : 92, s.c ? '#F6C28B' : '#8FB0EE') + (s.k ? R(59.5, (s.c ? 52 : 10) + 7, 13, 9, VM, { s: NV, w: 1.2 }) + T(80, (s.c ? 52 : 10) + 16, 'SRY', { fs: 11, a: 'start', c: VM }) : '') + Ln(120, 58, 152, 58, OR, 2.4) + Pa('M146 53 l6 5 l-6 5', 'none', OR, 2.4) + (s.k ? El(192, 56, 20, 30, '#F2D3B5', NV, 1.8) + Pa('M180 42 q12 8 24 0 M176 56 q16 8 32 0 M180 70 q12 8 24 0', 'none', NV, 1.3) : El(192, 58, 28, 19, '#F9CFCB', NV, 1.8) + [[180, 54], [196, 50], [204, 62], [188, 66]].map(([x, y]) => C(x, y, 5, '#fff', NV, 1.2)).join('')) + T(290, 52, s.k ? 'testículo' : 'ovário', { fs: 19, c: AZ }) + T(290, 72, (s.c == s.k) ? 'o mais comum' : 'caso raro', { fs: 12, c: (s.c == s.k) ? CZ : VM }); return { f: [360, 112, g], n: s.k && !s.c ? 'Foi o caso do camundongo <b>Randy</b>: XX, com o gene SRY colocado.' : !s.k && s.c ? 'Há mulheres XY em que o SRY <b>falta</b> ou falhou.' : s.k ? 'O SRY liga o programa do <b>testículo</b>. Os hormônios fazem o resto.' : 'Sem o SRY, outros genes conduzem ao <b>ovário</b>.' };
  });
};
BW.semanas = function (el) {
  cena(el, [{ id: 'w', r: 'semana do embrião', a: 4, b: 12, v: 5, st: 1 }, { id: 'k', r: 'Gene SRY', op: ['sem', 'com'], v: 1 }], s => {
    const f = lim((s.w - 6) / 5, 0, 1), k = s.k; let g = El(104, 58, 34 + (k ? -6 : 10) * f, 34 + (k ? 8 : -8) * f, f == 0 ? '#EDE3CF' : k ? '#F2D3B5' : '#F9CFCB', NV, 2); const n = Math.round(f * 7); for (let i = 0; i < n; i++) g += k ? Pa(`M${84} ${32 + i * 8} q20 9 40 0`, 'none', NV, 1.4) : C(80 + (i * 17) % 50, 46 + (i * 11) % 26, 5.5, '#fff', NV, 1.3); g += T(284, 50, f == 0 ? 'ainda iguais' : k ? 'testículo' : 'ovário', { fs: 17, c: f == 0 ? CZ : AZ }) + T(284, 70, 'semana ' + s.w, { fs: 12, c: CZ }); return { f: [360, 114, g], n: (f == 0 ? 'Até a sexta semana, a gônada é a <b>mesma</b> em todos.' : k ? 'Com o SRY, a gônada toma o rumo do <b>testículo</b>.' : 'Sem o SRY, ela toma o rumo do <b>ovário</b>, um pouco mais devagar.') + IL };
  });
};
// 7
BW.sistemas = function (el) {
  const N = ['gente', 'galinha', 'abelha', 'tartaruga'], D = [['XX', 'XY', 'O <b>pai</b> decide: X ou Y no espermatozoide.'], ['ZW', 'ZZ', 'Aqui é a <b>mãe</b> que tem dois tipos: Z ou W no óvulo.'], ['2 conjuntos', '1 conjunto', 'Ovo fecundado vira fêmea. Ovo <b>sem pai</b> vira zangão.'], ['areia quente', 'areia fresca', 'Sem cromossomo do sexo: quem decide é a <b>temperatura</b> do ninho.']];
  cena(el, [{ id: 'k', r: 'Quem', op: N }], s => {
    const d = D[s.k]; let g = ''; [['fêmea', d[0], '#F9CFCB'], ['macho', d[1], '#CFE0F7']].forEach(([t, v, c], i) => { const x = 92 + i * 176; g += R(x - 76, 10, 152, 90, c, { s: NV, w: 1.8, r: 12 }) + T(x, 32, t, { fs: 13, c: CZ }) + T(x, 90, v, { fs: v.length > 4 ? 14 : 20 }); const y = 56; if (s.k == 0) g += cromo(x - 12, 40, 32, '#8FB0EE', [], 9) + cromo(x + 12, i ? 54 : 40, i ? 18 : 32, i ? '#F6C28B' : '#8FB0EE', [], 9); if (s.k == 1) g += cromo(x - 12, 40, 32, '#A9D8B8', [], 9) + cromo(x + 12, i ? 40 : 56, i ? 32 : 16, i ? '#A9D8B8' : '#F6C28B', [], 9); if (s.k == 2) for (let j = 0; j < (i ? 3 : 6); j++) g += cromo(x - (i ? 14 : 35) + j * 14, 42, 28, j < 3 ? '#8FB0EE' : '#F2A7B0', [], 8); if (s.k == 3) g += Ln(x, 40, x, 62, i ? '#4A6FC9' : VM, 5) + C(x, 66, 7, i ? '#4A6FC9' : VM, NV, 1.4) + Pa(`M${x - 5} 62 V42 Q${x} 36 ${x + 5} 42 V62`, 'none', NV, 1.4); }); return { f: [360, 108, g], n: d[2] };
  });
};
BW.metade = function (el) {
  cena(el, [{ id: 'e', r: 'Lado esquerdo da ave', op: ['células ZW', 'células ZZ'] }, { id: 'd', r: 'Lado direito', op: ['células ZW', 'células ZZ'], v: 1 }], s => {
    const c = k => k ? '#D7263D' : '#C9A987', L = c(s.e), D = c(s.d); const g = Pa('M100 24 Q66 30 64 68 Q66 98 100 102 Z', L, NV, 1.8) + Pa('M100 24 Q134 30 136 68 Q134 98 100 102 Z', D, NV, 1.8) + Pa('M66 58 Q44 72 54 98 Q72 90 74 70 Z', L, NV, 1.6) + Pa('M134 58 Q156 72 146 98 Q128 90 126 70 Z', D, NV, 1.6) + Pa('M100 6 Q82 24 78 40 Q86 54 100 54 Z', L, NV, 1.8) + Pa('M100 6 Q118 24 122 40 Q114 54 100 54 Z', D, NV, 1.8) + C(89, 36, 3, NV) + C(111, 36, 3, NV) + Pa('M92 42 L108 42 L100 54 Z', '#F7821F', NV, 1.5) + T(278, 50, s.e == s.d ? s.e ? 'macho' : 'fêmea' : 'meio a meio', { fs: 19, c: s.e == s.d ? AZ : VM }) + T(278, 70, s.e == s.d ? 'cor igual nos dois lados' : 'raríssimo', { fs: 11.5, c: CZ }); return { f: [360, 110, g], n: s.e == s.d ? 'No cardeal, o macho (ZZ) é vermelho, e a fêmea (ZW), parda.' : 'Cada lado segue os <b>próprios</b> cromossomos, mesmo com o mesmo sangue passando nos dois.' };
  });
};
// 8
BW.fator = function (el) {
  cena(el, [{ id: 'd', r: 'dias entre as doses', a: 1, b: 7, v: 2, st: 1 }], s => {
    const X = t => 30 + t * 13, Y = v => 96 - v * 82, P = []; let v = .01, mi = 9; for (let i = 0; i <= 140; i++) { const t = i / 10; if (i % (s.d * 10) == 0) v = Math.min(1, v + .5); P.push([X(t), Y(v)]); if (i > 70) mi = Math.min(mi, v); v *= Math.pow(.5, .1 * 24 / 12); } const g = R(30, Y(.03), 182, 96 - Y(.03), '#F9CFCB', { s: 'none' }) + Ln(30, 96, 214, 96, NV, 1.6) + Ln(30, 96, 30, 8, NV, 1.6) + Pt(P, AZ, 2.4) + T(122, 111, '14 dias', { fs: 10 }) + T(288, 48, 'mínimo: ' + dec(mi * 100, mi < .01 ? 2 : 0) + '%', { fs: 15, c: mi < .01 ? VM : VD }) + T(288, 68, Math.ceil(14 / s.d) + ' doses em 14 dias', { fs: 11, c: CZ }); return { f: [360, 116, g], n: (mi < .01 ? 'O nível cai demais entre as doses: volta o <b>risco</b> de sangrar.' : 'O nível sobe na dose e cai pela <b>metade</b> a cada 12 horas. Repor antes de acabar evita sangrar.') + IL };
  });
};
