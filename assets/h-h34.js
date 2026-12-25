// DidatiClick · História H34: simulações próprias (fiar34, vapor34, relogio34, quebra34, algodao34, multa34, rio34, escala34, dilema34)
HW.fiar34 = function (el) {
  const M = [['roda de casa', 1, 'Uma pessoa, um fio, a cozinha.'], ['jenny, 1764', 8, 'Uma roda move oito fusos. Ainda cabe em casa.'], ['movida a água, 1769', 96, 'Precisa de rio e de prédio. O trabalho sai de casa.'], ['mula automática, século XIX', 300, 'Uma delas está num museu de Leeds. Crianças passavam por baixo para limpar.']];
  cena(el, [{ id: 'k', r: 'Máquina', op: M.map(x => x[0]), v: 0 }, { id: 'h', r: 'Horas por dia', a: 6, b: 16, v: 10 }], s => {
    const n = M[s.k][1], f = n * s.h; let g = R(0, 0, 360, 130, '#E6DCC6'); for (let i = 0; i < n; i++) { const c = 50, w = 6.8; g += R(10 + (i % c) * w, 12 + Math.floor(i / c) * 11, n > 90 ? 3.4 : 5, 8, '#fff', { s: NV, w: .7 }); }
    return { f: [360, 130, g + T(180, 121, `${fmt(n)} ${n == 1 ? 'fio' : 'fios'} ao mesmo tempo`, { fs: 15 })], n: `<b>${fmt(f)} medidas de fio</b> por dia. ${M[s.k][2]} ` + (s.h > 13 ? 'Depois da 13ª hora, o acidente é questão de tempo.' : '') + ' <span class="muted">Contas simplificadas: uma medida por fuso por hora.</span>' };
  });
};
HW.vapor34 = function (el) {
  cena(el, [{ id: 'c', r: 'Carvão na fornalha', a: 0, b: 10, v: 4 }, { id: 'p', r: 'Vagões', a: 1, b: 10, v: 3 }], s => {
    const v = Math.round(Math.min(64, s.c * 14 / (1 + s.p * .22))), x = 14 + v * 2.8, ps = s.c / (1 + s.p * .1) > 7.5; let g = R(0, 0, 360, 140, '#CFE0EC') + R(0, 104, 360, 36, '#8FB574') + Ln(0, 104, 360, 104, NV, 3); for (let i = 0; i < Math.min(s.p, 5); i++) g += R(x - 34 - i * 32, 78, 28, 20, '#D9A441', { s: NV, w: 1.4, r: 2 }) + C(x - 27 - i * 32, 100, 4.5, NV) + C(x - 13 - i * 32, 100, 4.5, NV); g += R(x, 72, 44, 24, '#F6C445', { s: NV, w: 1.6, r: 6 }) + R(x + 34, 40, 8, 34, NV) + C(x + 10, 99, 7, '#fff', NV, 2) + C(x + 34, 98, 9, '#fff', NV, 2); for (let i = 0; i < s.c; i++) g += C(x + 34 - i * 15, 32 - (i % 3) * 8, 5 + i * .6, '#8E9AA8'); [[8, 'a pé e carroça'], [16, 'diligência']].forEach((e, i) => g += Ln(14 + e[0] * 2.8, 105, 14 + e[0] * 2.8, 111, VM, 2.4) + T(18 + e[0] * 2.8, 123 + i * 13, e[1], { a: 'start', fs: 11.5, c: NV }));
    return { f: [360, 140, g], n: `<b>${v} km/h.</b> ` + (s.c == 0 ? 'Sem carvão, é uma chaleira cara.' : ps ? 'Pressão alta demais! Caldeiras explodiam.' : v > 30 ? 'Mais rápido que qualquer cavalo, e sem cansar.' : 'Já ganha da carroça e leva muito mais peso.') + ' <span class="muted">Modelo inventado.</span>' };
  });
};
HW.relogio34 = function (el) {
  cena(el, [{ id: 'm', r: 'Adiantar de manhã', a: 0, b: 30, v: 10, st: 5, u: ' min' }, { id: 'n', r: 'Atrasar à noite', a: 0, b: 30, v: 15, st: 5, u: ' min' }, { id: 'g', r: 'Operários', a: 50, b: 500, v: 200, st: 50 }], s => {
    const d = s.m + s.n, sem = d * 6, tot = sem * s.g / 60, rel = (x, h, mi, t, k) => { const am = mi * 6 * Math.PI / 180, ah = (h % 12 * 30 + mi / 2) * Math.PI / 180; return C(x, 58, 40, '#fff', NV, 3) + [0, 3, 6, 9].map(i => { const a = i * 30 * Math.PI / 180; return C(x + 34 * Math.sin(a), 58 - 34 * Math.cos(a), 2, NV); }).join('') + Ln(x, 58, x + 20 * Math.sin(ah), 58 - 20 * Math.cos(ah), NV, 4) + Ln(x, 58, x + 31 * Math.sin(am), 58 - 31 * Math.cos(am), k, 3) + T(x, 118, t, { fs: 12.5 }); };
    return { f: [360, 128, R(0, 0, 360, 128, '#F4F1E8') + rel(94, s.m ? 5 : 6, (60 - s.m) % 60, 'hora real ao soar as 6h', LR) + rel(266, 19, s.n, 'hora real ao soar as 19h', LR)], n: `Cada um dá de graça <b>${sem} minutos</b> por semana. Os ${s.g}, juntos: <b>${fmt(Math.round(tot))} horas</b>. ` + (d == 0 ? 'Relógio honesto.' : 'Quem tinha relógio próprio podia perder o emprego.') };
  });
};
HW.quebra34 = function (el) {
  cena(el, [{ id: 'm', r: 'Máquinas na região', a: 0, b: 20, v: 4 }, { id: 'p', r: 'Preço do pão', a: 1, b: 10, v: 5 }, { id: 'a', r: 'Ajuda a quem perde o ofício', op: ['não', 'sim'], v: 0 }], s => {
    const em = Math.max(10, 100 - s.m * 4), sa = Math.max(20, 100 - s.m * 3), rv = Math.max(0, Math.min(100, Math.round((100 - em) * .6 + (100 - sa) * .3 + s.p * 5 - 15 - s.a * 35))), pr = Math.min(100, 20 + s.m * 4); let g = R(0, 0, 360, 156, '#F4F1E8'); [['pano produzido', pr, AZ], ['tosadores com vaga', em, VD], ['salário', sa, LR], ['revolta', rv, VM]].forEach((e, i) => { g += T(140, 28 + i * 36, e[0], { a: 'end', fs: 13 }) + R(148, 12 + i * 36, 172, 23, '#fff', { r: 4, s: '#CBD3DE' }) + R(148, 12 + i * 36, 1.72 * e[1], 23, e[2], { r: 4 }) + T(341, 29 + i * 36, e[1], { fs: 13 }); });
    return { f: [360, 156, g], n: (rv > 60 ? '<b>Marretas esta noite.</b> Não é ódio à máquina: é fome.' : s.m == 0 ? 'Sem máquinas, pouco pano e muito ofício.' : s.a ? 'Com ajuda, a mesma máquina assusta menos.' : 'Tensão no ar.') + ' <span class="muted">Índices de 0 a 100. Modelo inventado.</span>' };
  });
};
HW.algodao34 = function (el) {
  cena(el, [{ id: 'u', r: 'Algodão dos EUA', a: 0, b: 80, v: 80, st: 10, u: '%' }, { id: 'i', r: 'Algodão da Índia', a: 0, b: 60, v: 10, st: 10, u: '%' }, { id: 'e', r: 'Egito e Brasil', a: 0, b: 30, v: 10, st: 5, u: '%' }], s => {
    const t = Math.min(100, Math.round(s.u + s.i * .4 + s.e)), n = Math.round(t * .4); let g = R(0, 0, 360, 150, '#D9DEE6'); for (let i = 0; i < 40; i++) { const x = 12 + (i % 10) * 34, y = 10 + Math.floor(i / 10) * 32, on = i < n; g += R(x, y + 8, 26, 18, on ? '#B4570A' : '#A9A295', { s: NV, w: 1.1 }) + R(x + 19, y, 5, 10, on ? '#7A2A2A' : '#A9A295', { s: NV, w: .9 }) + [3, 10, 17].map(d => R(x + d, y + 12, 4, 6, on ? '#F6C445' : '#6B6A72')).join(''); } g += T(180, 146, `${n} de 40 fábricas acesas`, { fs: 13.5 });
    return { f: [360, 150, g], n: (s.u == 0 ? '<b>A guerra bloqueou os portos.</b> ' : s.u < 50 ? 'Falta algodão. ' : 'O algodão chega, colhido por gente escravizada. ') + (s.i > 30 ? 'Na Índia, planta-se algodão onde antes havia comida. O fio curto rende pouco: conta só 40%.' : 'De onde tirar o resto?') + ' <span class="muted">Proporções aproximadas.</span>' };
  });
};
HW.multa34 = function (el) {
  cena(el, [{ id: 'f', r: 'Falar ou pé sujo (3)', a: 0, b: 6, v: 2 }, { id: 'a', r: 'Atrasos (5)', a: 0, b: 4, v: 1 }, { id: 'q', r: 'Fósforo queimado (12)', a: 0, b: 2, v: 0 }, { id: 's', r: 'De cada 10, param juntas', a: 0, b: 10, v: 0 }], s => {
    const m = s.s >= 8 ? 0 : s.f * 3 + s.a * 5 + s.q * 12, r = Math.max(0, 48 - m); let g = R(0, 0, 360, 128, '#E6DCC6'); for (let i = 0; i < 48; i++) g += C(18 + (i % 16) * 21.6, 20 + Math.floor(i / 16) * 24, 8.5, i < r ? '#D9A441' : '#fff', i < r ? NV : '#B9B2A2', 1.2); for (let i = 0; i < 10; i++) g += C(44 + i * 30, 96, 5.5, '#E9C9A6', NV, 1) + R(37 + i * 30, 102, 14, 17, i < s.s ? VM : '#8E9AA8', { r: 3, s: NV, w: 1 });
    return { f: [360, 128, g], n: `De 48 pence na semana, sobram <b>${r}</b>. ` + (s.s >= 8 ? '<b>A fábrica parou. As multas acabaram.</b>' : s.s >= 4 ? 'Ainda dá para demitir essas e contratar outras.' : s.s ? 'Quem reclama sozinha é despedida.' : 'Nem falar pode.') + ' <span class="muted">Valores das multas: lista da época. O resto é modelo.</span>' };
  });
};
HW.rio34 = function (el) {
  cena(el, [{ id: 'p', r: 'Moradores', a: 1, b: 9, v: 3, u: ' milhões' }, { id: 'e', r: 'Esgoto que desvia da cidade', a: 0, b: 100, v: 0, st: 10, u: '%' }, { id: 't', r: 'Calor', a: 10, b: 36, v: 34, u: ' °C' }], s => {
    const su = Math.min(100, Math.round(s.p * 22 * (100 - s.e) / 100)), fe = Math.min(100, Math.round(su * (s.t - 4) / 28)), K = ['#4D9FC4', '#7E9A76', '#8C7A4A', '#5E4A2C'][Math.min(3, Math.floor(su / 25.1))]; let g = R(0, 0, 360, 140, '#E9E2CF') + [10, 62, 114, 218, 270].map((x, i) => R(x, 36 + (i % 2) * 8, 44, 40, '#C9B98E', { s: NV, w: 1.2 }) + R(x + 8, 46, 8, 10, NV) + R(x + 26, 46, 8, 10, NV)).join('') + R(166, 8, 18, 68, '#D9C48E', { s: NV, w: 1.4 }) + C(175, 24, 6, '#fff', NV, 1.2) + `<path d="M0 82 Q90 72 180 82 T360 82 V140 H0Z" fill="${K}" stroke="${NV}" stroke-width="1.5"/>`; for (let i = 0; i < Math.round(fe / 8); i++) g += `<path d="M${20 + i * 27} 96 q8 -9 0 -18 q-8 -9 0 -18" fill="none" stroke="#6E8B2E" stroke-width="3" opacity=".75" stroke-linecap="round"/>`; g += T(180, 122, `sujeira ${su} · fedor ${fe}`, { fs: 15, c: '#fff' });
    return { f: [360, 140, g], n: (fe > 80 ? '<b>Os deputados fogem com lenço no nariz.</b> Agora, sim, aprovam a obra.' : su > 50 ? 'Quem bebe desse rio adoece. O cheiro só avisa.' : s.e > 80 ? 'Rio mais limpo na cidade. Mas para onde foi o esgoto? Rio abaixo, na casa de outros.' : 'Dá para respirar.') + ' <span class="muted">Modelo inventado.</span>' };
  });
};
HW.escala34 = function (el) {
  const D = [['fábrica, 1800', 84, 1, 'Catorze horas, seis dias. Era a semana de Robert Blincoe.'], ['CLT, 1943', 48, 1, 'Oito horas por dia, seis dias.'], ['Constituição, 1988', 44, 1, 'O teto baixou quatro horas.'], ['dezembro de 2026', 42, 2, 'Dois dias de descanso por semana.'], ['dezembro de 2027', 40, 2, 'O próximo passo, pela emenda.']];
  cena(el, [{ id: 'k', r: 'Semana', op: D.map(x => x[0]), v: 0 }], s => {
    const d = D[s.k], w = 7 - d[2], h = d[1] / w, S = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D']; let g = R(0, 0, 360, 136, '#F4F1E8'); S.forEach((q, i) => { const x = 22 + i * 47, o = i < w ? h : 0; g += R(x, 14, 34, 96, '#DCEAF6', { s: NV, w: 1.2, r: 3 }) + (o ? R(x, 110 - 4 * o, 34, 4 * o, LR, { r: 3, s: NV, w: 1.2 }) : T(x + 17, 66, '☼', { fs: 20 })) + T(x + 17, 127, q, { fs: 13 }); });
    return { f: [360, 136, g], n: `<b>${d[1]} horas</b> por semana, umas <b>${fmt(Math.round(h * 10) / 10)}</b> por dia. ${d[3]} <span class="muted">Cada coluna é um dia de 24 horas. Tetos da lei; na prática, muita gente faz mais. As leis valem para o Brasil.</span>` };
  });
};
HW.dilema34 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
