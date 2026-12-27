// B15 · Coração e Sangue: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');

const VE = '#D7263D', AL = '#4A6FC9', ROXO = '#8E4B9E';
const cor4 = (x, y, k = 1, o = {}) => G(x, y, k, Pa('M0 -34 Q-46 -46 -46 -8 Q-44 30 4 52 Q46 26 46 -10 Q44 -46 0 -34 Z', '#F9E3E0', NV, 2) + Pa('M-3 -30 Q-40 -38 -41 -10 H-3 Z', o.ad || '#A9BDEB', NV, 1.3) + Pa('M-41 -5 Q-38 26 -1 44 V-5 Z', o.vd || '#A9BDEB', NV, 1.3) + Pa('M4 -30 Q40 -38 41 -10 H4 Z', o.ae || '#F29A92', NV, 1.3) + Pa('M41 -5 Q38 24 4 44 V-5 Z', o.ve || '#F29A92', NV, 1.3));

BW.voltas = function (el) {
  const E = [[166, 104, AL, 'lado direito do coração', 'Sangue pobre em oxigênio chega do corpo.'], [150, 44, AL, 'artéria pulmonar', 'É <b>artéria</b> porque sai do coração, e leva sangue pobre.'], [210, 22, ROXO, 'pulmões', 'Larga gás carbônico e pega <b>oxigênio</b>.'], [210, 44, VE, 'veia pulmonar', 'É <b>veia</b> porque volta ao coração, e traz sangue rico.'], [194, 104, VE, 'lado esquerdo', 'O lado <b>forte</b>: vai empurrar para o corpo todo.'], [294, 150, VE, 'aorta', 'A maior artéria leva o sangue rico.'], [142, 176, ROXO, 'corpo', 'Entrega oxigênio, recolhe gás carbônico. E volta.']];
  cena(el, [{ id: 'k', r: 'etapa', a: 0, b: 6, v: 0 }], s => {
    const e = E[s.k]; let g = Pa('M150 78 V44 Q150 14 172 14', 'none', '#A9BDEB', 9) + Pa('M188 14 Q210 14 210 44 V78', 'none', '#F29A92', 9) + Pa('M210 112 V120 Q210 126 220 126 H284 Q294 126 294 140 V166 Q294 176 280 176 H196', 'none', '#F29A92', 9) + Pa('M164 176 H76 Q64 176 64 164 V112 Q64 98 78 98 H140', 'none', '#A9BDEB', 9) + R(150, 2, 60, 24, '#FBE3DE', { r: 10, s: NV, w: 1.3 }) + T(180, 18, 'pulmões', { fs: 10 }) + R(154, 164, 52, 24, '#FCE9A9', { r: 10, s: NV, w: 1.3 }) + T(180, 180, 'corpo', { fs: 11 }) + cor4(180, 94, .78);
    g += C(e[0], e[1], 8, e[2], AM, 3); return { f: [360, 194, g], n: `<b>${e[3][0].toUpperCase() + e[3].slice(1)}.</b> ` + e[4] };
  });
};
BW.peixe = function (el) {
  cena(el, [{ id: 'q', r: 'Animal', op: ['peixe', 'sapo', 'ave ou mamífero'] }], s => {
    const c = [2, 3, 4][s.q]; let g = ''; const m = (x, y, w, h, f, t) => R(x, y, w, h, f, { r: 7, s: NV, w: 1.6 }) + T(x + w / 2, y + h / 2 + 4, t, { fs: 10 });
    if (s.q == 0) g += m(30, 34, 80, 28, '#A9BDEB', 'átrio') + m(30, 66, 80, 36, '#A9BDEB', 'ventrículo'); if (s.q == 1) g += m(20, 34, 48, 28, '#A9BDEB', 'átrio') + m(72, 34, 48, 28, '#F29A92', 'átrio') + m(20, 66, 100, 36, '#C79BC9', 'ventrículo'); if (s.q == 2) g += m(20, 34, 48, 28, '#A9BDEB', 'átrio') + m(72, 34, 48, 28, '#F29A92', 'átrio') + m(20, 66, 48, 36, '#A9BDEB', 'ventr.') + m(72, 66, 48, 36, '#F29A92', 'ventr.');
    g += T(70, 122, c + ' câmaras', { fs: 12, c: CZ }) + T(250, 36, ['1 volta', '2 voltas', '2 voltas'][s.q], { fs: 18, c: LJ }) + T(250, 66, ['não mistura', 'mistura um pouco', 'não mistura'][s.q], { fs: 13, c: s.q == 1 ? VM : VD }) + T(250, 94, ['pressão baixa', 'pressão média', 'pressão alta'][s.q], { fs: 13 });
    return { f: [360, 130, g], n: ['O sangue passa pelas brânquias e segue direto ao corpo, já <b>sem força</b>.', 'Volta ao coração e ganha força, mas rico e pobre se <b>encontram</b> no ventrículo.', 'Dois lados separados: força <b>e</b> sangue puro. Dá para sustentar um corpo quente.'][s.q] };
  });
};
BW.cateter = function (el) {
  cena(el, [{ id: 'k', r: 'empurrar o tubo (cm)', a: 0, b: 65, st: 5, v: 0 }], s => {
    const P = [[20, 116], [70, 92], [120, 64], [164, 48], [200, 60], [214, 84]], t = s.k / 65 * 5, a = Math.min(4, Math.floor(t)), f = t - a, L = P.slice(0, a + 1).concat([[P[a][0] + (P[a + 1][0] - P[a][0]) * f, P[a][1] + (P[a + 1][1] - P[a][1]) * f]]), p = L[L.length - 1];
    let g = Pa('M4 126 L74 88 L124 58 Q168 28 206 56', 'none', '#FBD3AE', 34) + Pa('M20 116 L70 92 L120 64 L164 48 L200 60', 'none', '#A9BDEB', 9) + cor4(244, 92, .82) + (s.k ? Pt(L, NV, 3.4) : '') + C(p[0], p[1], 5, AM, NV, 1.6) + T(44, 74, 'cotovelo', { fs: 10, c: CZ }) + T(130, 34, 'ombro', { fs: 10, c: CZ });
    return { f: [330, 142, g], n: s.k < 10 ? 'Um corte na dobra do braço, já com anestesia local.' : s.k < 35 ? 'O tubo sobe pela <b>veia</b>, no mesmo sentido do sangue.' : s.k < 65 ? 'Passou do ombro. Agora só o raio X mostra onde está.' : 'Chegou ao <b>átrio direito</b>! O coração segue batendo.' };
  });
};
BW.ciclo = function (el) {
  const E = ['Relaxado: o sangue entra e enche.', 'Os <b>átrios</b> apertam e completam o enchimento.', 'Os <b>ventrículos</b> apertam. A porta de cima bate: <b>TUM</b>. O sangue sai.', 'Relaxa. A porta de saída bate: <b>TÁ</b>. O sangue não volta.'];
  cena(el, [{ id: 'k', r: 'fase', a: 0, b: 3, v: 0 }], s => {
    const k = s.k, w = k == 2 ? .72 : 1, lado = (x, f) => { let g = R(x + (k == 1 ? 6 : 0), 26 + (k == 1 ? 6 : 0), 62 - (k == 1 ? 12 : 0), 32 - (k == 1 ? 6 : 0), f, { r: 9, s: NV, w: 2 }) + R(x + 31 - 31 * w, 62, 62 * w, 52 * w + 6, f, { r: 11, s: NV, w: k == 2 ? 5 : 2.6 }); const ab = k < 2; g += ab ? Ln(x + 18, 58, x + 22, 70, AM, 4) + Ln(x + 44, 58, x + 40, 70, AM, 4) : Ln(x + 16, 60, x + 46, 60, AM, 5); return g; };
    let g = lado(40, '#A9BDEB') + lado(112, '#F29A92') + (k == 2 ? [71, 143].map((x, i) => Ln(x, 100, x, 128, i ? VE : AL, 4) + `<polygon points="${x},138 ${x - 7},126 ${x + 7},126" fill="${i ? VE : AL}"/>`).join('') : [71, 143].map(x => Ln(x, 6, x, 20, CZ, 3)).join(''));
    g += T(268, 62, ['enchendo', 'completando', 'TUM', 'TÁ'][k], { fs: k > 1 ? 30 : 17, c: k > 1 ? VM : LJ }) + T(268, 90, ['', '', 'ventrículos apertam', 'portas de saída fecham'][k], { fs: 11, c: CZ }); return { f: [360, 144, g], n: E[k] };
  });
};
const onda = (x, tipo) => { if (tipo == 3) return Math.sin(x * 9) * 2 * Math.sin(x * 2.3) ; const f = x - Math.floor(x), b = (c, w, h) => h * Math.exp(-(((f - c) / w) ** 2)); return b(.2, .035, 6) + b(.345, .009, -6) + b(.37, .012, 40) + b(.4, .011, -10) + b(.62, .055, 10); };
BW.ecg = function (el) {
  cena(el, [{ id: 'q', r: 'Coração', op: ['repouso', 'correndo', 'falhando batidas', 'fibrilação'] }, { id: 'm', bt: 'Mostrar ou esconder as letras', c: 'alt', on: s => { s.m = s.m ? 0 : 1; } }], s => {
    const n = [5, 10, 5, 0][s.q]; let g = R(8, 6, 344, 96, '#FFF6F2', { r: 4 }) + Array.from({ length: 17 }, (_, i) => Ln(8 + i * 21.5, 6, 8 + i * 21.5, 102, '#F6D5CB', .8)).join('') + [30, 54, 78].map(y => Ln(8, y, 352, y, '#F6D5CB', .8)).join(''), P = [];
    for (let i = 0; i <= 860; i++) { const u = i / 860, x = 8 + u * 344; let y; if (s.q == 3) y = 9 * Math.sin(u * 70) * Math.sin(u * 13 + 1) + 6 * Math.sin(u * 113 + 2); else { const z = u * n; y = s.q == 2 && Math.floor(z) == 2 ? (z - Math.floor(z) < .3 ? onda(z, 0) : 0) : onda(z, 0); } P.push([x, 66 - y]); }
    g += Pt(P, NV, 1.8); if (s.m && s.q == 0) g += T(8 + .2 * 68.8, 54, 'P', { fs: 12, c: AZ }) + T(8 + .37 * 68.8 + 12, 28, 'QRS', { fs: 12, c: VM }) + T(8 + .62 * 68.8, 50, 'T', { fs: 12, c: VD });
    return { f: [360, 108, g], n: (s.m && !s.q ? '<b>P</b>: átrios. <b>QRS</b>: ventrículos. <b>T</b>: recarga.' : ['Picos iguais e espaçados.', 'Mesma forma, mais juntos.', 'Um pico sumiu: o sinal <b>não passou</b> dos átrios aos ventrículos.', 'Cada fibra por si: o coração treme e não bombeia. É hora de massagem e <b>choque</b>.'][s.q]) + ' (Traçado simplificado.)' };
  });
};
BW.marca = function (el) {
  cena(el, [{ id: 'n', r: 'Marca-passo natural', op: ['bom', 'cansado'] }, { id: 'a', r: 'Aparelho', op: ['não', 'sim'] }], s => {
    const f = s.a && s.n ? 70 : s.n ? 35 : 70; let g = cor4(80, 66, .98) + C(54, 38, 6, s.n ? '#B7C0D4' : AM, NV, 1.6) + T(80, 134, 'nó sinoatrial', { fs: 11, c: s.n ? CZ : '#9A7300' }) + (s.a ? R(138, 6, 34, 24, '#C9D2E3', { r: 7, s: NV, w: 1.8 }) + T(155, 22, '⚡', { fs: 13 }) + Pa('M150 30 Q136 70 72 92', 'none', LJ, 2.6) + C(72, 92, 4, LJ) : '');
    g += T(276, 44, 'batidas por minuto', { fs: 11, c: CZ }) + T(276, 86, f, { fs: 36, c: f < 50 ? VM : VD }) + T(276, 110, s.a && !s.n ? 'aparelho só vigia' : '', { fs: 11, c: CZ }); return { f: [360, 142, g], n: s.n ? (s.a ? 'O aparelho dispara quando o coração <b>se atrasa</b>.' : 'Batidas lentas: falta sangue no cérebro, vem a tontura e o desmaio.') : 'O nó dispara sozinho, sem ordem do cérebro. Por isso um coração transplantado bate.' };
  });
};
BW.hales = function (el) {
  cena(el, [{ id: 'f', r: 'força do coração', a: 1, b: 10, v: 6 }, { id: 'v', r: 'Vasos', op: ['relaxados', 'normais', 'apertados'], v: 1 }], s => {
    const h = Math.round(s.f * 27 * [.75, 1, 1.4][s.v]), y = 118 - h / 378 * 108; let g = R(60, 6, 16, 116, '#fff', { r: 3 }) + R(60, y, 16, 122 - y, VE, { r: 2 }) + R(60, 6, 16, 116, 'none', { r: 3, s: NV, w: 2 }) + Pa('M10 128 H130', 'none', '#D9574F', [16, 12, 8][s.v]) + [100, 200, 300].map(k => Ln(78, 118 - k / 378 * 108, 86, 118 - k / 378 * 108, NV, 1.4) + T(90, 122 - k / 378 * 108, k + ' cm', { fs: 10, a: 'start', c: CZ })).join('');
    g += T(260, 48, 'altura do sangue', { fs: 11, c: CZ }) + T(260, 84, h + ' cm', { fs: 28, c: LJ }) + T(260, 110, '= ' + Math.round(h * 1.055 / 1.36) + ' mmHg', { fs: 14 });
    return { f: [360, 140, g], n: h > 260 ? 'Alta demais: maltrata vasos, rins e coração.' : h > 130 ? 'Um valor perto do da égua de Hales é de 250 cm; numa pessoa, uns 160 cm no pico.' : 'Baixa demais: o sangue mal chega ao cérebro.' };
  });
};
BW.vasos = function (el) {
  const V = [['artéria', 'grossa e elástica', .95, .9, .06], ['arteríola', 'torneira de músculo', .55, .5, .2], ['capilar', 'uma camada só', .25, .04, 1], ['veia', 'fina, com válvulas', .06, .45, .22]];
  cena(el, [{ id: 'q', r: 'Vaso', op: V.map(v => v[0]) }], s => {
    const v = V[s.q], r = [34, 22, 13, 36][s.q], w = [13, 9, 2, 4][s.q]; let g = C(66, 62, r + w / 2, '#E58A80', NV, 1.4) + C(66, 62, r - w / 2, s.q == 3 ? '#A9BDEB' : '#FBE3DE', NV, 1.2) + (s.q == 2 ? El(66, 62, 9, 6, VE, NV, 1) : [[-9, -4], [7, 6], [3, -12]].slice(0, s.q == 1 ? 1 : 3).map(p => El(66 + p[0], 62 + p[1], 6, 4, VE, NV, .8)).join('')) + T(66, 122, v[1], { fs: 11, c: CZ });
    [['pressão', v[2], VM], ['velocidade', v[3], AZ], ['área somada', v[4], VD]].forEach((x, i) => g += T(170, 26 + i * 36, x[0], { fs: 12, a: 'start' }) + barra(170, 32 + i * 36, 176, 11, x[1], x[2]));
    return { f: [360, 130, g], n: ['Recebe o jato e estica. Guarda parte da força para o intervalo.', 'Abre e fecha: manda sangue ao músculo na corrida e ao intestino depois do almoço.', 'Todos juntos têm área enorme, e o sangue anda <b>devagar</b>. Tempo para trocar!', 'Quase sem pressão. Válvulas e o aperto dos músculos levam o sangue de volta.'][s.q] + ' (Escala ilustrativa.)' };
  });
};
BW.hemo = function (el) {
  cena(el, [{ id: 'o', r: 'oxigênio no local', a: 0, b: 100, st: 5, v: 100 }, { id: 'q', r: 'Situação', op: ['repouso', 'músculo quente e ácido', 'bebê na barriga'] }], s => {
    const m = [27, 36, 20][s.q], f = o => o ** 2.7 / (o ** 2.7 + m ** 2.7), X = o => 34 + o * 1.8, Y = v => 104 - v * 90, v = s.o ? f(s.o) : 0; let P = [], Q = []; for (let o = 0; o <= 100; o += 2) { P.push([X(o), Y(f(o))]); Q.push([X(o), Y(o ** 2.7 / (o ** 2.7 + 27 ** 2.7))]); }
    let g = Ln(34, 104, 218, 104, NV, 2) + Ln(34, 10, 34, 104, NV, 2) + Pt(Q, '#C9D2E3', 2.4) + Pt(P, VM, 3.2) + C(X(s.o), Y(v), 6, LJ, NV, 1.6) + T(X(40), 119, 'tecido', { fs: 10, c: CZ }) + T(X(96), 119, 'pulmão', { fs: 10, c: CZ }); const n = Math.round(v * 4); for (let i = 0; i < 4; i++) g += R(262 + (i % 2) * 32, 22 + Math.floor(i / 2) * 32, 29, 29, '#F29A92', { r: 8, s: NV, w: 1.4 }) + (i < n ? C(276 + (i % 2) * 32, 36 + Math.floor(i / 2) * 32, 7, AZ, NV, 1.2) : ''); g += T(292, 108, Math.round(v * 100) + '% cheia', { fs: 14, c: VM });
    return { f: [360, 126, g], n: s.q == 1 ? 'Calor e acidez fazem a hemoglobina <b>soltar mais</b>. Justo onde precisa.' : s.q == 2 ? 'A hemoglobina do feto agarra <b>mais</b>: assim ele puxa o oxigênio da mãe.' : s.o > 70 ? 'No pulmão ela se enche, mesmo com sobra pequena.' : s.o > 20 ? 'No tecido ela solta. Um que sai facilita o próximo.' : 'Quase vazia.' };
  });
};
BW.altura = function (el) {
  cena(el, [{ id: 'q', r: 'Lugar', op: ['praia', 'La Paz, 3 600 m'], v: 1 }, { id: 'd', r: 'dias', a: 0, b: 60, st: 5, v: 0 }], s => {
    const h = s.q ? 45 + 7 * (1 - Math.exp(-s.d / 22)) : 45, n = Math.round((h - 40) * 3.4); let g = R(14, 10, 150, 104, '#FFF4E8', { r: 8, s: NV, w: 1.4 }); for (let i = 0; i < n; i++) g += El(28 + (i % 9) * 15.4, 24 + Math.floor(i / 9) * 15 + (i % 2) * 3, 6.4, 4.4, VE, NV, .7);
    g += T(268, 40, 'hemácias no sangue', { fs: 11, c: CZ }) + T(268, 76, dec(h, 0) + '%', { fs: 28, c: VM }) + barra(200, 90, 136, 11, h / 70, VM); return { f: [360, 124, g], n: s.q ? (s.d < 10 ? 'Falta ar: o rim solta um hormônio, a <b>EPO</b>, que acorda a medula óssea.' : 'Mais hemácias a cada semana. O fôlego volta, e o sangue engrossa.') + ' (Valores de exemplo.)' : 'Oxigênio de sobra: nada muda.' };
  });
};
BW.coagula = function (el) {
  cena(el, [{ id: 'q', r: 'Pessoa', op: ['saudável', 'poucas plaquetas', 'com varfarina'] }, { id: 'm', r: 'minutos', a: 0, b: 10, v: 0 }], s => {
    const pl = s.q == 1 ? .25 : 1, p = lim(s.m / 2, 0, 1) * pl, fb = lim((s.m - 2) / 5, 0, 1) * (s.q == 2 ? .15 : s.q == 1 ? .4 : 1), sai = lim(1 - p * .45 - fb * .6, 0, 1); let g = R(10, 40, 230, 46, '#FBD9D5', { r: 0 }) + R(10, 32, 90, 9, '#D9574F') + R(134, 32, 106, 9, '#D9574F') + R(10, 86, 230, 9, '#D9574F'); for (let i = 0; i < 12; i++) g += El(24 + i * 18, 54 + (i * 17) % 26, 7, 4.6, VE, NV, .7);
    for (let i = 0; i < sai * 9; i++) g += C(104 + (i * 11) % 28, 26 - (i % 3) * 9, 3.6, VE); for (let i = 0; i < p * 14; i++) g += El(103 + (i % 7) * 5, 38 + Math.floor(i / 7) * 7, 4.4, 3, AM, NV, .7); if (fb > .1) for (let i = 0; i < fb * 7; i++) g += Pa(`M100 ${34 + i * 3} q9 ${i % 2 ? 7 : -5} 18 0 t18 0`, 'none', MR, 1.6);
    g += T(300, 50, 'vazamento', { fs: 11, c: CZ }) + T(300, 80, Math.round(sai * 100) + '%', { fs: 26, c: sai > .3 ? VM : VD }); return { f: [360, 104, g], n: s.m == 0 ? 'Furou! O vaso se aperta.' : s.m < 3 ? '<b>Plaquetas</b> (amarelas) grudam e fazem um tampão.' : ['Fios de <b>fibrina</b> costuram o tampão. Pronto: coágulo.', 'Sem plaquetas, a rede não tem onde se prender.', 'Sem vitamina K em ação, falta fibrina: o tampão não firma.'][s.q] };
  });
};
BW.dose = function (el) {
  cena(el, [{ id: 'd', r: 'dose do remédio', a: 0, b: 10, v: 0 }], s => {
    const X = d => 34 + d * 19, a = d => Math.exp(-d / 2.4), b = d => Math.exp((d - 10) / 2.4), Y = v => 104 - v * 88, P = [], Q = []; for (let d = 0; d <= 10; d += .25) { P.push([X(d), Y(a(d))]); Q.push([X(d), Y(b(d))]); } let g = R(X(3.8), 14, X(6.2) - X(3.8), 90, '#DDF3E4') + Ln(34, 104, 226, 104, NV, 2) + Pt(P, AZ, 3) + Pt(Q, VM, 3) + C(X(s.d), Y(a(s.d)), 5, AZ, NV, 1.3) + C(X(s.d), Y(b(s.d)), 5, VM, NV, 1.3) + T(130, 119, 'faixa segura', { fs: 10, c: VD });
    g += T(292, 32, 'trombose', { fs: 12, c: AZ }) + barra(240, 38, 104, 11, a(s.d), AZ) + T(292, 74, 'sangramento', { fs: 12, c: VM }) + barra(240, 80, 104, 11, b(s.d), VM); return { f: [360, 126, g], n: (s.d < 3.8 ? 'Pouco: o sangue ainda coagula onde não deve.' : s.d > 6.2 ? 'Demais: uma batida vira <b>hemorragia</b>. Em dose alta, mata ratos.' : 'No meio há uma <b>janela</b>. Por isso se faz exame de sangue sempre.') + ' (Curvas ilustrativas.)' };
  });
};
BW.placa = function (el) {
  cena(el, [{ id: 'a', r: 'anos', a: 20, b: 80, st: 5, v: 20 }, { id: 'q', r: 'Hábitos', op: ['cuida', 'fuma, sal, sofá'], v: 1 }], s => {
    const x = lim((s.a - 20) / 60 * (s.q ? .72 : .22), 0, .8), r = 1 - x, fl = r ** 4; let g = C(76, 64, 52, '#E58A80', NV, 2) + C(76, 64, 42, '#F9D98A', NV, 1) + C(76 + x * 12, 64 + x * 14, 42 * r, '#C0392B', NV, 1.4) + T(76, 130, 'placa em amarelo', { fs: 11, c: '#9A7300' }) + T(260, 34, 'largura', { fs: 11, c: CZ }) + barra(180, 40, 160, 11, r, AZ) + T(260, 78, 'sangue que passa', { fs: 11, c: CZ }) + barra(180, 84, 160, 11, fl, VM) + T(260, 120, Math.round(fl * 100) + '%', { fs: 20, c: fl < .3 ? VM : VD });
    return { f: [360, 138, g], n: fl < .2 ? 'Se a placa rasga, forma-se um coágulo e o vaso <b>fecha</b>: infarto.' : fl < .5 ? 'Metade da largura deixa passar só 1/16. Dói o peito no esforço.' : 'O estreitamento começa cedo e em silêncio.' };
  });
};
BW.risco = function (el) {
  const F = [['pressão alta', 2], ['fumo', 2], ['colesterol alto', 1.8], ['diabetes', 2], ['parado', 1.4]];
  cena(el, F.map((f, i) => ({ id: 'z' + i, bt: f[0], c: 'alt', on: s => { s['z' + i] = s['z' + i] ? 0 : 1; } })), s => {
    let r = 2, L = []; F.forEach((f, i) => { if (s['z' + i]) { r *= f[1]; L.push(f[0]); } }); r = Math.min(60, r); let g = ''; for (let i = 0; i < 100; i++) g += C(18 + (i % 20) * 11.4, 16 + Math.floor(i / 20) * 18, 4.4, i < Math.round(r) ? VM : '#C9D2E3'); g += T(300, 42, 'em 100 pessoas', { fs: 11, c: CZ }) + T(300, 78, Math.round(r), { fs: 32, c: VM });
    return { f: [360, 104, g], n: L.length ? 'Somou: ' + L.join(', ') + '. Os riscos se <b>multiplicam</b>, e quase todos dá para mudar. (Números ilustrativos.)' : 'Toque nos botões para juntar fatores. Bolinha vermelha: quem adoece em dez anos.' };
  });
};
BW.azul = function (el) {
  cena(el, [{ id: 'q', r: 'Bebê', op: ['coração saudável', 'coração com defeito', 'depois da cirurgia'], v: 1 }], s => {
    const o = [98, 62, 85][s.q], c = ['#F7C9A8', '#A9A9D6', '#F0BFB0'][s.q]; let g = C(64, 48, 30, c, NV, 2) + C(54, 44, 2.6, NV) + C(74, 44, 2.6, NV) + Pa(s.q == 1 ? 'M54 62 q10 -8 20 0' : 'M54 58 q10 9 20 0', 'none', NV, 2) + Pa('M34 118 Q36 80 64 80 Q92 80 94 118 Z', c, NV, 2);
    g += Pa('M176 100 V40', 'none', AL, s.q ? 5 : 14) + Pa('M206 100 V20 Q206 12 216 12 H232', 'none', VE, 14) + T(164, 116, 'ao pulmão', { fs: 10, c: AL }) + T(222, 116, 'aorta', { fs: 10, c: VE }) + (s.q == 2 ? Pa('M202 40 Q190 36 178 54', 'none', LJ, 7) + T(172, 26, 'desvio', { fs: 11, c: LJ }) : ''); g += T(300, 50, 'oxigênio', { fs: 11, c: CZ }) + T(300, 82, o + '%', { fs: 27, c: o < 75 ? AZ : VD });
    return { f: [360, 124, g], n: ['O sangue passa inteiro pelo pulmão.', 'O caminho até o pulmão é estreito. O sangue segue <b>azulado</b> para o corpo.', 'Uma artéria do braço é ligada à do pulmão: mais sangue vai buscar oxigênio.'][s.q] + ' (Valores de exemplo.)' };
  });
};
