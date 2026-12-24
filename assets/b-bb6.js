// BB6 · Vírus: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', RX = '#7A4BB5', AG = '#CFE3F7';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;
// vírus com envelope: e = envelope, p = espículas, g = genoma, k = cápsula
const Vi = (x, y, r = 14, o = {}) => G(x, y, 1, (o.p === 0 ? '' : [...Array(o.n || 10).keys()].map(i => G(0, 0, 1, Ln(0, -r, 0, -r * 1.36, o.c || VM, Math.max(1.2, r * .14)) + C(0, -r * 1.42, r * .16, o.c || VM), i * 360 / (o.n || 10))).join('')) + C(0, 0, r, o.f || '#F9C9C4', NV, Math.max(1, r * .1)) + (o.g === 0 ? '' : Pa(`M${-r * .55} 0 q${r * .18} ${-r * .5} ${r * .37} 0 t${r * .37} 0 t${r * .37} 0`, 'none', RX, Math.max(1, r * .14))));
const Fago = (x, y, k = 1) => G(x, y, k, Pa('M0 -30 L12 -23 V-9 L0 -2 L-12 -9 V-23z', AG) + R(-3, -2, 6, 18, '#8CB8E8', { s: NV, w: 1.4 }) + R(-7, 16, 14, 3, NV) + Pa('M-5 18 L-14 8 L-19 24 M5 18 L14 8 L19 24') + Pa('M-5 -18 q5 -5 9 0 t-7 6', 'none', RX, 1.8));
const Bb = (x, y, c, k = 1) => G(x, y, k, C(0, -9, 8, '#F3C9B0', NV, 1.4) + R(-9, 1, 18, 20, c, { r: 7, s: NV, w: 1.4 }));

BW.filtro = function (el) {
  const P = [40, 10, 3, .2, .02], N = ['peneira (40 µm)', 'papel fino (10)', 'papel denso (3)', 'porcelana (0,2)', 'ultrafiltro (0,02)'], K = [['célula da folha', 30, '#A9D18E', 11], ['bactéria', 1.5, '#7FB069', 6], ['vírus', .1, VM, 2.4]];
  cena(el, [{ id: 'q', r: 'Filtro', op: N, v: 0 }], s => {
    const p = P[s.q]; let g = Pa('M26 6 V160 H196 V6', '#F4F8FD', NV, 2) + R(28, 78, 166, 8, '#C9B79A'); const m = [4, 7, 11, 16, 24][s.q]; for (let i = 0; i < m; i++) g += Ln(28 + (i + .5) * 166 / m, 78, 28 + (i + .5) * 166 / m, 86, '#fff', [16, 9, 5, 2, .7][s.q]);
    K.forEach(([, t, c, r], j) => { const ps = t < p; for (let i = 0; i < [5, 9, 22][j]; i++) { const x = 40 + acaso(i * 3 + j * 50) * 142, y = (ps ? 100 : 16) + acaso(i * 7 + j * 90) * 50; g += j == 1 ? El(x, y, 8, 4, c, NV, 1) : C(x, y, r, c, j ? 'none' : NV, 1); } });
    K.forEach(([n, t, c, r], j) => { const y = 28 + j * 50; g += (j == 1 ? El(218, y, 8, 4, c, NV, 1) : C(218, y, r, c, j ? 'none' : NV, 1)) + T(234, y, n, { a: 'start', fs: 12.5 }) + T(234, y + 16, `${dec(t, t < 1 ? 1 : t % 1 ? 1 : 0)} µm: ${t < p ? 'passa' : 'fica'}`, { a: 'start', fs: 11.5, c: t < p ? VM : CZ }); });
    return { f: [360, 168, g], n: ['Quase tudo passa. O líquido adoece a folha.', 'As células ficam. As bactérias, não.', 'Ainda passam bactérias e vírus.', 'Foi o de <b>Beijerinck</b>: a bactéria fica, e o líquido limpo <b>ainda adoece</b> a planta.', 'Agora nem o vírus passa. O líquido não adoece mais.'][s.q] };
  });
};
BW.formas = function (el) {
  const O = ['mosaico', 'fago', 'coronavírus', 'adenovírus'], M = ['inteiro', 'aberto'];
  cena(el, [{ id: 'q', r: 'Vírus', op: O, v: 2 }, { id: 'm', r: 'Mostrar', op: M }], s => {
    let g = '', L = []; const a = s.m, x = 110, y = 86, rna = 'q10 -26 20 0 t20 0 t20 0 t20 0';
    if (s.q == 0) { for (let i = 0; i < 17; i++) if (!a || i < 6 || i > 11) g += El(24 + i * 11, y, 7, 26, '#A9D18E', NV, 1.4); if (a) g += Pa(`M80 ${y} q6 -20 12 0 t12 0 t12 0 t12 0 t10 0`, 'none', RX, 4); L = [['RNA', RX], ['2 130 peças iguais', VD]]; }
    else if (s.q == 1) { g += G(x, y - 2, 2.5, Pa('M0 -30 L12 -23 V-9 L0 -2 L-12 -9 V-23z', a ? '#fff' : AG) + (a ? Pa('M-7 -20 q7 -7 13 0 t-11 5 t10 6', 'none', RX, 1.8) : '') + R(-3, -2, 6, 18, '#8CB8E8', { s: NV, w: 1.2 }) + R(-7, 16, 14, 3, NV) + Pa('M-5 18 L-14 8 L-19 24 M5 18 L14 8 L19 24')); L = [['DNA na cabeça', RX], ['cabeça e cauda', AZ], ['patas que grudam', NV]]; }
    else if (s.q == 2) { g += Vi(x, y, 50, { n: 14, g: 0, f: a ? '#fff' : '#F9C9C4' }) + (a ? C(x, y, 43, 'none', '#F5B700', 5) + Pa(`M${x - 34} ${y} q8.5 -40 17 0 t17 0 t17 0 t17 0`, 'none', RX, 4) + [0, 1, 2, 3, 4, 5, 6].map(i => C(x - 32 + i * 10.5, y + (i % 2 ? 11 : -11), 3.6, '#8CB8E8', NV, .8)).join('') : ''); L = [['RNA', RX], ['envelope', '#B7860B'], ['espículas', VM]]; }
    else { const h = r => [0, 1, 2, 3, 4, 5].map(i => [x + r * Math.sin(i * Math.PI / 3), y - r * Math.cos(i * Math.PI / 3)]), p = h(56); p.forEach(q => g += Ln(q[0], q[1], x + (q[0] - x) * 1.28, y + (q[1] - y) * 1.28, NV, 3) + C(x + (q[0] - x) * 1.3, y + (q[1] - y) * 1.3, 5, LJ, NV, 1.2)); g += Pa('M' + p.map(q => q.map(z => z.toFixed(1)).join(' ')).join(' L') + 'z', a ? '#fff' : '#FCE9B5', NV, 2.4); if (a) g += Pa(`M${x - 34} ${y - 12} q10 -20 20 0 t20 0 t20 0 M${x - 34} ${y + 12} q10 -20 20 0 t20 0 t20 0`, 'none', RX, 3.6); else { const t = [0, 2, 4].map(i => [x + 28 * Math.sin(i * Math.PI / 3), y - 28 * Math.cos(i * Math.PI / 3)]); g += Pa('M' + t.map(q => q.join(' ')).join(' L') + 'z'); p.forEach((q, i) => t.forEach((u, j) => { const d = Math.hypot(q[0] - u[0], q[1] - u[1]); if (d < 53) g += Ln(...q, ...u, NV, 1.3); })); } L = [['DNA', RX], ['cápsula de 20 faces', '#B7860B'], ['fibras', LJ]]; }
    L.forEach(([t, c], i) => g += C(226, 54 + i * 30, 6, c) + T(238, 58 + i * 30, t, { a: 'start', fs: 12 }));
    return { f: [360, 172, g], n: ['Ataca o tabaco e o tomate. Foi o <b>primeiro</b> vírus descoberto.', 'Pousa na bactéria e <b>injeta</b> o DNA, como uma seringa.', 'O <b>envelope</b> é o ponto fraco: o sabão o rasga.', 'Sem envelope. Dá resfriado e conjuntivite, e <b>resiste</b> mais fora do corpo.'][s.q] };
  });
};
BW.sabao = function (el) {
  // modelo: porcentagem que resta; valores aproximados
  cena(el, [{ id: 'q', r: 'Vírus', op: ['coronavírus (envelope)', 'rotavírus (sem)'] }, { id: 'a', r: 'Com', op: ['só água', 'sabão'], v: 1 }, { id: 'n', r: 'segundos', a: 0, b: 30, v: 0, st: 5 }], s => {
    const k = [[.04, .24], [.04, .13]][s.q][s.a], f = Math.exp(-k * s.n), n = Math.round(36 * f), q = s.a && !s.q; let g = Pa('M20 160 Q10 90 40 70 L44 26 q8 -10 15 0 L62 64 L70 14 q8 -10 16 0 L88 62 L100 18 q9 -8 15 2 L112 70 L128 40 q10 -5 14 5 L128 96 Q124 140 118 160z', '#F3C9B0', NV, 2);
    for (let i = 0; i < 36; i++) { const x = 34 + acaso(i * 5) * 82, y = 72 + acaso(i * 11 + 3) * 80, v = i < n; if (v) g += s.q ? C(x, y, 4.4, '#FCE9B5', NV, 1.2) : Vi(x, y, 4, { n: 7, g: 0 }); else if (q) g += Ln(x - 3, y - 2, x - 1, y + 3, VM, 1.2) + Ln(x + 3, y - 3, x + 2, y + 1, '#F5B700', 1.2); else g += s.q ? C(170 + acaso(i * 7) * 26, 40 + acaso(i * 13) * 116, 3.6, '#FCE9B5', CZ, 1) : Vi(170 + acaso(i * 7) * 26, 40 + acaso(i * 13) * 116, 3.4, { n: 7, g: 0 }); }
    if (s.a && s.n) for (let i = 0; i < 14; i++) g += C(24 + acaso(i * 17) * 116, 60 + acaso(i * 19) * 96, 5 + acaso(i) * 5, 'rgba(255,255,255,.55)', '#8CB8E8', 1);
    const r = 1e6 * f; g += T(284, 48, 'ficam na mão', { fs: 12.5, c: CZ }) + T(284, 78, r > 1e5 ? fmt(Math.round(r / 1e4) * 1e4) : fmt(Math.round(r / 1e3) * 1e3), { fs: 20 }) + T(284, 98, 'de 1 milhão', { fs: 12, c: CZ }) + R(224, 112, 120, 16, '#EEF1F6', { r: 5 }) + R(224, 112, 120 * f, 16, VM, { r: 5 });
    return { f: [360, 168, g], n: !s.n ? 'Mão suja. Escolha e lave.' : (q ? 'O sabão <b>rasga</b> o envelope: o vírus se desfaz na mão.' : s.a ? 'Não há envelope para rasgar, mas o sabão <b>solta</b>, e a água leva.' : 'A água leva alguns. A gordura da pele segura o resto.') + (s.n >= 20 && s.a ? ' <b>20 segundos</b> fazem diferença.' : '') };
  });
};
BW.ciclo = function (el) {
  cena(el, [{ id: 'm', r: 'tempo', a: 0, b: 100, v: 0, fmt: v => v < 20 ? 'encaixa' : v < 40 ? 'entra' : v < 60 ? 'copia' : v < 80 ? 'monta' : 'sai' }], s => {
    const m = s.m, cx = 180, f = i => lim((m - i * 20) / 20, 0, 1); let g = El(cx, 104, 118, 58, '#FFF6E6', LJ, 3) + C(cx + 62, 112, 25, '#E6DBF6', RX, 2) + T(cx + 62, 116, 'núcleo', { fs: 11, c: RX }); for (let i = 0; i < 5; i++) { const x = cx - 56 + i * 28, y = 104 - 58 * Math.sqrt(1 - ((x - cx) / 118) ** 2); g += Pa(`M${x} ${y} v-7 m-4 -5 q0 5 4 5 q4 0 4 -5`, 'none', AZ, 2.4); }
    if (m < 20) g += Vi(cx - 56 + (1 - f(0)) * 90, 20 + 10 * f(0), 12); else if (m < 40) { const k = f(1); g += k < .5 ? Vi(cx - 56, 32 + 90 * k, 12) : C(cx - 56, 82, 14, 'none', '#D9A5A0', 1.4) + Pa(`M${cx - 70 + 20 * k} ${74 + 30 * k} q5 -12 10 0 t10 0 t10 0`, 'none', RX, 3.4); }
    else { const n = Math.round(1 + 11 * f(2)), mt = Math.round(8 * f(3)), ot = f(4); if (m < 80) for (let i = 0; i < n - mt; i++) g += Pa(`M${cx - 92 + (i % 4) * 32} ${82 + Math.floor(i / 4) * 20} q3.5 -9 7 0 t7 0 t7 0`, 'none', RX, 2.4); if (m >= 50) for (let i = 0; i < 10 * f(2); i++) g += C(cx - 80 + acaso(i * 3) * 110, 76 + acaso(i * 9) * 66, 2.6, VM); for (let i = 0; i < mt; i++) { const x0 = cx - 78 + (i % 4) * 30, y0 = 92 + Math.floor(i / 4) * 30, a = -Math.PI * (.12 + .76 * i / 7), k = lim(ot * 1.5 - i * .06, 0, 1); g += Vi(mix(x0, cx + 150 * Math.cos(a), k), mix(y0, 96 + 84 * Math.sin(a), k), 8, { n: 8 }); } }
    return { f: [360, 170, g], n: m < 20 ? 'A espícula acha a <b>fechadura</b> (em azul). Sem ela, nada acontece.' : m < 40 ? 'O vírus entra e se abre. Fica só a <b>receita</b>.' : m < 60 ? 'A célula lê a receita e copia. Faz as <b>peças</b> do vírus, em vez das suas.' : m < 80 ? 'As peças se encaixam <b>sozinhas</b> em volta de cada cópia.' : 'Saem às centenas. A célula fica esgotada ou morre.' };
  });
};
BW.explosao = function (el) {
  cena(el, [{ id: 'r', r: 'cada célula infecta', a: 1, b: 20, v: 10 }, { id: 'n', r: 'rodada', a: 0, b: 6, v: 0, fmt: v => v + ' (' + v * 8 + ' h)' }], s => {
    const N = Math.pow(s.r, s.n), W = 24, H = 10, fr = lim(N / 1e6, 0, 1); let g = ''; const q = N >= 1e6 ? 240 : N > 240 ? 240 : N, z = N > 240 ? Math.max(1, Math.round(240 * Math.log10(N / 240) / Math.log10(1e6 / 240))) : 0;
    for (let i = 0; i < 240; i++) g += R(12 + (i % W) * 14, 6 + Math.floor(i / W) * 12, 12.5, 10.5, i < q ? (i < z ? '#8B1A2B' : '#E4574F') : '#DDEBD6', { r: 3 });
    const e = N >= 1e6 ? dec(N / 1e6, N < 1e7 ? 1 : 0) + ' milhões' : fmt(N); g += T(180, 152, `${e} ${N == 1 ? 'célula nova' : 'células novas'}`, { fs: 16 });
    return { f: [360, 160, g], n: s.r == 1 ? 'Uma passa a uma: a infecção <b>não cresce</b>. É o que um bom antiviral busca.' : N > 240 ? 'Já não cabem no desenho. As escuras valem por <b>muitas</b>.' : s.n < 2 ? 'Você não sente nada: é a <b>incubação</b>.' : `Vezes ${s.r} a cada rodada.` };
  });
};
BW.contagio = function (el) {
  cena(el, [{ id: 'r', r: 'R da doença', a: 1, b: 15, v: 3, st: .5, fmt: v => dec(v, v % 1 ? 1 : 0) }, { id: 'v', r: 'vacinados', a: 0, b: 100, v: 0, st: 5, u: '%' }, { id: 'm', r: 'Máscara e janela aberta', op: ['não', 'sim'] }], s => {
    const R1 = s.r * (1 - s.v / 100) * (s.m ? .5 : 1); let g = '', n = 1, tot = 1; const B = [1]; for (let i = 1; i < 9; i++) { n *= R1; B.push(n); tot += n; } const mx = Math.max(10, ...B), lg = v => v < .5 ? 0 : 100 * Math.log10(v + 1) / Math.log10(mx + 1);
    B.forEach((v, i) => { const h = lg(v); g += R(22 + i * 36, 128 - h, 28, h, R1 > 1 ? '#E4574F' : '#8CCB9B', { r: 4 }) + T(36 + i * 36, 144, i, { fs: 11.5, c: CZ }) + T(36 + i * 36, 123 - h, v >= 1e6 ? dec(v / 1e6, 0) + ' mi' : v >= 1e4 ? fmt(Math.round(v / 1e3)) + ' mil' : v < 10 ? dec(v, v < 9.5 && v % 1 ? 1 : 0) : fmt(Math.round(v)), { fs: 10.5 }); }); g += Ln(14, 128, 346, 128) + T(180, 162, 'casos novos em cada rodada', { fs: 12, c: CZ });
    return { f: [360, 168, g], n: `R agora: <b>${dec(R1, 2)}</b>. ` + (R1 > 1.05 ? 'Maior que 1: <b>cresce</b>.' : R1 < .95 ? 'Menor que 1: <b>apaga</b>.' : 'Perto de 1: nem cresce nem some.') + (R1 > 1 && mx > 1000 ? ' (A altura das barras está comprimida.)' : '') };
  });
};
BW.memoria = function (el) {
  cena(el, [{ id: 'q', r: 'Antes', op: ['sem vacina', 'com vacina'] }, { id: 'd', r: 'dia', a: 0, b: 90, v: 0 }], s => {
    // vacina no dia 5, vírus no dia 50; alturas em unidades do modelo
    const pi = (t, a, s1, s2, h) => { const x = t - a; return x < 0 ? h * Math.exp(-((x / s1) ** 2)) : h * Math.exp(-((x / s2) ** 2)); }, ab = t => s.q ? pi(t, 18, 5, 30, 24) * (t > 5 ? 1 : 0) + (t > 50 ? pi(t, 58, 4, 60, 96) : 0) : t > 50 ? pi(t, 68, 7, 40, 46) : 0, vr = t => t < 50 ? 0 : s.q ? pi(t, 53, 1.6, 2, 14) : pi(t, 60, 4.6, 5.2, 92);
    const X = t => 26 + t * 3.5, Y = v => 126 - v; let g = Ln(26, 126, 344, 126) + Ln(26, 126, 26, 16), a = [], v = []; for (let t = 0; t <= s.d; t++) { a.push([X(t), Y(ab(t))]); v.push([X(t), Y(vr(t))]); }
    if (a.length > 1) g += Pt(v, VM, 3) + Pt(a, AZ, 3); if (s.q) g += Ln(X(5), 126, X(5), 134, VD, 3) + T(X(5), 148, 'vacina', { fs: 11.5, c: VD, a: 'start' }); g += Ln(X(50), 126, X(50), 134, VM, 3) + T(X(50), 148, 'chega o vírus', { fs: 11.5, c: VM }) + C(40, 14, 5, AZ) + T(49, 18, 'anticorpos', { fs: 11.5, a: 'start' }) + C(130, 14, 5, VM) + T(139, 18, 'vírus', { fs: 11.5, a: 'start' });
    return { f: [360, 156, g], n: s.d < 50 ? (s.q ? s.d < 6 ? 'Avance os dias.' : 'O corpo treina: poucos anticorpos, e <b>memória</b> guardada.' : 'Nada acontece. O corpo não conhece o vírus.') : s.d < 53 ? 'O vírus entrou. Continue.' : s.q ? 'Resposta <b>rápida e forte</b>: o vírus mal cresce. Muitas vezes, nem se percebe.' : s.d < 72 ? 'O vírus dispara, e os anticorpos demoram. É a <b>doença</b>.' : 'Venceu, com sofrimento. Agora também há memória.' };
  });
};
BW.rebanho = function (el) {
  const W = 20, H = 10, N = 200; let e = [], fim = 0; const monta = s => { const o = [...Array(N).keys()].sort((a, b) => acaso(a * 3 + 1) - acaso(b * 3 + 1)), k = new Set(o.slice(0, Math.round(N * s.v / 100))); e = [...Array(N).keys()].map(i => k.has(i) ? 'v' : 's'); fim = 0; };
  const solta = s => { monta(s); const a = e.map((x, i) => x == 's' ? i : -1).filter(i => i >= 0); if (!a.length) { fim = 1; return; } let f = a.length > 2 ? [a[Math.floor(a.length / 3)], a[Math.floor(2 * a.length / 3)]] : [a[0]]; f.forEach(i => e[i] = 'd'); const R0 = [3, 12][s.q]; let g = 0; while (f.length && g++ < 60) { const n = []; f.forEach(i => { const x = i % W, y = Math.floor(i / W), k = Math.floor(R0) + (Math.random() < R0 % 1 ? 1 : 0); for (let c = 0; c < k; c++) { const u = lim(x + Math.round((Math.random() - .5) * 7), 0, W - 1), v = lim(y + Math.round((Math.random() - .5) * 7), 0, H - 1), j = v * W + u; if (e[j] == 's') { e[j] = 'd'; n.push(j); } } }); f = n; } fim = 1; };
  cena(el, [{ id: 'q', r: 'Doença', op: ['R = 3', 'sarampo'], on: monta }, { id: 'v', r: 'vacinados', a: 0, b: 98, v: 0, st: 2, u: '%', on: monta }, { id: 'go', bt: 'Soltar o vírus', on: solta }], s => {
    if (!e.length) monta(s); let g = '', d = 0, su = 0; e.forEach((x, i) => { if (x == 'd') d++; if (x != 'v') su++; g += C(17 + (i % W) * 17.1, 14 + Math.floor(i / W) * 15, 6, x == 'v' ? '#8CB8E8' : x == 'd' ? VM : '#F5E6C8', NV, .8); });
    const m = [67, 92][s.q]; return { f: [360, 164, g], n: !fim ? `Azul: vacinado. Bege: sem proteção. A conta diz que bastam uns <b>${m}%</b>. Teste.` : `Adoeceram <b>${d} de 200</b>. ` + (su - d > 0 ? `${su - d} sem vacina escaparam` + (s.v >= m ? ', protegidos pelos outros.' : '.') : 'Nenhum dos sem vacina escapou.') };
  });
};
const Mq = (x, y, k = 1) => G(x, y, k, El(-9, -10, 11, 4, '#E4EEF8', NV, 1) + Pa('M-6 0 L-18 3', 'none', NV, 4.4) + Pa('M-16 2.6 h1.6 M-12.4 1.7 h1.6 M-9 .8 h1.6', 'none', '#fff', 1.8) + C(0, -2, 4.6, NV) + C(7, -1, 2.8, NV) + Pa('M9 0 L17 6') + [-5, 0, 4].map(d => Pa(`M${d / 2} 2 l${d - 2} 6 l${d / 2 - 2} 8`, 'none', NV, 1.4)).join(''));
BW.mosquito = function (el) {
  // duração do ciclo por temperatura: valores aproximados
  cena(el, [{ id: 'c', r: 'Temperatura', op: ['18 °C', '25 °C', '30 °C'], v: 2 }, { id: 'l', r: 'Limpeza do pote', op: ['nunca', 'a cada 15 dias', 'a cada 7 dias'] }, { id: 'd', r: 'dia', a: 0, b: 30, v: 0 }], s => {
    const Tc = [22, 11, 8][s.c], L = [99, 15, 7][s.l]; let voa = 0, id = 0, cor = 0; for (let t = 1; t <= s.d; t++) { if (t % L == 0) { cor = 0; continue; } cor++; if (cor >= Tc) { voa += 60; cor = 0; } } id = cor / Tc; const vaz = s.d > 0 && s.d % L == 0; let g = Pa('M40 40 L54 150 H146 L160 40', 'none', NV, 2.4) + (vaz ? '' : Pa('M46 82 L54 148 H146 L154 82z', AG, 'none', 0));
    if (id < .25) for (let i = 0; i < 9; i++) g += El(44 + (i % 3) * 3, 62 + i * 3, 2.6, 1.6, NV); if (!vaz && id >= .2 && id < .8) for (let i = 0; i < 9; i++) g += Pa(`M${64 + acaso(i * 3 + s.d) * 74} ${92 + acaso(i * 5) * 40} q5 4 0 8 q-4 4 1 7`, 'none', '#7A5A2A', 2 + 2.4 * id); if (!vaz && id >= .8) for (let i = 0; i < 9; i++) { const x = 62 + acaso(i * 3 + s.d) * 74, y = 88 + acaso(i * 5) * 18; g += C(x, y, 4, '#7A5A2A') + Pa(`M${x + 3} ${y + 1} q5 2 2 8`, 'none', '#7A5A2A', 2.6); }
    for (let i = 0; i < Math.min(12, voa / 15); i++) g += Mq(196 + (i % 4) * 40, 40 + Math.floor(i / 4) * 34, .85); g += T(262, 146, `${voa} mosquitos voaram`, { fs: 14, c: voa ? VM : VD }); if (vaz) g += T(100, 118, 'esvaziado', { fs: 13, c: VD });
    return { f: [360, 164, g], n: `Do ovo ao adulto: uns <b>${Tc} dias</b>. ` + (s.l == 2 ? 'Toda semana, ninguém chega a voar.' : s.l == 1 ? (Tc < 15 ? 'A cada 15 dias é <b>tarde demais</b> no calor.' : 'No frio, 15 dias bastariam. No verão, não.') : s.d < Tc ? 'Avance os dias.' : 'E as fêmeas já voltaram para pôr ovos.') };
  });
};
BW.quintal = function (el) {
  const K = [['pneu', 60, 'cobrir ou entregar à coleta'], ['caixa d’água', 100, 'tampar bem'], ['pratinho', 20, 'esfregar a borda e pôr areia'], ['calha', 50, 'tirar as folhas'], ['garrafas', 30, 'virar de boca para baixo'], ['piscina', 80, 'tratar com cloro']]; let ok = K.map(() => 0), u = -1;
  cena(el, K.map((x, i) => ({ id: 'q' + i, bt: x[0], c: 'alt', on: () => { ok[i] = 1 - ok[i]; u = i; } })), () => {
    const ag = (i, d) => ok[i] ? '' : d; let g = R(0, 132, 360, 36, '#CFE5B8') + R(120, 62, 110, 72, '#FBE3C0', { s: NV, w: 2 }) + Pa('M108 64 L175 24 L242 64z', '#C96A45', NV, 2) + R(160, 96, 28, 38, '#8A5A33', { s: NV, w: 1.6 });
    g += Pa('M106 66 h138', 'none', ok[3] ? VD : '#7A8CA8', 6) + ag(3, Ln(200, 62, 238, 62, '#4E9ADB', 4)) + R(192, 22, 38, 24, '#8CB8E8', { r: 3, s: NV, w: 1.8 }) + (ok[1] ? R(188, 17, 46, 7, VD, { r: 2 }) : El(211, 23, 17, 3.4, '#4E9ADB'));
    g += C(40, 134, 22, '#3A3F4B', NV, 1.6) + C(40, 134, 10, '#CFE5B8') + (ok[0] ? Pa('M14 128 Q40 98 66 128', 'none', VD, 5) : Pa('M27 143 Q40 158 53 143', 'none', '#4E9ADB', 5)) + Pa('M86 140 h24 l-4 -16 h-16z', '#C96A45', NV, 1.4) + Pa('M98 124 q-14 -16 -4 -28 M98 124 q12 -14 6 -24', 'none', VD, 3) + R(80, 140, 36, 5, ok[2] ? '#E3C98F' : '#4E9ADB', { r: 2, s: NV, w: 1 });
    [0, 1, 2].forEach(i => { const x = 252 + i * 13; g += ok[4] ? Pa(`M${x} 122 h8 v14 l-2 6 v5 h-4 v-5 l-2 -6z`, '#BFE3C4', VD, 1.4) : Pa(`M${x} 147 h8 v-14 l-2 -6 v-5 h-4 v5 l-2 6z`, '#BFE3C4', NV, 1.2) + Ln(x + 1.5, 142, x + 6.5, 142, '#4E9ADB', 5); }); g += El(324, 146, 30, 12, ok[5] ? '#7FD3F0' : '#7FA36B', NV, 2);
    const v = K.reduce((a, x, i) => a + (ok[i] ? 0 : x[1]), 0), nn = Math.ceil(v / 30); for (let i = 0; i < nn; i++) g += Mq(28 + acaso(i * 3 + 2) * 300, 14 + acaso(i * 7 + 1) * 66, .7);
    return { f: [360, 168, g], n: u < 0 ? 'Há <b>seis</b> focos. Toque nos botões para resolver cada um.' : (ok[u] ? `<b>${K[u][0]}</b>: ${K[u][2]}. ` : `${K[u][0]}: aberto de novo. `) + (v ? `Ainda saem uns ${v} mosquitos por semana.` : '<b>Nenhum foco!</b> Volte em 7 dias.') };
  });
};
BW.mutacao = function (el) {
  const B = 'AUGC', O = 'AUGGCUACGUUC', faz = (n, q) => { let a = O.split(''), k = 0; for (let g = 1; g <= n; g++) if (acaso(g * 17 + q * 1000) < [.9, .1][q]) { const i = Math.floor(acaso(g * 31 + 5) * 12); a[i] = B[(B.indexOf(a[i]) + 1 + Math.floor(acaso(g * 41) * 3)) % 4]; } a.forEach((x, i) => k += x != O[i]); return [a, k]; };
  cena(el, [{ id: 'q', r: 'Vírus', op: ['gripe (RNA, erra muito)', 'varíola (DNA, erra pouco)'] }, { id: 'n', r: 'gerações', a: 0, b: 20, v: 0 }], s => {
    const [a, k] = faz(s.n, s.q), en = lim(1 - k / 6, 0, 1); let g = ''; const lin = (l, y, r) => l.map((x, i) => R(70 + i * 23, y, 21, 24, r && x != O[i] ? '#F9C9C4' : '#EEF3FF', { r: 4, s: r && x != O[i] ? VM : AZ, w: 1.3 }) + T(80.5 + i * 23, y + 17, x, { fs: 13, c: r && x != O[i] ? VM : NV })).join('');
    g += T(60, 29, 'antes', { a: 'end', fs: 12, c: CZ }) + lin(O.split(''), 12, 0) + T(60, 65, 'agora', { a: 'end', fs: 12, c: CZ }) + lin(a, 48, 1) + T(180, 100, 'encaixe do anticorpo antigo', { fs: 12, c: CZ }) + R(60, 108, 240, 18, '#EEF1F6', { r: 6 }) + R(60, 108, 240 * en, 18, en > .6 ? VD : en > .25 ? '#F5B700' : VM, { r: 6 }) + T(180, 144, Math.round(en * 100) + '%', { fs: 14 });
    return { f: [360, 152, g], n: !s.n ? 'O anticorpo foi feito para esta forma. Copie.' : k == 0 ? 'Nenhuma letra trocada ainda.' : `${k} ${k > 1 ? 'letras trocadas' : 'letra trocada'}. ` + (en > .6 ? 'O anticorpo ainda serve.' : en > .25 ? 'Encaixa <b>mal</b>: a pessoa pode adoecer de novo.' : 'Não reconhece mais. É hora de uma <b>vacina atualizada</b>.') };
  });
};
BW.hiv = function (el) {
  cena(el, [{ id: 'q', r: 'Tratamento', op: ['nunca', 'no 6º ano', 'no 1º ano'] }, { id: 'a', r: 'anos', a: 0, b: 12, v: 0, st: .5, fmt: v => dec(v, v % 1 ? 1 : 0) }], s => {
    const i = [99, 6, 1][s.q], cd0 = t => t < .3 ? 1000 - 1600 * t : t < .6 ? 520 + 400 * (t - .3) : Math.max(10, 640 - 72 * (t - .6)), cd = t => t < i ? cd0(t) : cd0(i) + (900 - cd0(i)) * .8 * (1 - Math.exp(-(t - i) / 2)), v0 = t => t < .25 ? 380 * t : t < .8 ? 95 - 110 * (t - .25) : 34 + Math.max(0, t - 5) * 9, vr = t => Math.min(100, t < i ? v0(t) : v0(i) * Math.exp(-(t - i) * 9)); const X = t => 30 + t * 26, Y = v => 128 - v * 1.08; let g = Ln(30, 128, 344, 128) + Ln(30, 128, 30, 16) + Ln(30, Y(20), 344, Y(20), '#B8C2D6', 1.6, '5 5') + T(342, Y(20) - 5, 'defesa muito baixa', { a: 'end', fs: 11, c: CZ }), A = [], V = []; for (let t = 0; t <= s.a + .001; t += .05) { A.push([X(t), Y(cd(t) / 10)]); V.push([X(t), Y(vr(t))]); }
    if (A.length > 1) g += Pt(V, VM, 2.6) + Pt(A, AZ, 3.2); if (i < 13) g += Ln(X(i), 128, X(i), 136, VD, 3) + T(X(i), 150, 'começa o remédio', { fs: 11.5, c: VD, a: i < 3 ? 'start' : 'middle' }); g += C(150, 12, 5, AZ) + T(159, 16, 'defesa', { fs: 11.5, a: 'start' }) + C(230, 12, 5, VM) + T(239, 16, 'vírus no sangue', { fs: 11.5, a: 'start' });
    const c = cd(s.a), v = vr(s.a); return { f: [360, 156, g], n: !s.a ? 'A pessoa acaba de pegar o HIV. Avance.' : s.a < 1 && s.a < i ? 'Parece uma gripe, e passa. Só o <b>teste</b> mostra.' : s.a >= i + .5 ? (v < 1 ? 'Vírus <b>indetectável</b>: a defesa volta, e ela não o transmite no sexo.' : 'O vírus está caindo.') + (s.q == 2 ? ' Começar cedo é o melhor.' : '') : c < 200 ? 'Defesa abaixo do limite: é a <b>aids</b>. Ainda há tratamento.' : 'Sente-se bem, mas a defesa <b>cai</b> um pouco a cada ano. (Curvas simplificadas.)' };
  });
};
BW.mrna = function (el) {
  cena(el, [{ id: 'p', r: 'passo', a: 0, b: 5, v: 0, fmt: v => v + 1 + ' de 6' }], s => {
    const p = s.p, L = (x, y, k = 1) => G(x, y, k, C(0, 0, 17, '#FCE9B5', NV, 1.6) + C(0, 0, 12, '#fff', NV, 1) + Pa('M-9 0 q3 -7 6 0 t6 0 t6 0', 'none', RX, 2.4)), sp = (x, y, r = 0, k = 1) => G(x, y, k, Ln(0, 0, 0, -9, VM, 3) + C(0, -12, 4.4, VM), r); let g = Pa('M60 166 V84 Q180 22 300 84 V166z', '#FFF6E6', LJ, 3) + C(256, 130, 27, '#E6DBF6', RX, 2) + T(256, 134, 'DNA', { fs: 12, c: RX });
    if (p == 0) g += L(120, 26) + L(172, 18, .8) + L(226, 28, .9); if (p == 1) g += C(140, 92, 17, 'none', '#D9A521', 1.6) + Pa('M126 116 q6 -14 12 0 t12 0 t12 0', 'none', RX, 3.4);
    if (p == 2) g += Pa('M92 126 q8 -18 16 0 t16 0 t16 0 t16 0 t16 0', 'none', RX, 3.4) + El(134, 116, 19, 13, '#8CCB9B', NV, 1.6) + sp(134, 102) + sp(172, 100, 20) + sp(196, 112, 40);
    if (p >= 3) g += [-3, -2, -1, 0, 1, 2].map(i => sp(180 + i * 32 + 16, 84 - 31 * (1 - ((i * 32 + 16) / 120) ** 2), i * 10)).join('') + (p == 3 ? Pa('M100 130 h8 m6 0 h7 m7 0 h6', 'none', RX, 2.6) + T(142, 152, 'RNA desmanchado', { fs: 11, c: CZ }) : '');
    if (p >= 4) g += [[110, 44, 10], [150, 22, 0], [212, 22, 0], [252, 42, -10]].map(([x, y, r]) => G(x, y, .8, Pa('M0 -14 V4 L-10 16 M0 4 L10 16', 'none', AZ, 5), r + 0)).join(''); if (p == 5) g += Vi(40, 34, 13) + Vi(322, 36, 13) + G(64, 40, .8, Pa('M0 -14 V4 L-10 16 M0 4 L10 16', 'none', AZ, 5), 90) + G(298, 42, .8, Pa('M0 -14 V4 L-10 16 M0 4 L10 16', 'none', AZ, 5), -90);
    return { f: [360, 170, g], n: ['A receita chega embrulhada numa <b>bolha de gordura</b>.', 'A bolha se funde, e o RNA entra. Fica <b>fora do núcleo</b>.', 'A célula lê a receita e fabrica a <b>espícula</b>, só ela, sem vírus.', 'A espícula aparece na superfície. O RNA já foi <b>desmanchado</b>.', 'A defesa reconhece a peça estranha e faz <b>anticorpos</b> sob medida.', 'Quando vem o vírus de verdade, os anticorpos já o <b>conhecem</b>.'][p] };
  });
};
BW.fago = function (el) {
  cena(el, [{ id: 'q', r: 'Bactéria', op: ['comum', 'resistente a antibiótico'] }, { id: 'a', r: 'Ataque', op: ['nada', 'antibiótico', 'fago certo', 'fago errado'] }, { id: 'n', r: 'horas', a: 0, b: 8, v: 0 }], s => {
    const f = s.a == 1 && !s.q, h = s.n; const b = f ? Math.max(0, 50 * Math.exp(-h * .6)) : s.a == 2 ? (h < 3 ? 50 + h * 14 : Math.max(2, 78 - (h - 3) * 26)) : Math.min(120, 50 * Math.pow(1.2, h)), n = Math.round(b), fg = s.a < 2 ? 0 : s.a == 3 ? 5 : Math.min(26, 5 + h * h * 1.2); let g = C(110, 84, 78, '#FBF3DC', NV, 2.4) + C(110, 84, 71, 'none', '#D9CDA8', 1.2);
    for (let i = 0; i < n; i++) { const r = 66 * Math.sqrt(acaso(i * 3 + 1)), t = acaso(i * 7 + 2) * 6.283; g += G(110 + r * Math.cos(t), 84 + r * Math.sin(t), 1, El(0, 0, 6, 3, s.q ? '#B4534A' : '#7FB069', NV, .8), acaso(i * 5) * 180); } for (let i = 0; i < fg; i++) { const r = 62 * Math.sqrt(acaso(i * 13 + 4)), t = acaso(i * 17 + 9) * 6.283; g += Fago(110 + r * Math.cos(t), 84 + r * Math.sin(t), .32); }
    g += T(276, 36, 'bactérias', { fs: 12, c: CZ }) + T(276, 62, n, { fs: 20 }) + (s.a > 1 ? T(276, 98, 'fagos', { fs: 12, c: CZ }) + T(276, 124, Math.round(fg), { fs: 20, c: AZ }) : '') + T(276, 152, '(número de exemplo)', { fs: 10.5, c: CZ });
    return { f: [360, 168, g], n: !h ? 'Escolha a bactéria e o ataque. Depois avance as horas.' : s.a == 0 ? 'Sem ataque, elas crescem.' : s.a == 1 ? (s.q ? 'O antibiótico <b>não faz efeito</b>: ela resiste.' : 'O antibiótico resolve. Para a comum, é a melhor escolha.') : s.a == 3 ? 'Este fago não encaixa nesta bactéria. <b>Nada acontece.</b>' : h < 3 ? 'Os fagos pousam e se copiam. Ainda não se nota.' : 'Os fagos <b>se multiplicam</b> e derrubam a bactéria, resistente ou não.' };
  });
};
