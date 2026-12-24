// BB10 · Unidades de Conservação e Soluções Ambientais: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const Av = (x, y, k = 1, c = '#6FA35B') => G(x, y, k, R(-3, -16, 6, 17, MR, { s: NV, w: 1 }) + C(0, -27, 14, c, NV, 1.4) + C(-9, -19, 8, c) + C(9, -19, 8, c));
const Ar = (x, y, c = '#5B8FD0', k = 1) => G(x, y, k, Pa('M-10 2 L-24 9 L-11 -2z', c, NV, 1) + El(-2, 0, 10, 5, c, NV, 1.1) + C(8, -4, 4.8, c, NV, 1.1) + C(9.5, -5, 1, NV) + Pa('M12 -5 q5 0 3 5z', '#3A3A40', NV, .8));
const Ca = (x, y, c, k = 1) => G(x, y, k, Pa('M-20 4 L-20 -4 L-12 -6 L-7 -14 L8 -14 L14 -6 L20 -4 L20 4z', c, NV, 1.3) + C(-11, 5, 4.5, '#3A3A40', NV, 1) + C(11, 5, 4.5, '#3A3A40', NV, 1));
const mix = (a, b, f) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - f) + parseInt(b.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('');

BW.encosta = function (el) {
  // escorre: 5% com mata inteira, 40% sem mata; solo perdido cresce muito depressa sem cobertura (valores ilustrativos)
  cena(el, [{ id: 'm', r: 'mata', a: 0, b: 100, v: 100, st: 10, u: '%' }, { id: 'c', r: 'chuva', a: 10, b: 100, v: 50, st: 10, u: ' mm' }], s => {
    const f = s.m / 100, e = Math.round(40 - 35 * f), l = Math.round(s.c * 10 * e / 100), t = s.c * .12 * (1 - f) ** 1.6; let g = R(4, 4, 228, 150, '#DCEBFA', { r: 10, s: NV }) + Pa('M5 58 Q80 52 146 106 Q180 132 231 132 L231 145 Q231 153 222 153 L14 153 Q5 153 5 145z', mix('#C9A27A', '#9A7B54', f), 'none') + Pa('M150 110 Q184 132 231 132 L231 146 Q200 150 160 138z', mix('#A9794A', '#6FA8E0', f), 'none');
    for (let i = 0; i < Math.round(9 * f); i++) { const x = 16 + i * 15, y = 58 + (x / 146) ** 2.2 * 44; g += Av(x, y + 2, .82, i % 2 ? '#4F8A3C' : '#6FA35B'); } for (let i = 0; i < s.c / 6; i++) g += Ln(18 + (i * 37) % 206, 12 + (i * 13) % 26, 15 + (i * 37) % 206, 20 + (i * 13) % 26, AZ, 1.6);
    if (f < .7) g += [0, 1, 2].slice(0, f < .3 ? 3 : 1).map(i => Pa(`M${40 + i * 26} ${63 + i * 9} q30 12 ${56 - i * 8} ${44 - i * 8}`, 'none', '#8A5A33', 3)).join('');
    g += T(294, 34, 'escorrem', { fs: 12, c: CZ }) + T(294, 58, fmt(l) + ' litros', { fs: 16, c: AZ }) + T(294, 100, 'terra na água', { fs: 12, c: CZ }) + T(294, 124, dec(t, 1) + ' kg', { fs: 16, c: MR });
    return { f: [360, 158, g], n: `Em 10 m² de morro, caem ${fmt(s.c * 10)} litros. ${f > .7 ? 'As folhas freiam a chuva, e as raízes seguram a terra.' : f > .3 ? 'Já há sulcos no morro.' : 'A enxurrada leva o solo para a represa.'} (Valores de exemplo.)` };
  });
};
BW.cem = function (el) {
  // MMA/CNUC, 2025: cerca de 20% da terra e 26% do mar em UCs
  cena(el, [{ id: 'q', r: 'Olhar', op: ['a terra', 'o mar'] }], s => {
    const n = s.q ? 26 : 20; let g = ''; for (let i = 0; i < 100; i++) { const o = i < n; g += R(20 + (i % 10) * 15, 6 + Math.floor(i / 10) * 15, 13, 13, o ? s.q ? '#2457D6' : '#4F8A3C' : s.q ? '#CFE3F7' : '#EFE3CC', { r: 2 }); }
    g += T(270, 56, n + ' em 100', { fs: 24, c: s.q ? AZ : VD }) + T(270, 80, 'em unidades de', { fs: 12.5, c: CZ }) + T(270, 96, 'conservação', { fs: 12.5, c: CZ });
    return { f: [360, 160, g], n: s.q ? 'Boa parte está em duas áreas enormes, longe da costa, criadas em 2018.' : 'A maior parte está na Amazônia. Caatinga, Pampa e Pantanal têm bem menos. Terras indígenas não entram nesta conta.' };
  });
};
BW.soltura = function (el) {
  // modelo: adultos sobrevivem s; metade forma casal, cada casal cria 0,8 filhote que chega a adulto; teto de 200
  cena(el, [{ id: 'n', r: 'soltas por ano', a: 0, b: 40, v: 20, st: 5 }, { id: 'p', r: 'sobrevivem', a: 50, b: 95, v: 60, st: 5, u: '%' }, { id: 'a', r: 'anos', a: 0, b: 20, v: 5 }], s => {
    let v = 0, L = [0]; for (let i = 1; i <= 20; i++) { v = Math.min(200, v * (s.p / 100) * 1.2 + (i <= 5 ? s.n : 0)); if (v < 1) v = 0; L.push(v); } const n = Math.round(L[s.a]); let g = R(4, 4, 212, 148, '#F6E9D0', { r: 10, s: NV }) + Pa('M5 128 Q110 118 215 128 L215 143 Q215 151 206 151 L14 151 Q5 151 5 143z', '#D9B27A', 'none');
    for (let i = 0; i < Math.min(n, 48); i++) g += Ar(30 + (i % 8) * 24, 22 + Math.floor(i / 8) * 18 + (i % 2) * 4, '#3F7FD0', .68); g += T(286, 34, 'aves livres', { fs: 12, c: CZ }) + T(286, 64, n, { fs: 28, c: AZ });
    let d = ''; for (let i = 0; i <= s.a; i++) d += (i ? 'L' : 'M') + (236 + i * 5.4) + ' ' + (142 - L[i] / 200 * 60).toFixed(1); g += Ln(236, 142, 344, 142, NV, 1.4) + Ln(236, 142, 236, 80, NV, 1.4) + (s.a ? Pa(d, 'none', VM, 2.2) : '');
    return { f: [360, 156, g], n: `Soltam-se aves só nos <b>5 primeiros anos</b>. ${!s.n ? 'Sem soltura, nada muda.' : s.a <= 5 ? 'Enquanto se solta, o número sobe.' : s.p * 1.2 >= 100 ? 'Agora elas crescem <b>sozinhas</b>: nascem mais do que morrem.' : 'Sem reforço, vão <b>sumindo</b>: morrem mais do que nascem. Proteja melhor!'} (Modelo simples.)` };
  });
};
BW.recorte = function (el) {
  cena(el, [{ id: 'q', r: 'Cortar em', op: ['1', '4', '16', '64'] }, { id: 'e', r: 'borda', a: 0, b: 300, v: 100, st: 25, u: ' m' }], s => {
    // 4 km² no total: quadrado de 2 km de lado, repartido em n x n
    const n = 2 ** s.q, L = 2000 / n, m = Math.max(0, L - 2 * s.e), P = m * m / (L * L) * 100, k = 150 / n; let g = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = 24 + i * (k + 5 / n * 1.4), y = 4 + j * (k + 5 / n * 1.4), w = k - 1, q = w * m / L; g += R(x, y, w, w, '#C5CF8A', { s: '#7F9A3A', w: .8 }) + (q > .5 ? R(x + (w - q) / 2, y + (w - q) / 2, q, q, '#3E7A33') : ''); }
    g += T(276, 44, 'miolo', { fs: 13, c: CZ }) + T(276, 80, Math.round(P) + '%', { fs: 32, c: P < 30 ? VM : VD }) + T(276, 104, dec(4 * P / 100, 1) + ' km² de 4', { fs: 12.5, c: CZ });
    return { f: [360, 164, g], n: P == 0 ? 'Tudo é <b>borda</b>. Quem só vive no escuro da mata foi embora.' : `Em ${n * n == 1 ? 'um só pedaço' : n * n + ' pedaços'}, a área de mata é a mesma: 4 km². O que muda é o <b>miolo</b>.` };
  });
};
BW.aves = function (el) {
  // Ferraz et al., 2003 (Manaus): meia-vida aproximada de 3, 8 e 14 anos; números iniciais 80, 93 e 113 espécies
  cena(el, [{ id: 'q', r: 'Tamanho', op: ['1 ha', '10 ha', '100 ha'] }, { id: 'a', r: 'anos', a: 0, b: 15, v: 0 }], s => {
    const [N, h, l] = [[80, 3, 34], [93, 8, 72], [113, 14, 128]][s.q], n = Math.round(N * .5 ** (s.a / h)); let g = R(4, 4, 220, 148, '#E7DDB8', { r: 10, s: NV }) + R(114 - l / 2, 78 - l / 2, l, l, '#4F8A3C', { r: 4, s: '#2F5A26', w: 2 });
    for (let i = 0; i < n; i++) { const r = Math.sqrt((i + .5) / N) * l * .5, t = i * 2.4; g += C(114 + r * Math.cos(t), 78 + r * Math.sin(t), l < 40 ? 1.5 : 2.6, AM, NV, .5); }
    g += T(290, 48, 'aves da sombra', { fs: 12, c: CZ }) + T(290, 82, n, { fs: 30, c: n < N / 2 + 1 ? VM : VD }) + T(290, 104, `de ${N} espécies`, { fs: 12.5, c: CZ });
    return { f: [360, 156, g], n: !s.a ? 'Acabaram de cortar em volta. As aves ainda estão todas ali.' : `Neste tamanho, metade some em cerca de <b>${h} anos</b>. ${s.q == 2 ? 'Nem 100 hectares bastam.' : 'Experimente um pedaço maior.'}` };
  });
};
BW.castanha = function (el) {
  cena(el, [{ id: 'a', r: 'anos', a: 1, b: 40, v: 1 }, { id: 'c', r: 'castanha', a: 100, b: 600, v: 300, st: 50, fmt: x => 'R$ ' + x }], s => {
    const P = a => s.c * a, D = a => 3000 + 100 * a, M = Math.max(P(40), D(40)), X = a => 40 + a * 7.4, Y = v => 128 - v / M * 108, z = s.c > 100 ? Math.ceil(3000 / (s.c - 100)) : 99, p = P(s.a), d = D(s.a);
    let g = Ln(40, 128, 344, 128, NV, 1.6) + Ln(40, 128, 40, 14, NV, 1.6) + [0, 10, 20, 30, 40].map(a => T(X(a), 145, a, { fs: 11, c: CZ })).join('') + Pa(`M${X(0)} ${Y(0)} L${X(s.a)} ${Y(p)}`, 'none', VD, 3) + Pa(`M${X(0)} ${Y(3000)} L${X(s.a)} ${Y(d)}`, 'none', MR, 3) + C(X(s.a), Y(p), 4, VD) + C(X(s.a), Y(d), 4, MR) + T(48, 14, 'em pé: R$ ' + fmt(p), { fs: 12.5, a: 'start', c: VD }) + T(48, 30, 'no chão: R$ ' + fmt(d), { fs: 12.5, a: 'start', c: MR });
    return { f: [360, 150, g], n: (z > 40 ? 'Com a castanha tão barata, a mata em pé não alcança em 40 anos. <b>Preço justo</b> também salva floresta.' : `A mata em pé passa a frente por volta do ano <b>${z}</b>.`) + ' (Ganho somado, por hectare, números de exemplo.)' };
  });
};
BW.estrada = function (el) {
  cena(el, [{ id: 'q', r: 'Obra', op: ['nenhuma', 'só cerca', 'só passagem', 'cerca + passagem'] }], s => {
    const [m, a] = [[100, 30], [20, 2], [85, 45], [15, 90]][s.q]; let g = R(4, 4, 226, 150, '#B7D39B', { r: 10, s: NV }) + R(4, 56, 226, 46, '#6A7180') + [0, 1, 2, 3, 4, 5].map(i => R(14 + i * 38, 77, 18, 3, '#fff')).join('') + Ca(60, 70, VM, .8) + Ca(170, 96, AZ, .8);
    if (s.q % 2) g += [54, 104].map(y => [...Array(20)].map((_, i) => s.q == 3 && i > 7 && i < 12 ? '' : Ln(10 + i * 11.4, y - 6, 10 + i * 11.4, y + 4, '#fff', 2)).join('') + (s.q == 3 ? Ln(8, y - 2, 92, y - 2, '#fff', 1.6) + Ln(142, y - 2, 226, y - 2, '#fff', 1.6) : Ln(8, y - 2, 226, y - 2, '#fff', 1.6))).join(''); if (s.q > 1) g += R(98, 48, 38, 62, '#6FA35B', { r: 4, s: '#3E7A33', w: 2 }) + Av(108, 66, .5) + Av(126, 104, .5);
    const B = (x, y) => El(x, y, 6, 4, '#E8912F', NV, 1) + C(x + 6, y - 3, 3.4, '#E8912F', NV, 1); for (let i = 0; i < 12; i++) g += B(20 + (i % 6) * 38, i < 6 ? 22 + (i % 2) * 12 : 126 + (i % 2) * 12); for (let i = 0; i < Math.round(a / 25); i++) g += s.q > 1 ? B(112 + (i % 2) * 10, 62 + i * 12) : B(24 + i * 90, 84); for (let i = 0; i < Math.round(m / 15); i++) g += Pa(`M${22 + i * 31} ${62 + (i % 2) * 30} l7 7 m0 -7 l-7 7`, 'none', '#fff', 2.2);
    g += T(294, 34, 'mortes', { fs: 12, c: CZ }) + T(294, 60, m, { fs: 24, c: m > 50 ? VM : VD }) + T(294, 98, 'atravessam', { fs: 12, c: CZ }) + T(294, 124, a, { fs: 24, c: a > 50 ? VD : VM });
    return { f: [360, 158, g], n: ['Muitos morrem; poucos chegam ao outro lado.', 'Quase não morrem. Mas as matas viraram <b>ilhas</b>.', 'Alguns acham a ponte; muitos ainda vão pelo asfalto.', 'A cerca conduz, e a ponte recebe. É o que <b>Banff</b> fez.'][s.q] + ' (Números de exemplo, por ano.)' };
  });
};
BW.corredor = function (el) {
  // variedade guardada após t gerações: (1 - 1/(2N))^t, com N = 10 isolada e N = 50 ligada
  cena(el, [{ id: 'q', r: 'Corredor', op: ['sem', 'com'] }, { id: 'g', r: 'gerações', a: 0, b: 30, v: 0 }], s => {
    const N = s.q ? 50 : 10, H = (1 - 1 / (2 * N)) ** s.g, K = ['#D7263D', '#F5B700', '#2457D6', '#15803D', '#7A4BB5', '#F7821F', '#3BB5B0', '#E58AB8', '#8A5A33', '#9AC43A'], k = Math.max(1, Math.round(10 * H)); let g = R(4, 4, 228, 146, '#EFE3CC', { r: 10, s: NV }) + C(62, 76, 46, '#8FBF7A', '#4F8A3C', 2) + C(176, 76, 46, '#8FBF7A', '#4F8A3C', 2) + (s.q ? R(98, 62, 42, 28, '#8FBF7A') + Ln(102, 62, 136, 62, '#4F8A3C', 2) + Ln(102, 90, 136, 90, '#4F8A3C', 2) : '');
    for (let i = 0; i < 20; i++) { const e = i < 10, j = i % 10, r = 34 * Math.sqrt((j + .5) / 10), t = j * 2.4; let c; if (s.q) c = Math.floor(acaso(i * 3 + 1) * k); else { const u = Math.max(1, Math.round(k / 2)); c = (Math.floor(acaso(i * 5 + 2) * u) + (e ? 0 : 5)) % 10; } g += C((e ? 62 : 176) + r * Math.cos(t), 76 + r * Math.sin(t), 6, K[c], NV, 1); }
    if (s.q) g += C(112, 76, 6, K[0], NV, 1) + C(128, 76, 6, K[k > 2 ? 2 : 0], NV, 1); g += T(296, 50, 'variedade', { fs: 12.5, c: CZ }) + T(296, 86, Math.round(H * 100) + '%', { fs: 30, c: H < .6 ? VM : VD });
    return { f: [360, 154, g], n: s.g ? s.q ? 'Os bichos se misturam, e quase todas as <b>versões</b> dos genes continuam.' : 'Em cada ilha, as cores vão <b>sumindo</b>: parentes cruzam com parentes.' : 'Cada cor é uma versão de um gene. Avance as gerações.' };
  });
};
BW.filtro = function (el) {
  cena(el, [{ id: 'f', r: 'filtros', a: 0, b: 98, v: 0, st: 14, u: '%' }, { id: 'a', r: 'anos', a: 0, b: 20, v: 0 }], s => {
    const p = 1 - s.f / 100; let m = .15; for (let i = 0; i < s.a; i++) m = lim(m + (p < .4 ? .055 * (1 - p) : -.03 * p), 0, 1); let g = R(4, 4, 226, 148, mix('#CFE6FA', '#D9C48A', p), { r: 10, s: NV }) + Pa('M5 92 Q60 18 116 62 Q170 22 229 70 L229 143 Q229 151 220 151 L14 151 Q5 151 5 143z', mix('#B9A58A', '#6FA35B', m), 'none');
    for (let i = 0; i < 14; i++) { const x = 18 + i * 15.6, y = [80, 68, 58, 54, 56, 62, 68, 60, 52, 48, 50, 56, 62, 70][i] + 12 + (i % 2) * 8, v = acaso(i + 4) < m; g += v ? Av(x, y, .55, i % 2 ? '#3E7A33' : '#4F8A3C') : Ln(x, y, x, y - 12, '#7A6A5A', 2); }
    [44, 112, 180].forEach((x, i) => { g += R(x - 22, 122, 44, 20, '#A6533E', { s: NV, w: 1.3 }) + R(x + 6, 96, 9, 27, '#8A93A6', { s: NV, w: 1.2 }); for (let j = 0; j < Math.round(4 * p + .2); j++) g += C(x + 13 + j * 8, 88 - j * 8, 5 + j * 2 * p, mix('#ffffff', '#7A7068', p), CZ, .7); });
    g += T(294, 34, 'sai por dia', { fs: 12, c: CZ }) + T(294, 60, fmt(Math.round(1000 * p)) + ' t', { fs: 20, c: p > .4 ? VM : VD }) + T(294, 98, 'serra verde', { fs: 12, c: CZ }) + T(294, 124, Math.round(m * 100) + '%', { fs: 20, c: m > .5 ? VD : MR });
    return { f: [360, 156, g], n: p > .4 ? s.a ? 'A serra seca, e o morro pode descer. Suba os filtros.' : 'Cubatão, anos 1980. As três fábricas soltam 1 000 toneladas por dia.' : s.a > 9 ? 'As fábricas <b>continuam</b> lá, e o verde voltou.' : 'O ar melhora logo. A mata leva <b>anos</b>. Avance. (Modelo simples.)' };
  });
};
BW.liquen = function (el) {
  cena(el, [{ id: 'd', r: 'distância', a: 0, b: 1000, v: 0, st: 100, u: ' m' }], s => {
    const f = s.d / 1000; let g = R(4, 4, 226, 150, mix('#D8D2C4', '#CFE6FA', f), { r: 10, s: NV }) + R(66, 4, 104, 150, '#8A6A4A', { s: NV, w: 1.6 }) + [78, 96, 118, 140, 158].map((x, i) => Pa(`M${x} 6 q${i % 2 ? 6 : -6} 40 0 74 t0 72`, 'none', '#6E5238', 1.8)).join('');
    for (let i = 0; i < Math.round(4 + 14 * f); i++) { const x = 78 + acaso(i + 11) * 80, y = 14 + acaso(i + 60) * 130, t = i / 18; g += t < .34 ? El(x, y, 7 + 5 * f, 5 + 3 * f, '#C9D3B0', '#8FA078', 1) : t < .7 ? [0, 1, 2, 3, 4].map(j => C(x + 7 * Math.cos(j * 1.26), y + 6 * Math.sin(j * 1.26), 5, '#9FBF7A', '#5F8048', .9)).join('') : Pa(`M${x} ${y} q-8 8 -5 20 M${x} ${y} q0 10 1 24 M${x} ${y} q8 8 6 20 M${x} ${y} q-3 8 -10 12`, 'none', '#7FA36B', 2.4); }
    if (f < .3) g += Ca(34, 142, VM, .75) + Ca(202, 142, AM, .75); const q = f < .3 ? ['ruim', VM] : f < .65 ? ['regular', LJ] : ['bom', VD]; g += T(294, 58, 'o ar é', { fs: 13, c: CZ }) + T(294, 88, q[0], { fs: 22, c: q[1] });
    return { f: [360, 158, g], n: f < .3 ? 'Só <b>crostas</b> finas, coladas na casca. São as mais resistentes.' : f < .65 ? 'Aparecem as <b>folhosas</b>, como rosetas.' : 'Há <b>barbas</b> penduradas: elas só aguentam ar limpo.' };
  });
};
BW.cloro = function (el) {
  // cada aperto multiplica por 10 o tempo de trabalho do mesmo átomo; estimativa usual: cerca de 100 mil moléculas
  let k = 0; cena(el, [{ id: 'go', bt: 'Mais tempo', on: () => k = Math.min(5, k + 1) }, { id: 'zz', bt: 'Recomeçar', c: 'alt', on: () => k = 0 }], () => {
    const q = [48, 47, 38, 24, 9, 0][k]; let g = R(4, 4, 226, 146, '#16285C', { r: 10, s: NV }); for (let i = 0; i < 48; i++) { const x = 22 + (i % 8) * 27, y = 20 + Math.floor(i / 8) * 23, v = i * 29 % 48 < q; g += v ? C(x - 5, y + 3, 4, '#8CB8E8') + C(x + 5, y + 3, 4, '#8CB8E8') + C(x, y - 3, 4, '#CFE3F7') : C(x - 3, y + 2, 2.4, '#4A5F96') + C(x + 3, y + 2, 2.4, '#4A5F96'); }
    const cx = 117 + (k ? 60 * Math.cos(k * 2.2) : 0), cy = 77 + (k ? 40 * Math.sin(k * 2.2) : 0); g += C(cx, cy, 11, '#8CCB6B', '#fff', 1.8) + T(cx, cy + 4, 'Cl', { fs: 11 }) + T(294, 54, 'ozônios', { fs: 12.5, c: CZ }) + T(294, 70, 'quebrados', { fs: 12.5, c: CZ }) + T(294, 100, k ? fmt(10 ** k) : '0', { fs: 22, c: VM });
    return { f: [360, 154, g], n: !k ? 'Um átomo de <b>cloro</b> entre moléculas de ozônio.' : k < 5 ? 'Ele quebra uma, sai <b>inteiro</b> e procura outra. A figura é só uma amostra.' : 'Cerca de <b>100 mil</b>, antes de ser levado embora. Um só átomo!' };
  });
};
BW.tratado = function (el) {
  // ozônio na Antártida em outubro, unidades Dobson, valores aproximados; sem acordo: cenário de "mundo evitado"
  const A = [[1970, 290], [1980, 230], [1985, 185], [1995, 130], [2005, 135], [2020, 155], [2040, 200], [2066, 235], [2080, 250]], B = [[1970, 290], [1980, 230], [1985, 185], [1995, 120], [2020, 95], [2050, 60], [2080, 45]], v = (P, a) => { let i = 1; while (P[i][0] < a) i++; const [x, y] = P[i - 1], [z, w] = P[i]; return y + (w - y) * (a - x) / (z - x); };
  cena(el, [{ id: 'q', r: 'Mundo', op: ['com acordo', 'sem acordo'] }, { id: 'a', r: 'ano', a: 1970, b: 2080, v: 1985, fmt: x => '' + x }], s => {
    const P = s.q ? B : A, z = v(P, s.a), X = a => 190 + (a - 1970) * 1.4, Y = u => 134 - u * .4; let d = ''; for (let a = 1970; a <= s.a; a += 1) d += (d ? 'L' : 'M') + X(a).toFixed(1) + ' ' + Y(v(P, a)).toFixed(1);
    const r = lim((235 - z) / 190 * 58, 0, 58); let g = C(88, 78, 70, '#7FB2E5', NV, 1.6) + C(88, 78, 34, '#F4F8FD', '#C3CAD6', 1.2) + (r > 2 ? `<circle cx="88" cy="78" r="${r.toFixed(1)}" fill="#5B2A8C" fill-opacity=".62"/>` : '') + T(88, 82, z < 220 ? 'buraco' : '', { fs: 12, c: '#fff' });
    g += Ln(190, 134, 348, 134, NV, 1.5) + Ln(190, 134, 190, 14, NV, 1.5) + [1980, 2030, 2080].map(a => T(X(a) - (a == 2080 ? 6 : 0), 150, a, { fs: 11, c: CZ })).join('') + (d ? Pa(d, 'none', s.q ? VM : VD, 2.6) : '') + C(X(s.a), Y(z), 4, s.q ? VM : VD) + T(270, 14, 'ozônio: ' + Math.round(z), { fs: 13 });
    return { f: [360, 156, g], n: s.a < 1987 ? 'O buraco se abre. O acordo é de <b>1987</b>.' : s.q ? 'O buraco cresce e deixa de ser só na Antártida.' : s.a < 2005 ? 'Mesmo com o acordo, ainda piora: o gás antigo está subindo.' : s.a < 2060 ? 'Devagar, o céu <b>cicatriza</b>.' : 'Perto de como era em 1980.' };
  });
};
BW.rua = function (el) {
  // escorre: asfalto 90%, jardim 10%; árvores: até 4 °C a menos (valores de exemplo)
  cena(el, [{ id: 'v', r: 'árvores', a: 0, b: 10, v: 0 }, { id: 'j', r: 'chão que bebe', a: 0, b: 50, v: 0, st: 10, u: '%' }], s => {
    const c = 38 - s.v * .35 - s.j * .03, e = 90 - .8 * s.j, w = lim((e - 55) / 35 * 16, 0, 16), j = s.j * 1.1; let g = R(4, 4, 226, 150, '#DCEBFA', { r: 10, s: NV }) + [[12, 40], [62, 58], [130, 48], [182, 64]].map(([x, h], i) => R(x, 104 - h, 42, h, ['#E3B7A0', '#C9D3E6', '#EBD9A8', '#B7CDBB'][i], { s: NV, w: 1.2 }) + [0, 1, 2, 3].map(k => R(x + 8 + (k % 2) * 16, 110 - h + Math.floor(k / 2) * 16, 9, 9, '#fff', { s: NV, w: .8 })).join('')).join('');
    g += R(5, 104, 224, 49, '#8A93A6') + R(5, 104, 224, 6, '#C3CAD6') + (j ? R(117 - j, 110, 2 * j, 12, '#8FBF7A', { s: '#4F8A3C' }) : '') + (w > 1 ? `<rect x="5" y="${152 - w}" width="224" height="${w}" fill="#A9794A" fill-opacity=".75"/>` : ''); for (let i = 0; i < s.v; i++) g += Av(18 + i * 22, 118, .95, i % 2 ? '#4F8A3C' : '#6FA35B'); g += Ca(70, 142, VM, .8) + Ca(166, 142, AZ, .8);
    g += T(294, 34, 'calor na rua', { fs: 12, c: CZ }) + T(294, 60, dec(c, 1) + ' °C', { fs: 20, c: c > 36 ? VM : VD }) + T(294, 98, 'escorre', { fs: 12, c: CZ }) + T(294, 124, Math.round(e) + '%', { fs: 20, c: e > 70 ? VM : VD });
    return { f: [360, 158, g], n: !s.v && !s.j ? 'Asfalto quente, e a água não tem aonde ir.' : s.v > 6 && s.j > 30 ? 'Sombra, terra e quase nenhuma poça. Quem não quer morar <b>aqui</b>?' : s.j < 30 ? 'As árvores refrescam. Para a enchente, falta <b>chão que bebe</b>.' : 'A água entra na terra. Para o calor, faltam <b>árvores</b>.' };
  });
};
