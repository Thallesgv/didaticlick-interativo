// B11 · Reprodução Humana: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');
const Lin = (pts, c, w = 3, d = '') => `<polyline points="${pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const Sp = (x, y, r = 0, k = 1, c = NV) => G(x, y, k, Pa('M-5 0 q-5 -4 -9 0 t-9 0', 'none', c, 1.5) + El(0, 0, 5.4, 3.6, c), r);
const go = (d, m, s) => Math.exp(-((d - m) ** 2) / (2 * s * s));
const HO = { e: d => .12 + .85 * go(d, 13, 2.4) + .45 * go(d, 21, 3.6), p: d => .06 + .92 * go(d, 21.5, 3.2), l: d => .1 + .9 * go(d, 14, .9), f: d => .18 + .3 * go(d, 3, 2.5) + .38 * go(d, 14, 1) };

BW.galo = function (el) {
  cena(el, [{ id: 'q', r: 'O que se fez', op: ['nada', 'tirou os testículos', 'tirou e pôs na barriga'] }, { id: 'm', r: 'meses', a: 0, b: 6, v: 0 }], s => {
    const k = s.q == 1 ? 1 - s.m / 6 * .75 : s.q == 2 ? (s.m < 1 ? .8 : .8 + .2 * s.m / 6) : 1, can = k > .7, w = .5 + k * .7; let g = Pa('M92 108 Q70 84 84 62 Q60 58 44 34 Q86 34 104 62 Q126 74 140 60 Q144 42 150 36 Q166 28 176 42 Q180 70 164 92 Q150 114 120 114 Z', '#D9A066', NV, 2) + Ln(116, 113, 116, 134, LJ, 4) + Ln(134, 112, 134, 134, LJ, 4) + Pa('M177 44 L192 49 L177 54 Z', AM, NV, 1.4) + C(166, 44, 3, NV);
    g += G(163, 31, w, Pa('M-14 4 Q-16 -14 -8 -8 Q-6 -24 2 -10 Q10 -22 12 -4 L13 6 Z', VM, NV, 1.6)) + G(178, 58, w, El(0, 6, 5, 10, VM, NV, 1.4));
    if (s.q != 1) g += El(s.q ? 126 : 108, s.q ? 88 : 96, 8, 6, '#F4D9B8', NV, 1.4); if (can) g += T(210, 34, '♪', { fs: 22, c: AZ }) + T(226, 52, '♫', { fs: 20, c: AZ });
    ['crista', 'canto', 'briga'].forEach((t, i) => g += T(250, 80 + i * 22, t, { fs: 11, c: CZ, a: 'start' }) + barra(290, 71 + i * 22, 60, 10, k, k > .7 ? VD : VM));
    return { f: [360, 142, g], n: s.m == 0 ? 'Avance os meses e olhe a crista.' : ['Galo normal: crista vermelha, canto e briga.', 'Sem testículos, a crista <b>murcha</b> e o canto some.', 'Fora do lugar e com os nervos cortados, o testículo <b>ainda funciona</b>. O recado vai pelo <b>sangue</b>.'][s.q] + ' (Desenho ilustrativo.)' };
  });
};
BW.fabrica = function (el) {
  const F = [[0, 'célula-mãe', '46'], [16, 'meiose I', '46 em X'], [32, 'meiose II', '23'], [40, 'ganhando cauda', '23'], [64, 'saiu da fábrica', '23'], [74, 'pronto, no epidídimo', '23']];
  cena(el, [{ id: 'd', r: 'dia', a: 0, b: 76, v: 0, st: 2 }], s => {
    let i = 0; F.forEach((f, j) => { if (s.d >= f[0]) i = j; }); let g = Ln(20, 112, 340, 112, '#D5DDEC', 6) + Ln(20, 112, 20 + s.d / 76 * 320, 112, LJ, 6); F.forEach((f, j) => g += C(20 + f[0] / 76 * 320, 112, 5, j <= i ? LJ : '#fff', LJ, 1.6));
    const cel = (x, r) => C(x, 56, r, '#FFF3E3', '#B98B52', 2) + C(x, 56, r * .5, '#C9D8F2', NV, 1.2);
    g += i == 0 ? cel(110, 26) : i == 1 ? cel(80, 24) + cel(140, 24) : i == 2 ? [50, 90, 130, 170].map(x => cel(x, 16)).join('') : [30, 62, 94, 126].map((y, j) => Sp(150, 22 + j * 22, 0, i == 3 ? 1.5 : 2.2, i == 5 ? AZ : NV)).join('');
    g += T(276, 38, F[i][1], { fs: 12.5 }) + T(276, 60, 'cromossomos', { fs: 10.5, c: CZ }) + T(276, 84, F[i][2], { fs: 20, c: LJ });
    return { f: [360, 124, g], n: ['A célula-mãe se copia por mitose. Uma filha fica; a outra segue.', 'Copiou o DNA e entra na <b>meiose</b>.', 'Uma virou <b>quatro</b>, com metade dos cromossomos.', 'Perde quase todo o citoplasma e ganha cauda e motor.', 'Cerca de <b>64 dias</b> depois. Mas ainda não nada direito.', 'Amadureceu no <b>epidídimo</b>. Agora nada.'][i] + ' (As datas do meio são aproximadas.)' };
  });
};
BW.ovulos = function (el) {
  const D = [['5 meses de gestação', 7e6], ['ao nascer', 1.5e6], ['puberdade', 3e5], ['menopausa', 0]];
  cena(el, [{ id: 'q', r: 'fase', a: 0, b: 3, v: 0 }], s => {
    const N = D[s.q][1], c = Math.round(Math.sqrt(N / 7e6) * 24), n = Math.round(N / 1e4); let g = ''; for (let i = 0; i < Math.min(n, 700); i++) g += `<circle cx="${12 + (i % 35) * 6}" cy="${12 + Math.floor(i / 35) * 5.6}" r="2.1" fill="${LJ}"/>`;
    g += T(290, 34, D[s.q][0], { fs: 11, c: CZ }) + T(290, 64, N >= 1e6 ? dec(N / 1e6) : fmt(N), { fs: 24, c: VM }) + T(290, 84, N >= 1e6 ? 'milhões' : 'óvulos em espera', { fs: 11 }) + T(290, 110, '● = 10 mil', { fs: 10.5, c: LJ });
    return { f: [360, 126, g], n: ['O auge acontece <b>antes de nascer</b>.', 'Ao nascer já se perdeu a maior parte. Não se fabricam mais.', 'Destes, só uns <b>400</b> serão liberados.', 'Acabaram. Um ano sem menstruar marca a <b>menopausa</b>.'][s.q] + ' (Valores aproximados.)' };
  });
};
BW.ciclo = function (el) {
  cena(el, [{ id: 'd', r: 'dia', a: 1, b: 28, v: 1 }], s => {
    const X = d => 26 + (d - 1) / 27 * 210, Y = v => 78 - v * 66, cu = (f, c) => { const P = []; for (let d = 1; d <= s.d + .01; d += .25) P.push([X(d), Y(f(d))]); return Lin(P, c, 2.8); };
    let g = Ln(26, 10, 26, 78, NV, 1.4) + Ln(26, 78, 238, 78, NV, 1.4) + cu(HO.e, AZ) + cu(HO.p, VD) + cu(HO.l, VM);
    for (let d = 1; d <= 28; d++) { const h = d <= 5 ? 22 - d * 3.4 : d <= 14 ? 6 + (d - 5) * 2.2 : 27; g += R(X(d) - 3.4, 124 - h, 6.8, h, d <= 5 ? VM : '#F4A6A0', { r: 1, s: d == s.d ? NV : 'none', w: 1.6 }); }
    g += T(130, 138, 'forro do útero', { fs: 10, c: CZ });
    const r = s.d <= 13 ? 5 + s.d * 1.1 : 0; g += El(300, 48, 42, 30, '#FBE3D2', '#B98B52', 2) + (s.d < 14 ? C(300, 48, r, '#FFF7DC', AM, 2) + C(300, 48, 3.4, LJ) : s.d == 14 ? C(300, 48, 16, '#FFF7DC', AM, 2) + C(346, 22, 5, LJ, NV, 1) : C(300, 48, s.d < 24 ? 13 : 13 - (s.d - 23) * 1.8, AM, NV, 1.2)) + T(300, 94, s.d < 14 ? 'folículo cresce' : s.d == 14 ? 'ovulação!' : 'corpo lúteo', { fs: 11.5 }) + T(300, 112, 'estrogênio', { fs: 10, c: AZ }) + T(300, 124, 'progesterona', { fs: 10, c: VD }) + T(300, 136, 'LH', { fs: 10, c: VM });
    return { f: [360, 144, g], n: s.d <= 5 ? '<b>Menstruação:</b> o forro sai. Um folículo novo já cresce.' : s.d < 13 ? 'O folículo solta <b>estrogênio</b>, que reconstrói o forro.' : s.d <= 14 ? 'O estrogênio alto dispara o <b>LH</b>, e o ovário solta o óvulo.' : s.d < 24 ? 'O corpo lúteo solta <b>progesterona</b>, que segura o forro.' : 'Sem gravidez, o corpo lúteo murcha. Os hormônios caem, e <b>o forro vai sair</b>.' };
  });
};
BW.calendario = function (el) {
  cena(el, [{ id: 'n', r: 'ciclo', a: 24, b: 35, v: 28, u: ' dias' }], s => {
    const o = s.n - 14; let g = ''; for (let d = 1; d <= s.n; d++) { const x = 8 + ((d - 1) % 12) * 29, y = 8 + Math.floor((d - 1) / 12) * 32, f = d == o ? LJ : d >= o - 5 && d < o ? '#FBD3AE' : d <= 5 ? '#F4A6A0' : '#EEF1F7'; g += R(x, y, 26, 27, f, { r: 5, s: d > o ? AZ : 'none', w: 1.2 }) + T(x + 13, y + 18, d, { fs: 12 }); }
    g += C(14, 116, 5, '#F4A6A0') + T(24, 120, 'menstruação', { fs: 10, a: 'start' }) + C(110, 116, 5, '#FBD3AE') + T(120, 120, 'dias férteis', { fs: 10, a: 'start' }) + C(200, 116, 5, LJ) + T(210, 120, 'ovulação', { fs: 10, a: 'start' }) + R(280, 111, 10, 10, '#fff', { r: 2, s: AZ, w: 1.4 }) + T(295, 120, '14 dias', { fs: 10, a: 'start' });
    return { f: [360, 128, g], n: `Ovulação perto do dia <b>${o}</b>. O que varia é a primeira metade; a segunda dura uns 14 dias. <b>Na vida real o corpo atrasa e adianta: não use como proteção.</b>` };
  });
};
BW.corrida = function (el) {
  const E = [['largada', 'cerca de 100 milhões', 'Muitos já saem com defeito de forma ou de cauda.'], ['colo do útero', 'a maioria para aqui', 'O muco e a acidez da vagina barram quase todos.'], ['útero', 'bem menos', 'As defesas do corpo atacam os visitantes.'], ['tuba', 'metade erra', 'Metade entra na tuba errada: só uma tem o óvulo.'], ['óvulo', 'algumas dezenas', 'Poucos chegam perto. <b>Um</b> entra, e a porta se fecha.']];
  cena(el, [{ id: 'k', r: 'etapa', a: 0, b: 4, v: 0 }], s => {
    const n = [60, 34, 20, 10, 5][s.k]; let g = Pa('M8 24 Q180 24 300 48 M8 104 Q180 104 300 80', 'none', '#E3A59B', 3); for (let i = 0; i < n; i++) { const x = 20 + s.k * 50 + acaso(i + s.k * 90) * 66, h = 32 - x * .07; g += Sp(x, 64 + (acaso(i * 3 + 7) - .5) * 2 * h, (acaso(i + 40) - .5) * 30, .8); } g += C(320, 64, 24, '#FFF7DC', AM, 4) + C(320, 64, 8, LJ) + (s.k == 4 ? Sp(306, 60, 10, 1, VM) : '');
    g += T(76, 132, E[s.k][0], { fs: 13 }) + T(238, 132, E[s.k][1], { fs: 16, c: LJ });
    return { f: [360, 142, g], n: E[s.k][2] };
  });
};
BW.viagem = function (el) {
  const N = ['o encontro', 'zigoto', '2 a 4 células', '8 células', 'mórula', 'blastocisto', 'encosta no forro', 'entra no forro'], P = [[62, 34], [84, 30], [110, 32], [136, 42], [160, 56], [186, 76], [196, 100], [198, 114]];
  cena(el, [{ id: 'd', r: 'dia', a: 0, b: 7, v: 0 }], s => {
    const p = P[s.d]; let g = El(34, 58, 24, 17, '#FBE3D2', '#B98B52', 2) + T(34, 90, 'ovário', { fs: 10.5, c: CZ }) + Pa('M46 26 Q100 10 150 40 Q186 50 226 50 V118 Q200 132 172 118 Q172 78 150 66 Q104 40 52 46', '#FDEDEA', '#E3A59B', 3) + Pa('M178 112 Q200 124 220 112 V122 Q200 132 178 122 Z', '#F4A6A0', 'none', 0) + T(240, 136, 'forro do útero', { fs: 10, c: CZ }) + P.slice(0, s.d + 1).map(q => C(q[0], q[1], 1.6, LJ)).join('');
    g += C(p[0], p[1], 7, LJ, NV, 1.4); const cx = 300, cy = 62, n = [1, 1, 4, 8, 16][s.d] || 0; g += C(cx, cy, 34, '#FFF7DC', AM, 3.4); if (n == 1) g += (s.d ? C(cx - 7, cy, 6, AZ) + C(cx + 7, cy, 6, VM) : C(cx, cy, 7, VM) + Sp(cx - 36, cy - 14, 30, 1.2)); else if (n) for (let i = 0; i < n; i++) { const a = i * 2.4, r = n == 4 ? 13 : 7 * Math.sqrt(i + .4) * (n == 16 ? .86 : 1.05); g += C(cx + r * Math.cos(n == 4 ? i * Math.PI / 2 + .7 : a), cy + r * Math.sin(n == 4 ? i * Math.PI / 2 + .7 : a), n == 4 ? 12 : n == 8 ? 9.5 : 7, '#F9B27A', NV, 1); } else { for (let i = 0; i < 18; i++) g += C(cx + 29 * Math.cos(i * .349), cy + 29 * Math.sin(i * .349), 4.8, '#9CC6F0', NV, .8); for (let i = 0; i < 7; i++) g += C(cx - 14 + (i % 3) * 8, cy + 6 + Math.floor(i / 3) * 7, 5, LJ, NV, .8); } g += T(cx, 118, N[s.d], { fs: 11.5 });
    return { f: [360, 144, g], n: ['O encontro é na <b>tuba</b>, não no útero.', 'Os dois núcleos se juntam: 23 + 23.', 'Divide-se sem crescer.', 'Continua descendo, empurrado pelos cílios da tuba.', 'Uma bolinha maciça: a mórula, “amorinha”.', 'Oca por dentro: a parte <b>laranja</b> vira o bebê; a azul ajuda a fazer a placenta.', 'Sai da casca e gruda.', 'É a <b>implantação</b>: a gravidez começa. O hormônio hCG avisa o corpo.'][s.d] + ' (Dias aproximados.)' };
  });
};
BW.placenta = function (el) {
  cena(el, [{ id: 'q', r: 'O que chega', op: ['oxigênio', 'glicose', 'gás carbônico', 'álcool', 'células do sangue'] }, { id: 'k', r: 'tempo', a: 0, b: 10, v: 0 }], s => {
    const vai = s.q != 2, pas = s.q != 4, c = [VM, AM, CZ, '#7A3FA0', '#C0392B'][s.q], x0 = vai ? 70 : 290, x1 = vai ? 290 : 70; let g = R(8, 10, 130, 104, '#FBE0DC', { r: 10 }) + R(222, 10, 130, 104, '#DCE8FB', { r: 10 }) + R(138, 10, 84, 104, '#F7EBD9', { r: 0 }) + T(73, 130, 'sangue da mãe', { fs: 11 }) + T(287, 130, 'sangue do bebê', { fs: 11 }) + T(180, 130, 'placenta', { fs: 11, c: CZ }) + Ln(180, 10, 180, 114, '#B98B52', 5, pas ? '6 5' : '');
    for (let i = 0; i < 14; i++) { const t = lim((s.k - i * .35) / 5, 0, 1), y = 22 + (i % 7) * 14, dx = (acaso(i + 5) - .5) * 70; let x = x0 + dx + (x1 - x0) * t; if (!pas) x = Math.min(166, x0 + dx + 80 * t); g += C(x, y, pas ? 4.6 : 7, c, pas ? 'none' : NV, 1); }
    return { f: [360, 138, g], n: s.k == 0 ? 'Avance o tempo.' : ['O oxigênio <b>atravessa</b>: o bebê ainda não respira pelo pulmão.', 'Passa a comida pronta.', 'O lixo faz o caminho <b>contrário</b>.', 'O álcool passa também! <b>Não há dose segura</b> na gravidez.', 'As células ficam: os dois sangues <b>não se misturam</b>.'][s.q] };
  });
};
BW.apgar = function (el) {
  const I = [['cor', ['azulado', 'só mãos e pés azuis', 'rosado']], ['coração', ['parado', 'menos de 100', '100 ou mais']], ['reflexo', ['nenhum', 'careta fraca', 'espirra, chora']], ['músculos', ['mole', 'dobra um pouco', 'mexe bem']], ['respiração', ['ausente', 'irregular', 'choro forte']]];
  cena(el, I.map((r, i) => ({ id: 'n' + i, r: r[0], a: 0, b: 2, v: i == 1 ? 2 : 1 })), s => {
    const v = I.map((_, i) => s['n' + i]), t = v.reduce((a, b) => a + b, 0), c = t >= 7 ? VD : t > 3 ? LJ : VM; let g = ''; I.forEach((r, i) => { g += T(8, 24 + i * 22, r[0], { fs: 11, a: 'start', c: CZ }) + T(80, 24 + i * 22, r[1][v[i]], { fs: 11, a: 'start' }) + T(214, 24 + i * 22, v[i], { fs: 13, c: LJ }); }); g += C(292, 58, 42, '#fff', c, 7) + T(292, 72, t, { fs: 38, c });
    return { f: [360, 124, g], n: (t >= 7 ? '<b>Vai bem.</b> Seca, aquece e vai para o colo.' : t > 3 ? '<b>Precisa de ajuda</b> para respirar e se aquecer.' : '<b>Emergência:</b> reanimar já.') + ' A nota é dada com 1 e com 5 minutos.' };
  });
};
BW.metodos = function (el) {
  const M = [['nenhum', 85], ['camisinha', 13], ['pílula', 7], ['DIU de cobre', .8], ['implante', .1]];
  cena(el, [{ id: 'q', r: 'Método', op: M.map(m => m[0]) }, { id: 'a', r: 'anos', a: 1, b: 5, v: 1 }], s => {
    const f = M[s.q][1] / 100, p = 100 * (1 - (1 - f) ** s.a), n = Math.round(p); let g = ''; for (let i = 0; i < 100; i++) g += C(14 + (i % 20) * 11, 18 + Math.floor(i / 20) * 20, 4.6, i < n ? LJ : '#C9D8F2'); g += T(296, 30, 'engravidaram', { fs: 11, c: CZ }) + T(296, 66, p < 1 ? 'menos de 1' : n, { fs: p < 1 ? 17 : 30, c: LJ }) + T(296, 90, 'de cada 100', { fs: 11 });
    return { f: [360, 114, g], n: ['Sem nada, a grande maioria engravida.', 'Falha por uso errado, mas é <b>o único que barra ISTs</b>.', 'Na vida real se esquece. Tomada certinha, falha bem menos.', 'Fica anos no útero, sem depender da memória.', 'Um bastãozinho no braço: um dos mais seguros.'][s.q] + ' (Uso comum, dados do CDC; os anos seguintes são uma conta simples.)' };
  });
};
BW.pilula = function (el) {
  cena(el, [{ id: 'q', r: 'Pílula', op: ['sem', 'com', 'esqueceu dias'] }, { id: 'd', r: 'dia', a: 1, b: 28, v: 1 }], s => {
    const X = d => 26 + (d - 1) / 27 * 216, Y = v => 96 - v * 78, F = s.q == 0 ? HO.l : s.q == 1 ? d => .1 : d => .1 + .8 * go(d, 16, 1.2), P = []; for (let d = 1; d <= s.d + .01; d += .25) P.push([X(d), Y(F(d))]); let g = Ln(26, 12, 26, 96, NV, 1.4) + Ln(26, 96, 244, 96, NV, 1.4) + T(18, 54, 'LH', { fs: 11, c: VM }).replace('<text', '<text transform="rotate(0)"') + Lin(P, VM, 3);
    if (s.q) for (let d = 1; d <= 28; d++) { const tem = d <= 21 && !(s.q == 2 && d >= 8 && d <= 12); g += C(X(d), 112, 3.4, d > s.d ? '#E6EBF5' : tem ? LJ : '#fff', d > 21 ? '#C9D2E4' : LJ, 1); } g += T(134, 130, s.q ? 'comprimidos' : 'dias do ciclo', { fs: 10, c: CZ });
    const ov = s.q == 0 && s.d >= 14 || s.q == 2 && s.d >= 16; g += El(300, 52, 40, 28, '#FBE3D2', '#B98B52', 2) + C(300, 52, ov ? 6 : 12, '#FFF7DC', AM, 2) + (ov ? C(346, 24, 5.4, LJ, NV, 1) : '') + T(300, 98, ov ? 'ovulou' : 'óvulo guardado', { fs: 12, c: ov ? VM : VD });
    return { f: [360, 138, g], n: ['O pico de <b>LH</b> solta o óvulo no meio do ciclo.', 'Hormônio estável todo dia: o cérebro <b>não manda o pico</b>. Sem óvulo, sem gravidez.', 'A falta de vários dias <b>acorda o ovário</b>. Esqueceu? Leia a bula e use camisinha.'][s.q] + ' (Curvas ilustrativas.)' };
  });
};
BW.rede = function (el) {
  const n = 40, P = Array.from({ length: n }, (_, i) => [18 + (i % 10) * 23, 20 + Math.floor(i / 10) * 27]), L = []; for (let i = 1; i < n; i++) L.push([Math.floor(acaso(i + 11) * i), i]); for (let i = 0; i < 14; i++) L.push([Math.floor(acaso(i + 300) * n), Math.floor(acaso(i + 500) * n)]);
  cena(el, [{ id: 'u', r: 'usam camisinha', a: 0, b: 100, v: 0, st: 10, u: ' %' }, { id: 'k', r: 'rodada', a: 0, b: 6, v: 0 }], s => {
    const inf = new Set([0]); for (let r = 0; r < s.k; r++) { const nv = []; L.forEach((l, j) => { if (acaso(j + 800) * 100 < s.u) return; if (inf.has(l[0]) != inf.has(l[1])) nv.push(inf.has(l[0]) ? l[1] : l[0]); }); nv.forEach(v => inf.add(v)); }
    let g = L.map((l, j) => { const p = acaso(j + 800) * 100 < s.u, a = P[l[0]], b = P[l[1]]; return Ln(a[0], a[1], b[0], b[1], p ? '#9FD3B0' : '#E3C3C0', p ? 1 : 1.6, p ? '3 3' : ''); }).join('') + P.map((p, i) => C(p[0], p[1], 7, inf.has(i) ? VM : '#C9D8F2', NV, 1.2)).join(''); g += T(300, 44, 'com a infecção', { fs: 11, c: CZ }) + T(300, 78, inf.size, { fs: 30, c: VM }) + T(300, 100, 'de 40', { fs: 12 });
    return { f: [360, 122, g], n: s.k == 0 ? 'Uma pessoa tem a infecção e <b>não sabe</b>. Avance as rodadas.' : inf.size == 1 ? 'Os laços protegidos <b>seguraram</b> tudo.' : `Cada linha é um contato. ${s.u ? 'As verdes, tracejadas, estão protegidas.' : 'Nenhuma está protegida.'} (Rede inventada.)` };
  });
};
BW.carga = function (el) {
  cena(el, [{ id: 'q', r: 'Tratamento', op: ['nenhum', 'todo dia', 'parou no mês 12'] }, { id: 'm', r: 'meses', a: 0, b: 24, v: 0 }], s => {
    const v = m => s.q == 0 ? 4.6 : s.q == 1 || m <= 12 ? Math.max(1.2, 4.6 - m * .62) : Math.min(4.6, 1.2 + (m - 12) * .7), d = m => s.q == 0 ? 450 - m * 9 : s.q == 1 || m <= 12 ? 300 + 300 * (1 - Math.exp(-m / 8)) : 533 - (m - 12) * 16, X = m => 30 + m * 9, P = [], Q = []; for (let m = 0; m <= s.m; m += .5) { P.push([X(m), 104 - v(m) * 19]); Q.push([X(m), 104 - d(m) / 7]); }
    const und = v(s.m) <= 1.7; let g = R(30, 104 - 1.7 * 19, 216, 1.7 * 19, '#E4F4E9', { r: 0 }) + T(238, 98, 'indetectável', { fs: 9.5, c: VD, a: 'end' }) + Ln(30, 10, 30, 104, NV, 1.4) + Ln(30, 104, 248, 104, NV, 1.4) + Lin(P, VM, 3.2) + Lin(Q, AZ, 2.6, '6 4') + T(140, 122, 'meses', { fs: 10.5, c: CZ }) + T(302, 28, 'vírus no sangue', { fs: 11, c: VM }) + T(302, 48, und ? 'indetectável' : 'alto', { fs: 14, c: und ? VD : VM }) + T(302, 76, 'células de defesa', { fs: 11, c: AZ }) + T(302, 98, Math.round(d(s.m)), { fs: 18 });
    return { f: [360, 128, g], n: s.m == 0 ? 'Avance os meses.' : ['Sem remédio, o vírus <b>gasta as defesas</b> aos poucos. É a aids.', und ? '<b>Indetectável = zero risco</b> de passar por sexo. O remédio continua.' : 'O remédio trava a cópia do vírus. Está caindo.', s.m <= 12 ? 'Indo bem, com remédio.' : 'Parou: o vírus escondido <b>volta</b>.'][s.q] + ' (Curvas ilustrativas.)' };
  });
};
BW.tira = function (el) {
  cena(el, [{ id: 'q', r: 'Urina', op: ['com hCG', 'sem hCG', 'fita vencida'] }, { id: 'k', r: 'tempo', a: 0, b: 10, v: 0, u: '' }], s => {
    const x = 30 + s.k * 30; let g = R(20, 44, 320, 40, '#fff', { s: NV, r: 8, w: 1.8 }) + R(22, 46, Math.max(0, x - 22), 36, '#FFF3C4', { r: 6 }) + R(24, 48, 40, 32, '#E9EEF8', { r: 4 }); const T1 = 190, T2 = 262, lig = s.q == 0, ok = s.q != 2;
    for (let i = 0; i < 12; i++) { const x0 = 74 + (i % 4) * 9, y = 54 + Math.floor(i / 4) * 10, alvo = !ok ? 0 : i < 6 ? (lig ? T1 : 330) : T2, xx = !ok ? x0 : x < x0 ? x0 : Math.min(alvo, x - (i % 4) * 5); g += C(xx + (xx == alvo ? (i % 2) * 5 - 2 : 0), y, 4, AZ) + (lig ? C(xx + 4, y - 3, 2.6, LJ) : ''); }
    const l1 = lig && x > T1 + 20, l2 = ok && x > T2 + 20; g += Ln(T1, 48, T1, 80, l1 ? VM : '#E3D5D5', l1 ? 6 : 1.6) + Ln(T2, 48, T2, 80, l2 ? VM : '#E3D5D5', l2 ? 6 : 1.6) + T(T1, 36, 'teste', { fs: 11 }) + T(T2, 36, 'controle', { fs: 11 }) + T(44, 104, 'urina', { fs: 10.5, c: CZ }) + C(92, 101, 4, AZ) + T(100, 105, 'anticorpo com cor', { fs: 10.5, a: 'start' }) + (lig ? C(220, 101, 3, LJ) + T(228, 105, 'hCG', { fs: 10.5, a: 'start' }) : '');
    return { f: [360, 116, g], n: s.k < 10 ? 'A urina sobe pela fita e arrasta os anticorpos.' : ['<b>Dois riscos:</b> o hCG virou ponte e prendeu a cor na linha do teste.', '<b>Um risco:</b> sem hCG, a cor passa direto pela linha do teste.', '<b>Nenhum risco:</b> o controle falhou. O teste não vale.'][s.q] };
  });
};
BW.hcg = function (el) {
  cena(el, [{ id: 'd', r: 'dias desde a implantação', a: 0, b: 16, v: 0, st: 2 }], s => {
    const v = 2 * 2 ** (s.d / 2), X = d => 30 + d * 12, Y = v => 100 - Math.min(1, v / 200) * 88, P = []; for (let d = 0; d <= s.d; d += .25) P.push([X(d), Math.max(8, Y(2 * 2 ** (d / 2)))]); let g = Ln(30, 8, 30, 100, NV, 1.4) + Ln(30, 100, 230, 100, NV, 1.4) + Ln(30, Y(25), 230, Y(25), VD, 1.4, '5 4') + T(36, Y(25) - 5, 'a fita sente daqui', { fs: 10, c: VD, a: 'start' }) + Lin(P, LJ, 3.4) + T(130, 118, 'dias', { fs: 10, c: CZ });
    const ok = v >= 25; g += R(250, 30, 100, 30, '#fff', { s: NV, r: 8, w: 1.6 }) + Ln(292, 34, 292, 56, ok ? VM : '#E3D5D5', ok ? 2 + Math.min(4, v / 40) : 1.4) + Ln(322, 34, 322, 56, VM, 5) + T(300, 84, ok ? 'positivo' : 'negativo', { fs: 15, c: ok ? VM : CZ }) + T(300, 104, fmt(Math.round(v)) + ' unidades', { fs: 11 });
    return { f: [360, 124, g], n: ok ? 'Dois riscos. O hCG passou do limite que a fita percebe.' : 'A gravidez já existe, mas o hCG <b>ainda é pouco</b>. Negativo cedo não garante nada. (Curva ilustrativa.)' };
  });
};
