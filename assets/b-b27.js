// B27 · Como a Planta Funciona
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');
const IL = ' (Valores ilustrativos.)', VE = '#8FCFA0', VF = '#2F7A4A', TE = '#A67B45';
const solo = y => R(0, y, 360, 114 - y, '#F0E3CF', { s: 'none' }) + Ln(4, y, 356, y, TE, 2.4);
const folha = (x, y, a, k, c) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">` + Pa('M0 0 Q9 -10 0 -24 Q-9 -10 0 0', c || VE, NV, 1.2) + '</g>';
const pe = (x, y, h, c, n = 3) => { let g = Ln(x, y, x, y - h, VF, 2.6); for (let i = 0; i < n; i++) { const yy = y - h * (.35 + i * .3); g += folha(x, yy, -58, .95, c) + folha(x, yy, 58, .95, c); } return g; };
// 1
BW.falta = function (el) {
  const N = ['nada', 'nitrogênio', 'fósforo', 'ferro'], D = ['Com tudo na dose certa, cresce sem um grão de terra.', 'Falta <b>nitrogênio</b>: as folhas <b>velhas</b> amarelam. A planta tira dele para dar às novas.', 'Falta <b>fósforo</b>: fica pequena, com folhas escuras e arroxeadas.', 'Falta <b>ferro</b>: as folhas <b>novas</b> ficam amarelas, com nervuras verdes. Ele não muda de lugar.'];
  cena(el, [{ id: 'k', r: 'O que falta?', op: N }], s => {
    const k = s.k, h = [76, 46, 36, 58][k]; let g = R(48, 88, 84, 22, '#CFE0F7', { s: NV, w: 1.7, r: 3 }) + R(44, 83, 92, 6, '#C4CBDA', { s: NV, w: 1.3, r: 2 }); for (let i = -3; i < 4; i++) g += Pa(`M90 86 Q${90 + i * 7} 96 ${90 + i * 9} 106`, 'none', TE, 1.5); g += Ln(90, 86, 90, 86 - h, VF, 2.8);
    for (let i = 0; i < 4; i++) { const y = 84 - h * (.2 + i * .25), novo = i > 1, c = k == 1 ? (novo ? VE : '#F1DE7A') : k == 2 ? '#8A6A9E' : k == 3 ? (novo ? '#F3EDA0' : VE) : VE, z = [1.05, .85, .72, .92][k]; for (const a of [-58, 58]) { g += folha(90, y, a, z, c); if (k == 3 && novo) g += `<g transform="translate(90 ${y}) rotate(${a}) scale(${z})">` + Pa('M0 0 V-22 M0 -8 L4 -12 M0 -8 L-4 -12', 'none', VF, 1.3) + '</g>'; } }
    g += T(258, 52, k ? 'sem ' + N[k] : 'completa', { fs: 15, c: k ? VM : VD }) + T(258, 72, 'planta na água', { fs: 11, c: CZ }); return { f: [360, 114, g], n: D[k] };
  });
};
BW.barril = function (el) {
  cena(el, [{ id: 'n', r: 'nitrogênio', a: 10, b: 100, v: 80, st: 5, u: '%' }, { id: 'p', r: 'fósforo', a: 10, b: 100, v: 40, st: 5, u: '%' }, { id: 'k', r: 'potássio', a: 10, b: 100, v: 70, st: 5, u: '%' }], s => {
    const V = [s.n, 100, s.p, 100, s.k], m = Math.min(s.n, s.p, s.k), L = ['N', '', 'P', '', 'K']; let g = R(38, 104 - m * .84, 112, m * .84, '#BFE0F5', { s: 'none' }); V.forEach((v, i) => g += R(36 + i * 23.2, 106 - v * .86, 23.2, v * .86, v == m ? 'rgba(247,130,31,.75)' : 'rgba(200,155,100,.62)', { s: NV, w: 1.5, r: 1 }) + T(47.6 + i * 23.2, 101, L[i], { fs: 12 })); g += Ln(32, 106, 156, 106, NV, 2.4);
    g += T(262, 50, m + '%', { fs: 24, c: m > 70 ? VD : LJ }) + T(262, 70, 'da colheita possível', { fs: 11, c: CZ }); return { f: [360, 114, g], n: 'Quem manda é a tábua <b>mais baixa</b>. Pôr mais das outras não adianta.' + IL };
  });
};
// 2
BW.canudo = function (el) {
  cena(el, [{ id: 'h', r: 'altura', a: 5, b: 140, v: 40, st: 1, u: ' m' }], s => {
    const p = s.h * .15 / 10 * 10, ok = s.h <= 122, y = 104 - s.h * .66; let g = solo(104) + R(64, y, 18, 104 - y, TE, { s: NV, w: 1.6, r: 2 }) + Ln(73, y + 2, 73, 104, AZ, 3) + Pa(`M73 ${y - 8} L${48} ${y + 18} H98 Z`, ok ? VF : '#C9B27A', NV, 1.6) + Ln(20, 104 - 112.7 * .66, 60, 104 - 112.7 * .66, LJ, 1.6) + T(22, 104 - 112.7 * .66 - 4, 'recorde de 2004', { fs: 8.5, a: 'start', c: LJ }) + (s.h > 14 ? R(116, 95, 14, 9, '#fff', { s: NV, w: 1 }) + T(134, 101, 'casa', { fs: 9, a: 'start', c: CZ }) : '');
    g += T(270, 40, 'força para puxar a água', { fs: 11 }) + barra(200, 50, 140, 12, s.h / 140, ok ? AZ : VM) + T(270, 88, ok ? 'a folha recebe' : 'a água não chega', { fs: 14, c: ok ? VD : VM }); return { f: [360, 114, g], n: (ok ? 'A folha perde água e <b>puxa</b> a coluna inteira, de baixo até em cima.' : 'O limite calculado fica entre <b>122 e 130 metros</b>.') + IL };
  });
};
BW.varal = function (el) {
  cena(el, [{ id: 'q', r: 'Ar', op: ['úmido', 'seco'] }, { id: 'v', r: 'vento', a: 0, b: 10, v: 3, st: 1 }, { id: 'c', r: 'temperatura', a: 10, b: 45, v: 25, st: 1, u: ' °C' }], s => {
    const t = (.12 + s.v * .06) * (s.q ? 1 : .45) * (.35 + (s.c - 10) / 35), n = Math.round(lim(t, 0, 1) * 16); let g = solo(104) + R(70, 78, 40, 26, '#C98B4A', { s: NV, w: 1.6, r: 2 }) + pe(90, 78, 58, t > .6 ? '#C9CE8A' : VE); for (let i = 0; i < n; i++) g += C(106 + acaso(i) * 60 + s.v * 2, 14 + acaso(i + 40) * 56, 2.4, AZ); for (let i = 0; i < Math.ceil(s.v / 3); i++) g += Pa(`M8 ${26 + i * 16} q12 -6 24 0 t24 0`, 'none', '#9CC7F0', 2.2);
    g += T(268, 42, 'água que sai pelas folhas', { fs: 11 }) + barra(200, 52, 136, 12, t, AZ) + T(268, 88, t > .6 ? 'fecha os poros!' : t < .2 ? 'quase parada' : 'subindo bem', { fs: 14, c: t > .6 ? VM : VD }); return { f: [360, 114, g], n: 'É igual a roupa no <b>varal</b>: calor, vento e ar seco levam mais água.' + IL };
  });
};
// 3
BW.poros = function (el) {
  cena(el, [{ id: 'q', r: 'Hora', op: ['dia', 'noite'] }, { id: 'a', r: 'Água no solo', op: ['bastante', 'pouca'] }], s => {
    const ab = !s.q && !s.a, w = ab ? 15 : 1.5, dx = ab ? 26 : 17; let g = R(18, 8, 150, 98, '#E3F2E3', { s: NV, w: 1.5, r: 6 }); for (const d of [-1, 1]) g += Pa(`M93 22 Q${93 + d * (w + dx)} 20 ${93 + d * (w + dx)} 57 Q${93 + d * (w + dx)} 94 93 92 Q${93 + d * w * 1.6} 57 93 22 Z`, VE, NV, 2) + [38, 57, 76].map(y => C(93 + d * (w + 8 + (ab ? 0 : 2)), y, 3, VF)).join(''); if (ab) g += T(93, 53, 'CO₂', { fs: 9.5, c: AZ }) + Pa('M93 60 v14 M89 70 l4 5 l4 -5', 'none', AZ, 1.6);
    g += T(268, 42, ab ? 'aberto' : 'fechado', { fs: 18, c: ab ? VD : VM }) + T(268, 64, ab ? 'entra gás, sai água' : 'guarda a água', { fs: 11, c: CZ }) + T(268, 80, ab ? 'faz açúcar' : (s.q ? 'sem luz, não compensa' : 'faz menos açúcar'), { fs: 11, c: CZ }); return { f: [360, 114, g], n: ab ? 'As duas células-guarda estão <b>cheias</b> e se curvam: abre-se o poro.' : (s.a ? 'Falta água: um hormônio, o <b>ácido abscísico</b>, manda fechar.' : 'À noite, a maioria fecha. Cactos fazem o <b>contrário</b>.') };
  });
};
BW.herbario = function (el) {
  cena(el, [{ id: 'a', r: 'ano da folha', a: 1787, b: 1987, v: 1787, st: 20 }], s => {
    const f = (s.a - 1787) / 200, n = Math.round(40 * (1 - .4 * f * (.55 + .45 * f))), co = Math.round(280 + 68 * f * f); let g = R(18, 8, 150, 98, '#E9F3DC', { s: NV, w: 1.6, r: 4 }); for (let i = 0; i < n; i++) { const x = 28 + (i % 8) * 18.6 + (acaso(i) - .5) * 5, y = 20 + Math.floor(i / 8) * (76 / Math.max(1, Math.ceil(n / 8) - 1)) + (acaso(i + 50) - .5) * 5; g += El(x, y, 5.4, 3.8, VE, NV, 1.1) + Ln(x - 3, y, x + 3, y, NV, 1.5); }
    g += T(266, 38, n + ' poros', { fs: 19, c: AZ }) + T(266, 55, 'no mesmo pedacinho', { fs: 10.5, c: CZ }) + T(266, 86, 'CO₂ no ar: ' + co + ' ppm', { fs: 12 }); return { f: [360, 114, g], n: 'Com <b>mais gás</b> no ar, a folha nasce com menos poros e perde menos água.' + IL };
  });
};
// 4
BW.pulgao = function (el) {
  const N = ['pousa', 'espeta', 'corta', 'pinga'], D = ['O pulgão procura um cano de seiva doce.', 'O <b>estilete</b>, fino como nada, chega a uma única célula do <b>floema</b>.', 'O cientista corta o pulgão e deixa o canudinho no lugar.', 'A seiva sai <b>sozinha</b>. Não é o pulgão que suga: é a planta que <b>empurra</b>.'];
  cena(el, [{ id: 'k', r: 'passo', a: 1, b: 4, v: 1, st: 1 }], s => {
    const k = s.k - 1; let g = R(20, 62, 170, 44, '#CFE8CF', { s: NV, w: 1.8, r: 3 }) + R(20, 84, 170, 12, '#F7D98A', { s: NV, w: 1.2 }) + T(26, 93, 'floema', { fs: 9, a: 'start' }); if (k >= 1) g += Ln(110, k > 1 ? 50 : 54, 110, 89, NV, 1.9); if (k < 2) g += El(k ? 126 : 126, k ? 44 : 34, 20, 13, '#A9CF7E', NV, 1.7) + C(108, k ? 46 : 38, 7, '#A9CF7E', NV, 1.5) + Pa(`M118 ${k ? 56 : 46} l-3 9 M128 ${k ? 57 : 47} l0 9 M138 ${k ? 55 : 45} l4 9 M104 ${k ? 40 : 32} l-8 -9 M109 ${k ? 39 : 31} l-3 -10`, 'none', NV, 1.4); if (k == 3) g += C(110, 45, 7.5, '#F5B700', NV, 1.4) + C(110, 26, 4, '#F5B700', NV, 1.1);
    g += T(270, 50, N[k], { fs: 18, c: AZ }) + T(270, 70, 'passo ' + s.k + ' de 4', { fs: 11, c: CZ }); return { f: [360, 114, g], n: D[k] };
  });
};
BW.estacao = function (el) {
  const N = ['verão', 'inverno', 'brotar'], D = ['A folha <b>faz</b> açúcar. A raiz guarda.', 'Sem folhas, a planta <b>vive da poupança</b>.', 'A raiz <b>devolve</b>. O açúcar sobe para as folhas novas.'];
  cena(el, [{ id: 'k', r: 'Época', op: N }], s => {
    const k = s.k; let g = solo(62) + Ln(90, 62, 90, 20, TE, 5) + Pa('M90 62 Q86 78 90 100 Q94 78 90 62 M90 70 L62 90 M90 72 L118 90', '#E8A05A', TE, 3) + El(90, 82, 13, 18, k == 1 ? '#F2CFA0' : '#E8903A', NV, 1.7); for (const [x, y, a] of [[90, 24, -50], [90, 24, 50], [90, 38, -65], [90, 38, 65], [90, 20, 0]]) if (k != 1) g += folha(x, y, a, k == 2 ? .5 : 1); if (k == 0) g += Pa('M112 30 V80 M107 72 l5 9 l5 -9', 'none', LJ, 3); if (k == 2) g += Pa('M112 82 V30 M107 39 l5 -9 l5 9', 'none', LJ, 3);
    g += T(258, 34, ['desce', 'quase parado', 'sobe'][k], { fs: 19, c: AZ }) + T(258, 51, 'açúcar no floema', { fs: 11, c: CZ }); return { f: [360, 114, g], n: D[k] };
  });
};
// 5
BW.capuz = function (el) {
  const N = ['nada', 'cortar', 'capuz escuro', 'capuz claro'], D = ['Ele se <b>curva</b> para a luz.', 'Sem a ponta, fica <b>reto</b> e quase não cresce.', 'A ponta não vê a luz: <b>reto</b>.', 'A luz passa: <b>curva</b>. Logo, quem sente é a <b>ponta</b>.'];
  cena(el, [{ id: 'k', r: 'Na ponta', op: N }, { id: 'h', r: 'horas', a: 0, b: 10, v: 6, st: 1 }], s => {
    const c = s.k == 0 || s.k == 3, a = c ? s.h * 4.6 : 0, r = a / 57.3, x = 80 + 34 * Math.sin(r), y = 58 - 34 * Math.cos(r) + (c ? 4 : 0) * (s.h / 10); let g = solo(100) + C(196, 26, 14, '#F7C948', NV, 1.6); for (let i = 0; i < 3; i++) g += Ln(176, 24 + i * 9, 146, 24 + i * 9 + 4, '#F5B700', 2.2); g += Pa(`M80 100 V74 Q80 58 ${x} ${y}`, 'none', NV, 13) + Pa(`M80 100 V74 Q80 58 ${x} ${y}`, 'none', VE, 10); if (s.k == 1) g += Ln(x - 9, y - 6, x + 9, y - 6, VM, 2.4); if (s.k > 1) g += `<g transform="translate(${x} ${y}) rotate(${a})">` + Pa('M-9 6 V-4 Q0 -14 9 -4 V6 Z', s.k == 2 ? '#3A3F55' : 'rgba(215,236,250,.75)', NV, 1.5) + '</g>';
    g += T(284, 52, c && s.h ? 'curvou' : 'reto', { fs: 19, c: c && s.h ? VD : VM }) + T(284, 72, 'depois de ' + s.h + ' h', { fs: 11, c: CZ }); return { f: [360, 114, g], n: D[s.k] };
  });
};
BW.vaso = function (el) {
  cena(el, [{ id: 'q', r: 'Vaso', op: ['em pé', 'deitado'] }, { id: 'd', r: 'dias', a: 0, b: 6, v: 0, st: 1 }], s => {
    const f = s.q ? s.d / 6 : 0; let g = ''; if (!s.q) g += R(80, 56, 40, 34, '#C98B4A', { s: NV, w: 1.7, r: 2 }) + Ln(100, 56, 100, 18, VF, 4) + folha(100, 30, -55, .8) + folha(100, 30, 55, .8) + Ln(100, 90, 100, 108, TE, 3); else { const y = 58 - 34 * f, yr = 58 + 34 * f; g += R(66, 40, 34, 36, '#C98B4A', { s: NV, w: 1.7, r: 2 }) + Pa(`M100 58 Q126 58 ${134} ${y}`, 'none', VF, 4) + folha(134, y, 90 - 90 * f - 40, .8) + folha(134, y, 90 - 90 * f + 40, .8) + Pa(`M66 58 Q48 58 44 ${yr}`, 'none', TE, 3); if (s.d) g += T(138, 76, 'mais auxina', { fs: 10, c: LJ }); }
    g += T(270, 44, 'caule: para cima', { fs: 13, c: VD }) + T(270, 66, 'raiz: para baixo', { fs: 13, c: '#8A5A33' }); return { f: [360, 114, g], n: s.q ? 'A auxina <b>desce</b> para o lado de baixo. No caule, ela faz crescer; na raiz, em excesso, <b>freia</b>.' : 'Deite o vaso e passe os dias.' };
  });
};
// 6
BW.saco = function (el) {
  cena(el, [{ id: 'q', r: 'Onde fica o abacate?', op: ['na fruteira', 'saco fechado', 'saco e banana'] }, { id: 'd', r: 'dias', a: 0, b: 8, v: 2, st: 1 }], s => {
    const m = lim(s.d / [7, 4.5, 3][s.q], 0, 1), c = `rgb(${Math.round(110 - 45 * m)},${Math.round(170 - 115 * m)},${Math.round(80 - 20 * m)})`; let g = ''; if (s.q) g += Pa('M34 106 L40 26 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 L168 106 Z', '#EFD9B4', NV, 1.7); else g += Pa('M40 84 Q100 120 162 84', 'none', TE, 5); g += Pa('M86 40 Q98 34 102 52 Q122 76 104 94 Q82 106 68 90 Q58 72 78 54 Z', c, NV, 1.8); if (s.q == 2) g += Pa('M118 50 Q152 64 144 98 Q150 98 153 92 Q160 58 124 44 Z', '#F7C948', NV, 1.6); if (s.q) for (let i = 0; i < 4 + s.q * 5; i++) g += C(48 + acaso(i) * 108, 40 + acaso(i + 20) * 60, 1.9, LJ);
    g += T(268, 48, m < .5 ? 'verde' : m < 1 ? 'quase' : 'maduro', { fs: 19, c: m < 1 ? LJ : VD }) + barra(200, 60, 136, 12, m, VD) + T(268, 92, 'pontos: etileno', { fs: 10.5, c: CZ }); return { f: [360, 114, g], n: ['O etileno vai embora com o vento.', 'O gás do próprio abacate <b>fica preso</b> e o apressa.', 'A banana solta muito etileno. O abacate <b>responde</b>.'][s.q] + IL };
  });
};
BW.ordens = function (el) {
  const N = ['auxina', 'giberelina', 'citocinina', 'etileno', 'ácido abscísico'], A = ['curve-se e enraíze', 'estique e acorde', 'divida e fique verde', 'amadureça e caia', 'feche e espere'], D = ['Faz a célula <b>alongar</b>. Usada para enraizar mudas.', 'Alonga o caule e <b>acorda</b> a semente. Deixa a uva maior.', 'Faz a célula se <b>dividir</b> e atrasa a velhice da folha.', 'É um <b>gás</b>. Amadurece frutos e derruba folhas.', 'Hormônio da <b>seca</b>: fecha os estômatos e mantém a semente dormindo.'];
  cena(el, [{ id: 'k', r: 'Hormônio', op: N }], s => {
    const k = s.k; let g = solo(96); if (k == 0) g += Pa('M80 96 Q80 50 120 34', 'none', VF, 5) + folha(120, 34, 30, 1) + folha(98, 52, -30, 1) + C(164, 22, 11, '#F7C948', NV, 1.4); if (k == 1) g += pe(60, 96, 26, VE, 2) + pe(120, 96, 80, VE, 3); if (k == 2) { for (const [x, y] of [[62, 38], [94, 38], [62, 66], [94, 66], [126, 38], [126, 66]]) g += R(x, y, 30, 26, VE, { s: NV, w: 1.5, r: 5 }) + C(x + 15, y + 13, 4.5, VF); } if (k == 3) g += C(80, 72, 22, '#D7263D', NV, 1.8) + Pa('M80 51 q2 -10 8 -13', 'none', TE, 3) + folha(140, 90, 80, 1.1, '#E9B45A') + folha(150, 60, 130, 1, '#E9B45A'); if (k == 4) for (const d of [-1, 1]) g += Pa(`M95 20 Q${95 + d * 30} 20 ${95 + d * 30} 54 Q${95 + d * 30} 90 95 88 Q${95 + d * 3} 54 95 20 Z`, VE, NV, 2);
    g += T(264, 46, N[k], { fs: 16, c: AZ }) + T(264, 68, '“' + A[k] + '”', { fs: 12, c: LJ }); return { f: [360, 114, g], n: D[k] };
  });
};
// 7
BW.noite = function (el) {
  cena(el, [{ id: 'q', r: 'Planta', op: ['crisântemo', 'alface'] }, { id: 'n', r: 'horas de noite', a: 6, b: 18, v: 14, st: 1 }, { id: 'f', r: 'Luz no meio da noite', op: ['não', 'sim'] }], s => {
    const longa = s.f ? s.n / 2 : s.n, fl = s.q ? longa < 11 : longa > 11; let g = R(16, 14, 160, 16, '#F7C948', { s: NV, w: 1.4, r: 2 }) + R(176 - 160 * s.n / 24, 14, 160 * s.n / 24, 16, '#2B3A67', { s: NV, w: 1.4, r: 2 }); if (s.f) g += R(174 - 80 * s.n / 24, 12, 4, 20, '#FFF3B0', { s: NV, w: 1 }); g += solo(104) + pe(96, 104, 38, VE, 2); if (fl) for (let i = 0; i < 8; i++) g += `<g transform="translate(96 60) rotate(${i * 45})">` + El(0, -9, 4, 7, s.q ? '#F7C948' : '#E58AB0', NV, 1.1) + '</g>'; if (fl) g += C(96, 60, 4, LJ, NV, 1);
    g += T(268, 48, fl ? 'floresce' : 'só folhas', { fs: 18, c: fl ? VD : CZ }) + T(268, 68, 'maior escuro sem corte: ' + dec(longa, longa % 1 ? 1 : 0) + ' h', { fs: 10, c: CZ }); return { f: [360, 114, g], n: 'A planta mede a <b>noite sem interrupção</b>. Um clarão no meio bagunça a conta.' + IL };
  });
};
BW.dormideira = function (el) {
  cena(el, [{ id: 'g', bt: 'tocar', c: 'alt', on: s => { s.n = Math.min(9, (s.n || 0) + 1); s.z = 1; } }, { id: 'e', bt: 'esperar', c: 'alt', on: s => { s.z = 0; } }], s => {
    const n = s.n || 0, f = s.z && n < 6; let g = Pa('M14 80 Q100 74 178 36', 'none', TE, 3); for (let i = 0; i < 9; i++) { const x = 34 + i * 16, y = 78 - i * i * .52 - i * .4, a = f ? 78 : 12; for (const d of [-1, 1]) g += `<g transform="translate(${x} ${y}) rotate(${-14 + d * (90 - a) + 90 - (d + 1) * 0})">` + El(0, -12, 4.4, 12, VE, NV, 1.2) + '</g>'; } g += T(276, 44, f ? 'fechou!' : (n >= 6 && s.z ? 'nem ligou' : 'aberta'), { fs: 18, c: f ? VM : VD }) + T(276, 66, n + (n == 1 ? ' toque' : ' toques'), { fs: 12, c: CZ }); return { f: [360, 114, g], n: n >= 6 ? 'De tanto toque sem perigo, ela para de responder: <b>habituou-se</b>.' + IL : 'Ao toque, a base de cada folhinha <b>perde água</b> e murcha. Não é músculo.' + IL };
  });
};
// 8
BW.gotas = function (el) {
  cena(el, [{ id: 'q', r: 'Rega', op: ['aspersor', 'gotejamento'] }, { id: 'l', r: 'água usada', a: 10, b: 100, v: 50, st: 5, u: ' L' }], s => {
    const e = s.q ? .9 : .7, u = s.l * e; let g = solo(76); for (const x of [40, 90, 140]) g += pe(x, 76, 30, VE, 2) + El(x, 90, (s.q ? 5 : 3) + s.l * .13, 4 + s.l * .1, 'rgba(36,87,214,.38)'); if (s.q) g += Ln(10, 74, 172, 74, '#2B3A67', 3.4) + [40, 90, 140].map(x => C(x + 6, 81, 2.6, AZ)).join(''); else { for (let i = 0; i < 34; i++) g += C(8 + acaso(i) * 172, 8 + acaso(i + 50) * 62, 1.9, AZ); for (const x of [16, 65, 115, 166]) g += El(x, 84, 8, 4, 'rgba(36,87,214,.3)'); }
    g += T(270, 40, dec(u, 1) + ' L', { fs: 20, c: VD }) + T(270, 56, 'chegam à raiz', { fs: 11, c: CZ }) + T(270, 97, dec(s.l - u, 1) + ' L perdidos', { fs: 13, c: VM }); return { f: [360, 114, g], n: (s.q ? 'A água cai <b>no pé</b>, devagar. Pouco vento, pouca evaporação.' : 'Parte cai entre as plantas ou <b>evapora</b> no ar.') + IL };
  });
};
