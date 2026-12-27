// B19 · Hormônios: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');

const RO = '#8E4B9E', PL = '#F4C7BE', CE = '#CFE0F7', IL = ' (Valores ilustrativos.)';
const corpo = (x, y, k) => G(x, y, k, C(0, -52, 14, PL, NV, 2) + Pa('M-12 -36 H12 Q24 -34 28 -16 L36 18 L26 22 L18 -8 V24 L16 66 H3 V28 H-3 V66 H-16 L-18 24 V-8 L-26 22 L-36 18 L-28 -16 Q-24 -34 -12 -36 Z', PL, NV, 2));
const forma = (t, x, y, a, f) => t == 0 ? C(x, y, a, f, NV, 1.3) : t == 1 ? R(x - a, y - a, 2 * a, 2 * a, f, { r: 1.5, s: NV, w: 1.3 }) : Pa(`M${x} ${y - a} L${x + a} ${y + a * .85} H${x - a} Z`, f, NV, 1.3);

BW.glandula = function (el) {
  const O = ['hipófise', 'tireoide', 'adrenal', 'pâncreas', 'ovário', 'testículo'], D = ['Do tamanho de uma ervilha. Comanda várias outras e solta o hormônio do <b>crescimento</b>.', 'No pescoço. O <b>T4</b> e o T3 regulam o ritmo do corpo.', 'Sobre cada rim. <b>Adrenalina</b> e <b>cortisol</b>, para perigo e esforço.', 'Atrás do estômago. <b>Insulina</b> e glucagon cuidam do açúcar.', '<b>Estrogênio</b> e progesterona: seios, ciclo menstrual e gravidez.', '<b>Testosterona</b>: voz grossa, pelos, músculos e espermatozoides.'], P = [[0, -54], [0, -36], [8, -6], [-3, -10], [7, 16], [0, 30]];
  cena(el, [{ id: 'q', r: 'Glândula', op: O }], s => {
    let g = corpo(90, 88, 1.25); const p = P[s.q], x = 90 + p[0] * 1.25, y = 88 + p[1] * 1.25; g += s.q == 2 || s.q == 4 ? C(x, y, 5.5, LJ, NV, 1.5) + C(180 - x, y, 5.5, LJ, NV, 1.5) : C(x, y, 6, LJ, NV, 1.5); for (let i = 0; i < 14; i++) g += C(200 + acaso(i) * 140, 96 + acaso(i + 30) * 60, 4, LJ, NV, .8); g += R(190, 86, 160, 80, 'none', { r: 10, s: VM, w: 2 }) + Ln(x + 8, y, 230, 37, LJ, 2) + T(236, 42, O[s.q], { fs: 17, c: AZ, a: 'start' }) + T(270, 74, 'solta no sangue', { fs: 11, c: CZ });
    return { f: [360, 176, g], n: D[s.q] };
  });
};
BW.receptor = function (el) {
  cena(el, [{ id: 'h', r: 'Hormônio no sangue', op: ['redondo', 'quadrado', 'triangular'] }], s => {
    let g = R(4, 12, 352, 36, '#FBE3E0', { r: 8, s: VM, w: 1.6 }); for (let i = 0; i < 12; i++) g += forma(s.h, 20 + i * 29, 22 + acaso(i) * 16, 5.5, LJ); ['fígado', 'osso', 'coração', 'músculo'].forEach((n, i) => { const t = [0, 1, 2, 0][i], ok = t == s.h, x = 48 + i * 88; g += R(x - 34, 78, 68, 48, ok ? '#FBD08A' : '#EEF2FA', { r: 10, s: NV, w: 1.7 }) + Ln(x, 78, x, 70, NV, 3) + forma(t, x, 65, 7, ok ? LJ : '#fff') + T(x, 100, n, { fs: 11.5 }) + T(x, 116, ok ? 'responde' : 'não ouve', { fs: 10, c: ok ? VD : CZ }); });
    return { f: [360, 132, g], n: 'O hormônio passa por <b>todas</b> as células. Só responde quem tem o <b>receptor</b> que encaixa. (Formas inventadas, para entender.)' };
  });
};
BW.eixo = function (el) {
  const N = ['O frio ou a falta de T4 avisa o <b>hipotálamo</b>.', 'O hipotálamo solta <b>TRH</b>, poucas moléculas.', 'A hipófise responde com <b>TSH</b>, muito mais.', 'A tireoide solta <b>T4</b> para o corpo todo.', 'O T4 alto avisa os dois de cima: <b>basta</b>!'];
  cena(el, [{ id: 'k', r: 'etapa', a: 0, b: 4, v: 0 }], s => {
    let g = ''; [['hipotálamo', '#E4D3EA', 20], ['hipófise', '#FBE0A8', 66], ['tireoide', PL, 112]].forEach((o, i) => { g += R(80, o[2] - 14, 116, 30, s.k >= i ? o[1] : '#EEF2FA', { r: 9, s: NV, w: 1.7 }) + T(138, o[2] + 5, o[0], { fs: 13 }); }); [['TRH', 36, 3], ['TSH', 82, 9]].forEach((o, i) => { if (s.k > i) { g += Ln(138, o[1], 138, o[1] + 14, LJ, 3) + Pa(`M133 ${o[1] + 9} L138 ${o[1] + 15} L143 ${o[1] + 9}`, 'none', LJ, 3) + T(214, o[1] + 12, o[0], { fs: 12, c: LJ, a: 'start' }); for (let k = 0; k < o[2]; k++) g += C(252 + (k % 9) * 10, o[1] + 8, 3.4, LJ, NV, .7); } });
    if (s.k > 2) { g += T(214, 116, 'T4', { fs: 12, c: LJ, a: 'start' }); for (let k = 0; k < 27; k++) g += C(252 + (k % 9) * 10, 102 + Math.floor(k / 9) * 10, 3.4, LJ, NV, .7); } if (s.k == 4) g += Pa('M78 112 H40 V22 H74 M40 66 H74 M66 16 L75 22 L66 28 M66 60 L75 66 L66 72', 'none', VM, 3) + T(20, 72, 'freia', { fs: 11, c: VM }); return { f: [360, 134, g], n: N[s.k] };
  });
};
BW.feedback = function (el) {
  cena(el, [{ id: 'q', r: 'Freio', op: ['funcionando', 'quebrado'] }, { id: 'h', r: 'horas', a: 0, b: 48, v: 0 }], s => {
    const f = [], K = 4; let v = 20, st = 0; for (let h = 0; h <= 48; h += .5) { f.push(v); const p = s.q ? 7 : Math.max(0, 5 + (50 - v) * .28); v = Math.min(98, v + (p - v * .1) * .5); } const X = h => 40 + h * 4, Y = v => 106 - v * .92, P = f.map((v, i) => [X(i / 2), Y(v)]), u = f[Math.round(s.h * 2)]; let g = R(40, Y(60), 194, Y(40) - Y(60), '#DDF3E2') + Ln(40, 8, 40, 106, NV, 2) + Ln(40, 106, 236, 106, NV, 2) + Pt(P, AZ, 3) + C(X(s.h), Y(u), 6, VM, NV, 1.5) + T(230, Y(40) + 11, 'normal', { fs: 10, c: VD, a: 'end' }) + T(138, 121, 'horas', { fs: 10, c: CZ }) + T(300, 48, dec(u, 0), { fs: 22, c: AZ }) + T(300, 66, 'hormônio', { fs: 11, c: CZ });
    return { f: [360, 126, g], n: (s.q ? 'Sem aviso de volta, a glândula <b>não para</b>, e o nível dispara.' : 'Quanto mais alto o nível, menos a glândula solta. Ele <b>se acerta</b> sozinho.') + ' (Curva ilustrativa.)' };
  });
};
BW.tireoide = function (el) {
  cena(el, [{ id: 'n', r: 'T4', a: 0, b: 10, v: 5 }], s => {
    const c = Math.round(48 + s.n * 7.4), e = s.n / 10, hipo = s.n < 3, hip = s.n > 7; let g = corpo(66, 78, 1) + Pa('M58 46 q-9 -9 -9 3 q0 12 9 7 q8 -4 16 0 q9 5 9 -7 q0 -12 -9 -3 q-8 5 -16 0', hipo || hip ? VM : LJ, NV, 1.3); [['coração', `${c} por min`, e, VM], ['queima de energia', '', e, LJ], ['sono e cansaço', '', 1 - e, AZ]].forEach((o, i) => { g += T(146, 24 + i * 42, o[0], { fs: 11, c: CZ, a: 'start' }) + (o[1] ? T(344, 24 + i * 42, o[1], { fs: 11, a: 'end' }) : '') + barra(146, 31 + i * 42, 198, 12, Math.max(.04, o[2]), o[3]); });
    return { f: [360, 148, g], n: (hipo ? '<b>Hipotireoidismo</b>: tudo devagar. Frio, sono, inchaço, peso a mais.' : hip ? '<b>Hipertireoidismo</b>: tudo depressa. Coração acelerado, calor, peso a menos.' : 'Na medida certa.') + IL };
  });
};
BW.bocio = function (el) {
  cena(el, [{ id: 'i', r: 'iodo na comida', a: 0, b: 10, v: 10 }], s => {
    const t4 = Math.min(1, .15 + s.i * .1), tsh = 1.1 - t4, k = .8 + (1 - Math.min(1, s.i / 8)) * 1.05; let g = Pa('M64 4 V30 Q62 50 24 62 V120 H156 V62 Q118 50 116 30 V4', PL, NV, 2) + G(90, 74, k, Pa('M-6 2 Q-10 -20 -19 -12 Q-28 4 -18 18 Q-10 22 -5 10 H5 Q10 22 18 18 Q28 4 19 -12 Q10 -20 6 2 Z', LJ, NV, 1.6 / k)); [['iodo', s.i / 10, RO], ['T4', t4, AZ], ['TSH, a cobrança', Math.min(1, tsh), VM]].forEach((o, i) => { g += T(270, 24 + i * 38, o[0], { fs: 11, c: CZ }) + barra(196, 30 + i * 38, 148, 12, Math.max(.03, o[1]), o[2]); });
    return { f: [360, 124, g], n: (s.i < 4 ? 'Sem iodo não há T4. A hipófise cobra mais e mais, e a glândula <b>incha</b>: é o bócio.' : s.i < 8 ? 'A glândula cresceu para aproveitar o pouco iodo que chega.' : 'Com sal iodado, a tireoide trabalha tranquila.') + IL };
  });
};
BW.glicemia = function (el) {
  cena(el, [{ id: 'q', r: 'Pessoa', op: ['sem diabetes', 'tipo 1, sem insulina', 'tipo 1, com insulina'] }, { id: 'h', r: 'horas depois de comer', a: 0, b: 5, st: .25, v: 0 }], s => {
    const f = h => [88 + 150 * h * Math.exp(-h * 1.55), 190 + 170 * (1 - Math.exp(-h * 1.5)) - h * 6, 104 + 205 * h * Math.exp(-h * 1.45)][s.q], X = h => 44 + h * 37, Y = v => 108 - (v - 40) * .27, P = []; for (let h = 0; h <= 5.01; h += .1) P.push([X(h), Y(f(h))]); const v = Math.round(f(s.h)); let g = R(44, Y(140), 185, Y(70) - Y(140), '#DDF3E2') + Ln(44, 8, 44, 108, NV, 2) + Ln(44, 108, 232, 108, NV, 2) + Pt(P, LJ, 3) + C(X(s.h), Y(f(s.h)), 6, VM, NV, 1.5) + T(138, 123, 'horas', { fs: 10, c: CZ }) + T(300, 48, v, { fs: 24, c: AZ }) + T(300, 66, 'mg/dL de glicose', { fs: 11, c: CZ });
    return { f: [360, 128, g], n: ['O açúcar sobe, a <b>insulina</b> abre as células, e ele volta ao normal.', 'Sem insulina, o açúcar fica no sangue, e as células <b>passam fome</b>.', 'A dose certa faz o trabalho que o pâncreas não faz mais.'][s.q] + ' (Curvas ilustrativas.)' };
  });
};
BW.chavins = function (el) {
  cena(el, [{ id: 'q', r: 'Situação', op: ['saudável', 'diabetes tipo 1', 'diabetes tipo 2'] }], s => {
    let g = R(4, 8, 352, 40, '#FBE3E0', { r: 8, s: VM, w: 1.6 }); const ab = [4, 0, 1][s.q], fora = [7, 24, 19][s.q]; for (let i = 0; i < fora; i++) g += Pa('M0 -5 L4.4 -2.5 V2.5 L0 5 L-4.4 2.5 V-2.5 Z', '#fff', NV, 1.2).replace('<path', `<path transform="translate(${16 + acaso(i) * 328} ${18 + acaso(i + 50) * 20})"`); for (let i = 0; i < 4; i++) { const x = 48 + i * 88, on = i < ab; g += R(x - 36, 72, 72, 56, on ? '#FBD08A' : '#EEF2FA', { r: 12, s: NV, w: 1.8 }) + R(x - 10, 66, 20, 12, on ? '#fff' : VM, { r: 3, s: NV, w: 1.4 }); if (s.q != 1) g += C(x - 22, 62, 6, AZ, NV, 1.3); if (on) for (let k = 0; k < 4; k++) g += C(x - 18 + k * 12, 90 + (k % 2) * 8, 4, '#fff', NV, 1.2); g += T(x, 122, on ? 'tem energia' : 'com fome', { fs: 9.5, c: on ? VD : VM }); }
    return { f: [360, 134, g], n: ['A <b>insulina</b> (azul) encaixa, a porta se abre, e a glicose entra.', 'O corpo destruiu quem fabrica a insulina. Sem chave, <b>nenhuma</b> porta abre.', 'Há chave, mas a fechadura <b>emperrou</b>: é a resistência à insulina.'][s.q] };
  });
};
BW.estresse = function (el) {
  cena(el, [{ id: 'q', r: 'O que houve', op: ['um susto', 'semanas de aperto'] }, { id: 'm', r: 'tempo', a: 0, b: 60, st: 1, v: 0, u: ' ' }], s => {
    const A = m => s.q ? .3 + .15 * Math.sin(m / 3) : m < 1 ? m : Math.exp(-(m - 1) / 6), K = m => s.q ? Math.min(.85, .2 + m / 40) : .15 + .7 * Math.exp(-(((m - 25) / 14) ** 2)), X = m => 40 + m * 3.2, Y = v => 104 - v * 88, P = [], Q = []; for (let m = 0; m <= 60; m += .5) { P.push([X(m), Y(A(m))]); Q.push([X(m), Y(K(m))]); } let g = Ln(40, 8, 40, 104, NV, 2) + Ln(40, 104, 236, 104, NV, 2) + Pt(P, VM, 3) + Pt(Q, AZ, 3) + Ln(X(s.m), 10, X(s.m), 104, CZ, 1) + C(X(s.m), Y(A(s.m)), 5, VM, NV, 1.3) + C(X(s.m), Y(K(s.m)), 5, AZ, NV, 1.3) + T(138, 119, s.q ? 'dias' : 'minutos', { fs: 10, c: CZ }); g += T(298, 36, 'adrenalina', { fs: 12, c: VM }) + barra(248, 42, 100, 11, A(s.m), VM) + T(298, 78, 'cortisol', { fs: 12, c: AZ }) + barra(248, 84, 100, 11, K(s.m), AZ);
    return { f: [360, 124, g], n: (s.q ? 'O <b>cortisol</b> não desce. Com o tempo, atrapalha o sono, a defesa e a memória.' : 'A <b>adrenalina</b> age em segundos. O <b>cortisol</b> chega depois e dura mais.') + ' (Curvas ilustrativas.)' };
  });
};
BW.cortisona = function (el) {
  cena(el, [{ id: 'q', r: 'Uso', op: ['dose alta por semanas', 'parar de repente', 'reduzir aos poucos'] }, { id: 'd', r: 'dias', a: 0, b: 30, v: 0 }], s => {
    const d = s.d, dor = s.q == 0 ? .9 * Math.exp(-d / 2.5) + .05 : s.q == 1 ? .05 + .9 * (1 - Math.exp(-d / 4)) : .05 + .2 * (1 - Math.exp(-d / 15)), pro = s.q == 0 ? 1 - .92 * (1 - Math.exp(-d / 9)) : s.q == 1 ? .08 + .22 * d / 30 : .08 + .8 * d / 30, ef = s.q == 0 ? 1 - Math.exp(-d / 14) : .85 * Math.exp(-d / 14), rem = s.q == 0 ? 1 : s.q == 1 ? 0 : 1 - d / 30; let g = ''; [['remédio', rem, LJ], ['dor e inflamação', dor, VM], ['cortisol próprio', pro, AZ], ['efeitos ruins', ef, RO]].forEach((o, i) => { g += T(142, 24 + i * 28, o[0], { fs: 12, a: 'end' }) + barra(152, 14 + i * 28, 192, 13, Math.max(.03, o[1]), o[2]); });
    return { f: [360, 124, g], n: (s.q == 0 ? 'A dor some em dias. Mas a adrenal <b>adormece</b>, e aparecem inchaço, açúcar alto e osso fraco.' : s.q == 1 ? 'Perigo: sem remédio e com a adrenal adormecida, <b>falta</b> cortisol.' : 'A adrenal tem tempo de <b>acordar</b>.') + ' (Curvas ilustrativas. Quem define a dose é o médico.)' };
  });
};
BW.melatonina = function (el) {
  cena(el, [{ id: 'q', r: 'Até as 23 h', op: ['luz fraca', 'tela no rosto'] }, { id: 'h', r: 'hora', a: 18, b: 32, st: .5, v: 21 }], s => {
    const i = s.q ? 24.2 : 22, f = h => 1 / (1 + Math.exp(-(h - i) * 2)) * 1 / (1 + Math.exp((h - 30) * 2)), X = h => 34 + (h - 18) * 14.4, Y = v => 100 - v * 82, P = []; for (let h = 18; h <= 32; h += .2) P.push([X(h), Y(f(h))]); let g = R(34, 10, 202, 90, '#EDF1FA') + R(34, 10, 14, 90, '#FFF0C9') + R(X(30), 10, 236 - X(30), 90, '#FFF0C9') + Ln(34, 100, 236, 100, NV, 2) + Pt(P, RO, 3) + C(X(s.h), Y(f(s.h)), 6, VM, NV, 1.5); for (const h of [18, 21, 24, 27, 30]) g += T(X(h), 114, `${h % 24}h`, { fs: 9.5, c: CZ }); g += T(300, 42, `${Math.floor(s.h) % 24}h${s.h % 1 ? '30' : ''}`, { fs: 20, c: AZ }) + T(300, 66, 'melatonina', { fs: 11, c: CZ }) + barra(250, 72, 100, 12, Math.max(.03, f(s.h)), RO);
    return { f: [360, 120, g], n: (s.q ? 'A luz da tela engana o olho: “ainda é dia”. A melatonina <b>atrasa</b>.' : 'Escureceu, e a pineal avisa: <b>noite</b>. O sono vem.') + ' (Curva ilustrativa.)' };
  });
};
BW.fuso = function (el) {
  cena(el, [{ id: 'f', r: 'fusos atravessados', a: 0, b: 12, v: 9 }, { id: 'd', r: 'dias lá', a: 0, b: 12, v: 0 }], s => {
    const r = Math.max(0, s.f - s.d), rel = (x, h, c) => { let g = C(x, 56, 38, '#fff', NV, 2.4); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g += Ln(x + 33 * Math.sin(a), 56 - 33 * Math.cos(a), x + 37 * Math.sin(a), 56 - 37 * Math.cos(a), NV, 1.6); } const a = h % 12 * Math.PI / 6; return g + Ln(x, 56, x + 21 * Math.sin(a), 56 - 21 * Math.cos(a), c, 5) + Ln(x, 56, x, 28, NV, 2.6); }; let g = rel(70, 22, AZ) + rel(186, (22 - r + 24) % 24, r ? VM : VD) + T(70, 112, 'lá fora: 22 h', { fs: 11 }) + T(186, 112, `no corpo: ${(22 - r + 24) % 24} h`, { fs: 11, c: r ? VM : VD }) + T(296, 52, r ? `faltam ${r} h` : 'acertado!', { fs: 16, c: r ? VM : VD }) + T(296, 70, 'para acertar', { fs: 10.5, c: r ? CZ : '#fff' });
    return { f: [360, 120, g], n: r ? 'O corpo ainda vive na hora de <b>casa</b>. Ele acerta mais ou menos <b>1 hora por dia</b>, com a ajuda da luz da manhã.' : 'O relógio de dentro alcançou o de fora.' };
  });
};
BW.rie = function (el) {
  cena(el, [{ id: 'n', r: 'hormônio no sangue', a: 0, b: 20, v: 0 }], s => {
    const M = 10, m = Math.round(12 * M / (M + s.n) * 10 / 10), pr = Math.min(12, m); let g = ''; for (let i = 0; i < 12; i++) { const x = 26 + (i % 6) * 36, y = 40 + Math.floor(i / 6) * 52; g += Pa(`M${x} ${y + 24} V${y + 12} L${x - 8} ${y + 3} M${x} ${y + 12} L${x + 8} ${y + 3}`, 'none', AZ, 3) + C(x, y - 3, 6.5, ((i * 5) % 12) < pr ? VM : '#fff', NV, 1.5); }
    g += C(246, 20, 6, VM, NV, 1.4) + T(258, 24, 'marcado', { fs: 11, a: 'start' }) + C(246, 40, 6, '#fff', NV, 1.4) + T(258, 44, 'do paciente', { fs: 11, a: 'start' }) + T(292, 76, 'radiação medida', { fs: 11, c: CZ }) + barra(238, 82, 108, 13, pr / 12, VM); return { f: [360, 124, g], n: s.n == 0 ? 'Sem hormônio do paciente, os <b>marcados</b> ocupam todos os lugares.' : 'Quanto mais hormônio no sangue, mais ele <b>expulsa</b> os marcados, e menos radiação sobra: assim se mede.' };
  });
};
BW.crescer = function (el) {
  cena(el, [{ id: 'q', r: 'Hormônio do crescimento', op: ['pouco', 'normal', 'demais'], v: 1 }, { id: 'a', r: 'idade', a: 2, b: 20, v: 10, u: ' anos' }], s => {
    const f = a => 85 + (a < 12 ? (a - 2) * 6 : 60 + (Math.min(a, 17) - 12) * 6), alt = 85 + (f(s.a) - 85) * [.5, 1, 1.35][s.q], k = alt / 200; let g = Ln(20, 124, 236, 124, NV, 2) + G(80, 124 - 66 * k * .82, k * .82, C(0, -52, 14, PL, NV, 2) + Pa('M-12 -36 H12 Q24 -34 28 -16 L36 18 L26 22 L18 -8 V24 L16 66 H3 V28 H-3 V66 H-16 L-18 24 V-8 L-26 22 L-36 18 L-28 -16 Q-24 -34 -12 -36 Z', PL, NV, 2)); const ab = s.a < 17; g += R(170, 18, 36, 34, '#F5EBDC', { r: 8, s: NV, w: 1.8 }) + (ab ? R(171, 52, 34, 9, '#8FC7E8', { r: 2, s: NV, w: 1.2 }) : '') + R(174, ab ? 61 : 52, 28, 56, '#F5EBDC', { r: 4, s: NV, w: 1.8 }) + T(290, 42, Math.round(alt) + ' cm', { fs: 20, c: AZ }) + T(290, 66, ab ? 'placa aberta (azul)' : 'placa fechada', { fs: 11, c: ab ? VD : VM });
    return { f: [360, 132, g], n: (ab ? 'O osso cresce na <b>placa</b> de cartilagem. O hormônio manda, e o sono profundo ajuda a soltá-lo.' : 'A placa virou osso: <b>acabou</b> o crescimento em altura.') + IL };
  });
};
BW.glp = function (el) {
  cena(el, [{ id: 'q', r: 'Mensageiro', op: ['GLP-1 do corpo', 'versão que dura'] }, { id: 'h', r: 'tempo', a: 0, b: 60, v: 0, u: ' min' }], s => {
    const f = m => s.q ? Math.exp(-m / 600) : Math.exp(-m * Math.LN2 / 2), v = f(s.h); let g = R(8, 14, 186, 60, '#FBE3E0', { r: 10, s: VM, w: 1.6 }); for (let i = 0; i < 30; i++) if (i < Math.round(30 * v)) g += C(20 + acaso(i) * 162, 24 + acaso(i + 40) * 40, 4.6, s.q ? VD : LJ, NV, 1); g += T(101, 92, 'no sangue', { fs: 11, c: CZ }) + T(280, 26, 'insulina, se há açúcar', { fs: 11, c: CZ }) + barra(212, 32, 136, 12, v, AZ) + T(280, 66, 'saciedade', { fs: 11, c: CZ }) + barra(212, 72, 136, 12, v, VD) + T(280, 104, dec(v * 100, 0) + '% ainda ativo', { fs: 13, c: AZ });
    return { f: [360, 112, g], n: (s.q ? 'A enzima quase <b>não consegue</b> cortar esta versão: por isso serve de remédio.' : 'Uma enzima o corta em <b>minutos</b>. Funciona no corpo, mas não numa injeção.') + ' (Curvas simplificadas.)' };
  });
};
