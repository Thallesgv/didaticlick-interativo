// B39 · Biomas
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
const arv = (x, y, k = 1, c = VF) => G(x, y, k, Ln(0, 0, 0, -16, MR, 4) + C(0, -24, 11, c, NV, 1.4));
const capim = (x, y, k = 1, c = VD) => G(x, y, k, Pa('M-6 0 q1 -9 -3 -13 M0 0 v-16 M6 0 q-1 -9 3 -13', 'none', c, 2));
// 1
BW.chimbo = function (el) {
  cena(el, [{ id: 'h', r: 'altitude (m)', a: 0, b: 6200, v: 1800, st: 200 }], s => {
    const t = 26 - s.h * .0055, Y = h => 104 - h * .0148; const Z = [[0, 1000, '#2F7A4A', 'floresta quente'], [1000, 3000, '#5FA653', 'mata de montanha'], [3000, 4400, '#B9CF7A', 'campos frios'], [4400, 4900, '#B9B2A2', 'só líquens'], [4900, 6260, '#FFFFFF', 'gelo e rocha']], W = h => 96 * (1 - h / 6500) + 3, z = Z.find(q => s.h < q[1]) || Z[4]; const g = Z.map(q => Pa(`M${112 - W(q[0])} ${Y(q[0])} L${112 + W(q[0])} ${Y(q[0])} L${112 + W(q[1])} ${Y(q[1])} L${112 - W(q[1])} ${Y(q[1])} Z`, q[2], NV, 1.3)).join('') + C(112 - W(s.h), Y(s.h), 5.5, VM, NV, 1.5) + T(290, 38, dec(t, 0) + ' °C', { fs: 21, c: t < 5 ? AZ : OR }) + T(290, 58, z[3], { fs: 11.5, c: VD }) + T(290, 76, fmt(s.h) + ' m', { fs: 11, c: CZ }); return { f: [360, 112, g], n: (s.h > 5900 ? 'Perto daqui, em 1802, a equipe de Humboldt teve de <b>voltar</b>.' : 'Subir a montanha é como viajar para os <b>polos</b>: esfria, e as plantas mudam.') + ' (Limites aproximados.)' };
  });
};
BW.clima = function (el) {
  cena(el, [{ id: 't', r: 'temperatura (°C)', a: -10, b: 30, v: 24, st: 2 }, { id: 'p', r: 'chuva no ano (mm)', a: 0, b: 3000, v: 1400, st: 100 }], s => {
    const X = t => 16 + (t + 10) * 5, Y = p => 100 - p * .029; const b = s.t < -2 ? ['tundra', 0] : s.t < 4 ? ['taiga', 1] : s.p < 300 ? ['deserto', 2] : s.t < 19 ? (s.p < 700 ? ['campos', 3] : ['floresta temperada', 4]) : s.p < 800 ? ['caatinga', 5] : s.p < 1700 ? ['savana', 6] : ['floresta tropical', 7]; const F = ['#CFE0F5', '#7FA8A0', '#F1D9A0', '#C9DB8C', '#8DBB6B', '#E0B878', '#C6B24E', '#2F7A4A'], r = (t0, t1, p0, p1, i) => R(X(t0), Y(p1), X(t1) - X(t0), Y(p0) - Y(p1), F[i]); const g = r(-10, -2, 0, 3000, 0) + r(-2, 4, 0, 3000, 1) + r(4, 30, 0, 300, 2) + r(4, 19, 300, 700, 3) + r(4, 19, 700, 3000, 4) + r(19, 30, 300, 800, 5) + r(19, 30, 800, 1700, 6) + r(19, 30, 1700, 3000, 7) + Ln(16, 100, 216, 100, NV, 2) + Ln(16, 100, 16, 12, NV, 2) + C(X(s.t), Y(s.p), 6, VM, '#fff', 2) + T(290, 52, b[0], { fs: b[0].length > 12 ? 12.5 : 17, c: AZ }) + T(116, 111, 'frio → quente', { fs: 9, c: CZ }) + T(290, 72, 'mais alto: mais chuva', { fs: 9.5, c: CZ }); return { f: [360, 114, g], n: 'Calor e chuva decidem quase tudo. Na natureza, as divisas são <b>suaves</b>, e o solo também conta. (Limites simplificados.)' };
  });
};
// 2
BW.gigante = function (el) {
  const L = [['você', 1.6], ['prédio de 10 andares', 30], ['mata comum', 40], ['angelim-vermelho', 88.5]];
  cena(el, [{ id: 'k', r: 'Compare com o angelim', op: L.slice(0, 3).map(l => l[0]), v: 1 }], s => {
    const l = L[s.k], e = 1.05, h = l[1] * e; const g = Ln(10, 104, 214, 104, NV, 2) + Pa('M150 104 L153 24 L161 24 L164 104 Z', MR, NV, 1.5) + El(157, 24, 44, 13, VF, NV, 1.6) + El(140, 16, 20, 9, '#3F8E58', NV, 1.2) + (s.k == 0 ? Ln(60, 104, 60, 102, VM, 5) + C(60, 100.6, 1.8, VM) : s.k == 1 ? R(40, 104 - h, 34, h, '#B9C0CC', { s: NV, w: 1.4 }) + Array.from({ length: 10 }, (_, i) => R(46, 104 - h + 1.4 + i * 3.1, 22, 1.5, '#fff')).join('') : Ln(56, 104, 56, 104 - h + 10, MR, 4) + El(56, 104 - h + 9, 24, 10, '#5FA653', NV, 1.4)) + T(290, 40, '88,5 m', { fs: 21, c: VD }) + T(290, 58, 'o angelim', { fs: 10.5, c: CZ }) + T(290, 82, dec(88.5 / l[1], l[1] > 20 ? 1 : 0) + ' vezes', { fs: 14, c: OR }); return { f: [360, 110, g], n: ['Ele tem a altura de mais de <b>cinquenta</b> pessoas, uma sobre a outra.', 'Quase <b>três</b> prédios de dez andares.', 'O dossel comum fica muito <b>abaixo</b>.'][s.k] + ' (Medidas de comparação aproximadas.)' };
  });
};
BW.andares = function (el) {
  cena(el, [{ id: 'h', r: 'altura na mata (m)', a: 0, b: 50, v: 2, st: 2 }], s => {
    const lz = s.h >= 42 ? 100 : s.h >= 26 ? 20 + (s.h - 26) * 5 : s.h >= 10 ? 5 + (s.h - 10) * .94 : 1 + s.h * .4, Y = h => 104 - h * 1.86; const a = (x, h, r, c) => Ln(x, 104, x, Y(h), MR, 3.4) + El(x, Y(h), r, r * .5, c, NV, 1.2); const g = R(8, 6, 206, 98, '#E8F1FC', { r: 6 }) + a(178, 46, 26, '#8FCFA0') + a(40, 34, 28, '#4E9A5F') + a(92, 36, 28, '#4E9A5F') + a(142, 33, 26, '#4E9A5F') + a(66, 17, 16, '#357A48') + a(116, 15, 16, '#357A48') + a(166, 16, 14, '#357A48') + R(8, 100, 206, 6, TE) + Ln(8, Y(s.h), 214, Y(s.h), VM, 2.4) + T(290, 42, dec(lz, 0) + '%', { fs: 22, c: OR }) + T(290, 60, 'da luz chega', { fs: 10.5, c: CZ }) + T(290, 82, s.h >= 42 ? 'emergentes' : s.h >= 26 ? 'dossel' : s.h >= 6 ? 'sub-bosque' : 'chão', { fs: 13, c: VD }); return { f: [360, 112, g], n: (s.h < 6 ? 'Quase escuro: folhas <b>largas</b> e mudas que esperam uma clareira.' : s.h < 26 ? 'Palmeiras e árvores jovens vivem da <b>sobra</b> de luz.' : s.h < 42 ? 'As copas se tocam. Aqui mora a maior parte dos <b>bichos</b>.' : 'Poucas gigantes furam o teto e pegam sol e <b>vento</b>.') + IL };
  });
};
// 3
BW.bando = function (el) {
  const L = [['1994', 8, 'O primeiro censo acha de 7,5 a 8,5 mil. Caçadores de filhotes tiram <b>centenas</b> por ano dos ninhos.'], ['2010', 11, 'Um só dormitório, na serra catarinense, reúne umas <b>11 mil</b> aves.'], ['depois', 22, 'Com pesquisa, ninhos de madeira e fiscalização, a conta passa de <b>20 mil</b>.']];
  cena(el, [{ id: 'k', r: 'Contagem', op: L.map(l => l[0]) }], s => {
    const l = L[s.k]; let g = R(6, 6, 208, 100, '#E3F0FB', { r: 8 }); for (let i = 0; i < l[1]; i++) g += G(22 + (i % 8) * 25.5, 24 + Math.floor(i / 8) * 32, .8, Pa('M-12 -4 Q-6 -12 0 -2 Q6 -12 12 -4 Q6 -4 2 5 L0 11 L-2 5 Q-6 -4 -12 -4 Z', VD, NV, 1.3) + C(0, -4, 3, VM)); g += T(290, 46, 'uns ' + l[1] + ' mil', { fs: 17, c: VD }) + T(290, 64, 'papagaios-charão', { fs: 10, c: CZ }) + T(290, 86, 'cada um: mil', { fs: 9.5, c: CZ }); return { f: [360, 112, g], n: l[2] };
  });
};
BW.borda = function (el) {
  cena(el, [{ id: 'n', r: 'pedaços', op: ['1', '4', '16', '64'], v: 1 }], s => {
    const k = Math.pow(2, s.n), lado = 2000 / k, inn = Math.max(0, lado - 200), pc = Math.round(inn * inn / lado / lado * 100), L = 88, gap = 2.6 * s.n, w = (L - gap * (k - 1) / 2) / k; let g = R(56, 8, 104, 100, '#F1E3C2', { r: 4 }); for (let i = 0; i < k * k; i++) { const x = 63 + (i % k) * (w + gap / 2), y = 13 + Math.floor(i / k) * (w + gap / 2), m = w * 100 / lado; g += R(x, y, w, w, '#F2C14E', { s: NV, w: .8 }) + (inn > 0 ? R(x + m, y + m, w - 2 * m, w - 2 * m, VF) : ''); } g += T(290, 42, pc + '%', { fs: 23, c: VD }) + T(290, 60, 'é mata de verdade', { fs: 10, c: CZ }) + T(290, 82, 'amarelo: borda', { fs: 10.5, c: OR }); return { f: [360, 114, g], n: 'São 400 hectares, com 100 m de borda <b>seca e ventosa</b>. Picar a mata estraga até o que sobrou. (A largura da borda varia.)' };
  });
};
// 4
BW.raiz = function (el) {
  cena(el, [{ id: 'm', r: 'mês (1 a 12)', a: 1, b: 12, v: 8, st: 1 }], s => {
    const ch = [9, 8, 7, 3, 1.5, .5, .4, .5, 2, 5, 7, 9][s.m - 1], sec = Math.max(4, 44 - ch * 4.6), cor = ch < 2 ? '#C9A23A' : VD; const g = R(8, 38, 206, 70, TE) + R(8, 38, 206, sec, '#DDBB86') + R(8, 92, 206, 16, '#4F7FD0') + Ln(150, 38, 150, 30, MR, 5) + Pa('M150 36 q-10 -8 -8 -18 M150 34 q12 -6 14 -16', 'none', MR, 4) + C(140, 15, 9, VF, NV, 1.3) + C(164, 15, 10, VF, NV, 1.3) + Pa('M150 38 Q146 66 152 94 M150 52 q-14 10 -18 26 M151 62 q12 8 16 26', 'none', '#F3E6CC', 3) + [30, 50, 70, 92].map(x => capim(x, 38, .9, cor) + Pa(`M${x} 38 v12 M${x} 40 l-5 8 M${x} 40 l5 8`, 'none', '#F3E6CC', 1.5)).join('') + T(290, 38, ch < 2 ? 'capim seco' : 'capim verde', { fs: 14, c: ch < 2 ? OR : VD }) + T(290, 58, 'árvore verde', { fs: 14, c: VF }) + T(290, 84, 'azul: água funda', { fs: 10, c: AZ }); return { f: [360, 112, g], n: (ch < 2 ? 'O solo secou <b>por cima</b>. O capim morre na parte de fora; a árvore segue transpirando.' : 'Chove, e há água para <b>todos</b>.') + IL };
  });
};
BW.casca = function (el) {
  cena(el, [{ id: 'c', r: 'casca (mm)', a: 2, b: 30, v: 6, st: 2 }, { id: 't', r: 'minutos de fogo', a: 1, b: 5, v: 2, st: 1 }], s => {
    const t = 28 + 420 * Math.exp(-s.c / (3.2 + s.t * 1.3)), viva = t < 60; const g = Pa('M58 106 q-14 -26 4 -46 q0 14 8 18 q4 -18 -2 -30 q24 18 16 58 Z M168 106 q14 -26 -4 -46 q0 14 -8 18 q-4 -18 2 -30 q-24 18 -16 58 Z', OR, VM, 1.5) + C(112, 58, 24 + s.c * .75, '#8A5A33', NV, 1.6) + C(112, 58, 24, '#EBCB98', NV, 1.4) + C(112, 58, 21, viva ? '#8FCFA0' : '#D9A08F', 'none') + C(112, 58, 17, '#EBCB98') + T(290, 42, dec(Math.min(t, 400), 0) + ' °C', { fs: 20, c: viva ? VD : VM }) + T(290, 60, 'sob a casca', { fs: 10, c: CZ }) + T(290, 84, viva ? 'rebrota' : 'morre', { fs: 15, c: viva ? VD : VM }); return { f: [360, 112, g], n: 'Perto de <b>60 °C</b>, a camada viva morre. A casca grossa é um <b>casaco</b> contra fogo rápido.' + IL };
  });
};
// 5
BW.murundu = function (el) {
  cena(el, [{ id: 'a', r: 'campos de futebol', a: 1, b: 9, v: 4, st: 1 }, { id: 'd', r: 'distância entre eles (m)', a: 10, b: 40, v: 20, st: 10 }], s => {
    const ar = s.a * 7140, n = Math.round(ar / s.d / s.d), L = Math.sqrt(ar), e = 98 / L; let g = R(62, 7, 98, 98, '#E6C99A', { s: NV, w: 1.4 }); const q = Math.floor(L / s.d); for (let i = 0; i < q; i++) for (let j = 0; j < q; j++) g += C(62 + (i + .5 + (acaso(i * 31 + j) - .5) * .3) * 98 / q, 7 + (j + .5 + (acaso(i + j * 47) - .5) * .3) * 98 / q, Math.max(1.4, Math.min(8, 4.5 * e)), '#A5692F', NV, .7); g += T(290, 46, 'uns ' + n, { fs: 21, c: OR }) + T(290, 64, 'murundus', { fs: 11, c: CZ }) + T(290, 86, s.d == 20 ? 'como na Bahia' : '', { fs: 10.5, c: VD }); return { f: [360, 112, g], n: 'Na Bahia, ficam a uns <b>20 metros</b> uns dos outros. Do alto, parecem bolinhas arrumadas por alguém. (Campo de 7 140 m².)' };
  });
};
BW.folhas = function (el) {
  cena(el, [{ id: 'm', r: 'mês (1 a 12)', a: 1, b: 12, v: 3, st: 1 }, { id: 'k', r: 'A planta', op: ['perde as folhas', 'guarda todas'] }], s => {
    const ch = [60, 90, 130, 100, 40, 15, 8, 5, 5, 8, 20, 40][s.m - 1], f = s.k ? 1 : lim(ch / 60, 0, 1), gasta = Math.round(10 + 90 * f), ok = ch >= 40 || !s.k; let c = ''; for (let i = 0; i < 22; i++) if (i < 22 * f) c += El(62 + (i * 37) % 84, 16 + (i * 23) % 44, 6, 3.4, ok ? VD : '#B98A3A', NV, .8); const g = R(8, 92, 206, 14, ch < 30 ? '#E0C18E' : TE) + Pa('M104 92 Q100 72 104 56 M104 66 Q88 50 66 42 M104 58 Q118 38 140 26 M103 56 Q98 34 92 18 M122 40 q14 6 24 6', 'none', '#B9AFA0', 4.5) + c + T(290, 36, 'chuva: ' + ch + ' mm', { fs: 12.5, c: AZ }) + T(290, 58, 'gasta ' + gasta + '%', { fs: 15, c: OR }) + T(290, 74, 'da água que podia', { fs: 9.5, c: CZ }); return { f: [360, 110, g], n: (ok ? (f < .3 ? 'Sem folhas, quase não perde água. Parece morta, mas está <b>esperando</b>.' : 'Choveu: folhas novas em <b>poucos dias</b>.') : 'Com folhas na seca, a água <b>acaba</b>.') + IL };
  });
};
// 6
BW.quadrado = function (el) {
  cena(el, [{ id: 'k', r: 'Um metro quadrado de', op: ['Pampa', 'Cerrado', 'gramado'] }], s => {
    const n = [57, 35, 1][s.k]; let g = R(56, 6, 102, 102, '#DDEBC4', { s: NV, w: 2 }); for (let i = 0; i < 57; i++) { const x = 64 + (i % 8) * 12.4, y = 16 + Math.floor(i / 8) * 12.2, h = s.k == 2 ? 110 : (i * 47) % 360; if (s.k == 2 || i < n) g += s.k == 2 ? capim(x, y + 5, .5) : i % 3 ? C(x, y, 4.2, `hsl(${h} 65% 58%)`, NV, .7) : Pa(`M${x} ${y + 4} v-8 M${x - 4} ${y + 3} l4 -5 l4 5`, 'none', `hsl(${h} 55% 38%)`, 1.8); } g += T(290, 50, n, { fs: 30, c: VD }) + T(290, 70, n == 1 ? 'espécie' : 'espécies', { fs: 11.5, c: CZ }); return { f: [360, 114, g], n: ['O recorde do Brasil: <b>57</b> plantas diferentes num quadrado de campo nativo.', 'O segundo lugar, com <b>35</b>.', 'Um gramado plantado tem quase sempre uma <b>só</b>.'][s.k] };
  });
};
BW.cheia = function (el) {
  cena(el, [{ id: 'm', r: 'mês (1 a 12)', a: 1, b: 12, v: 3, st: 1 }], s => {
    const n = 12 + 26 * Math.max(0, Math.cos((s.m - 3) / 12 * 2 * Math.PI) * .5 + .5), Y = 108 - n; let g = R(8, 6, 206, 102, '#E8F1FC', { r: 6 }) + R(8, Y, 206, n, '#6FA3E6') + Pa('M8 108 V84 Q50 78 76 100 Q100 106 122 92 Q150 58 178 70 L214 76 V108 Z', '#A9C27A', NV, 1.6) + arv(172, 70, .8) + arv(196, 74, .7) + Pa('M30 28 q8 -8 14 0 q8 -8 14 0', 'none', NV, 1.8) + (n > 26 ? El(48, 82, 7, 3.6, OR, NV, 1) + Pa('M55 82 l5 -3.4 v6.8 Z', OR, NV, 1) : '') + T(290, 44, n > 28 ? 'cheia' : n > 18 ? 'mudando' : 'seca', { fs: 20, c: n > 28 ? AZ : OR }) + T(290, 66, 'água na planície', { fs: 10, c: CZ }) + barra(240, 78, 100, 10, (n - 12) / 26, AZ); return { f: [360, 112, g], n: (n > 28 ? 'O rio transborda. Peixes entram no campo para <b>comer</b> e se criar.' : n > 18 ? 'A água sobe ou desce <b>devagar</b>, porque a planície é quase plana.' : 'Poças cheias de peixe viram <b>banquete</b> de aves e jacarés. É também a época do fogo.') + ' (Datas aproximadas: mudam de um lugar para outro.)' };
  });
};
// 7
BW.camelo = function (el) {
  cena(el, [{ id: 'h', r: 'hora do dia', a: 0, b: 24, v: 15, st: 1 }], s => {
    const f = h => 37.5 + 3.5 * Math.sin((h - 10) / 24 * 2 * Math.PI), t = f(s.h), X = h => 16 + h * 8.1, Y = v => 96 - (v - 33) * 9.4; let d = ''; for (let h = 0; h <= 24; h += .5) d += (d ? 'L' : 'M') + X(h).toFixed(1) + ' ' + Y(f(h)).toFixed(1); const g = Ln(16, 98, 214, 98, NV, 2) + Ln(16, 98, 16, 12, NV, 2) + `<path d="M16 ${Y(37)} H214" stroke="${AZ}" stroke-width="2" stroke-dasharray="5 4"/>` + Pa(d, 'none', OR, 3) + C(X(s.h), Y(t), 5, VM, NV, 1.4) + T(290, 42, dec(t, 1) + ' °C', { fs: 20, c: OR }) + T(290, 60, 'o camelo', { fs: 10.5, c: CZ }) + T(290, 84, 'pessoa: 37 °C', { fs: 11.5, c: AZ }); return { f: [360, 110, g], n: (t > 39 ? 'Ele deixa o calor <b>entrar</b>, em vez de gastar água suando.' : t < 35.5 ? 'De madrugada, devolve o calor ao ar <b>frio</b>, de graça.' : 'O corpo dele sobe e desce uns <b>7 graus</b> por dia.') + ' (Curva simplificada.)' };
  });
};
BW.mundo = function (el) {
  const L = [['tundra', '#DDE8F2', 'frio, solo congelado', 'Musgos, líquens e renas. O verão dura <b>poucas</b> semanas.'], ['taiga', '#A9C4BC', 'inverno longo', 'Pinheiros em cone deixam a neve <b>escorregar</b>. Alces e ursos.'], ['floresta temperada', '#F0C48A', 'quatro estações', 'As folhas caem no <b>frio</b>, não na seca.'], ['savana', '#E9D27C', 'chuva numa estação', 'Capim e árvores espalhadas. A nossa savana é o <b>Cerrado</b>.'], ['deserto', '#F3DDA6', 'quase sem chuva', 'Plantas que guardam água, bichos <b>noturnos</b>.'], ['floresta tropical', '#8DC79A', 'calor e chuva o ano todo', 'A maior <b>variedade</b> de seres da terra firme.']];
  cena(el, [{ id: 'k', r: 'Bioma', op: L.map(l => l[0]) }], s => {
    const l = L[s.k], pin = (x, k) => G(x, 96, k, Ln(0, 0, 0, -8, MR, 4) + Pa('M-14 -8 L0 -52 L14 -8 Z', VF, NV, 1.5)); const F = [[34, 70, 104, 140, 176].map(x => El(x, 95, 11, 4, '#8FA37A', NV, 1)).join('') + R(8, 98, 206, 10, '#BBD3EE'), [32, 62, 92, 124, 156, 188].map((x, i) => pin(x, 1 + (i % 3) * .14)).join(''), [40, 88, 136, 184].map((x, i) => arv(x, 98, 1.7, [OR, VM, AM, '#C9772F'][i])).join(''), arv(64, 98, 1.5) + arv(170, 98, 1.2) + [22, 98, 118, 136, 200].map(x => capim(x, 98, 1.2, '#B8932A')).join(''), Pa('M8 98 Q60 56 112 92 Q160 60 214 98 Z', '#E5BE72', NV, 1.6) + Pa('M172 88 V52 M172 74 q-12 0 -12 -12 M172 68 q12 0 12 -14', 'none', VF, 7), [26, 58, 92, 126, 158, 190].map((x, i) => arv(x, 100, 1.5 + (i % 3) * .45)).join('') ][s.k]; return { f: [360, 114, R(8, 6, 206, 102, l[1], { r: 6 }) + F + T(290, 50, l[0], { fs: l[0].length > 11 ? 12 : 17, c: AZ }) + T(290, 70, l[2], { fs: 9.6, c: CZ })], n: l[3] };
  });
};
// 8
BW.neve = function (el) {
  cena(el, [{ id: 'n', r: 'neve sobre o solo (cm)', a: 0, b: 60, v: 50, st: 5 }, { id: 'b', r: 'Bichos pastando', op: ['não', 'sim'] }], s => {
    const e = s.b ? s.n * .25 : s.n, t = -30 + 26 * (1 - Math.exp(-e / 22)), h = e * .62; const cav = (x, y) => G(x, y, 1, El(0, 0, 13, 7, '#8A5A33', NV, 1.4) + [-9, -5, 6, 10].map(a => Ln(a, 5, a, 17, NV, 2.2)).join('') + Pa('M10 -3 L18 -15 L25 -12 L21 -8 L15 2 Z', '#8A5A33', NV, 1.4) + Pa('M-13 -2 q-6 4 -5 12', 'none', NV, 2.2)); const g = R(8, 6, 206, 60, '#E8F1FC') + R(8, 66, 206, 42, t < -15 ? '#7E93B8' : '#A98F72') + R(8, 66 - h, 206, h, '#fff', { s: '#9FB4D6', w: 1.2 }) + (s.b ? cav(60, 48 - h) + cav(136, 48 - h) : '') + T(112, 92, 'solo', { fs: 11, c: '#fff' }) + T(290, 40, dec(t, 0) + ' °C', { fs: 20, c: t < -15 ? AZ : VM }) + T(290, 58, 'no solo', { fs: 10.5, c: CZ }) + T(290, 82, 'ar: -30 °C', { fs: 11.5, c: AZ }); return { f: [360, 112, g], n: (s.b ? 'Pisada, a neve fica fina e o frio <b>entra</b>. O solo segue congelado.' : s.n > 25 ? 'Neve fofa é <b>cobertor</b>: o solo não esfria bem no inverno e derrete mais no verão.' : 'Pouca neve, pouco cobertor.') + IL };
  });
};
