// B17 · Imunidade e Vacinas: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');

const VE = '#D7263D', RO = '#8E4B9E', PL = '#F4C7BE';
const anti = (x, y, k, f, r = 0) => G(x, y, k, Pa('M0 18 V0 L-11 -13 M0 0 L11 -13', 'none', f, 5), r);
const bact = (x, y, f = VD, r = 0) => G(x, y, 1, R(-9, -5, 18, 10, f, { r: 5, s: NV, w: 1.2 }), r);
const forma = (t, x, y, a, f) => t == 0 ? Pa(`M${x} ${y - a} L${x + a} ${y + a * .8} H${x - a} Z`, f, NV, 1.6) : t == 1 ? R(x - a, y - a, 2 * a, 2 * a, f, { r: 2, s: NV, w: 1.6 }) : t == 2 ? C(x, y, a, f, NV, 1.6) : Pa(`M${x} ${y - a * 1.2} L${x + a} ${y} L${x} ${y + a * 1.2} L${x - a} ${y} Z`, f, NV, 1.6);

BW.fago = function (el) {
  const N = ['A bactéria solta sinais. O fagócito <b>fareja</b>.', 'Ele estica o corpo como uma ameba.', 'Abraça a bactéria e a fecha numa <b>bolsa</b>.', 'Despeja enzimas e venenos dentro da bolsa.', 'Expõe um pedacinho na superfície: é o <b>retrato</b> para as outras células.'];
  cena(el, [{ id: 'k', r: 'etapa', a: 0, b: 4, v: 0 }], s => {
    const x = 96 + s.k * 26, L = '#CFE0F7'; let g = ''; if (s.k < 2) g = El(x, 62, 44, 34, L, NV, 2) + (s.k ? Pa(`M${x + 34} 40 Q${x + 78} 30 ${x + 84} 44 Q${x + 60} 52 ${x + 43} 60 Q${x + 60} 72 ${x + 84} 80 Q${x + 76} 94 ${x + 34} 84 Z`, L, NV, 2) + El(x + 26, 62, 16, 24, L) : '') + bact(s.k ? x + 78 : 236, 62);
    else { g = El(x, 62, 54, 40, L, NV, 2) + C(x + 20, 62, 17, s.k == 3 ? '#FBE0A8' : '#fff', NV, 1.5); if (s.k == 2) g += bact(x + 20, 62); if (s.k == 3) for (let i = 0; i < 7; i++) g += C(x + 11 + (i * 7) % 19, 54 + (i * 5) % 17, 2, VD); if (s.k == 4) g += Ln(x + 54, 62, x + 68, 62, NV, 3) + C(x + 73, 62, 5, VD, NV, 1.3); }
    g += C(x - 18, 56, 12, RO, NV, 1.5); return { f: [360, 124, g], n: N[s.k] };
  });
};
BW.inflama = function (el) {
  cena(el, [{ id: 'h', r: 'horas depois da farpa', a: 0, b: 48, st: 4, v: 0 }], s => {
    const i = s.h < 24 ? s.h / 24 : 1 - (s.h - 24) / 30, w = 9 + i * 13, bc = Math.max(0, Math.round(12 * (s.h < 12 ? .4 + s.h / 20 : 1 - (s.h - 12) / 30))); let g = R(10, 14, 200, 14, '#E8B58E') + R(10, 28, 200, 50, `rgb(250,${222 - i * 60},${205 - i * 60})`) + R(10, 100 - w / 2, 200, w, VE) + Pa('M104 2 L116 50', 'none', MR, 6);
    for (let k = 0; k < bc; k++) g += bact(84 + acaso(k) * 60, 36 + acaso(k + 30) * 34, VD, k * 40); for (let k = 0; k < i * 9; k++) g += C(60 + acaso(k + 9) * 110, 58 + acaso(k + 60) * 44, 6, '#CFE0F7', NV, 1.2); g += T(284, 34, 'vaso aberto', { fs: 11, c: CZ }) + barra(224, 40, 120, 12, i, VE) + T(284, 78, 'bactérias', { fs: 11, c: CZ }) + barra(224, 84, 120, 12, bc / 12, VD);
    return { f: [360, 120, g], n: (s.h == 0 ? 'A farpa furou a pele e levou bactérias.' : s.h < 20 ? 'O vaso se <b>alarga</b>: vermelho, quente, inchado. É o caminho da defesa.' : s.h < 40 ? 'Fagócitos comem as bactérias. Os mortos formam o <b>pus</b>.' : 'Limpo. O vaso volta ao normal.') + ' (Escala ilustrativa.)' };
  });
};
BW.soro = function (el) {
  const O = ['jararaca', 'cascavel', 'coral'];
  cena(el, [{ id: 'c', r: 'Quem picou', op: O }, { id: 'q', r: 'Soro aplicado', op: O, v: 1 }], s => {
    const ok = s.c == s.q, F = [VM, AZ, AM]; let g = ''; for (let i = 0; i < 6; i++) { const x = 34 + (i % 3) * 62, y = 20 + Math.floor(i / 3) * 54; g += forma(s.c, x, y, 9, '#7A4FA0'); g += ok ? anti(x, y + 20, .7, F[s.q]) : anti(x + 28, y + 14, .8, F[s.q], 35 + i * 30); }
    g += T(278, 46, ok ? 'veneno preso' : 'veneno solto', { fs: 15, c: ok ? VD : VM }) + barra(214, 62, 128, 13, ok ? .05 : .95, '#7A4FA0') + T(278, 94, 'veneno ativo', { fs: 11, c: CZ }); return { f: [360, 120, g], n: ok ? 'Encaixou! O anticorpo <b>cobre</b> o veneno, e ele não age mais.' : 'Não encaixa. O soro é <b>específico</b>: por isso importa saber qual foi a cobra.' };
  });
};
BW.vacsoro = function (el) {
  cena(el, [{ id: 'q', r: 'Aplicação', op: ['soro', 'vacina'] }, { id: 'd', r: 'dias', a: 0, b: 60, st: 2, v: 0 }], s => {
    const f = d => s.q ? .85 / (1 + Math.exp(-(d - 14) / 2.6)) : .9 * Math.exp(-d / 14), X = d => 34 + d * 3, P = []; for (let d = 0; d <= 60; d++) P.push([X(d), 104 - f(d) * 88]); let g = Ln(34, 104, 218, 104, NV, 2) + Ln(34, 10, 34, 104, NV, 2) + Ln(34, 70, 214, 70, VD, 1.4) + T(188, 64, 'protege', { fs: 10, c: VD }) + Pt(P, s.q ? AZ : LJ, 3.2) + C(X(s.d), 104 - f(s.d) * 88, 6, VM, NV, 1.5) + T(126, 120, 'dias', { fs: 10, c: CZ }); const p = f(s.d) > .385;
    g += T(288, 50, p ? 'protegido' : 'sem proteção', { fs: 15, c: p ? VD : VM }) + T(288, 78, s.q ? 'anticorpo seu' : 'anticorpo pronto', { fs: 11, c: CZ }); return { f: [360, 126, g], n: (s.q ? (s.d < 14 ? 'O corpo ainda está <b>aprendendo</b>. Não serve para uma picada de agora.' : 'Você fabricou, e guardou a <b>memória</b>.') : p ? 'Anticorpo pronto, de cavalo: age <b>na hora</b>.' : 'O corpo já o eliminou. Não ficou memória.') + ' (Curvas ilustrativas.)' };
  });
};
BW.chave = function (el) {
  cena(el, [{ id: 'a', r: 'Invasor', op: ['triângulo', 'quadrado', 'círculo', 'losango'] }, { id: 'q', r: 'Célula B', op: ['1', '2', '3', '4'], v: 1 }], s => {
    const M = [2, 0, 3, 1], t = M[s.q], ok = t == s.a; let g = C(84, 76, 34, '#CFE0F7', NV, 2) + C(84, 80, 14, RO, NV, 1.4); for (const r of [-60, -20, 20, 60]) g += G(84, 76, 1, Pa('M0 -34 V-44 L-7 -52 M0 -44 L7 -52', 'none', ok ? VD : LJ, 3.6), r); g += forma(t, 84, 12, 6, '#E6EBF5') + forma(s.a, ok ? 84 : 186, ok ? 12 : 60, ok ? 7 : 15, VM) + T(284, 56, ok ? 'encaixou!' : 'não encaixa', { fs: 16, c: ok ? VD : VM });
    return { f: [360, 122, g], n: ok ? 'Só <b>esta</b> célula acorda. Ela vai se multiplicar e fabricar anticorpos.' : 'Cada célula B nasce com um único encaixe. O corpo tem milhões delas, <b>antes</b> do invasor chegar.' };
  });
};
BW.clone = function (el) {
  cena(el, [{ id: 'd', r: 'divisões', a: 0, b: 12, v: 0 }], s => {
    const n = 2 ** s.d, m = Math.min(n, 96); let g = ''; for (let i = 0; i < m; i++) { const l = Math.min(16, Math.max(1, Math.ceil(Math.sqrt(m * 2.4)))); g += C(18 + (i % l) * 13, 18 + Math.floor(i / l) * 15, 5, s.d > 8 && i % 7 != 3 ? LJ : '#CFE0F7', NV, 1); }
    g += T(288, 44, 'células iguais', { fs: 11, c: CZ }) + T(288, 78, fmt(n), { fs: 27, c: AZ }); return { f: [360, 114, g], n: s.d == 0 ? 'Uma célula escolhida, no gânglio.' : s.d < 9 ? 'Ela se copia sem parar. O gânglio <b>incha</b>: é a íngua.' : 'A maioria vira fábrica de anticorpo (laranja). Algumas ficam de <b>memória</b> (azuis).' };
  });
};
BW.timo = function (el) {
  const E = [['chegam da medula', 100, 'Células jovens chegam ao timo, cada uma com um encaixe sorteado.'], ['não reconhecem nada', 30, 'As que não enxergam as células do corpo são inúteis: <b>morrem</b>.'], ['atacam o próprio corpo', 5, 'As que atacam o próprio corpo são perigosas: <b>morrem</b>.'], ['formadas', 5, 'Só umas <b>poucas</b> passam nas duas provas e saem para o sangue.']];
  cena(el, [{ id: 'k', r: 'prova', a: 0, b: 3, v: 0 }], s => {
    const e = E[s.k]; let g = Pa('M100 12 Q30 14 26 84 Q60 116 100 92 Q140 116 174 84 Q170 14 100 12 Z', '#FBE3DE', NV, 2); for (let i = 0; i < 50; i++) { const v = i < e[1] / 2; if (v || s.k == 0) g += C(52 + (i % 10) * 10.6, 32 + Math.floor(i / 10) * 13, 4, v ? AZ : CZ, NV, .8); else g += T(52 + (i % 10) * 10.6, 35 + Math.floor(i / 10) * 13, '×', { fs: 9, c: '#C99' }); }
    g += T(270, 34, 'de 100, restam', { fs: 11, c: CZ }) + T(270, 70, e[1], { fs: 30, c: AZ }) + T(270, 98, e[0], { fs: 11 }); return { f: [360, 118, g], n: e[2] + ' (Valores aproximados.)' };
  });
};
BW.matar = function (el) {
  cena(el, [{ id: 'q', r: 'Célula visitada', op: ['saudável', 'com vírus', 'de câncer', 'transplantada'] }], s => {
    const k = [0, 1, 1, 1][s.q], F = ['#F4C7BE', '#F4C7BE', '#C9A0D6', '#BFE3C6'][s.q], P = ['#C9D2E3', VM, RO, VD][s.q]; let g = C(70, 62, 30, '#CFE0F7', NV, 2) + C(66, 62, 13, RO, NV, 1.4) + T(70, 112, 'célula T', { fs: 11 }) + Ln(100, 62, 122, 62, NV, 4) + C(127, 62, 5, P, NV, 1.4) + Ln(132, 62, 146, 62, NV, 4) + (k ? El(188, 62, 42, 36, F, NV, 2) : C(182, 62, 36, F, NV, 2)) + C(188, 62, 13, '#fff', NV, 1.3); if (s.q == 1) for (let i = 0; i < 6; i++) g += C(164 + (i * 17) % 48, 38 + (i * 13) % 46, 3, VM); if (k) for (let i = 0; i < 3; i++) g += Ln(152, 48 + i * 14, 164, 48 + i * 14, VM, 2.4);
    g += T(294, 56, k ? 'ataca' : 'deixa viver', { fs: 17, c: k ? VM : VD }); return { f: [360, 122, g], n: ['O pedacinho exposto é <b>do próprio corpo</b>. Segue em frente.', 'Há um pedaço de vírus na vitrine: a célula inteira é <b>destruída</b>.', 'Proteína alterada na vitrine. O tumor às vezes <b>esconde</b> a vitrine.', 'Vitrine de outra pessoa: é a <b>rejeição</b>. Por isso há remédio para o resto da vida.'][s.q] };
  });
};
BW.memoria = function (el) {
  cena(el, [{ id: 'd', r: 'dias', a: 0, b: 100, st: 2, v: 0 }], s => {
    const f = d => d < 60 ? .3 * Math.exp(-(((d - 14) / 7) ** 2)) + (d > 14 ? .06 : 0) : .06 + .88 * (1 - Math.exp(-(d - 60) / 3)) * Math.exp(-(d - 60) / 70), X = d => 30 + d * 2, P = []; for (let d = 0; d <= 100; d++) P.push([X(d), 104 - f(d) * 94]); let g = Ln(30, 104, 236, 104, NV, 2) + Ln(30, 8, 30, 104, NV, 2) + Pt(P, AZ, 3) + Ln(X(0), 104, X(0), 112, VM, 3) + Ln(X(60), 104, X(60), 112, VM, 3) + T(50, 122, '1º encontro', { fs: 10, c: VM }) + T(X(60), 122, '2º encontro', { fs: 10, c: VM }) + C(X(s.d), 104 - f(s.d) * 94, 6, LJ, NV, 1.5);
    g += T(298, 42, 'anticorpos', { fs: 11, c: CZ }) + barra(248, 50, 100, 13, f(s.d), AZ); return { f: [360, 128, g], n: (s.d < 8 ? 'Primeiro encontro: dias até a célula certa se copiar. Dá tempo de <b>adoecer</b>.' : s.d < 60 ? 'Venceu. As de <b>memória</b> ficam, e a vacina faz só esta parte.' : s.d < 70 ? 'De novo o mesmo invasor: a resposta sobe <b>depressa</b> e bem mais alto.' : 'Você nem chega a perceber.') + ' (Curva ilustrativa.)' };
  });
};
BW.rebanho = function (el) {
  cena(el, [{ id: 'v', r: 'vacinados', a: 0, b: 100, st: 5, v: 50, u: '%' }, { id: 'n', bt: 'Outra cidade', on: s => { s.n = (s.n || 0) + 1; } }], s => {
    const N = 200, L = 20, V = [], I = new Set(), n0 = (s.n || 0) * 300; for (let i = 0; i < N; i++) V.push(acaso(i + n0) * 100 < s.v); let o = 105; for (let i = 0; i < N && V[o]; i++) o = (o + 1) % N; const Q = V[o] ? [] : [o]; Q.forEach(q => I.add(q)); while (Q.length) { const c = Q.pop(), x = c % L, y = Math.floor(c / L); for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const a = x + dx, b = y + dy, k = b * L + a; if (a >= 0 && a < L && b >= 0 && b < N / L && !V[k] && !I.has(k)) { I.add(k); Q.push(k); } } }
    let g = ''; for (let i = 0; i < N; i++) g += C(16 + (i % L) * 11.6, 14 + Math.floor(i / L) * 11, 4.3, I.has(i) ? VM : V[i] ? VD : '#C9D2E3'); g += T(302, 46, 'doentes', { fs: 11, c: CZ }) + T(302, 80, I.size, { fs: 30, c: VM }); return { f: [360, 126, g], n: (s.v < 60 ? 'O vírus acha sempre um vizinho sem vacina.' : s.v < 90 ? 'Já trava bastante, mas ainda há caminhos.' : 'O vírus <b>não acha saída</b>. Protege até quem não pode se vacinar.') + ' Verde: vacinado. (Modelo simples.)' };
  });
};
BW.alergia = function (el) {
  cena(el, [{ id: 'q', r: 'Contato com o camarão', op: ['primeiro', 'segundo'] }], s => {
    let g = C(110, 62, 42, '#F9D98A', NV, 2) + C(110, 62, 13, RO, NV, 1.4); for (let i = 0; i < 12; i++) { const a = i * .9, r = 20 + (i * 7) % 16; if (!s.q) g += C(110 + Math.cos(a) * r, 62 + Math.sin(a) * r, 4, LJ, NV, .8); else g += C(110 + Math.cos(a) * (r + 30 + (i % 3) * 7), 62 + Math.sin(a) * Math.min(52, r + 24), 4, LJ, NV, .8); }
    for (const r of [-70, 0, 70, 180]) g += G(110, 62, 1, Pa('M0 -42 V-50 L-6 -57 M0 -50 L6 -57', 'none', AZ, 3.4), r); if (s.q) g += R(100, 2, 20, 6, VM, { r: 3, s: NV, w: 1 }); g += T(274, 44, 'histamina solta', { fs: 11, c: CZ }) + barra(206, 52, 136, 13, s.q ? .95 : .03, LJ) + T(274, 96, s.q ? 'coceira, inchaço' : 'nenhum sintoma', { fs: 13, c: s.q ? VM : VD });
    return { f: [360, 124, g], n: s.q ? 'O camarão liga os anticorpos, e o mastócito <b>explode</b> em histamina.' : 'Nada se sente. Mas o corpo fabrica anticorpos <b>IgE</b>, que se prendem no mastócito e ficam armados.' };
  });
};
BW.adren = function (el) {
  cena(el, [{ id: 'q', r: 'O que se faz', op: ['esperar', 'antialérgico', 'adrenalina e 192'] }, { id: 'm', r: 'minutos', a: 0, b: 30, st: 2, v: 0 }], s => {
    const f = m => { const b = 100 - m * 2.6; if (m < 6 || s.q == 0) return Math.max(20, b); return s.q == 1 ? Math.max(28, b + (m - 6) * .5) : Math.min(98, 84 + (m - 6) * 1.6); }, P = [], X = m => 34 + m * 6; for (let m = 0; m <= 30; m++) P.push([X(m), 104 - f(m) * .88]); const v = f(s.m); let g = R(34, 72, 180, 32, '#FDE3E6') + Ln(34, 104, 214, 104, NV, 2) + Ln(34, 10, 34, 104, NV, 2) + Pt(P, AZ, 3) + Ln(X(6), 10, X(6), 104, LJ, 1.4) + C(X(s.m), 104 - v * .88, 6, VM, NV, 1.5) + T(150, 98, 'choque', { fs: 10, c: VM }) + T(124, 119, 'minutos', { fs: 10, c: CZ });
    g += T(286, 46, 'pressão do sangue', { fs: 11, c: CZ }) + barra(228, 54, 116, 13, v / 100, v < 40 ? VM : VD); return { f: [360, 125, g], n: (s.m < 6 ? 'A reação espalha pelo corpo: os vasos se abrem, e a pressão <b>cai</b>.' : s.q == 2 ? 'A adrenalina <b>aperta</b> os vasos e abre o fôlego. Depois, hospital.' : s.q == 1 ? 'Antialérgico alivia a coceira, mas é <b>lento e fraco</b> para isto.' : 'Sem tratamento, pode matar em minutos.') + ' (Curvas ilustrativas.)' };
  });
};
BW.freio = function (el) {
  cena(el, [{ id: 'r', r: 'células T reguladoras', a: 0, b: 10, v: 5 }], s => {
    const at = lim(1 - s.r / 7, 0, 1), df = lim(1.25 - s.r / 9, .1, 1), F = s.r < 3 ? VM : s.r > 7 ? LJ : VD; let g = ''; for (let i = 0; i < 24; i++) g += C(22 + (i % 8) * 21, 22 + Math.floor(i / 8) * 34, 7, i % 24 < s.r * 1.4 ? AZ : '#F2A0A8', NV, 1.2); g += T(100, 118, 'azul: freio   rosa: ataque', { fs: 10, c: CZ }) + T(270, 32, 'ataque ao próprio corpo', { fs: 11, c: CZ }) + barra(196, 39, 148, 12, at, VM) + T(270, 76, 'defesa contra invasor', { fs: 11, c: CZ }) + barra(196, 83, 148, 12, df, VD);
    return { f: [360, 124, g], n: (s.r < 3 ? 'Sem freio, a defesa ataca o corpo: <b>doença autoimune</b>.' : s.r > 7 ? 'Freio demais: infecções e <b>tumores</b> passam sem ser vistos.' : 'Equilíbrio: ataca o invasor e poupa você.') + ' (Escala ilustrativa.)' };
  });
};
BW.auto = function (el) {
  const A = [['diabetes tipo 1', 112, 66, 'pâncreas', 'Destrói as células que fazem <b>insulina</b>. Não é por comer doce.'], ['artrite reumatoide', 60, 92, 'juntas', 'Ataca o forro das juntas, que incham e doem. Não é só de idosos.'], ['esclerose múltipla', 100, 16, 'capa dos nervos', 'Descasca a <b>mielina</b>, e o sinal do nervo falha.'], ['psoríase', 142, 84, 'pele', 'A pele cresce depressa demais e descama. <b>Não pega</b>.']];
  cena(el, [{ id: 'q', r: 'Doença', op: A.map(a => a[0]) }], s => {
    const a = A[s.q]; let g = C(100, 20, 14, PL, NV, 1.8) + Pa('M82 38 H118 Q126 38 130 48 L144 86 L134 90 L120 60 V126 H104 V92 H96 V126 H80 V60 L66 90 L56 86 L70 48 Q74 38 82 38 Z', PL, NV, 1.8) + C(a[1], a[2], 11, 'none', VM, 3.4) + C(a[1], a[2], 4, VM) + T(260, 52, 'alvo', { fs: 11, c: CZ }) + T(260, 78, a[3], { fs: 17, c: VM }); return { f: [360, 132, g], n: a[4] };
  });
};
BW.cart = function (el) {
  cena(el, [{ id: 'q', r: 'Células T', op: ['comuns', 'com receptor novo'] }, { id: 'd', r: 'dias', a: 0, b: 28, v: 0 }], s => {
    const c = s.q ? Math.exp(-(((Math.max(0, s.d - 4)) / 7) ** 2)) : Math.min(1.3, 1 + s.d * .01), t = s.q ? Math.min(1, .06 * 2 ** (s.d / 2.2)) * (s.d > 14 ? Math.exp(-(s.d - 14) / 9) : 1) : .1, fe = s.q ? Math.exp(-(((s.d - 7) / 3) ** 2)) : 0; let g = ''; for (let i = 0; i < 40 * Math.min(1, c); i++) g += C(18 + acaso(i) * 170, 14 + acaso(i + 99) * 92, 6, '#C9A0D6', NV, 1); for (let i = 0; i < 40 * t; i++) g += C(18 + acaso(i + 200) * 170, 14 + acaso(i + 310) * 92, 4.4, AZ, NV, 1);
    g += T(276, 28, 'câncer', { fs: 11, c: CZ }) + barra(210, 34, 132, 11, Math.min(1, c), RO) + T(276, 64, 'células T', { fs: 11, c: CZ }) + barra(210, 70, 132, 11, t, AZ) + T(276, 100, 'febre', { fs: 11, c: CZ }) + barra(210, 106, 132, 11, fe, VM); return { f: [360, 126, g], n: (!s.q ? 'O tumor se esconde: as células T passam e <b>não veem</b>.' : s.d < 4 ? 'Voltaram ao sangue, agora com uma antena para o câncer.' : fe > .4 ? 'Batalha! Tanta mensagem química que a <b>febre</b> dispara. É a hora mais perigosa.' : c > .1 ? 'O câncer some depressa.' : 'Limpo. Algumas ficam de <b>guarda</b> por anos.') + ' (Curvas ilustrativas.)' };
  });
};
