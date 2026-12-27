// B03 · Proteínas e Enzimas: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const AA = ['#E9C46A', '#8CB8E8', '#D98BA8', '#8CC79A', '#C9B6E8', '#F0A875'], cor = l => AA[l.charCodeAt(0) % 6];
const bolo = (x, y, l, r = 13) => C(x, y, r, cor(l), NV, 1.2) + T(x, y + 4.5, l, { fs: r });
const ench = (x, y, k = 1, c = '#C9B6E8', r = 0) => G(x, y, k, Pa('M-40 -14 h22 v14 h12 l6 8 l6 -8 h12 v-14 h22 v22 q0 26 -26 26 h-28 q-26 0 -26 -26z', c, NV, 1.5), r);
const enxt = (x, y, k = 1, c = '#C9B6E8') => G(x, y, k, Pa('M-40 -14 h22 v20 h6 l12 4 l12 -4 h6 v-20 h22 v22 q0 26 -26 26 h-28 q-26 0 -26 -26z', c, NV, 1.5));
const PS = 'M-18 -14 h36 v14 h-12 l-6 8 l-6 -8 h-12z', subs = (x, y, k = 1, c = '#E9C46A') => G(x, y, k, Pa(PS, c, NV, 1.3));
const eixo = (F, x0, y0, w, h, X, Y, c, d = '') => { let p = ''; for (let i = 0; i <= 60; i++) { const x = X * i / 60; p += (i ? 'L' : 'M') + (x0 + w * i / 60).toFixed(1) + ' ' + (y0 - h * lim(F(x) / Y, 0, 1.02)).toFixed(1); } return `<path d="${p}" fill="none" stroke="${c}" stroke-width="2.8"${d ? ` stroke-dasharray="${d}"` : ''}/>`; };
const quadro = (x0, y0, w, h, xl, yl) => Ln(x0, y0, x0 + w, y0) + Ln(x0, y0, x0, y0 - h) + T(x0 + w, y0 + 15, xl, { fs: 10.5, a: 'end', c: CZ }) + T(x0 + 5, y0 - h - 4, yl, { fs: 10.5, a: 'start', c: CZ });
const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');

BW.letras = function (el) {
  cena(el, [{ id: 'n', r: 'aminoácidos na cadeia', a: 1, b: 60, v: 3 }], s => {
    const n = s.n, e = n * Math.log10(20), E = Math.floor(e), m = 10 ** (e - E); let g = ''; const k = Math.min(n, 12); for (let i = 0; i < k; i++) g += (i ? Ln(24 + i * 28 - 28, 30, 24 + i * 28, 30, NV, 2) : ''); for (let i = 0; i < k; i++) g += bolo(24 + i * 28, 30, 'GAVLKEMTSFYW'[i], 11);
    g += T(180, 82, E < 7 ? fmt(20 ** n) : `${dec(m)} × 10${sup(E)}`, { fs: 26, c: LJ }) + T(180, 102, 'cadeias diferentes', { fs: 12, c: CZ }) + R(20, 116, 320, 12, '#EEF1F8', { r: 5 }) + R(20, 116, 320 * n / 60, 12, AZ, { r: 5 }); [[11, 'mais que grãos de areia'], [51, 'insulina']].forEach(q => 0);
    return { f: [360, 136, g], n: n == 1 ? 'Uma peça só: 20 possibilidades. Aumente.' : n < 5 ? 'Cada peça a mais <b>multiplica</b> por 20.' : n < 40 ? `São ${E + 1} algarismos. A vida só experimentou uma parte mínima disso.` : 'Já passa de todos os átomos da Terra, que são uns 10⁵⁰. E 60 peças ainda é uma proteína <b>pequena</b>.' };
  });
};
BW.balanco = function (el) {
  const O = [['nenhum', 0], ['treonina', 1], ['lisina', 1], ['valina', 1], ['arginina', 0], ['glicina', 0]];
  cena(el, [{ id: 'q', r: 'Tirar da dieta', op: O.map(o => o[0]) }, { id: 'd', r: 'dias', a: 0, b: 10, v: 0 }], s => {
    const e = O[s.q][1], v = d => e ? 0.3 - 3.8 * (1 - Math.exp(-d / 2.5)) : .3 + .25 * Math.sin(d * 1.7), X = d => 44 + d * 29, Y = q => 66 - q * 15; let g = Ln(44, 66, 336, 66, NV, 1.6) + Ln(44, 14, 44, 130) + T(38, 70, '0', { fs: 11, a: 'end' }) + T(50, 22, 'entra mais do que sai', { fs: 10.5, a: 'start', c: VD }) + T(50, 128, 'sai mais do que entra', { fs: 10.5, a: 'start', c: VM });
    for (let d = 0; d <= s.d; d++) { const q = v(d); g += R(X(d) - 8, Math.min(66, Y(q)), 17, Math.max(2, Math.abs(q * 15)), q < 0 ? VM : VD, { r: 2 }); } g += T(338, 82, 'dias', { fs: 10.5, a: 'end', c: CZ });
    return { f: [360, 138, g], n: !s.d ? 'Avance os dias e compare o nitrogênio da comida com o da urina.' : e ? `Sem ${O[s.q][0]}, a célula não termina proteína nenhuma. Os outros aminoácidos sobram e são queimados: balanço <b>negativo</b>. É <b>essencial</b>.` : s.q ? `O corpo <b>fabrica</b> ${O[s.q][0]}. O balanço se mantém: não é essencial para o adulto.` : 'Dieta completa: o que entra e o que sai se equilibram.', };
  });
};
BW.remonta = function (el) {
  const B = [['FVNQHLCGS', [3, 6], [2, 5, 8]], ['GIVEQCCTS', [3, 6], [2, 4, 7]], ['KVFGRCELA', [3, 6], [1, 5, 8]], ['MKTAYIAQR', [3, 6], [2, 5, 7]]];
  const novo = s => { let k; do k = rnd(0, 3); while (k === s.k); s.k = k; const [t, a, b] = B[k], c = (t, q) => [0, ...q].map((x, i) => t.slice(x, [...q, 99][i])); s.t = t; s.A = c(t, a); s.B = shuffle(c(t, b)); s.P = shuffle([0, 1, 2]); if (s.P.join() == '0,1,2') s.P = [2, 0, 1]; s.R = []; s.m = ''; };
  const poe = i => s => { if (s.R.length > 2 || s.R.includes(s.P[i])) return; if (s.P[i] == s.R.length) { s.R.push(s.P[i]); s.m = ''; } else s.m = 'Essa ainda não. Procure no <b>corte 2</b> um pedaço que faça a emenda.'; };
  cena(el, [{ id: 'p1', bt: '1ª peça', on: poe(0) }, { id: 'p2', bt: '2ª peça', on: poe(1) }, { id: 'p3', bt: '3ª peça', on: poe(2) }, { id: 'nv', bt: 'Outra cadeia', c: 'alt', on: novo }], s => {
    if (!s.t) novo(s); const pd = (x, y, w, r = 11) => [...w].map((l, i) => (i ? Ln(x + i * 23 - 23, y, x + i * 23, y, NV, 2) : '')).join('') + [...w].map((l, i) => bolo(x + i * 23, y, l, r)).join(''); let g = T(8, 14, 'corte 1', { fs: 11, a: 'start', c: CZ }); s.P.forEach((p, i) => { const x = 40 + i * 112; g += (s.R.includes(p) ? '' : pd(x, 36, s.A[p])) + T(x + 23, 62, i + 1 + 'ª peça', { fs: 10, c: LJ }); });
    g += T(8, 82, 'corte 2', { fs: 11, a: 'start', c: CZ }); let x = 24; s.B.forEach(w => { g += pd(x, 102, w, 10); x += w.length * 23 + 12; }); g += T(8, 132, 'sua cadeia', { fs: 11, a: 'start', c: CZ }) + R(14, 138, 330, 34, '#F5F7FC', { r: 8, s: '#C9D3E6' }) + pd(56, 155, s.R.map(i => s.A[i]).join(''));
    return { f: [360, 178, g], n: s.R.length > 2 ? '<b>Provado!</b> Cada emenda do corte 1 aparece inteira num pedaço do corte 2.' : s.m || 'Toque nas peças do corte 1 na ordem certa. O corte 2 mostra as emendas.' };
  });
};
BW.foice = function (el) {
  cena(el, [{ id: 'q', r: 'Sexta peça', op: ['ácido glutâmico', 'valina'] }, { id: 'o', r: 'oxigênio', a: 0, b: 100, v: 100, u: '%', st: 10 }], s => {
    const f = s.q ? lim((70 - s.o) / 50, 0, 1) : 0; let g = R(4, 4, 352, 140, '#FBEFEF', { r: 10, s: '#E3B9B9' }); 'VHLTPEEK'.split('').forEach((l, i) => { const L = i == 5 && s.q ? 'V' : l; g += (i < 7 ? Ln(24 + i * 22 + 9.5, 24, 24 + i * 22 + 12.5, 24, NV, 2) : ''); g += C(24 + i * 22, 24, 9.5, i == 5 ? (s.q ? LJ : '#8CC79A') : '#fff', NV, 1.1) + T(24 + i * 22, 28, L, { fs: 10.5 }); });
    const cx = 90, cy = 92; if (f < .15) g += C(cx, cy, 38, '#D7263D', '#8C1322', 2) + C(cx, cy, 17, '#C01F34'); else g += Pa(`M${cx - 44} ${cy + 14} Q${cx} ${cy - 40 - 14 * f} ${cx + 46} ${cy + 12} Q${cx} ${cy + 34 - 40 * f} ${cx - 44} ${cy + 14}z`, '#D7263D', '#8C1322', 2);
    for (let i = 0; i < 18; i++) { const x0 = 186 + acaso(i) * 154, y0 = 52 + acaso(i + 40) * 68, x1 = 196 + (i % 9) * 17, y1 = 78 + Math.floor(i / 9) * 17 + (i % 2) * 5; g += C(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, 8, '#E58A8A', '#8C1322', 1.2) + (s.q ? C(x0 + (x1 - x0) * f + 6, y0 + (y1 - y0) * f - 4, 2.6, LJ) : ''); }
    g += T(90, 140, 'hemácia', { fs: 10, c: CZ }) + T(264, 140, 'hemoglobinas', { fs: 10, c: CZ }); return { f: [360, 150, g], n: !s.q ? 'O ácido glutâmico gosta de água: as moléculas seguem <b>soltas</b>, com ou sem oxigênio.' : f < .15 ? 'Com bastante oxigênio, quase não se nota. Baixe-o.' : 'A valina foge da água e se encosta na vizinha. Formam-se <b>fibras</b>, e a hemácia vira foice.' };
  });
};
BW.helice = function (el) {
  cena(el, [{ id: 'k', r: 'enrolar', a: 0, b: 10, v: 0 }, { id: 'n', r: 'aminoácidos', a: 8, b: 30, v: 18 }], s => {
    const k = s.k / 10, n = s.n, d = (320 / 30) * (1 - k) + k * (320 / 30) * .8, x0 = 180 - d * (n - 1) / 2, P = []; for (let i = 0; i < n; i++) { const t = i * (100 * Math.PI / 180) * k; P.push([x0 + i * d + 4 * k * Math.cos(t), 60 - 34 * k * Math.sin(t + (1 - k) * 0), Math.cos(t)]); } let g = '';
    for (let i = 1; i < n; i++) g += Ln(P[i - 1][0], P[i - 1][1], P[i][0], P[i][1], (P[i][2] + P[i - 1][2]) < 0 && k > .4 ? '#F3C9A4' : LJ, 4); let h = 0; if (k > .85) for (let i = 0; i + 4 < n; i++) { h++; g += Ln(P[i][0], P[i][1], P[i + 4][0], P[i + 4][1], AZ, 1.6, '3 3'); } P.forEach((p, i) => g += C(p[0], p[1], 4.6, AA[i % 6], NV, .9));
    g += T(180, 122, k > .85 ? `${dec(n / 3.6)} voltas · ${h} ligações de hidrogênio` : 'nenhuma ligação entre as voltas', { fs: 13, c: k > .85 ? AZ : CZ }) + T(180, 140, 'comprimento: ' + dec(n * (.35 * (1 - k) + .15 * k)) + ' nm', { fs: 11, c: CZ });
    return { f: [360, 148, g], n: k < .3 ? 'Esticada, a cadeia não se prende a si mesma. Enrole.' : k <= .85 ? 'As voltas se aproximam, mas ainda não alcançam as vizinhas.' : 'Pronto: cada peça alcança a <b>quarta</b> depois dela. São <b>3,6 por volta</b>.' };
  });
};
BW.dobra = function (el) {
  const Q = ['misturada', 'só peças que gostam de água', 'gostam por fora, fogem por dentro'];
  cena(el, [{ id: 'q', r: 'Cadeia', op: ['mista', 'só as que gostam', 'muitas que fogem'] }, { id: 'k', r: 'tempo', a: 0, b: 10, v: 0 }], s => {
    const n = 20, f = i => s.q == 1 ? 0 : s.q == 2 ? i % 4 != 0 : [2, 3, 6, 9, 10, 13, 16, 17].includes(i), k = s.k / 10, e = k * k * (3 - 2 * k); let g = R(4, 4, 352, 146, '#DCEBFA', { r: 10, s: '#8CB8E8' }), P = [], a = 0, b = 0; const nf = [...Array(n).keys()].filter(f).length, no = n - nf; for (let i = 0; i < n; i++) { const x0 = 28 + i * 16, y0 = 76 + 26 * Math.sin(i * .9); let x1, y1; if (s.q == 1) { x1 = 40 + i * 14.6; y1 = 76 + 42 * Math.sin(i * 1.3 + 1); } else if (f(i)) { const t = 2.4 * a, r = 5.4 * Math.sqrt(a + .4); a++; x1 = 180 + r * 1.35 * Math.cos(t); y1 = 77 + r * 1.35 * Math.sin(t); } else { const t = 2 * Math.PI * b++ / no; x1 = 180 + 46 * Math.cos(t); y1 = 77 + 46 * Math.sin(t); } P.push([x0 + (x1 - x0) * e, y0 + (y1 - y0) * e]); }
    P.forEach((p, i) => { if (i) g += Ln(P[i - 1][0], P[i - 1][1], p[0], p[1], CZ, 1.8); }); P.forEach((p, i) => g += C(p[0], p[1], 7.4, f(i) ? '#F2C94C' : '#8CB8E8', NV, 1.1)); g += C(18, 138, 5, '#F2C94C', NV, .8) + T(28, 142, 'foge da água', { fs: 10.5, a: 'start' }) + C(252, 138, 5, '#8CB8E8', NV, .8) + T(262, 142, 'gosta de água', { fs: 10.5, a: 'start' });
    return { f: [360, 156, g], n: k < .3 ? 'A cadeia acaba de sair da fábrica. Avance o tempo.' : s.q == 1 ? 'Ninguém quer se esconder: a cadeia fica <b>solta</b>, sem forma fixa.' : k < 1 ? 'As amarelas se procuram, para longe da água.' : s.q == 2 ? 'Muitas amarelas não cabem no miolo: a proteína pode <b>grudar</b> em outras.' : 'Miolo amarelo, capa azul: a dobra de uma proteína do sangue.' };
  });
};
BW.ovo = function (el) {
  cena(el, [{ id: 'c', r: 'temperatura', a: 55, b: 95, v: 70, u: ' °C' }, { id: 'm', r: 'minutos', a: 0, b: 60, v: 0 }], s => {
    const L = c => c >= 72 ? 1.568 - .186 * (c - 72) : 1.568 + .268 * (72 - c), th = 10 ** L(s.c), q = 100 * (1 - 2 ** (-s.m / th)), w = q / 100; let g = `<ellipse cx="110" cy="76" rx="84" ry="56" fill="rgb(${Math.round(228 + 27 * w)},${Math.round(236 + 19 * w)},${Math.round(214 + 41 * w)})" fill-opacity="${.45 + .55 * w}" stroke="${NV}" stroke-width="1.8"/>` + C(110, 78, 25, '#F5B82E', '#C98A12', 1.6);
    for (let i = 0; i < 9; i++) { const x = 236 + (i % 3) * 40, y = 26 + Math.floor(i / 3) * 38; g += i < Math.round(9 * w) ? Pa(`M${x - 18} ${y + 4} q9 -16 18 0 t18 -2`, 'none', LJ, 3.4) : Pa(`M${x - 7} ${y + 5} c-6 -14 12 -16 10 -4 c-2 10 -12 4 -4 10 c8 4 12 -8 6 -12`, 'none', AZ, 3.4); } g += T(276, 136, Math.round(q) + '% desnaturada', { fs: 13, c: w > .5 ? LJ : NV });
    return { f: [360, 146, g], n: (s.m ? (q < 3 ? 'Morno demais: quase nada muda, por mais que se espere.' : q < 60 ? 'Clara leitosa e mole.' : 'Branca e firme: as cadeias abertas <b>grudaram</b>. Não há volta.') : 'Ligue o relógio.') + ` Nessa temperatura, metade se desnatura em <b>${th < 1 ? dec(th * 60) + ' s' : th > 600 ? 'mais de 10 horas' : dec(th) + ' min'}</b>.` + (s.c < 68 || s.c > 81 ? ' (Estimativa.)' : '') };
  });
};
BW.prion = function (el) {
  cena(el, [{ id: 'e', r: 'erradas no começo', a: 0, b: 4, v: 1 }, { id: 'a', r: 'anos', a: 0, b: 40, v: 0, st: 2 }], s => {
    const N = 96, q = Math.min(N, Math.round(s.e * 2 ** (s.a / 4))), o = [...Array(N).keys()].map(i => [i, Math.hypot(i % 16 - 7.6, (Math.floor(i / 16) - 2.4) * 1.3) + acaso(i)]).sort((a, b) => a[1] - b[1]).map(a => a[0]), E = new Set(o.slice(0, q)); let g = ''; for (let i = 0; i < N; i++) { const x = 22 + (i % 16) * 21, y = 16 + Math.floor(i / 16) * 20; g += E.has(i) ? R(x - 7, y - 7, 14, 14, VM, { s: NV, r: 2 }) : C(x, y, 7, '#8CB8E8', NV, 1); }
    g += T(180, 142, `${q} de ${N} mal dobradas`, { fs: 14, c: q ? VM : VD }); return { f: [360, 150, g], n: !s.e ? 'Sem nenhuma errada, nada acontece, espere o quanto quiser.' : q >= N ? 'Todas convertidas. A doença aparece tarde e avança depressa.' : s.a < 12 ? 'Cada errada (quadrada) entorta as vizinhas. Por muitos anos, <b>quase nada se nota</b>.' : 'Dobra a cada 4 anos, neste modelo ilustrativo: quanto mais erradas, mais rápido.' };
  });
};
BW.encaixe = function (el) {
  const E = [['amilase', 0, '#8CB8E8'], ['protease', 1, '#8CC79A'], ['lipase', 2, '#D98BA8']], S = ['amido', 'proteína', 'gordura'], K = ['h36 v14 h-12 l-6 8 l-6 -8 h-12z', 'h36 v14 h-10 v8 h-16 v-8 h-10z', 'h36 v14 h-8 a10 10 0 0 1 -20 0 h-8z'], V = ['h12 l6 8 l6 -8 h12', 'h10 v8 h16 v-8 h10', 'h8 a10 10 0 0 0 20 0 h8'];
  cena(el, [{ id: 'e', r: 'Enzima', op: E.map(e => e[0]) }, { id: 'q', r: 'Substrato', op: S }, { id: 'k', r: 'aproximar', a: 0, b: 10, v: 3 }], s => {
    const ok = s.e == s.q, y = 24 + Math.min(s.k, ok ? 7 : 5) * (ok ? 7.4 : 6.8), f = ok ? lim((s.k - 7) / 3, 0, 1) : 0; let g = G(180, 100, 1.5, Pa(`M-40 -14 h22 v14 ${V[s.e]} v-14 h22 v22 q0 26 -26 26 h-28 q-26 0 -26 -26z`, E[s.e][2], NV, 1.3)) + T(180, 142, E[s.e][0], { fs: 13 }); const yy = ok ? 24 + Math.min(s.k, 7) / 7 * 76 : 24 + Math.min(s.k, 6) / 6 * 44;
    if (f) g += [-1, 1].map(d => G(180 + d * f * 46, 100 - f * 66, 1.5, `<clipPath id="k${d + 1}"><rect x="${d < 0 ? -30 : 0}" y="-30" width="30" height="70"/></clipPath><g clip-path="url(#k${d + 1})">` + Pa('M-18 -14 ' + K[s.q], '#E9C46A', NV, 1.3) + '</g>')).join(''); else g += G(180, yy, 1.5, Pa('M-18 -14 ' + K[s.q], '#E9C46A', NV, 1.3)); if (!f) g += T(228, yy, S[s.q], { fs: 12, a: 'start' });
    return { f: [360, 152, g], n: f > .9 ? 'Produtos soltos, e a enzima <b>igual</b> ao começo. Pode vir o próximo.' : ok ? (s.k < 7 ? 'Parece caber. Aproxime mais.' : 'Encaixou: agora a ligação se rompe.') : s.k < 6 ? 'Aproxime e veja se cabe.' : `<b>Não encaixa.</b> A ${E[s.e][0]} não age sobre ${S[s.q]}.` };
  });
};
BW.morro = function (el) {
  cena(el, [{ id: 'e', r: 'Enzima', op: ['sem', 'com'] }, { id: 'c', r: 'temperatura', a: 0, b: 40, v: 20, u: ' °C' }, { id: 'k', r: 'tempo', a: 0, b: 10, v: 5 }], s => {
    const h = s.e ? 44 : 92, Y = x => 116 - (h * Math.exp(-((x - 165) ** 2) / 1700)) + (x > 165 ? 20 * (1 - Math.exp(-((x - 165) ** 2) / 1700)) : 0); let p = ''; for (let x = 10; x <= 350; x += 4) p += (x > 10 ? 'L' : 'M') + x + ' ' + Y(x).toFixed(1); const v = Math.exp((s.c - 20) / 14.4) * (s.e ? .16 : .006), N = 30, q = Math.round(N * (1 - Math.exp(-v * s.k))); let g = Pa(p + 'L350 150 L10 150z', '#EAF0FB', NV, 2.2);
    for (let i = 0; i < N; i++) { const o = i < q, j = o ? i : i - q, x = (o ? 252 : 14) + (j % 10) * 9.4 + 4, y = Y(x) - 5.5 - Math.floor(j / 10) * 10; g += C(x, y, 4.6, o ? LJ : AZ, NV, .7); } g += T(56, 143, 'reagentes', { fs: 11, c: CZ }) + T(300, 148, 'produtos', { fs: 11, c: CZ }) + Ln(165, Y(165) - 4, 165, 116, VM, 1.6, '3 3') + T(165, Y(165) - 9, 'empurrão', { fs: 10.5, c: VM });
    return { f: [360, 156, g], n: `Passaram <b>${q} de ${N}</b>. ` + (s.e ? 'O morro baixou; o ponto de partida e o de chegada, não.' : q < 3 ? 'Quase nenhuma tem empurrão bastante. Esquentar ajuda pouco: a célula não pode ferver.' : 'O calor empurra algumas.') + ' (Valores ilustrativos.)' };
  });
};
BW.satura = function (el) {
  cena(el, [{ id: 'q', r: 'açúcar', a: 0, b: 30, v: 3 }, { id: 'e', r: 'enzimas', a: 2, b: 6, v: 4, st: 2 }], s => {
    const K = 3, F = x => s.e * 25 * x / (K + x), v = F(s.q), oc = Math.round(s.e * s.q / (K + s.q)); let g = ''; for (let i = 0; i < s.e; i++) { const x = 40 + (i % 2) * 74, y = 34 + Math.floor(i / 2) * 46; g += ench(x, y, .62) + (i < oc ? subs(x, y, .62) : ''); } const L = Math.max(0, s.q - oc); for (let i = 0; i < Math.min(L, 26); i++) g += subs(12 + (i % 13) * 11.4, 152 + Math.floor(i / 13) * 9, .24);
    g += quadro(180, 130, 164, 104, 'açúcar', 'velocidade') + eixo(F, 180, 130, 164, 104, 30, 155, LJ) + Ln(180, 130 - 104 * s.e * 25 / 155, 344, 130 - 104 * s.e * 25 / 155, CZ, 1.4, '5 4') + C(180 + 164 * s.q / 30, 130 - 104 * v / 155, 6, AZ, '#fff', 2) + T(262, 162, Math.round(v) + ' por minuto', { fs: 14, c: LJ });
    return { f: [360, 170, g], n: !s.q ? 'Sem açúcar, nada a fazer.' : `<b>${Math.round(100 * s.q / (K + s.q))}%</b> da velocidade máxima. ` + (s.q == K ? 'S igual ao Km: exatamente metade.' : s.q > 15 ? 'Quase todas ocupadas: há fila. Só mais <b>enzimas</b> levantam o teto.' : 'Ainda há vagas: mais açúcar acelera.') };
  });
};
BW.clima = function (el) {
  const E = [['pepsina', 37, 1.6], ['amilase do pâncreas', 37, 6.9], ['tripsina', 37, 8.2], ['Taq (fonte quente)', 75, 8]];
  cena(el, [{ id: 'e', r: 'Enzima', op: E.map(e => e[0]) }, { id: 'c', r: 'temperatura', a: 0, b: 95, v: 10, u: ' °C' }, { id: 'p', r: 'pH', a: 0, b: 120, v: 40, st: 2, fmt: v => dec(v / 10) }], s => {
    const [, t, p0] = E[s.e], ft = c => c <= t ? 2 ** ((c - t) / 11) : Math.exp(-(((c - t) / 9) ** 2)), fp = p => Math.exp(-((p - p0) ** 2) / 1.9), p = s.p / 10, v = 100 * ft(s.c) * fp(p); const g = quadro(26, 104, 130, 80, 'temperatura', '') + eixo(ft, 26, 104, 130, 80, 95, 1, LJ) + C(26 + 130 * s.c / 95, 104 - 80 * ft(s.c), 6, AZ, '#fff', 2) + quadro(206, 104, 130, 80, 'pH', '') + eixo(fp, 206, 104, 130, 80, 12, 1, VD) + C(206 + 130 * p / 12, 104 - 80 * fp(p), 6, AZ, '#fff', 2) + R(60, 132, 240, 14, '#EEF1F8', { r: 6 }) + R(60, 132, Math.max(2, 2.4 * v), 14, v > 60 ? VD : v > 20 ? AM : VM, { r: 6 }) + T(180, 164, 'velocidade: ' + Math.round(v) + '%', { fs: 14 });
    return { f: [360, 172, g], n: v > 85 ? '<b>É o clima dela.</b>' : ft(s.c) < .3 && s.c > t ? 'Quente demais: ela perdeu a <b>forma</b>.' : fp(p) < .3 ? 'A acidez está errada: o sítio ativo mudou de carga.' : 'Frio só atrasa. Aqueça aos poucos.' };
  });
};
BW.inibe = function (el) {
  cena(el, [{ id: 'i', r: 'Inibidor', op: ['nenhum', 'competitivo', 'não competitivo'] }, { id: 'q', r: 'substrato', a: 0, b: 40, v: 6 }], s => {
    const F = [x => 100 * x / (3 + x), x => 100 * x / (12 + x), x => 45 * x / (3 + x)], v = F[s.i](s.q); let g = quadro(166, 130, 178, 104, 'substrato', 'velocidade') + eixo(F[0], 166, 130, 178, 104, 40, 105, s.i ? '#B9C3D9' : LJ, s.i ? '5 4' : '') + (s.i ? eixo(F[s.i], 166, 130, 178, 104, 40, 105, VM) : '') + C(166 + 178 * s.q / 40, 130 - 104 * v / 105, 6, AZ, '#fff', 2);
    const n = 6, oc = Math.round(n * v / 100), iv = s.i == 1 ? Math.round(n * 9 / (12 + s.q)) : s.i == 2 ? 3 : 0; for (let i = 0; i < n; i++) { const x = 36 + (i % 2) * 66, y = 26 + Math.floor(i / 2) * 44, in2 = i >= n - iv; g += (s.i == 2 && in2 ? enxt(x, y, .56) + C(x + 21, y + 17, 6, VM, NV, 1) : ench(x, y, .56) + (s.i == 1 && in2 ? subs(x, y, .56, VM) : i < oc ? subs(x, y, .56) : '')); } g += T(180, 160, Math.round(v) + '% da velocidade máxima', { fs: 14 });
    return { f: [360, 168, g], n: ['Sem inibidor. Escolha um.', s.q > 28 ? 'Substrato demais: ele <b>quase sempre ganha a vaga</b>, e a velocidade se recupera.' : 'Os vermelhos ocupam vagas. Aumente o substrato.', 'Metade das enzimas está deformada. <b>Nenhuma quantidade</b> de substrato leva ao teto antigo.'][s.i] };
  });
};
BW.freio = function (el) {
  cena(el, [{ id: 'f', r: 'Freio', op: ['ligado', 'quebrado'] }, { id: 'g', r: 'gasto', a: 0, b: 80, v: 40, st: 5 }, { id: 'm', r: 'minutos', a: 0, b: 60, v: 0, st: 2 }], s => {
    const V = []; let d = 0, pr = 100; for (let t = 0; t <= 60; t++) { pr = s.f ? 100 : 100 / (1 + (d / 300) ** 3); V.push([d, pr]); d = Math.max(0, d + pr - s.g); } const [D, P] = V[s.m], X = t => 40 + t * 5.1, mx = s.f ? 6000 : 800, Y = v => 150 - 66 * Math.min(1, v / mx); let g = ''; 'ABCD'.split('').forEach((l, i) => { g += (i ? Ln(48 + i * 72 - 54, 24, 48 + i * 72 - 20, 24, LJ, 1 + 4 * P / 100) : '') + C(48 + i * 72, 24, 15, AA[i], NV, 1.2) + T(48 + i * 72, 29, l, { fs: 14 }); }); if (!s.f) g += Pa('M264 42 C258 66 90 66 84 34', 'none', P < 95 ? VM : '#E9B9BF', 2.2) + Ln(77, 34, 91, 34, P < 95 ? VM : '#E9B9BF', 3); g += T(326, 20, 'produção', { fs: 10.5, c: CZ }) + T(326, 38, Math.round(P) + '/min', { fs: 14, c: LJ });
    let p = ''; V.forEach((v, t) => p += (t ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(v[0]).toFixed(1)); g += Ln(40, 150, 346, 150) + Ln(40, 150, 40, 80) + Pa(p, 'none', AZ, 2.6) + C(X(s.m), Y(D), 6, LJ, '#fff', 2) + T(46, 82, 'D guardado', { fs: 10.5, a: 'start', c: CZ }) + T(346, 165, 'minutos', { fs: 10.5, a: 'end', c: CZ }) + T(200, 170, fmt(Math.round(D)) + ' de D', { fs: 13 });
    return { f: [360, 176, g], n: s.f ? (s.g >= 80 ? 'Mesmo gastando muito, sobra.' : 'Sem freio, D se amontoa sem parar: desperdício.') : s.m < 6 ? 'Pouco D: a via anda a toda.' : `D travou parte das enzimas da primeira etapa, e a produção <b>se igualou ao gasto</b>. (Modelo ilustrativo.)` };
  });
};
BW.copia = function (el) {
  cena(el, [{ id: 'e', r: 'Enzima', op: ['Taq', 'de bactéria comum'] }, { id: 'v', r: 'voltas', a: 0, b: 35, v: 0 }], s => {
    const n = s.e ? 1 : 2 ** s.v, X = i => 44 + i * 8.4, Y = q => 122 - q * 9.4; let g = Ln(44, 122, 344, 122) + Ln(44, 122, 44, 16) + [0, 3, 6, 9].map(q => T(38, Y(q) + 4, ['1', 'mil', 'milhão', 'bilhão'][q / 3], { fs: 9.5, a: 'end', c: CZ }) + Ln(44, Y(q), 344, Y(q), '#E1E7F2', 1)).join(''); for (let i = 0; i <= s.v; i++) { const h = s.e ? 0 : i * Math.log10(2); g += R(X(i) - 3, Y(h) - 1.5, 6, h * 9.4 + 3, s.e ? CZ : LJ, { r: 1 }); }
    g += T(200, 150, fmt(n) + (n > 1 ? ' cópias' : ' cópia'), { fs: 17, c: s.e ? VM : NV }); return { f: [360, 160, g], n: s.e ? (s.v ? 'A 95 °C, ela <b>desnaturou</b> já na primeira volta. Seria preciso pôr mais em cada ciclo, como se fazia no começo.' : 'Dê a primeira volta.') : s.v < 10 ? 'Cada volta dobra. Repare na escala: cada linha é mil vezes a de baixo.' : 'De um único trecho, <b>o bastante para enxergar</b> no aparelho. (Voltas perfeitas.)' };
  });
};
BW.lavagem = function (el) {
  const M = [['sangue', 1, '#A3182B'], ['mingau', 2, '#D8B26A'], ['óleo', 3, '#C9A227']];
  cena(el, [{ id: 'm', r: 'Mancha', op: M.map(m => m[0]) }, { id: 's', r: 'Sabão', op: ['sem enzima', 'protease', 'amilase', 'lipase'] }, { id: 'c', r: 'água', a: 10, b: 90, v: 30, u: ' °C', st: 5 }], s => {
    const [n, e, c] = M[s.m], b = lim((s.c - 10) / 80, 0, 1) * (s.m == 0 ? .25 : .6), z = s.s == e ? .8 * (s.c <= 50 ? .45 + .55 * (s.c - 10) / 40 : Math.exp(-(((s.c - 50) / 18) ** 2))) : 0, r = lim(1 - b - z, .03, 1); let g = Pa('M60 24 L98 10 Q120 26 142 10 L180 24 L196 60 L170 70 L166 52 V146 H74 V52 L70 70 L44 60z', '#fff', NV, 2.2) + `<path d="M96 84 q10 -18 28 -8 q22 -4 20 16 q8 20 -14 22 q-20 12 -30 -4 q-14 -10 -4 -26z" fill="${c}" fill-opacity="${r.toFixed(2)}"/>`;
    g += T(278, 34, 'mancha', { fs: 11, c: CZ }) + T(278, 60, Math.round(r * 100) + '%', { fs: 24, c: r < .25 ? VD : VM }) + T(278, 92, 'calor gasto', { fs: 11, c: CZ }) + R(228, 100, 100, 12, '#EEF1F8', { r: 5 }) + R(228, 100, 100 * (s.c - 10) / 80, 12, LJ, { r: 5 });
    return { f: [360, 154, g], n: (s.s && s.s != e ? `Enzima errada: essa não age sobre ${n}.` : s.s == e && s.c > 60 ? 'Quente demais: a enzima <b>desnaturou</b>, e o calor foi gasto à toa.' : r < .25 ? '<b>Limpo</b>, e com água só morna.' : s.s == e ? 'Enzima certa. Aqueça um pouco mais.' : s.m == 0 && s.c > 60 ? 'Água quente <b>cozinha</b> a proteína do sangue no tecido.' : 'Sem enzima, só o calor e o sabão trabalham.') + ' (Valores ilustrativos.)' };
  });
};
