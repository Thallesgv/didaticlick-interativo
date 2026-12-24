// C19 Puberdade e Sexualidade: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', RX = '#7A4BB5';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const lim = (v, a, b) => Math.max(a, Math.min(b, v)), N_ = n => Array.from({ length: n }, (_, i) => i);
const sin = v => (v > 0 ? '+' : v < 0 ? '−' : '') + fmt(Math.abs(v));
const pess = (x, y, f = '#2457D6', k = 1) => G(x, y, k, C(0, -21, 5.2, '#F2CDA8', NV, 1.3) + Pa('M-7 0 v-9 q0 -6 7 -6 q7 0 7 6 v9z', f, NV, 1.3));
const barra = (x, y, w, p, c, r) => T(x, y - 5, r, { fs: 11.5, a: 'start', c: CZ }) + R(x, y, w, 13, '#EDF1F8', { r: 4 }) + R(x, y, Math.max(0, w * lim(p, 0, 1)), 13, c, { r: 4 });
const mescla = (a, b, t) => { const h = s => [1, 3, 5].map(i => parseInt(s.substr(i, 2), 16)), x = h(a), y = h(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * lim(t, 0, 1)).toString(16).padStart(2, '0')).join(''); };
const casinha = (x, y, k = 1, r = 0, f = '#fff') => G(x, y, k, R(-11, -14, 22, 14, f, { s: NV, w: 1.4 }) + Pa('M-14 -14 L0 -25 L14 -14z', LJ, NV, 1.4), r);
const lado = (y, r, v, c = NV, fs = 17) => T(287, y, r, { fs: 11.5, c: CZ }) + T(287, y + 20, v, { fs, c });
const mil = v => fmt(Math.round(v));
const boneco = (x, y, h, c, r) => { const k = h / 100; return G(x, y, k, C(0, -90, 10, '#F2CDA8', NV, 1.4) + Pa('M-14 -40 V-70 q0 -8 8 -8 h12 q8 0 8 8 V-40z', c, NV, 1.6) + Pa('M-9 -40 V0 M9 -40 V0', 'none', '#35507F', 10) + Pa('M-15 -70 L-24 -42 M15 -70 L24 -42', 'none', '#F2CDA8', 5)) + (r ? T(x, y + 13, r, { fs: 11, c: CZ }) : ''); };
BW.galos = function (el) {
  cena(el, [{ id: 'g', r: 'O frango', op: ['intacto', 'castrado', 'castrado + transplante'] }, { id: 'm', r: 'meses', a: 0, b: 6, v: 0 }], s => {
    const h = s.g == 1 ? 0 : s.m / 6, canta = h > .5, cr = 6 + 20 * h, y0 = 62 - (canta ? 3 * Math.abs(Math.sin(s.t / 12)) : 0); let b = R(0, 0, 230, 156, '#EAF3FD', { r: 6 }) + R(0, 128, 230, 28, '#C9DFA6');
    b += Pa(`M70 74 Q${46 - 14 * h} ${66 - 26 * h} ${34 - 8 * h} ${84 - 20 * h} M72 80 Q${46 - 10 * h} ${78 - 20 * h} ${32 - 8 * h} ${98 - 18 * h}`, 'none', h > .4 ? '#2F6B4F' : '#8A5A3A', 7) + Pa('M66 72 Q70 116 108 116 Q142 112 140 74 L146 56 L124 52 Q116 82 66 72z', '#D9893B', NV, 2) + Pa('M98 116 v14 m-6 0 h13 M114 114 v16 m-6 0 h13', 'none', '#C98A1E', 3) + C(136, y0 - 12, 13, '#D9893B', NV, 2);
    b += Pa(`M126 ${y0 - 22} q0 ${-cr} 5 ${-cr * .4} q3 ${-cr} 7 0 q5 ${-cr * .7} 8 ${cr * .45}z`, VM, NV, 1.3) + Pa(`M142 ${y0 - 3} q-3 ${4 + 9 * h} 2 ${5 + 9 * h} q5 -2 2 ${-5 - 9 * h}z`, VM, NV, 1) + C(140, y0 - 14, 2, NV) + Pa(canta ? `M148 ${y0 - 16} l14 -4 l-9 8 l8 5 l-13 -2z` : `M148 ${y0 - 14} l12 4 l-12 4z`, '#F2C54B', NV, 1.2);
    if (canta) b += T(190, 40, 'có!', { fs: 17, c: LJ });
    b += lado(40, 'testosterona', s.g == 1 ? 'quase nada' : s.m < 1 ? 'começando' : h < .5 ? 'subindo' : 'alta', s.g == 1 ? VM : VD, 14) + lado(96, 'nervo ligado?', s.g == 0 ? 'sim' : 'não', NV);
    return { f: [345, 156, b], n: s.m < 4 ? 'Ainda é cedo. <b>Passe os meses.</b>' : s.g == 0 ? 'Crista vermelha, briga e canto: um galo.' : s.g == 1 ? 'Gordo, manso, crista pálida. Falta o <b>recado</b>.' : 'Sem nervo nenhum, e <b>canta</b>! O recado foi pelo sangue.' };
  }, true);
};
BW.alca = function (el) {
  cena(el, [{ id: 'p', r: 'ponto certo', a: 20, b: 80, v: 50, p: 10 }, { id: 'q', r: 'O aviso de volta', op: ['funciona', 'quebrado'] }], s => {
    const v = []; let h = 5; for (let i = 0; i < 60; i++) { h += (s.q ? 7 : Math.max(0, (s.p + 6 - h) * .32)) - h * .035 * (s.q ? 1 : 1); h = Math.min(h, 116); v.push(h); }
    const X = i => 28 + i * 3.3, Y = u => 138 - u * .82; let b = R(0, 0, 230, 156, '#F7F9FD', { r: 6 }) + Ln(28, 138, 224, 138, NV, 1.5) + Ln(28, 12, 28, 138, NV, 1.5) + Ln(28, Y(s.p), 224, Y(s.p), VD, 2, '6 4') + T(216, Y(s.p) + 14, 'ponto certo', { fs: 11, c: VD, a: 'end' }) + Pa('M' + v.map((u, i) => `${X(i).toFixed(1)} ${Y(u).toFixed(1)}`).join(' L'), 'none', s.q ? VM : LJ, 3) + T(32, 22, 'hormônio no sangue', { fs: 11, c: CZ, a: 'start' }) + T(224, 152, 'tempo', { fs: 11, c: CZ, a: 'end' });
    b += lado(40, 'o cérebro', s.q ? 'não ouve' : 'ouve', s.q ? VM : VD) + lado(96, 'a glândula', s.q ? 'não para' : 'freia', s.q ? VM : VD);
    return { f: [345, 156, b], n: s.q ? 'Sem aviso, a glândula <b>não para</b>, e o nível dispara.' : 'O próprio hormônio avisa: “já chega”. O nível <b>estaciona</b>. (Escala de exemplo.)' };
  });
};
BW.quando = function (el) {
  cena(el, [{ id: 'q', r: 'A turma', op: ['20 meninas', '20 meninos'] }, { id: 'i', r: 'idade (anos)', a: 7, b: 15, v: 10 }], s => {
    const m = s.q ? 11.5 : 10.5, n = s.i < (s.q ? 9 : 8) ? 0 : s.i >= (s.q ? 14 : 13) ? 20 : Math.round(20 / (1 + Math.exp(-(s.i - m) * 1.7))), cor = s.q ? '#5B9BD5' : '#D9658A'; let b = R(0, 0, 230, 156, '#F7F9FD', { r: 6 });
    b += N_(20).map(i => { const k = (i * 7) % 20 < n; return pess(26 + (i % 5) * 44, 42 + Math.floor(i / 5) * 35, k ? cor : '#D9DEE8', k ? 1.05 : .85); }).join('');
    b += lado(40, 'já começaram', n + ' de 20', cor) + lado(96, 'faixa comum', s.q ? '9 a 14' : '8 a 13', NV);
    return { f: [345, 156, b], n: (n == 0 ? 'Ninguém ainda. Sinais nessa idade pedem <b>consulta</b>.' : n == 20 ? 'Todos já começaram. Quem não começou deve <b>consultar</b>.' : n < 10 ? 'Quem começou se sente sozinho. Está <b>normal</b>.' : 'Quem não começou se sente sozinho. Está <b>normal</b>.') + ' (Turma de exemplo.)' };
  });
};
BW.estirao = function (el) {
  const alt = (id, ini) => { let h = 137; for (let a = 10; a < id - .001; a += .1) h += .1 * (a < ini ? 5 : 4 + 5.6 * Math.exp(-(((a - ini - 1.6) / 1.1) ** 2))) * (a > ini + 3 ? Math.exp(-(a - ini - 3) * 1.1) : 1); return h; };
  cena(el, [{ id: 'a', r: 'Samuel dispara aos', a: 11, b: 14, v: 11 }, { id: 'b', r: 'Miguel dispara aos', a: 11, b: 14, v: 14 }, { id: 'i', r: 'idade dos dois', a: 10, b: 19, v: 13 }], s => {
    const A = alt(s.i, s.a), B = alt(s.i, s.b), Y = v => 146 - v * .68; let b = R(0, 0, 230, 168, '#EAF3FD', { r: 6 }) + [100, 150, 200].map(v => Ln(24, Y(v), 226, Y(v), '#C9D6EA', 1, '4 4') + T(4, Y(v) + 4, v, { fs: 10, c: CZ, a: 'start' })).join('') + Ln(0, 146, 230, 146, NV, 1.5) + boneco(84, 145, A * .68, '#F2A65A', 'Samuel') + boneco(164, 145, B * .68, '#8CCB5E', 'Miguel');
    b += lado(34, 'Samuel', mil(A) + ' cm', LJ) + lado(86, 'Miguel', mil(B) + ' cm', VD) + lado(138, 'diferença', mil(Math.abs(Math.round(A) - Math.round(B))) + ' cm', NV, 14);
    return { f: [345, 168, b], n: s.i >= 18 ? (s.a == s.b ? 'Mesma hora, mesma altura.' : 'Quem começou <b>depois</b> alcançou, e até passou um pouco.') : s.a == s.b ? 'Mude a hora de um deles.' : 'Agora parece injusto. Leve os dois até os <b>19</b>.' + ' (Modelo simples.)' };
  });
};
BW.placa = function (el) {
  cena(el, [{ id: 'i', r: 'idade (anos)', a: 8, b: 20, v: 10 }, { id: 'd', r: 'Hormônio sexual', op: ['falta', 'normal', 'chega cedo'] }], s => {
    const f = [30, 14, 10][s.d], e = lim((f + 3.5 - s.i) / 4, 0, 1), ab = e > .02; let L = 0; for (let a = 8; a < s.i; a++) L += lim((f + 3.5 - a) / 4, 0, 1); const w = 84 + L * 6, x = 20 + w; let b = R(0, 0, 230, 156, '#F7F9FD', { r: 6 });
    b += R(18, 56, w, 40, '#F7ECCB', { s: NV, w: 1.8, r: 4 }) + N_(Math.floor(w / 14)).map(i => C(26 + i * 14, 68 + (i % 3) * 8, 2, '#E0CFA0')).join('') + R(x - 3, 52, 12 * e + (ab ? 2 : 1), 48, ab ? '#8FC1EA' : NV, { s: NV, w: 1.2, r: 2 }) + Pa(`M${x + 12 * e} 50 h10 q20 2 20 25 q0 24 -20 25 h-10z`, '#F7ECCB', NV, 1.8);
    b += T(Math.min(x + 6, 170), 36, ab ? 'placa aberta' : 'placa fechada', { fs: 13, c: ab ? AZ : VM }) + Ln(20, 120, x + 30 + 10 * e, 120, NV, 1.5) + T(20 + w / 2, 138, 'comprimento', { fs: 11, c: CZ });
    b += lado(40, 'cresce ainda?', !ab ? 'não' : e < .6 ? 'um pouco' : 'sim', ab ? VD : VM) + lado(96, 'o osso é de', s.d == 2 && s.i > 9 ? 'mais velho' : s.d == 0 && s.i > 14 ? 'mais novo' : 'sua idade', NV, 14);
    return { f: [345, 156, b], n: s.d == 2 ? (ab ? 'Cresce, mas a placa já está <b>fechando</b>.' : 'Fechou <b>cedo demais</b>: fica mais baixo do que poderia. Por isso existe tratamento.') : s.d == 0 ? (s.i > 17 ? 'Sem o recado, a placa <b>não fecha</b>.' : 'Compare com o normal aos 18.') : ab ? 'A faixa azul faz osso novo.' : 'Obra pronta. A placa virou <b>osso</b>.' };
  });
};
BW.mapa = function (el) {
  const O = [[['ovários', 'Guardam os óvulos e fazem estrogênio e progesterona.'], ['tubas', 'Levam o óvulo ao útero. É aqui que ele costuma encontrar o espermatozoide.'], ['útero', 'Um músculo oco, do tamanho de uma pera. Abriga o bebê.'], ['vagina', 'Canal elástico: por ele sai a menstruação e nasce o bebê.']], [['testículos', 'Fazem espermatozoides e testosterona.'], ['epidídimo', 'Um tubo enrolado, onde eles amadurecem.'], ['próstata', 'Junta líquido que alimenta e protege.'], ['uretra', 'Dá passagem à urina e ao sêmen, nunca juntos.']]];
  cena(el, [{ id: 'q', r: 'Sistema', op: ['feminino', 'masculino'] }, { id: 'o', r: 'Órgão', op: ['1', '2', '3', '4'] }], s => {
    const on = i => s.o == i, F = (i, c) => on(i) ? LJ : c, W = i => on(i) ? 3 : 1.6; let b = R(0, 0, 345, 176, '#F7F9FD', { r: 6 }), d;
    if (!s.q) d = Pa('M-6 22 h12 V62 h-12z', F(3, '#C94F6D'), NV, W(3)) + Pa('M-24 -24 q24 -10 48 0 q4 24 -14 40 v8 h-20 v-8 q-18 -16 -14 -40z', F(2, '#F3A6B8'), NV, W(2)) + [-1, 1].map(k => Pa(`M${k * 23} -22 Q${k * 50} -40 ${k * 66} -14`, 'none', NV, 9) + Pa(`M${k * 23} -22 Q${k * 50} -40 ${k * 66} -14`, 'none', F(1, '#D9658A'), 6) + El(k * 52, 6, 13, 9, F(0, '#FBE08A'), NV, W(0))).join('');
    else d = El(0, -38, 20, 14, '#CFE3F7', NV, 1.6) + Pa('M0 -10 V52', 'none', NV, 8) + Pa('M0 -10 V52', 'none', F(3, '#B9C8E6'), 5) + [-1, 1].map(k => Pa(`M${k * 30} 26 Q${k * 48} -8 ${k * 30} -38 Q${k * 20} -50 ${k * 9} -16`, 'none', AZ, 2.6) + El(k * 26, 38, 13, 15, F(0, '#FBE08A'), NV, W(0)) + Pa(`M${k * 33} 24 q${k * 11} 12 0 26`, 'none', NV, 7) + Pa(`M${k * 33} 24 q${k * 11} 12 0 26`, 'none', F(1, '#D9A6DE'), 4.5)).join('') + El(0, -12, 13, 9, F(2, '#D9A6DE'), NV, W(2));
    b += G(120, 88, 1.25, d) + T(284, 40, O[s.q][s.o][0], { fs: 17, c: LJ }) + O[s.q].map((o, i) => T(284, 82 + i * 21, `${i + 1}. ${o[0]}`, { fs: 13, c: on(i) ? LJ : CZ })).join('');
    return { f: [345, 176, b], n: O[s.q][s.o][1] + ' (Desenho em esquema.)' };
  });
};
BW.corrida = function (el) {
  const E = [['largada', 1, 'Todos partem juntos.'], ['meio ácido', .01, 'O ácido da vagina, que a protege, mata a maioria.'], ['muco do útero', .001, 'Na maior parte do mês, ele é uma <b>porta fechada</b>.'], ['útero', .00003, 'As defesas do corpo atacam os intrusos.'], ['tuba', .000001, 'Perdem-se, param, erram de lado.'], ['óvulo', 0, 'Entra <b>um</b>, e a casca se fecha para os outros.']];
  cena(el, [{ id: 'e', r: 'etapa', a: 0, b: 5, v: 0 }, { id: 'n', r: 'largada (milhões)', a: 20, b: 400, v: 200, p: 20 }], s => {
    const n = s.e == 5 ? 1 : s.n * 1e6 * E[s.e][1], q = Math.max(1, Math.round([60, 26, 14, 8, 4, 1][s.e])); let b = R(0, 0, 230, 150, '#FBE9ED', { r: 6 }) + E.map((_, i) => Ln(20 + i * 38, 132, Math.min(20 + i * 38 + 38, 210), 132, i < s.e ? LJ : '#D9DEE8', 4) + C(20 + i * 38, 132, 6, i <= s.e ? LJ : '#fff', NV, 1.4)).join('');
    if (s.e >= 4) b += C(196, 62, s.e == 5 ? 26 : 20, '#FBE08A', s.e == 5 ? LJ : NV, s.e == 5 ? 4 : 1.8) + C(196, 62, 7, '#F2A65A');
    b += N_(q).map(i => { const x = s.e == 5 ? 172 : 14 + (i * 47) % (s.e == 4 ? 140 : 190), y = s.e == 5 ? 62 : 18 + (i * 31) % 92, z = Math.sin(s.t / 5 + i) * 3; return Pa(`M${x} ${y} q-6 ${z} -11 0 t-9 0`, 'none', AZ, 1.4) + El(x + 3, y, 4.5, 3, AZ); }).join('');
    b += lado(44, E[s.e][0], n >= 1e6 ? mil(n / 1e6) + ' milhões' : mil(n), LJ, n >= 1e6 ? 14 : 20);
    return { f: [345, 150, b], n: E[s.e][2] + (s.e == 4 && s.n < 60 ? ' Largada pequena: poucos chegam, e fica mais difícil engravidar.' : '') + (s.e && s.e < 5 ? ' (Números aproximados.)' : '') };
  }, true);
};
BW.ciclo = function (el) {
  cena(el, [{ id: 'c', r: 'tamanho do ciclo (dias)', a: 21, b: 45, v: 28 }, { id: 'd', r: 'dia', a: 1, b: 45, v: 1 }], s => {
    const d = Math.min(s.d, s.c), ov = s.c - 14, fo = x => x <= 5 ? 26 - (x - 1) * 5 : x <= ov ? 6 + (x - 5) / Math.max(1, ov - 5) * 24 : x <= s.c - 2 ? 30 + (x - ov) / 12 * 6 : 33, h = fo(d), men = d <= 5; const X = i => 10 + (i - 1) / (s.c - 1) * 210; let b = R(0, 0, 230, 176, '#FDF3F5', { r: 6 });
    b += Pa('M60 14 q55 -16 110 0 q8 52 -36 78 h-38 q-44 -26 -36 -78z', '#F3A6B8', NV, 2) + Pa('M78 24 q37 -9 74 0 q4 36 -27 58 h-20 q-31 -22 -27 -58z', '#FBE9ED', NV, 1) + G(115, 50, 1, Pa(`M-37 -26 q37 -9 74 0 q4 36 -27 58 h-20 q-31 -22 -27 -58z M${-37 + h * .55} ${-26 + h * .5} q${37 - h * .55} -7 ${74 - h * 1.1} 0 q2 ${36 - h * .5} ${-27 + h * .4} ${58 - h * .75} h${-20 + h * .3} q${-29 + h * .4} ${-22 + h * .3} ${-27 + h * .4} ${-58 + h * .75}z`, '#D9455F', 'none', 0).replace('<path', '<path fill-rule="evenodd"'));
    if (men) b += [0, 1, 2].map(i => C(108 + i * 7, 98 + ((s.t / 2 + i * 9) % 22), 3, VM)).join(''); if (d == ov) b += C(192, 34, 9, '#FBE08A', LJ, 3) + T(192, 60, 'óvulo', { fs: 11, c: LJ });
    const ho = (f, c) => Pa('M' + N_(43).map(i => { const x = 1 + i / 42 * (s.c - 1); return `${X(x).toFixed(1)} ${(166 - 36 * f(x)).toFixed(1)}`; }).join(' L'), 'none', c, 2.4); b += ho(x => .12 + .85 * Math.exp(-(((x - ov + 1) / 2.6) ** 2)) + .4 * Math.exp(-(((x - ov - 7) / 3.5) ** 2)), '#D9658A') + ho(x => .06 + .85 * Math.exp(-(((x - ov - 7) / 3.4) ** 2)), RX) + Ln(X(d), 126, X(d), 170, NV, 1.6);
    b += lado(34, 'dia', `${d} de ${s.c}`, NV) + T(287, 96, 'estrogênio', { fs: 13, c: '#D9658A' }) + T(287, 118, 'progesterona', { fs: 13, c: RX }) + T(287, 150, men ? 'menstruação' : d < ov ? 'o forro cresce' : d == ov ? 'ovulação' : 'espera', { fs: 13, c: men ? VM : LJ });
    return { f: [345, 176, b], n: men ? 'O forro velho <b>sai</b>. Os hormônios estão baixos.' : d < ov ? 'O estrogênio sobe e <b>refaz</b> o forro.' : d == ov ? 'O óvulo sai. Em geral, uns <b>14 dias antes</b> da próxima menstruação.' : d < s.c - 2 ? 'A progesterona <b>segura</b> o forro, à espera.' : 'Ninguém veio. Os hormônios <b>caem</b>, e tudo recomeça.' };
  }, true);
};
BW.calend = function (el) {
  cena(el, [{ id: 'i', r: 'primeiro dia', a: 1, b: 28, v: 3 }, { id: 'c', r: 'tamanho do ciclo (dias)', a: 21, b: 45, v: 28 }, { id: 'f', r: 'dias de menstruação', a: 3, b: 7, v: 5 }], s => {
    const e = s.i + s.c; let b = R(0, 0, 230, 178, '#fff', { r: 6, s: NV, w: 1.4 }) + R(0, 0, 230, 20, NV, { r: 6 }) + T(115, 14, 'dois meses de 30 dias', { fs: 11, c: '#fff' });
    N_(60).forEach(i => { const d = i + 1, x = 8 + (i % 10) * 21.6, y = 26 + Math.floor(i / 10) * 24 + (i >= 30 ? 6 : 0), m = [0, 1, 2].some(k => d >= s.i + k * s.c && d < s.i + k * s.c + s.f), z = d > s.i + s.f && [1, 2].some(k => Math.abs(d - s.i - k * s.c) <= 2); b += R(x, y, 19, 21, m ? '#F3A6B8' : z ? '#FDE7D2' : '#F3F6FB', { r: 3, s: m ? VM : 'none', w: 1.2 }) + T(x + 9.5, y + 15, i % 30 + 1, { fs: 11, c: m ? VM : NV }); });
    b += lado(44, 'próxima, perto do', `dia ${e > 60 ? e - 60 : e > 30 ? e - 30 : e}`, VM) + T(287, 86, e > 60 ? 'do 3º mês' : e > 30 ? 'do mês seguinte' : 'do mesmo mês', { fs: 12, c: CZ }) + lado(120, 'por ano, umas', String(Math.round(365 / s.c)), NV);
    return { f: [345, 178, b], n: 'Laranja é a <b>folga</b>: nos primeiros anos, adiantar ou atrasar é comum. O calendário prevê o sangue; <b>não serve</b> para evitar gravidez.' };
  });
};
BW.freio = function (el) {
  cena(el, [{ id: 'i', r: 'idade (anos)', a: 10, b: 30, v: 15 }, { id: 'p', r: 'Quem olha', op: ['ninguém', 'dois amigos'] }, { id: 'e', r: 'Decisão', op: ['na hora', 'com calma'] }], s => {
    const ac = 35 + 45 * Math.exp(-(((s.i - 16) / 4) ** 2)), fr = lim(30 + (s.i - 10) * 3.6, 0, 84), pl = s.p ? 32 * Math.exp(-(((s.i - 15.5) / 4.5) ** 2)) : 0, r = lim(30 + (ac - fr) * .35 + pl - (s.e ? 18 : 0), 4, 95), x = 20 + (s.t * (.5 + r / 60)) % 150; let b = R(0, 0, 230, 156, '#EAF3FD', { r: 6 }) + R(0, 96, 230, 60, '#8E9BB5') + Ln(0, 126, 230, 126, '#fff', 2, '12 10') + R(192, 30, 20, 50, NV, { r: 4 }) + Ln(202, 80, 202, 98, NV, 4) + [['#6b3038', 40], ['#F2C54B', 55], ['#2f5a45', 70]].map(a => C(202, a[1], 6, a[0])).join('');
    b += G(x, 122, 1, Pa('M-22 0 v-9 l9 -2 l7 -9 h14 l8 9 l9 2 v9z', LJ, NV, 1.6) + C(-12, 1, 5, NV) + C(14, 1, 5, NV)) + (s.p ? pess(40, 92, '#8CCB5E', 1) + pess(62, 92, '#D9658A', 1) : ''); b += barra(12, 24, 120, ac / 100, LJ, 'acelerador') + barra(12, 56, 120, fr / 100, AZ, 'freio');
    b += lado(44, 'passa no amarelo', mil(r) + '%', r > 55 ? VM : r > 35 ? LJ : VD, 24);
    return { f: [345, 156, b], n: s.e ? 'Com calma, a testa <b>tem tempo</b> de chegar.' : s.p && s.i < 20 ? 'Com plateia, o acelerador <b>dispara</b>.' : s.p && s.i > 23 ? 'O adulto quase <b>não liga</b> para a plateia.' : 'Agora ponha os <b>amigos</b> olhando. (Valores de exemplo.)' };
  }, true);
};
BW.poda = function (el) {
  cena(el, [{ id: 'v', r: 'violão (horas por semana)', a: 0, b: 10, v: 5 }, { id: 'l', r: 'leitura (horas por semana)', a: 0, b: 10, v: 3 }, { id: 'c', r: 'vídeos curtos (horas)', a: 0, b: 10, v: 8 }, { id: 'i', r: 'idade (anos)', a: 11, b: 19, v: 11 }], s => {
    const H = [['violão', s.v, LJ], ['leitura', s.l, AZ], ['vídeos', s.c, RX]], k = (s.i - 11) / 8; let b = R(0, 0, 230, 168, '#FDF3F5', { r: 6 }), viv = 0;
    H.forEach((h, j) => { const y = 34 + j * 50, w = 5 + (h[1] - 3) * 1.1 * k; b += N_(5).map(i => { const o = i == 2 ? Math.max(.6, w) : 3 * (1 - k) + (h[1] > 6 ? .8 * k : 0); if (o > .4) viv++; return o > .3 ? Pa(`M34 ${y} C80 ${y + (i - 2) * 16} 150 ${y + (i - 2) * 16} 196 ${y}`, 'none', h[2], +o.toFixed(1)) : ''; }).join('') + C(28, y, 9, '#F9D3C4', NV, 1.6) + C(202, y, 9, '#F9D3C4', NV, 1.6); b += T(287, y - 4, h[0], { fs: 13, c: h[2] }) + T(287, y + 14, k < .1 ? 'tudo aberto' : h[1] >= 6 ? 'estrada' : h[1] >= 3 ? 'rua' : 'trilha fraca', { fs: 12, c: CZ }); });
    return { f: [345, 168, b], n: s.i < 13 ? 'Aos 11, há caminho de sobra. <b>Passe os anos.</b>' : 'O que você repete vira <b>estrada</b>; o resto quase some. Dá para reabrir depois, com mais esforço.' };
  });
};
BW.escola = function (el) {
  const f = m => { m = (m + 2880) % 1440; return `${Math.floor(m / 60)}h${String(Math.round(m % 60)).padStart(2, '0')}`; };
  cena(el, [{ id: 'a', r: 'aula começa às', op: ['7h', '7h50', '8h45'] }, { id: 'c', r: 'hora de largar o celular', op: ['21h', '23h', '1h'] }, { id: 'p', r: 'da cama à escola (min)', a: 20, b: 100, v: 60, p: 10 }], s => {
    const ac = [420, 470, 525][s.a] - s.p, dm = [1370, 1390, 1500][s.c], h = (ac + 1440 - dm) / 60, X = m => 8 + (m - 1260) / 720 * 214; let b = R(0, 0, 230, 150, '#1B2A55', { r: 6 }) + C(196, 28, 13, '#FBE9A8') + C(190, 24, 11, '#1B2A55') + [[30, 20], [70, 36], [120, 18], [152, 40]].map(a => C(a[0], a[1], 1.6, '#fff')).join('') + R(8, 70, 214, 26, '#35507F', { r: 6 }) + R(X(dm), 70, Math.max(4, X(ac + 1440) - X(dm)), 26, h >= 8 ? '#5FA83A' : h >= 7 ? LJ : VM, { r: 6 }) + [23, 25, 27, 29, 31].map(q => T(X(q * 60), 114, `${q % 24}h`, { fs: 10, c: '#C9D6EA' })).join('');
    b += T(115, 60, `dorme ${f(dm)}, acorda ${f(ac)}`, { fs: 13, c: '#fff' }) + T(115, 138, 'precisa de umas 9 horas', { fs: 11.5, c: '#C9D6EA' }) + lado(40, 'dorme', f(h * 60), h >= 8 ? VD : h >= 7 ? LJ : VM, 22) + lado(96, 'falta', h >= 9 ? 'nada' : f((9 - h) * 60), NV);
    return { f: [345, 150, b], n: h < 7 ? 'Todo dia assim, a memória e o humor <b>pagam</b>.' : h < 8 ? 'Melhorou. Mexa no que é <b>seu</b>: a hora do celular.' : 'Boa noite de sono. <b>Dois</b> botões ajudaram: o sinal e a tela.' };
  });
};
