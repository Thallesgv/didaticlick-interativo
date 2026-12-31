// B14 · Digestão e Nutrição: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');

const ROSA = '#F4B6AE', col = (x, y, w, h, v, c, t, u) => R(x, y, w, h, '#E6EBF5', { r: 4 }) + R(x, y + h * (1 - lim(v, 0, 1)), w, h * lim(v, 0, 1), c, { r: 4 }) + T(x + w / 2, y + h + 15, t, { fs: 11 }) + (u ? T(x + w / 2, y - 5, u, { fs: 11, c: CZ }) : '');

BW.tubo = function (el) {
  const E = [[92, 18, 'boca', 'segundos', 'Dentes picam, saliva molha, e a <b>amilase</b> já corta o amido.'], [92, 42, 'esôfago', 'uns 10 segundos', 'O músculo <b>empurra</b> em ondas. Funciona até de cabeça para baixo.'], [110, 74, 'estômago', 'umas 2 a 4 horas', 'Ácido e <b>pepsina</b> atacam as proteínas. Vira uma pasta.'], [92, 122, 'intestino delgado', 'umas 3 a 5 horas', 'Bile e suco do pâncreas terminam o corte. Quase tudo é <b>absorvido</b> aqui.'], [56, 116, 'intestino grosso', 'umas 12 a 24 horas', 'Bactérias comem as fibras. A água que sobrou <b>volta</b>.'], [92, 158, 'reto', 'até você ir ao banheiro', 'O que ninguém quis: fibras, bactérias e células velhas.']];
  cena(el, [{ id: 'k', r: 'etapa', a: 0, b: 5, v: 0 }], s => {
    const e = E[s.k]; let g = Pa('M70 6 Q92 -4 114 6 Q118 24 100 28 V54', 'none', '#E3857C', 3) + Pa('M92 26 V56', 'none', ROSA, 8) + Pa('M92 54 Q126 52 124 74 Q120 94 94 90 Q100 78 92 54 Z', ROSA, '#C0564B', 2) + Pa('M50 146 V104 H134 V146 H104 V150', 'none', '#C98B6B', 11) + Pa('M94 92 q-20 10 0 14 h20 q8 6 -4 10 h-30 q-14 4 -2 10 h34 q8 6 -4 10 h-46', 'none', ROSA, 6) + Pa('M92 150 V166', 'none', '#C98B6B', 9) + Pa('M62 62 Q84 52 88 72 Q74 84 60 78 Z', '#A9553F', '#7C3A2A', 1.5);
    g += C(e[0], e[1], 7, AM, NV, 2) + T(256, 60, e[2], { fs: 19, c: LJ }) + T(256, 86, e[3], { fs: 12, c: CZ }); return { f: [360, 176, g], n: e[4] + ' (Tempos aproximados.)' };
  });
};
BW.mastiga = function (el) {
  cena(el, [{ id: 'k', r: 'mordidas', a: 0, b: 3, v: 0 }], s => {
    const n = 2 ** s.k, L = 88 / n; let g = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) g += R(20 + i * (L + 3), 16 + j * (L + 3) * .95, L, L * .95, '#D9A05B', { r: 2, s: MR, w: 1.2 });
    g += T(196, 40, 'pedaços', { fs: 12, c: CZ }) + T(196, 68, n ** 3, { fs: 24 }) + T(290, 40, 'casca exposta', { fs: 12, c: CZ }) + T(290, 68, n + '×', { fs: 24, c: LJ }) + barra(160, 92, 180, 12, n / 8, LJ);
    return { f: [360, 128, g], n: ['Um pedaço inteiro. A enzima só alcança a <b>casca</b>.', 'Cortado ao meio nas três direções: o dobro de casca.', 'Quatro vezes mais casca.', 'Oito vezes mais lugar para a enzima, com a <b>mesma</b> comida. Mastigue!'][s.k] };
  });
};
BW.pavlov = function (el) {
  cena(el, [{ id: 'q', r: 'Situação', op: ['nada', 'come, mas a comida cai fora', 'comida posta direto', 'come normal'] }, { id: 'v', bt: 'Cortar ou religar o nervo', c: 'alt', on: s => { s.v = s.v ? 0 : 1; } }], s => {
    const v = s.v ? [0, 0, .45, .45][s.q] : [.04, .5, .5, 1][s.q]; let g = Pa('M64 18 H112 Q122 18 122 30 V54', 'none', ROSA, 12) + Pa('M122 52 Q176 46 170 84 Q160 112 114 104 Q126 84 122 52 Z', ROSA, '#C0564B', 2.2) + C(40, 30, 22, '#FCE6E2', NV, 1.6) + T(40, 34, 'cérebro', { fs: 10 }) + Pa('M40 52 Q44 96 112 90', 'none', s.v ? '#C9D2E3' : AM, 3.4) + (s.v ? T(60, 88, '✂', { fs: 18, c: VM }) : '');
    if (s.q == 1) g += Ln(128, 34, 146, 34, MR, 3) + [0, 1, 2].map(i => C(152 + i * 9, 36 + i * 6, 3.6, MR)).join(''); if (s.q > 1) g += [[136, 84], [146, 92], [154, 82]].map(p => C(p[0], p[1], 4.4, MR)).join(''); for (let i = 0; i < v * 10; i++) g += C(130 + (i * 7) % 34, 66 + (i * 11) % 32, 2, AZ);
    g += T(276, 40, 'suco', { fs: 12, c: CZ }) + barra(206, 52, 140, 16, v, AZ) + T(276, 94, v < .1 ? 'quase nada' : v < .6 ? 'médio' : 'muito', { fs: 16, c: AZ });
    return { f: [360, 124, g], n: (s.v ? ['Sem nervo, sem aviso.', 'A comida passa pela boca, mas o aviso <b>não chega</b>.', 'O estômago ainda responde ao toque e aos hormônios.', 'Falta a parte que vinha do cérebro.'] : ['Em repouso, pouco suco.', 'Nada chega ao estômago, e mesmo assim ele <b>jorra</b> suco! O aviso veio pelo nervo.', 'Sem gosto nem cheiro, falta parte do aviso.', 'Boca e estômago avisam: suco completo.'])[s.q] + ' (Quantidades de exemplo.)' };
  });
};
BW.ph = function (el) {
  cena(el, [{ id: 'q', r: 'Enzima', op: ['amilase (boca)', 'pepsina (estômago)', 'tripsina (intestino)'] }, { id: 'p', r: 'pH', a: 1, b: 10, v: 7, st: .5 }], s => {
    const m = [6.8, 2, 8][s.q], w = [1.4, 1.2, 1.4][s.q], f = x => Math.exp(-(((x - m) / w) ** 2)), X = x => 30 + (x - 1) * 21, c = [VD, VM, AZ][s.q]; let P = []; for (let x = 1; x <= 10; x += .25) P.push([X(x), 100 - 78 * f(x)]);
    const v = f(s.p); let g = Ln(26, 100, 226, 100, NV, 2) + Pt(P, c, 3) + C(X(s.p), 100 - 78 * v, 6, LJ, NV, 1.6) + [2, 7, 8].map(x => T(X(x), 116, x, { fs: 11, c: CZ })).join('') + T(290, 44, 'trabalho', { fs: 12, c: CZ }) + T(290, 78, Math.round(v * 100) + '%', { fs: 26, c });
    return { f: [360, 122, g], n: v > .7 ? 'No ponto certo: corta depressa.' : v > .2 ? 'Trabalha, mas devagar.' : s.q == 0 && s.p < 4 ? 'No ácido do estômago, a amilase da saliva <b>para</b>.' : s.q == 1 ? 'Fora do ácido, a pepsina <b>se cala</b>. Por isso ela não come o intestino.' : 'Fora da faixa, a enzima perde a forma.' };
  });
};
BW.secre = function (el) {
  cena(el, [{ id: 'q', r: 'Teste', op: ['ácido no intestino', 'ácido na veia', 'extrato do forro na veia'] }, { id: 'v', bt: 'Cortar ou religar os nervos', c: 'alt', on: s => { s.v = s.v ? 0 : 1; } }], s => {
    const v = [.6, 0, 1][s.q]; let g = Pa('M20 92 q18 -30 36 0 t36 0 t36 0', 'none', ROSA, 14) + T(74, 124, 'intestino', { fs: 11 }) + Pa('M142 26 q30 -14 60 2 q22 8 34 0 q-6 22 -36 20 q-40 6 -58 -22 Z', '#F3D08A', MR, 1.8) + T(190, 20, 'pâncreas', { fs: 11 }) + Pa('M126 84 Q168 80 176 48', 'none', VM, 4) + T(172, 100, 'sangue', { fs: 11, c: VM, a: 'start' }) + Pa('M56 76 Q70 34 142 34', 'none', s.v ? '#C9D2E3' : AM, 3) + (s.v ? T(76, 48, '✂', { fs: 18, c: VM }) : T(70, 34, 'nervo', { fs: 11, c: '#9A7300' }));
    for (let i = 0; i < Math.round(v * 6); i++) g += C(226 + (i % 2) * 8, 52 + i * 9, 3.6, AZ); g += T(300, 60, ['suco médio', 'nada', 'muito suco'][s.q], { fs: 15, c: v ? AZ : CZ });
    return { f: [360, 132, g], n: ['O pâncreas responde' + (s.v ? ' <b>mesmo sem nervo</b>! O aviso foi pelo sangue.' : '. Pelo nervo ou pelo sangue? Corte os nervos.'), 'O ácido sozinho não avisa ninguém. Falta algo que só o <b>forro</b> do intestino faz.', 'O forro tinha o recado: a <b>secretina</b>, um hormônio.'][s.q] };
  });
};
BW.gota = function (el) {
  cena(el, [{ id: 'v', r: 'Bile', op: ['sem', 'com'] }, { id: 'm', r: 'minutos', a: 0, b: 10, v: 0 }], s => {
    const d = s.v ? 1 - Math.exp(-s.m / 3) : .12 * s.m / 10, n = s.v ? 1 + Math.min(23, s.m * 4) : 1, tot = 1 - d; let g = R(16, 12, 200, 100, '#E3F0FD', { r: 10, s: NV, w: 1.5 });
    if (n == 1) g += C(116, 62, 36 * Math.sqrt(tot), '#F9D65C', NV, 1.6); else for (let i = 0; i < n; i++) { const r = Math.max(1.6, 33 / Math.sqrt(n) * Math.sqrt(tot)); g += C(34 + (i % 6) * 32 + (i % 4) * 2, 28 + Math.floor(i / 6) * 22, r, '#F9D65C', AZ, 1.8); }
    g += T(290, 40, 'digerida', { fs: 12, c: CZ }) + T(290, 76, Math.round(d * 100) + '%', { fs: 26, c: LJ }) + barra(236, 88, 108, 10, d, LJ);
    return { f: [360, 124, g], n: s.v ? 'A bile <b>não corta</b> a gordura: separa em gotinhas, como o detergente. Aí a lipase alcança tudo.' : 'A gordura fica numa bola, e a lipase só trabalha na casca.' };
  });
};
BW.vilo = function (el) {
  cena(el, [{ id: 'k', r: 'dobras', a: 0, b: 3, v: 0 }], s => {
    const X = [1, 3, 30, 600][s.k]; let g = '';
    if (s.k == 0) g += Pa('M14 90 H226', 'none', '#D9574F', 5); if (s.k == 1) g += Pa('M14 96 q20 0 20 -40 q0 -20 16 -20 t16 20 q0 40 20 40 q20 0 20 -40 q0 -20 16 -20 t16 20 q0 40 20 40 q20 0 20 -40 q0 -20 16 -20 t16 20 q0 40 12 40', 'none', '#D9574F', 5);
    if (s.k > 1) { let d = 'M14 104'; for (let i = 0; i < 9; i++) d += ' V32 q8 -16 16 0 V104 h8'; g += Pa(d, ROSA, '#D9574F', s.k == 2 ? 3.4 : 2); if (s.k == 3) for (let i = 0; i < 9; i++) for (let y = 34; y < 102; y += 6) g += Ln(14 + i * 24 - 3, y, 14 + i * 24, y, '#B4232F', 1.4) + Ln(30 + i * 24, y, 33 + i * 24, y, '#B4232F', 1.4); }
    g += T(296, 44, 'área', { fs: 12, c: CZ }) + T(296, 82, X + '×', { fs: 30, c: LJ }); return { f: [360, 118, g], n: ['Um cano liso, só para comparar.', 'Pregas grandes: três vezes mais.', '<b>Vilosidades</b>, os dedinhos: dez vezes mais.', '<b>Microvilosidades</b> em cada célula: vinte vezes mais. No fim, 3 × 10 × 20 = 600.'][s.k] + ' (Números aproximados.)' };
  });
};
BW.celiaca = function (el) {
  cena(el, [{ id: 'q', r: 'Pessoa', op: ['sem a doença', 'com a doença'], v: 1 }, { id: 'c', r: 'Comida', op: ['com trigo', 'sem trigo'] }, { id: 'm', r: 'meses', a: 0, b: 12, v: 0 }], s => {
    const h0 = s.q ? (s.c ? .2 : 1) : 1, h = !s.q ? 1 : s.c ? lim(.2 + s.m / 14, 0, 1) : lim(1 - s.m / 9, .12, 1), H = 70 * h; let d = 'M14 104'; for (let i = 0; i < 9; i++) d += ` V${104 - H} q8 ${-14 * h - 2} 16 0 V104 h8`;
    let g = Pa(d, ROSA, '#D9574F', 3); if (s.q && !s.c && s.m > 1) for (let i = 0; i < 8; i++) g += C(30 + i * 26, 100 - (i % 3) * 14, 5, '#fff', '#7A5FB0', 2.4);
    g += T(296, 44, 'absorve', { fs: 12, c: CZ }) + T(296, 80, Math.round(h * 100) + '%', { fs: 26, c: h > .6 ? VD : VM }); return { f: [360, 118, g], n: !s.q ? 'O glúten passa sem problema. Tirá-lo da dieta não traz vantagem.' : s.c ? 'Sem glúten, os dedinhos <b>crescem de novo</b>.' : s.m > 1 ? 'As defesas atacam o próprio intestino, e os dedinhos <b>somem</b>. Falta ferro, falta cálcio, falta peso.' : 'Avance os meses.', };
  });
};
BW.micro = function (el) {
  cena(el, [{ id: 'q', r: 'Bactérias recebidas', op: ['da gêmea magra', 'da gêmea com obesidade'] }, { id: 'c', r: 'Ração', op: ['com fibras', 'gordurosa, sem frutas'] }, { id: 'j', r: 'Gaiola', op: ['separados', 'juntos'] }], s => {
    const gd = o => o ? (s.j && !s.c ? 0 : 1) : 0, rato = (x, k, c) => G(x, 66, k, Pa('M30 10 q26 10 34 -8', 'none', NV, 2.4) + El(0, 4, 32, 20, c, NV, 2) + C(-32, -2, 12, c, NV, 2) + C(-30, -14, 6, c, NV, 1.6) + C(-37, -4, 1.8, NV)); let g = '';
    const v = gd(s.q); g += rato(110, v ? 1.45 : 1.05, '#F0EDE6'); for (let i = 0; i < 12; i++) g += C(92 + (i % 4) * 11, 62 + Math.floor(i / 4) * 8, 2.6, s.q && v ? VM : VD); if (s.j) g += rato(230, .8, '#D8C7B0') + T(230, 112, 'vizinho', { fs: 10, c: CZ }); g += T(300, 18, v ? 'mais gordura' : 'magro', { fs: 14, c: v ? VM : VD });
    return { f: [360, 124, g], n: s.j ? (s.c ? 'Com comida ruim, a bactéria boa <b>não pega</b>. A dieta manda.' : s.q ? 'Ratos comem cocô um do outro. As bactérias da magra <b>invadiram</b> e protegeram!' : 'Os dois seguem magros.') : s.q ? 'Mesma ração, e este junta mais gordura. As bactérias pesam na conta.' : 'Continua magro.' };
  });
};
BW.agua = function (el) {
  cena(el, [{ id: 'v', r: 'tempo no intestino grosso', a: 2, b: 72, st: 2, v: 24, u: 'h' }, { id: 'f', r: 'fibra', op: ['pouca', 'bastante'], v: 1 }], s => {
    const w = lim(.95 - .13 * Math.log(s.v) * 1.0 + (s.f ? .1 : 0) - (s.v > 40 && !s.f ? .1 : 0), .3, .95), t = w > .8 ? 0 : w > .5 ? 1 : 2; let g = Pa('M40 112 V36 H200 V112', 'none', '#C98B6B', 34) + Pa('M40 112 V36 H200 V112', 'none', '#FCE6E2', 26);
    [[40, 90], [40, 56], [66, 36], [104, 36], [142, 36], [182, 36], [200, 66], [200, 98]].forEach((p, i) => { const k = i / 7, r = t ? 9 : 12; g += El(p[0], p[1], r * (t == 2 ? .8 : 1), r * (t == 2 ? .8 : .9), k < .4 ? '#D9B98C' : t == 0 ? '#D9B98C' : t == 1 ? '#9C6B3C' : '#6B4423'); if (t && i > 0 && i < 6) g += C(p[0] + 4, p[1] + 18, 2.4, AZ) + C(p[0] - 6, p[1] + 22, 2.4, AZ); });
    g += T(296, 44, 'água que sobra', { fs: 12, c: CZ }) + T(296, 76, Math.round(w * 100) + '%', { fs: 24, c: AZ }) + T(296, 104, ['diarreia', 'normal', 'prisão de ventre'][t], { fs: 13, c: [VM, VD, VM][t] });
    return { f: [360, 130, g], n: ['Passou depressa: a água <b>não voltou</b>. Perigo é desidratar.', 'Tempo certo: volta quase toda a água.', 'Ficou tempo demais e <b>secou</b>. Fibra, água e movimento ajudam.'][t] + ' (Valores de exemplo.)' };
  });
};
BW.prato = function (el) {
  const A = [['arroz', 128, 2.5, 1.6], ['feijão', 76, 4.8, 8.5], ['frango', 159, 32, 0], ['salada', 15, 1, 2]];
  cena(el, [{ id: 'a', r: 'arroz', a: 0, b: 300, st: 50, v: 150, u: 'g' }, { id: 'e', r: 'feijão', a: 0, b: 300, st: 50, v: 100, u: 'g' }, { id: 'c', r: 'frango', a: 0, b: 200, st: 50, v: 0, u: 'g' }, { id: 'd', r: 'salada', a: 0, b: 200, st: 50, v: 50, u: 'g' }], s => {
    const Q = [s.a, s.e, s.c, s.d], so = k => A.reduce((t, x, i) => t + x[k] * Q[i] / 100, 0), k = so(1), p = so(2), f = so(3); let g = C(76, 66, 58, '#fff', NV, 2) + C(76, 66, 48, '#F5F7FC'); const co = ['#F6EBD0', '#7A4A2B', '#E2B27A', '#7CC48A'], ps = [[56, 48], [96, 50], [94, 88], [56, 88]]; Q.forEach((q, i) => { if (q) g += C(ps[i][0], ps[i][1], 7 + Math.sqrt(q) * .75, co[i], NV, 1); });
    g += col(170, 22, 38, 74, k / 800, LJ, 'energia', Math.round(k)) + col(236, 22, 38, 74, p / 30, VM, 'proteína', dec(p, 0) + ' g') + col(302, 22, 38, 74, f / 15, VD, 'fibra', dec(f, 0) + ' g');
    return { f: [360, 128, g], n: f < 6 ? 'Falta <b>fibra</b>: mais feijão e salada.' : p < 8 ? 'Pouca proteína.' : s.a && s.e && !s.c ? 'Arroz com feijão: o que falta de aminoácido num, o outro <b>tem</b>.' : 'Um prato completo.', };
  });
};
BW.fome = function (el) {
  cena(el, [{ id: 'c', r: 'kcal por dia', a: 1500, b: 4000, st: 100, v: 1600 }, { id: 'm', r: 'meses', a: 0, b: 6, v: 0, st: .5 }], s => {
    let w = 70, L = [[0, 70]], gt = 3200; for (let d = 1; d <= 180; d++) { gt = 3200 * Math.pow(w / 70, 1.9) * (s.c < 3200 ? .94 : 1); w += (s.c - gt) / 7700; if (d % 5 == 0) L.push([d / 30, w]); } const at = L.filter(p => p[0] <= s.m + .01), X = m => 40 + m * 28, Y = v => 100 - (v - 45) * 2.1; const u = at[at.length - 1][1];
    let g = Ln(40, 104, 216, 104, NV, 2) + Ln(40, 12, 40, 104, NV, 2) + T(34, 51, 70, { fs: 10, a: 'end', c: CZ }) + T(34, 93, 50, { fs: 10, a: 'end', c: CZ }) + Ln(40, Y(70), 214, Y(70), '#C9D2E3', 1.4, '4 4') + (at.length > 1 ? Pt(at.map(p => [X(p[0]), lim(Y(p[1]), 8, 104)]), LJ, 3.4) : '') + C(X(s.m), lim(Y(u), 8, 104), 5, LJ, NV, 1.4) + T(128, 120, 'meses', { fs: 11, c: CZ }) + T(290, 48, dec(u, 1) + ' kg', { fs: 22, c: LJ });
    return { f: [360, 128, g], n: s.m == 0 ? 'Um homem de 70 kg que gasta uns 3 200 por dia. Avance os meses.' : u < 60 ? 'A curva <b>achata</b>: com menos peso, o corpo gasta menos. E a fome toma conta do pensamento.' : u > 71 ? 'Sobrou energia: virou gordura.' : 'Perto do equilíbrio.', };
  });
};
BW.rotulo = function (el) {
  const P = [['refrigerante', 10.5, 0, 5], ['salgadinho', 2, 12, 700], ['biscoito recheado', 38, 9, 240], ['iogurte natural', 0, 2, 50], ['macarrão instantâneo', 1, 7, 1700]];
  cena(el, [{ id: 'q', r: 'Produto', op: P.map(p => p[0]) }], s => {
    const p = P[s.q], liq = s.q == 0, Lm = liq ? [7.5, 3, 300] : [15, 6, 600]; let g = ''; ['açúcar adicionado', 'gordura saturada', 'sódio'].forEach((n, i) => { const v = p[i + 1], a = v >= Lm[i], y = 14 + i * 38; g += T(12, y + 8, n, { fs: 12, a: 'start' }) + barra(12, y + 14, 170, 11, v / (Lm[i] * 2), a ? VM : VD) + Ln(97, y + 11, 97, y + 28, NV, 2) + T(192, y + 24, fmt(v) + (i == 2 ? ' mg' : ' g'), { fs: 12, a: 'start' }); if (a) g += R(256, y - 2, 96, 28, '#111', { r: 4 }) + T(304, y + 16, 'ALTO EM', { fs: 13, c: '#fff' }); });
    return { f: [360, 124, g], n: 'O risco preto é o limite da Anvisa' + (liq ? ' para bebidas' : '') + ', em 100 ' + (liq ? 'mL' : 'g') + '. Passou, leva a <b>lupa</b> na frente. (Produtos de exemplo.)' };
  });
};
BW.endo = function (el) {
  cena(el, [{ id: 'q', r: 'Aparelho', op: ['tubo rígido, 1868', 'fibra flexível'] }, { id: 'k', r: 'descer', a: 0, b: 10, v: 0 }], s => {
    const t = s.k / 10; let g = s.q ? Pa('M20 20 H92 Q112 20 112 40 V70', 'none', ROSA, 16) + Pa('M112 66 Q172 60 164 98 Q150 124 102 114 Q118 96 112 66 Z', ROSA, '#C0564B', 2) : Pa('M106 2 V70', 'none', ROSA, 16) + Pa('M106 66 Q166 60 158 98 Q144 124 96 114 Q112 96 106 66 Z', ROSA, '#C0564B', 2);
    if (s.q) { const P = []; for (let i = 0; i <= 40 * t; i++) { const u = i / 40; P.push(u < .4 ? [10 + u * 215, 20] : u < .55 ? [96 + (u - .4) * 106, 20 + (u - .4) * 130] : u < .8 ? [112, 40 + (u - .55) * 150] : [112 + (u - .8) * 160, 78 + (u - .8) * 90]); } if (P.length > 1) { g += Pt(P, NV, 5); const p = P[P.length - 1]; g += C(p[0], p[1], 5, AM, NV, 1.4); } } else g += R(103, -4, 6, 100 * t, NV) + C(106, 100 * t - 3, 4, t > .1 ? '#E8C25A' : 'none');
    const v = t > .9; g += C(280, 62, 46, v ? (s.q ? '#F4A39A' : '#5A2A28') : '#2A3350', NV, 3) + (v && s.q ? Pa('M250 50 q30 -14 60 0 M246 66 q34 -14 68 0 M252 82 q28 -12 56 0', 'none', '#C0564B', 3) + C(284, 70, 6, '#fff', VM, 2) : v ? T(280, 66, 'escuro', { fs: 12, c: '#fff' }) : '');
    return { f: [360, 128, g], n: v ? (s.q ? 'Imagem clara, e dá para dobrar. Achou uma <b>úlcera</b>!' : 'Chegou! Mas a luz era fraca demais para ver detalhes.') : s.q ? 'O tubo faz a curva sozinho.' : 'Só entra com a cabeça bem para trás. Quem consegue? Um engolidor de espadas.' };
  });
};
