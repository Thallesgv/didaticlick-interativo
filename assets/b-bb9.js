// BB9 · Ecologia: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const Av = (x, y, k = 1, c = '#6FA35B') => G(x, y, k, R(-3, -16, 6, 17, MR, { s: NV, w: 1 }) + C(0, -27, 14, c, NV, 1.4) + C(-9, -19, 8, c) + C(9, -19, 8, c));
const Lb = (x, y, k = 1, c = '#C9743A') => G(x, y, k, Pa('M-22 0 q-10 -2 -13 6', 'none', c, 5) + [-14, -9, 8, 13].map(i => Ln(i, 4, i, 24, '#3A2A22', 3)).join('') + El(0, 0, 20, 8.5, c, NV, 1.3) + Pa('M14 -4 L20 -16 L23 -24 L27 -17 L38 -11 L36 -7 L24 -5 L18 4z', c, NV, 1.3) + C(28, -13, 1.3, NV));
const Es = (x, y, r, c = '#C0603A') => Pa('M' + [...Array(10)].map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'z', c, NV, 1.4);
const Lo = (x, y, k = 1) => G(x, y, k, El(0, 0, 8, 5.4, '#B98B5E', NV, 1) + C(8, -4, 4, '#B98B5E', NV, 1) + El(7, -11, 1.6, 5, '#B98B5E', NV, .9) + El(10, -11, 1.6, 5, '#B98B5E', NV, .9) + C(-8, -1, 2.4, '#fff', NV, .7));
const Li = (x, y, k = 1) => G(x, y, k, El(0, 0, 13, 6.5, '#9AA3B5', NV, 1.2) + [-8, -4, 5, 9].map(i => Ln(i, 4, i, 13, NV, 2)).join('') + C(14, -7, 6, '#9AA3B5', NV, 1.2) + Pa('M9 -11 L9 -21 L13 -13z M15 -13 L19 -21 L19 -11z', '#9AA3B5', NV, 1) + C(16, -8, 1, NV));
const Px = (x, y, k, c) => G(x, y, k, Pa('M-14 0 L-26 -9 L-23 0 L-26 9z', c) + El(0, 0, 17, 9.4, c, NV, 1.6) + C(9, -2.4, 1.8, NV));
const Fo = (x, y, k = 1) => G(x, y, k, El(-6, 0, 5, 3.4, '#8A3B1E', NV, .8) + El(1.5, 0, 3, 2.2, '#8A3B1E', NV, .8) + C(7.5, 0, 2.8, '#8A3B1E', NV, .8) + Pa('M9 -2 l4 -4 M9 -1 l5 -1 M0 2 l-3 5 M3 2 l2 5', 'none', NV, .9));

BW.niveis = function (el) {
  const N = [['um lobo', 'organismo', 'Um só bicho: come, cresce, adoece.'], ['os lobos do lugar', 'população', 'Mesma espécie, no mesmo lugar: nascem, morrem, chegam, partem.'], ['todos os vivos', 'comunidade', 'Lobos, lobeiras, formigas, capins: quem come quem?'], ['vivos + água, solo e ar', 'ecossistema', 'Entram o sol, a chuva e o chão.'], ['a Terra viva', 'biosfera', 'Todos os lugares onde há vida, juntos.']];
  cena(el, [{ id: 'n', r: 'distância', a: 1, b: 5, v: 1 }], s => {
    const n = s.n - 1; let g = R(4, 4, 352, 134, n > 3 ? '#0E1B3D' : '#EAF3DF', { r: 10, s: NV });
    if (n == 0) g += Lb(176, 74, 2.1);
    else if (n < 4) {
      if (n == 3) g += R(5, 5, 350, 52, '#CFE3F7', { r: 9 }) + C(318, 28, 14, AM) + Pa('M5 112 Q90 92 180 112 T355 108 L355 128 Q355 137 346 137 L14 137 Q5 137 5 128z', '#8CB8E8', 'none') + [60, 80, 100].map(x => Ln(x, 34, x - 4, 46, AZ, 2)).join('') + El(82, 24, 34, 10, '#fff', CZ, 1.2);
      const Q = n == 1 ? [[70, 48], [180, 38], [286, 56], [116, 98], [240, 104]] : [[74, 74], [216, 82]]; Q.forEach(q => g += Lb(q[0], q[1], n == 1 ? .95 : .85));
      if (n > 1) { g += Av(140, 92, 1.05) + Av(300, 94, 1.3, '#4F8A3C') + Fo(176, 104, .9) + Fo(156, 108, .9); for (let i = 0; i < 9; i++) g += Pa(`M${24 + i * 36} 106 q-3 -8 -5 -11 M${24 + i * 36} 106 q1 -9 3 -13`, 'none', '#6FA35B', 1.8); }
    } else g += C(180, 71, 54, '#3F7FD0', '#8CB8E8', 3) + Pa('M150 36 q22 -12 34 2 q-4 16 -16 18 q10 14 4 30 q-12 8 -16 -8 q-14 -14 -6 -42z M196 52 q20 -4 28 14 q-4 22 -18 28 q-12 -14 -10 -42z', '#6FA35B', 'none') + [[40, 30], [84, 108], [300, 34], [322, 100], [60, 74]].map(p => C(p[0], p[1], 1.6, '#fff')).join('');
    g += T(180, 160, N[n][1], { fs: 17 }); return { f: [360, 170, g], n: `<b>${N[n][0]}</b>. ${N[n][2]}` };
  });
};
BW.nicho = function (el) {
  // faixas ilustrativas de tolerância: temperatura média (°C) e água (0 = seco, 10 = encharcado)
  const S = [['cacto', 15, 42, 0, 4], ['ipê', 14, 32, 3, 7], ['vitória-régia', 21, 36, 9, 10], ['samambaia', 10, 30, 6, 9], ['araucária', 6, 21, 4, 8], ['musgo', -5, 26, 6, 10]];
  cena(el, [{ id: 'c', r: 'temperatura', a: -5, b: 42, v: 24, u: ' °C' }, { id: 'h', r: 'água', a: 0, b: 10, v: 5 }], s => {
    const X = v => 34 + (v + 5) * 3.6, Y = v => 132 - v * 11.4, cor = ['#D9A441', '#E0C83A', '#2457D6', '#15803D', '#6B4BB5', '#6FA35B']; let g = R(34, 18, 170, 114, '#fff', { s: NV }); let v = [];
    S.forEach((q, i) => { const o = s.c >= q[1] && s.c <= q[2] && s.h >= q[3] && s.h <= q[4]; if (o) v.push(q[0]); g += `<rect x="${X(q[1])}" y="${Y(q[4])}" width="${X(q[2]) - X(q[1])}" height="${Y(q[3]) - Y(q[4])}" fill="${cor[i]}" fill-opacity="${o ? .42 : .1}" stroke="${cor[i]}" stroke-width="1.6"/>` + C(222, 26 + i * 21, 6, o ? cor[i] : '#fff', cor[i], 1.6) + T(234, 30 + i * 21, q[0], { fs: 12.5, a: 'start', c: o ? NV : '#A5AFC2' }); });
    g += C(X(s.c), Y(s.h), 6, VM, '#fff', 2) + T(119, 148, 'frio → quente', { fs: 11, c: CZ }) + T(3, 26, 'água', { fs: 10, c: CZ, a: 'start' });
    return { f: [360, 156, g], n: v.length ? `Aqui vivem bem: <b>${v.join(', ')}</b>. Cada retângulo é o que uma planta <b>aguenta</b>.` : 'Nenhuma destas seis aguenta. Outras, sim: quase todo lugar tem dono.' };
  });
};
BW.costao = function (el) {
  // Paine (1966): de 15 espécies para 8 na área sem a estrela; ritmo ilustrativo
  cena(el, [{ id: 'q', r: 'Estrela-do-mar', op: ['fica', 'retirada'] }, { id: 'm', r: 'meses', a: 0, b: 36, v: 0, st: 3 }], s => {
    const f = s.q ? s.m / 36 : 0, n = Math.round(15 - 7 * f), c = ['#6FA35B', '#D98BA8', '#E9C46A', '#8CB8E8', '#A98560', '#B58BD9', '#C0603A']; let g = Pa('M6 148 L6 60 Q60 14 130 28 Q214 10 250 60 L256 148z', '#9AA3B5');
    for (let i = 0; i < 48; i++) { const x = 24 + (i % 8) * 29 + acaso(i) * 8, y = 58 + Math.floor(i / 8) * 15 + acaso(i + 70) * 5; const m = acaso(i + 200) < .22 + .74 * f, p = Math.floor(acaso(i + 300) * n) % 7; g += m ? G(x, y, .72, Pa('M-8 4 Q-6 -8 6 -7 Q11 0 4 6 Q-4 9 -8 4z', '#3B4A78', NV, 1.2)) : i % 3 ? C(x, y, 4.6, c[p], NV, 1) : El(x, y, 7, 3.6, c[p], NV, 1); }
    if (!s.q) g += Es(90, 74, 17) + Es(188, 112, 15); g += T(306, 62, 'espécies', { fs: 12.5, c: CZ }) + T(306, 96, n, { fs: 32, c: n < 12 ? VM : NV });
    return { f: [360, 154, g], n: !s.q ? 'A estrela come mexilhões e abre <b>vagas</b> na pedra.' : !s.m ? 'Retirou as estrelas. Avance os meses.' : s.m < 20 ? 'Sem quem os coma, os <b>mexilhões</b> tomam a pedra.' : 'Quase só mexilhões. Uma espécie saiu, e outras foram junto.' };
  });
};
BW.teia = function (el) {
  const N = { capim: [180, 140], gafanhoto: [82, 104], rato: [280, 104], sapo: [60, 60], cobra: [172, 60], gaviao: [246, 20] }, nm = { gaviao: 'gavião' }, L = [['capim', 'gafanhoto'], ['capim', 'rato'], ['gafanhoto', 'sapo'], ['sapo', 'cobra'], ['rato', 'cobra'], ['rato', 'gaviao'], ['cobra', 'gaviao']];
  const E = [[{}, 'Siga as setas: elas apontam para <b>quem come</b>.'], [{ gafanhoto: -1, rato: -1, sapo: -1, cobra: -1, gaviao: -1 }, 'Sem o produtor, a teia inteira <b>desaba</b>.'], [{ capim: 1, sapo: -1, cobra: -1, rato: 1 }, 'O sapo, que só come gafanhotos aqui, passa fome. Sobra capim para o rato.'], [{ gafanhoto: 1, capim: -1, cobra: -1 }, 'Gafanhotos à vontade: o capim paga.'], [{ rato: 1, sapo: 1, capim: -1, gaviao: -1 }, 'Mais ratos, menos capim. O gavião perde uma presa e ganha outra.'], [{ cobra: 1, rato: 0, sapo: -1 }, 'Mais cobras, menos sapos. O rato perde um caçador e ganha mais do outro.']];
  cena(el, [{ id: 'q', r: 'Retirar', op: ['ninguém', 'capim', 'gafanhoto', 'sapo', 'cobra', 'gavião'] }], s => {
    const fora = [null, 'capim', 'gafanhoto', 'sapo', 'cobra', 'gaviao'][s.q], [e, n] = E[s.q]; let g = ''; L.forEach(([a, b]) => { const p = N[a], q = N[b], d = Math.hypot(q[0] - p[0], q[1] - p[1]), u = (q[0] - p[0]) / d, w = (q[1] - p[1]) / d, z = a == fora || b == fora, h = Math.min(Math.abs(u) > .01 ? 42 / Math.abs(u) : 99, Math.abs(w) > .01 ? 13 / Math.abs(w) : 99), x2 = q[0] - u * (h + 3), y2 = q[1] - w * (h + 3); g += z ? `<line x1="${p[0] + u * h}" y1="${p[1] + w * h}" x2="${x2}" y2="${y2}" stroke="#D5DDEC" stroke-width="1.6" stroke-dasharray="3 4"/>` : Ln(p[0] + u * h, p[1] + w * h, x2, y2, NV, 1.8) + Pa(`M${x2} ${y2} L${x2 - 7 * u - 4 * w} ${y2 - 7 * w + 4 * u} L${x2 - 7 * u + 4 * w} ${y2 - 7 * w - 4 * u}z`, NV, NV, 1); });
    for (const k in N) { const [x, y] = N[k], z = k == fora, v = e[k]; g += R(x - 40, y - 12, 80, 24, z ? '#F1F3F8' : v > 0 ? '#D6EBDD' : v < 0 ? '#FBDDE1' : '#fff', { r: 8, s: z ? '#C3CAD6' : v > 0 ? VD : v < 0 ? VM : NV }) + T(x, y + 4.5, (nm[k] || k) + (v > 0 ? ' ▲' : v < 0 ? ' ▼' : ''), { fs: 12, c: z ? '#A5AFC2' : NV }); }
    return { f: [360, 158, g], n };
  });
};
BW.piramide = function (el) {
  cena(el, [{ id: 'e', r: 'energia nas plantas', a: 10000, b: 100000, v: 50000, st: 10000, u: ' kcal' }, { id: 'p', r: 'passa', a: 5, b: 20, v: 10, st: 5, u: '%' }], s => {
    const n = ['plantas', 'gafanhotos', 'sapos', 'cobras'], c = ['#6FA35B', '#E9C46A', '#8CB8E8', '#D98BA8']; let g = '', e = s.e; for (let i = 0; i < 4; i++) { const w = Math.max(2.5, 200 * Math.sqrt(e / 100000)), y = 128 - i * 37; g += R(116 - w / 2, y - 15, w, 30, c[i], { r: 3, s: NV, w: 1.2 }) + T(234, y + 1, n[i], { fs: 12, a: 'start', c: CZ }) + T(234, y + 14, fmt(Math.round(e * 100) / 100) + ' kcal', { fs: 12.5, a: 'start' }); e *= s.p / 100; }
    return { f: [360, 150, g], n: `De cada 100 kcal, só <b>${s.p}</b> sobem um degrau; ${100 - s.p} viram movimento, calor e restos. Por isso há poucos caçadores. (Largura reduzida para caber.)` };
  });
};
BW.prato = function (el) {
  // m² por ano para 100 g de proteína (Poore e Nemecek, 2018, valores médios globais, Our World in Data)
  const P = [['tofu', 2.2], ['feijão', 7.3], ['frango', 7.1], ['ovo', 5.7], ['queijo', 39.8], ['carne de boi', 163.6]];
  cena(el, [{ id: 'q', r: 'Proteína', op: P.map(p => p[0]), v: 1 }], s => {
    const v = P[s.q][1]; let g = R(8, 6, 204, 136, '#F4F6FB', { r: 6, s: '#C3CAD6' }), n = Math.round(v); for (let i = 0; i < n; i++) g += R(14 + (i % 17) * 11.4, 12 + Math.floor(i / 17) * 12.6, 9.6, 10.6, '#8CCB6B', { s: '#4F8A3C', w: .8 });
    g += T(284, 40, P[s.q][0], { fs: 14 }) + T(284, 84, dec(v, 1), { fs: 30, c: v > 30 ? VM : VD }) + T(284, 106, 'm² por ano', { fs: 12.5, c: CZ });
    return { f: [360, 148, g], n: 'Terra para produzir <b>100 g de proteína</b>, em média no mundo. ' + (v > 100 ? 'Muito disso é pasto, e parte dele nem serviria para plantar.' : v > 30 ? 'O leite também vem de um animal grande.' : 'Cada quadradinho é 1 m².') };
  });
};
BW.atomo = function (el) {
  const L = { ar: [180, 26], folha: [70, 78], boi: [180, 92], solo: [118, 142], mar: [306, 108] }, V = { ar: [['folha', 'A <b>fotossíntese</b> o prendeu num açúcar.'], ['folha', 'Entrou na folha pela luz do dia.'], ['mar', 'Dissolveu-se na água do <b>mar</b>.']], folha: [['boi', 'O boi comeu a folha.'], ['ar', 'A própria planta <b>respirou</b> e o soltou.'], ['solo', 'A folha caiu.']], boi: [['ar', 'O boi <b>respirou</b>: voltou a ser CO₂.'], ['solo', 'Virou esterco.']], solo: [['ar', 'Fungos e bactérias o soltaram na <b>decomposição</b>.'], ['ar', 'Um bichinho do solo o respirou.']], mar: [['ar', 'O mar o devolveu ao <b>ar</b>.'], ['ar', 'Uma alga o usou e depois o respirou.']] };
  let p = 'ar', a = null, k = 0, n = 'Você é um átomo de <b>carbono</b>, num CO₂ do ar.';
  cena(el, [{ id: 'go', bt: 'Próximo passo', on: () => { const [q, t] = pick(V[p]); a = p; p = q; k++; n = t; } }, { id: 'zz', bt: 'Recomeçar', c: 'alt', on: () => { p = 'ar'; a = null; k = 0; n = 'De volta ao ar.'; } }], () => {
    let g = R(4, 4, 352, 158, '#E6F1FB', { r: 10, s: NV }) + Pa('M5 116 Q120 100 236 118 L236 161 L14 161 Q5 161 5 152z', '#C9A27A', 'none') + Pa('M236 116 q15 -7 30 0 t30 0 t30 0 t29 0 L355 152 Q355 161 346 161 L236 161z', '#6FA8E0', 'none');
    g += Pa('M70 114 L70 70 M70 94 q-24 -2 -26 -22 q22 0 26 22 M70 84 q24 -4 26 -24 q-22 2 -26 24', '#6FA35B', NV, 1.6) + G(180, 92, 1, [-15, -9, 9, 15].map(i => Ln(i, 6, i, 20, NV, 3)).join('') + El(0, 0, 23, 12, '#F3E3C3', NV, 1.5) + C(-7, -3, 5, MR) + El(27, -8, 8, 6, '#F3E3C3', NV, 1.5) + C(28, -10, 1.2, NV));
    g += T(222, 30, 'ar', { fs: 12, c: CZ }) + T(30, 60, 'folha', { fs: 12, c: CZ }) + T(180, 70, 'boi', { fs: 12, c: CZ }) + T(160, 148, 'solo', { fs: 12 }) + T(306, 146, 'mar', { fs: 12, c: '#fff' });
    if (a) g += `<line x1="${L[a][0]}" y1="${L[a][1]}" x2="${L[p][0]}" y2="${L[p][1]}" stroke="${LJ}" stroke-width="2.4" stroke-dasharray="4 5"/>`; g += C(L[p][0], L[p][1], 11, NV, '#fff', 2) + T(L[p][0], L[p][1] + 4.5, 'C', { fs: 13, c: '#fff' });
    return { f: [360, 166, g], n: `${n} ${k ? `Passos: <b>${k}</b>. O átomo é sempre o mesmo.` : ''}` };
  });
};
BW.keeling = function (el) {
  // médias anuais aproximadas de Mauna Loa (NOAA); respiração sazonal de cerca de 6 ppm, pico em maio
  const P = [[1958, 315], [1970, 325.7], [1980, 338.8], [1990, 354.4], [2000, 369.7], [2010, 390.1], [2020, 414.2], [2024, 424.6]], v = a => { let i = 1; while (i < P.length - 1 && P[i][0] < a) i++; const [x, y] = P[i - 1], [z, w] = P[i]; return y + (w - y) * (a - x) / (z - x); }, saz = t => 3.1 * Math.sin((t - Math.floor(t) - .12) * 2 * Math.PI);
  cena(el, [{ id: 'q', r: 'Ver', op: ['tudo', 'três anos'] }, { id: 'a', r: 'ano', a: 1958, b: 2024, v: 1958, fmt: x => '' + x }], s => {
    let g = '', d = ''; const z = s.q, a0 = z ? Math.min(s.a, 2021) : 1958, a1 = z ? a0 + 3 : s.a, X = t => 44 + (z ? (t - a0) / 3 : (t - 1958) / 66) * 296, b = z ? v(a0) - 6 : 305, c = z ? v(a0 + 3) + 6 : 435, Y = p => 128 - (p - b) / (c - b) * 112;
    for (let t = a0; t <= a1 + 1e-6; t += z ? .04 : .125) d += (d ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(v(t) + saz(t)).toFixed(1);
    g += Ln(44, 128, 344, 128, NV, 1.6) + Ln(44, 128, 44, 12, NV, 1.6) + (z ? [0, 1, 2, 3] : [0, 22, 44, 66]).map(i => T(X(a0 + i), 146, a0 + i, { fs: 11, c: CZ })).join('') + (z ? [] : [320, 360, 400]).map(p => T(38, Y(p) + 4, p, { fs: 11, c: CZ, a: 'end' }) + Ln(44, Y(p), 340, Y(p), '#E3E9F4', 1)).join('') + (d ? Pa(d, 'none', VM, 2) : '');
    if (z) g += T(X(a0 + .9), 22, 'sobe: inverno no Norte', { fs: 11, c: CZ, a: 'start' }) + T(X(a0 + .9), 122, 'desce: as folhas crescem', { fs: 11, c: VD, a: 'start' }); else g += C(X(s.a), Y(v(s.a) + saz(s.a)), 4, VM);
    return { f: [360, 152, g], n: z ? 'Todo ano, um sobe e desce: a Terra <b>respira</b>. As grandes matas estão no Norte.' : `Em <b>${s.a}</b>: cerca de <b>${Math.round(v(s.a))}</b> moléculas de CO₂ em cada milhão. ${s.a > 2010 ? 'A linha sobe cada vez mais depressa.' : ''}` };
  });
};
BW.acacia = function (el) {
  cena(el, [{ id: 'q', r: 'Formigas', op: ['com', 'sem'] }, { id: 'm', r: 'meses', a: 0, b: 10, v: 0 }], s => {
    const f = s.q ? Math.max(.12, 1 - s.m * .16) : 1, h = s.q ? 40 + 4 * Math.min(s.m, 2) - Math.max(0, s.m - 2) * 3 : 40 + s.m * 8.4, n = 3 + Math.round((s.q ? 1 : 1 + s.m / 2)); let g = R(4, 4, 224, 158, '#EAF3DF', { r: 10, s: NV }) + R(5, 146, 222, 15, '#C9A27A');
    g += Pa(`M116 147 L116 ${147 - h}`, 'none', MR, 5); for (let i = 0; i < n; i++) { const y = 140 - (i + .8) * h / n, e = i % 2 ? 1 : -1, w = 26 + (n - i) * 5; g += Pa(`M116 ${y + 6} L${116 + e * w} ${y - 5}`, 'none', MR, 3); for (let j = 0; j < 5; j++) if (acaso(i * 7 + j + 3) < f) g += El(116 + e * (8 + j * w / 5), y - 6 - j, 6, 3, '#4F8A3C', NV, .8); if (!s.q) g += Fo(116 + e * w * .5, y - 1, .7); }
    if (s.q) { for (let i = 0; i < s.m; i++) g += Pa(`M${26 + (i * 41) % 180} 147 q${i % 2 ? 9 : -9} -${10 + s.m * 3} ${i % 2 ? 2 : -2} -${20 + s.m * 5}`, 'none', '#7FB069', 2.4); for (let i = 0; i < Math.min(5, s.m); i++) g += El(104 + acaso(i) * 28, 138 - acaso(i + 4) * h * .9, 5, 3.6, '#5B4BB5', NV, 1); }
    g += T(292, 48, 'altura', { fs: 12, c: CZ }) + T(292, 74, Math.round(h * 1.5) + ' cm', { fs: 19 }) + T(292, 108, 'folhas', { fs: 12, c: CZ }) + T(292, 134, Math.round(f * 100) + '%', { fs: 19, c: f < .5 ? VM : VD });
    return { f: [360, 166, g], n: !s.m ? 'Duas mudas iguais. Avance os meses.' : s.q ? (s.m < 5 ? 'Besouros sobem, o mato encosta, e ninguém os expulsa.' : 'Virou um <b>toco</b>, abafado pelo mato.') : 'Quem pousa leva picada, e o mato em volta é <b>podado</b>.' };
  });
};
BW.lince = function (el) {
  // modelo presa-predador com teto para as lebres; mostra a oscilação e o atraso, sem pretender os valores reais
  const roda = l0 => { let h = 20, l = l0, o = [[h, l]]; for (let i = 1; i <= 800; i++) { for (let j = 0; j < 5; j++) { const dt = .01, c = .055 * h * l; h += dt * (1.05 * h * (1 - h / 900) - c); l += dt * (.0125 * h * l - .55 * l); } o.push([h, l]); } return o; };
  cena(el, [{ id: 'l', r: 'linces no começo', a: 0, b: 30, v: 10, st: 5 }, { id: 'a', r: 'anos', a: 0, b: 40, v: 40 }], s => {
    const o = roda(s.l), M = s.l ? Math.max(...o.map(q => q[0])) : 900, k = 106 / M, X = i => 30 + i / 800 * 312, D = e => o.slice(0, s.a * 20 + 1).filter((_, i) => i % 4 == 0).map((q, i) => (i ? 'L' : 'M') + X(i * 4).toFixed(1) + ' ' + (130 - q[e] * k * (e ? 1.6 : 1)).toFixed(1)).join(''), u = o[s.a * 20];
    let g = Ln(30, 130, 346, 130, NV, 1.6) + Ln(30, 130, 30, 14, NV, 1.6) + [0, 10, 20, 30, 40].map(i => T(X(i * 20), 147, i, { fs: 11, c: CZ })).join('') + Pa(D(0), 'none', MR, 2.6) + (s.l ? Pa(D(1), 'none', VM, 2.6) : '') + Lo(262, 12, .8) + T(276, 14, fmt(Math.round(u[0])), { fs: 13, a: 'start', c: MR }) + (s.l ? Li(150, 10, .7) + T(170, 14, fmt(Math.round(u[1])), { fs: 13, a: 'start', c: VM }) : '');
    return { f: [360, 152, g], n: !s.l ? 'Sem linces, as lebres sobem até o <b>teto</b> da comida.' : 'As lebres sobem primeiro, e os linces vêm <b>atrás</b>. Com muitos linces, elas caem, e eles também. (Modelo simples, números inventados.)' };
  });
};
BW.teto = function (el) {
  cena(el, [{ id: 'k', r: 'comida para', a: 200, b: 1000, v: 600, st: 100, u: ' peixes' }, { id: 'p', r: 'cresce', a: 20, b: 100, v: 60, st: 20, u: '% ao ano' }], s => {
    const X = i => 40 + i * 20, Y = n => 128 - n / 1000 * 110; let d = '', e = '', n = 10, m = 10, y = -1, g = Ln(40, 128, 344, 128, NV, 1.6) + Ln(40, 128, 40, 12, NV, 1.6);
    for (let i = 0; i <= 15; i++) { d += (i ? 'L' : 'M') + X(i) + ' ' + Y(n).toFixed(1); if (m <= 1000) e += (i ? 'L' : 'M') + X(i) + ' ' + Y(m).toFixed(1); g += C(X(i), Y(n), 2.6, AZ); if (y < 0 && n >= .95 * s.k) y = i; n += n * s.p / 100 * (1 - n / s.k); m *= 1 + s.p / 100; }
    g += `<line x1="40" y1="${Y(s.k)}" x2="344" y2="${Y(s.k)}" stroke="${VM}" stroke-width="2" stroke-dasharray="6 5"/>` + T(340, Y(s.k) + 15, 'teto', { fs: 12, c: VM, a: 'end' }) + `<path d="${e}" fill="none" stroke="#A5AFC2" stroke-width="2" stroke-dasharray="3 4"/>` + Pa(d, 'none', AZ, 2.8) + [0, 5, 10, 15].map(i => T(X(i), 146, i, { fs: 11, c: CZ })).join('') + T(34, Y(s.k) + 4, s.k, { fs: 11, c: VM, a: 'end' });
    return { f: [360, 152, g], n: (y < 0 ? 'Em 15 anos, ainda não chegou ao teto.' : `Chega perto do teto no ano <b>${y}</b>.`) + ' A linha cinza é o que haveria se comida e espaço não acabassem.' };
  });
};
BW.ilha = function (el) {
  // plantas superiores encontradas: 1 em 1965, cerca de 10 em 1985, 69 até 2008; área: 2,7 km² em 1967, cerca de metade hoje
  const P = [[1963, 0], [1965, 1], [1975, 8], [1985, 20], [1990, 30], [2000, 54], [2008, 69], [2020, 78]], v = a => { let i = 1; while (P[i][0] < a) i++; const [x, y] = P[i - 1], [z, w] = P[i]; return Math.round(y + (w - y) * (a - x) / (z - x)); };
  cena(el, [{ id: 'a', r: 'ano', a: 1963, b: 2020, v: 1963, fmt: x => '' + x }], s => {
    const a = s.a, k = a < 1967 ? .55 + (a - 1963) * .1125 : 1 - (a - 1967) / 53 * .3, n = v(a), w = 126 * k; let g = R(4, 4, 352, 112, '#DCEBFA', { r: 10 }) + Pa(`M${130 - w} 108 Q${130 - w * .8} ${108 - 46 * k} ${130 - w * .3} ${108 - 58 * k} L${130 + w * .1} ${108 - 52 * k} Q${130 + w * .7} ${108 - 40 * k} ${130 + w} 108z`, '#6B6470');
    if (a < 1968) g += [0, 1, 2, 3].map(i => C(122 + i * 5, 108 - 60 * k - i * 11, 9 + i * 2.5, '#9AA3B5')).join('') + Pa(`M${130 - w * .22} ${108 - 56 * k} q6 -16 12 0`, LJ, VM, 1.4);
    if (a > 1985) g += El(130 + w * .28, 108 - 33 * k, lim((a - 1985) * 1.6, 0, 40), lim((a - 1985) * .35, 0, 9), '#6FA35B');
    for (let i = 0; i < Math.min(n, 40); i++) { const x = 130 + (acaso(i + 3) * 1.1 - .45) * w, y = 104 - acaso(i + 90) * 30 * k; g += Pa(`M${x} ${y} q-2 -5 -4 -7 M${x} ${y} q1 -5 4 -8`, 'none', '#3E7A33', 1.6); }
    if (a > 1985) for (let i = 0; i < Math.min(7, (a - 1984) / 3); i++) { const x = 60 + i * 28, y = 26 + (i * 13) % 22; g += Pa(`M${x - 8} ${y - 3} q5 -5 8 2 q3 -7 8 -2`, 'none', NV, 1.8); }
    g += R(4, 106, 352, 48, '#5B93D0', { r: 8 }) + T(304, 34, 'plantas já vistas', { fs: 11, c: CZ }) + T(304, 62, n, { fs: 24 }) + T(180, 136, a < 1968 ? 'erupção' : a < 1986 ? 'mar e vento trazem sementes' : 'as gaivotas trazem sementes e adubo', { fs: 12.5, c: '#fff' });
    return { f: [360, 158, g], n: a < 1965 ? 'Só lava e cinza. A ilha cresce.' : a < 1967 ? 'A <b>primeira plantinha</b>, trazida pelo mar.' : a < 1986 ? 'Poucas plantas: falta solo, falta adubo. E as ondas comem a ilha.' : 'Com as <b>gaivotas</b>, o verde dispara, mesmo numa ilha que encolhe.' };
  });
};
BW.bioma = function (el) {
  // faixas simplificadas do diagrama de Whittaker
  const q = (t, p) => t < -5 ? ['tundra', 'baixinha: musgos e líquens sobre chão gelado', '#B9C9BE', 0] : t < 4 ? p < 300 ? ['tundra', 'baixinha: musgos e líquens sobre chão gelado', '#B9C9BE', 0] : ['taiga', 'pinheiros em forma de cone, que a neve não quebra', '#4F7F6B', 5] : p < 250 ? ['deserto', 'plantas que guardam água e raízes fundas', '#E9C98A', 0] : t < 18 ? p < 700 ? ['campo', 'capim sem fim, como no Pampa', '#C9D68A', 0] : ['floresta temperada', 'folhas que caem no outono', '#C98A4A', 5] : p < 750 ? ['mata seca', 'folhas que caem na seca, como na Caatinga', '#C9B08A', 3] : p < 1500 ? ['savana', 'capim e árvores tortas, como no Cerrado', '#B5C46A', 2] : ['floresta tropical', 'verde o ano todo, como na Amazônia', '#3E7A33', 7];
  cena(el, [{ id: 'c', r: 'temperatura média', a: -10, b: 30, v: 25, u: ' °C' }, { id: 'p', r: 'chuva por ano', a: 50, b: 3000, v: 2000, st: 50, u: ' mm' }], s => {
    const [n, d, c, k] = q(s.c, s.p); let g = R(4, 4, 352, 120, s.c < 4 ? '#E3EBF7' : '#CFE3F7', { r: 10, s: NV }) + Pa('M5 96 Q180 84 355 96 L355 114 Q355 123 346 123 L14 123 Q5 123 5 114z', c, 'none') + (s.c > 15 ? C(322, 30, 14, AM) : ''); for (let i = 0; i < Math.min(12, s.p / 200); i++) g += Ln(24 + i * 24, 16 + (i % 2) * 8, 20 + i * 24, 28 + (i % 2) * 8, AZ, 2);
    for (let i = 0; i < k; i++) { const x = 180 + (i - (k - 1) / 2) * (k > 5 ? 46 : 58); g += n == 'taiga' ? Pa(`M${x} 48 L${x - 15} 98 L${x + 15} 98z`, '#3E6B57', NV, 1.4) : n == 'mata seca' ? Pa(`M${x} 102 L${x} 72 M${x} 84 L${x - 13} 66 M${x} 78 L${x + 12} 60`, 'none', MR, 3) : Av(x, 100, n == 'savana' ? .95 : 1.45, n == 'floresta temperada' ? '#D98A3A' : i % 2 ? '#3E7A33' : '#5B9A4A'); }
    if (n == 'deserto') g += [90, 236].map(x => Pa(`M${x} 104 L${x} 62 M${x} 84 L${x - 14} 84 L${x - 14} 70 M${x} 78 L${x + 14} 78 L${x + 14} 66`, 'none', '#4F8A3C', 7)).join(''); if (n == 'campo' || n == 'savana' || n == 'tundra') for (let i = 0; i < 20; i++) g += Pa(`M${18 + i * 17} 106 q-2 -7 -4 -10 M${18 + i * 17} 106 q1 -8 4 -11`, 'none', n == 'tundra' ? '#7A8F80' : '#7F9A3A', 1.7);
    g += T(180, 146, n, { fs: 17 }); return { f: [360, 156, g], n: d[0].toUpperCase() + d.slice(1) + '. (Fronteiras simplificadas: solo e fogo também contam.)' };
  });
};
BW.mercurio = function (el) {
  const N = ['água', 'plâncton', 'peixinho', 'peixão', 'gente'];
  cena(el, [{ id: 'd', r: 'na água', a: 1, b: 9, v: 1, fmt: x => '' + x }, { id: 'q', r: 'Quem', op: N }], s => {
    const v = s.d * 10 ** s.q; let g = R(4, 4, 226, 130, '#DCEBFA', { r: 10, s: NV }), n = Math.min(260, Math.round(s.d * [1, 6, 14, 22, 28][s.q]));
    g += [() => Pa('M20 40 q14 -8 28 0 t28 0 t28 0 t28 0 t28 0 t28 0', 'none', '#6FA8E0', 2.4), () => [...Array(9)].map((_, i) => El(38 + (i % 3) * 78, 30 + Math.floor(i / 3) * 39 + (i % 2) * 4, 12, 8, '#8CCB9B', NV, 1.2)).join(''), () => Px(122, 70, 2.6, '#8CB8E8'), () => Px(124, 70, 4, '#7A8AB8'), () => C(117, 38, 20, '#E9B88F', NV, 1.6) + Pa('M80 132 Q80 66 117 66 Q154 66 154 132z', '#8CB8E8', NV, 1.6)][s.q]();
    for (let i = 0; i < n; i++) { let x, y; if (s.q == 0) { x = 20 + acaso(i + 5) * 194; y = 20 + acaso(i + 77) * 100; } else if (s.q == 1) { const j = i % 9; x = 38 + (j % 3) * 78 + (acaso(i) - .5) * 14; y = 30 + Math.floor(j / 3) * 39 + (j % 2) * 4 + (acaso(i + 40) - .5) * 8; } else { const r = Math.sqrt((i + .5) / n), t = i * 2.4, A = [0, 0, [122, 70, 38, 20], [124, 70, 58, 32], [117, 102, 26, 26]][s.q]; x = A[0] + A[2] * r * Math.cos(t); y = A[1] + A[3] * r * Math.sin(t); } g += C(x.toFixed(1), y.toFixed(1), 1.8, VM); }
    g += T(294, 44, N[s.q], { fs: 14 }) + T(294, 80, fmt(v), { fs: v > 9999 ? 21 : 26, c: VM }) + T(294, 100, v == 1 ? 'unidade' : 'unidades', { fs: 12, c: CZ });
    return { f: [360, 140, g], n: s.q == 0 ? 'Quase nada. Dá para beber?' : `<b>${fmt(10 ** s.q)}</b> vezes mais que na água. ${s.q > 2 ? 'O veneno de muitas presas, num corpo só.' : 'Cada um come muitos do degrau de baixo.'} (Modelo: vezes 10 por degrau.)` };
  });
};
