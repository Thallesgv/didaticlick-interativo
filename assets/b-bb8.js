// BB8 · Seleção Natural e Novas Espécies: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const RX2 = "#7A4BB5";
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const Mr = (x, y, c, m, k = 1) => G(x, y, k, Pa('M0 -4 Q-26 -20 -30 4 Q-22 16 -3 8 Q-10 18 -3 20 L0 12 L3 20 Q10 18 3 8 Q22 16 30 4 Q26 -20 0 -4z', c, 'rgba(14,35,84,.45)', 1.4) + El(0, 3, 3, 10, c) + [-1, 1].map(s => [[9, 0], [15, -6], [20, 2], [14, 6]].map(q => C(s * q[0], q[1], 1.5, m)).join('')).join(''));
const Tn = (x, y, h, l, k = 1) => G(x, y, k, Pa('M-24 6 L-38 12 L-24 12', '#8A6A4A') + El(-6, 4, 21, 13, '#A98560', NV, 1.6) + C(14, -8, 10, '#A98560', NV, 1.6) + Pa(`M22 ${-8 - h / 2} L${22 + l} -6 L22 ${-8 + h / 2}z`, '#F5D08A') + C(16, -10, 1.8, NV) + Ln(-6, 16, -8, 26, NV, 1.6) + Ln(2, 16, 2, 26, NV, 1.6));
const Co = (x, y, c, o, m, k = 1) => G(x, y, k, El(0, 6, 19, 13, c, NV, 1.6) + C(-18, 4, 5, '#fff', NV, 1.2) + [0, 1].map(i => G(14 + i * 6, -10, 1, o ? El(0, -11, 3.6, 12, c, NV, 1.4) : Pa('M-3 -2 q-12 4 -8 16 q6 2 9 -10z', c, NV, 1.4), i * 12)).join('') + C(19, -3, 9.5, c, NV, 1.6) + (m ? C(-4, 2, 4.5, '#fff') + C(6, 9, 3.6, '#fff') : '') + C(22, -5, 1.5, NV) + C(28, -2, 1.6, VM));
const Ba = (x, y, c, k = 1) => G(x, y, k, R(-7, -3.4, 14, 6.8, c, { r: 3.4, s: NV, w: 1 }));

BW.frasco = function (el) {
  // 20 frascos, 10 dobras (1 a 1 024); mutação ao acaso em cada divisão x mutação induzida no fim
  let F = []; const poi = l => { let k = 0, p = Math.exp(-l), s = p, u = Math.random(); while (u > s && k < 99) { k++; p *= l / k; s += p; } return k; };
  cena(el, [{ id: 'q', r: 'Ideia', op: ['aprendeu com o vírus', 'mutação de antes'], v: 1, on: () => F = [] }, { id: 'go', bt: 'Fazer 20 frascos', on: s => { F = [...Array(20)].map(() => { if (!s.q) return poi(4); let m = 0; for (let d = 1; d <= 10; d++) m = 2 * m + poi(2 ** d * .0009); return m; }); } }], s => {
    let g = ''; for (let i = 0; i < 20; i++) { const x = 30 + (i % 7) * 34, y = 28 + Math.floor(i / 7) * 48, n = F[i]; g += C(x, y, 15, '#FFF6E6', NV, 1.4); if (n) for (let j = 0; j < Math.min(n, 60); j++) { const r = n == 1 ? 0 : 12 * Math.sqrt((j + .5) / Math.min(n, 60)); g += C(x + r * Math.cos(j * 2.4), y + r * Math.sin(j * 2.4), n > 25 ? 1.5 : 2.1, VM); } g += T(x, y + 29, n == null ? '?' : n, { fs: 11, c: n > 15 ? VM : NV }); }
    const m = F.length ? F.reduce((a, b) => a + b) / 20 : 0; g += T(306, 50, 'média', { fs: 11.5, c: CZ }) + T(306, 72, F.length ? dec(m, 1) : '?', { fs: 18 }) + T(306, 104, 'maior', { fs: 11.5, c: CZ }) + T(306, 126, F.length ? Math.max(...F) : '?', { fs: 18, c: VM });
    return { f: [360, 164, g], n: !F.length ? 'Cada frasco começa com uma bactéria. Aperte e conte as que resistem.' : s.q ? 'Muitos zeros e, às vezes, um <b>prêmio</b>. Foi isto que Luria viu.' : 'Todos parecidos. Luria <b>não</b> viu isto: a resistência já existia antes.' };
  });
};
BW.ninhada = function (el) {
  const K = ['#8A5A33', '#F3E3C3', '#6B7280'], nome = b => `${['marrom', 'creme', 'cinza'][b[0]]}, orelha ${b[1] ? 'em pé' : 'caída'}${b[2] ? ', com manchas' : ''}`; let N = [], V = new Set(), k = 0; const g1 = () => +(Math.random() < .5);
  cena(el, [{ id: 'go', bt: 'Nova ninhada', on: () => { N = [...Array(6)].map(() => { const c = [g1(), g1()], b = [c[0] && c[1] ? 1 : 0, +(g1() || g1()), +(g1() && g1())]; if (Math.random() < .12) b[0] = 0; V.add(b.join('')); return b; }); k++; } }], () => {
    let g = T(60, 14, 'os pais', { fs: 11.5, c: CZ }) + Co(46, 52, K[0], 1, 0, .95) + Co(46, 112, K[0], 1, 0, .95) + Ln(104, 14, 104, 150, '#D5DDEC', 1.6) + T(232, 14, 'a ninhada', { fs: 11.5, c: CZ }); if (N.length) N.forEach((b, i) => g += Co(144 + (i % 3) * 82, 58 + Math.floor(i / 3) * 62, K[b[0]], b[1], b[2], .9)); else g += T(232, 84, '?', { fs: 40, c: '#C3CAD6' });
    return { f: [360, 156, g], n: !k ? 'Os pais são iguais por fora, mas cada um guarda versões <b>escondidas</b> de três genes.' : `Já apareceram <b>${V.size}</b> dos 8 tipos possíveis em ${k} ${k == 1 ? 'ninhada' : 'ninhadas'}. Só com cartas que já existiam: nenhuma mutação.` };
  });
};
BW.mariposa = function (el) {
  // chance de escapar por dia: 0,97 combinando; 0,80 sem combinar (exagerada, para caber em poucos dias)
  cena(el, [{ id: 'q', r: 'Tronco', op: ['limpo', 'com fuligem'] }, { id: 'd', r: 'dias', a: 0, b: 10, v: 0 }], s => {
    let g = R(4, 4, 224, 158, s.q ? '#45454C' : '#D6DACB', { r: 10, s: NV }); if (!s.q) for (let i = 0; i < 26; i++) g += El(14 + acaso(i) * 204, 12 + acaso(i + 50) * 142, 6 + acaso(i + 9) * 6, 4, '#BFC7AF'); else for (let i = 0; i < 14; i++) g += Ln(14 + i * 16, 8, 16 + i * 16, 158, '#3A3A40', 2);
    const n = [0, 0]; for (let i = 0; i < 20; i++) { const e = i % 2, p = e == s.q ? .97 : .8, v = acaso(i * 31 + 5) < p ** s.d; if (v) { n[e]++; g += Mr(32 + (i % 5) * 42 + (acaso(i) - .5) * 8, 26 + Math.floor(i / 5) * 39, e ? '#3A3A40' : '#DDE0D2', e ? '#2A2A30' : '#9AA08C', .58); } }
    g += T(292, 46, 'claras', { fs: 12, c: CZ }) + T(292, 72, n[0] + ' de 10', { fs: 18 }) + T(292, 106, 'escuras', { fs: 12, c: CZ }) + T(292, 132, n[1] + ' de 10', { fs: 18 });
    return { f: [360, 168, g], n: !s.d ? 'Dez claras e dez escuras. Qual você vê primeiro? O pássaro também.' : (s.q ? 'Na fuligem, as <b>claras</b> aparecem e são comidas.' : 'No tronco limpo, as <b>escuras</b> aparecem e são comidas.') + ' (Aqui a diferença está aumentada.)' };
  });
};
BW.fumaca = function (el) {
  // porcentagem de escuras, valores aproximados: 1848 raras; 1895, 98% em Manchester; 2003, menos de 2%
  const P = [[1848, 1], [1860, 6], [1875, 45], [1895, 98], [1920, 98], [1956, 96], [1970, 92], [1980, 74], [1990, 38], [2000, 8], [2010, 1]], v = a => { let i = 1; while (P[i][0] < a) i++; const [x, y] = P[i - 1], [z, w] = P[i]; return y + (w - y) * (a - x) / (z - x); };
  cena(el, [{ id: 'a', r: 'ano', a: 1848, b: 2010, v: 1848, fmt: x => '' + x }], s => {
    const a = s.a, p = v(a), f = a < 1956 ? lim((a - 1840) / 45, 0, 1) : lim(1 - (a - 1956) / 40, 0, 1); let g = R(0, 0, 176, 164, `rgb(${Math.round(207 - 90 * f)},${Math.round(227 - 105 * f)},${Math.round(247 - 120 * f)})`, { r: 8 }) + R(0, 128, 176, 36, '#A9C08E'); [22, 58].forEach((x, i) => { g += R(x, 54 + i * 14, 18, 80 - i * 14, '#A6533E', { s: NV, w: 1.4 }); if (f > .08) for (let j = 0; j < 4; j++) g += C(x + 12 + j * 13, 46 + i * 14 - j * 11, 6 + j * 3, `rgba(70,70,78,${.75 * f - j * .1 * f})`); });
    const t = Math.round(210 - 140 * f); g += R(118, 30, 30, 112, `rgb(${t},${t - 4},${t - 18})`, { s: NV, w: 1.4 }) + El(133, 26, 40, 22, '#6FA35B', NV, 1.4); for (let i = 0; i < 5; i++) { const e = (i + .5) * 20 < p; g += Mr(133, 60 + i * 18, e ? '#3A3A40' : '#E4E6DA', e ? '#2A2A30' : '#9AA08C', .3); }
    const X = y => 200 + (y - 1848) * 146 / 162, Y = q => 136 - q * 1.06; g += Ln(200, 136, 350, 136, CZ, 1.6) + Ln(200, 136, 200, 26, CZ, 1.6) + Pt(P.filter(q => q[0] <= a).map(q => [X(q[0]), Y(q[1])]).concat([[X(a), Y(p)]]), NV, 3) + C(X(a), Y(p), 5, LJ, NV, 1.4) + T(276, 16, `escuras: ${p < 2 ? 'até 1' : Math.round(p)}%`, { fs: 13 }) + T(200, 152, '1848', { fs: 10, c: CZ, a: 'start' }) + T(350, 152, '2010', { fs: 10, c: CZ, a: 'end' });
    return { f: [360, 166, g], n: a < 1852 ? 'Manchester, 1848: a primeira escura de que se tem registro.' : a < 1895 ? 'As fábricas enegrecem os troncos. As claras <b>aparecem</b>.' : a < 1956 ? 'Quase todas são escuras. O ar é um veneno para gente também.' : a < 1975 ? 'Em 1956, a lei do ar limpo. Os troncos clareiam devagar.' : 'As claras <b>voltam</b>. A nota mudou de novo. (Valores aproximados.)' };
  });
};
BW.seca = function (el) {
  const H = [9.4], A = []; const add = q => { if (A.length >= 8) return; A.push(q); const u = H[H.length - 1]; H.push(q ? Math.max(8.6, u * .975) : Math.min(11.4, u * 1.04)); };
  cena(el, [{ id: 'sec', bt: 'Ano seco', on: () => add(0) }, { id: 'chu', bt: 'Ano de chuva', c: 'alt', on: () => add(1) }, { id: 'zer', bt: 'Recomeçar', c: 'alt', on: () => { H.length = 1; A.length = 0; } }], () => {
    const m = H[H.length - 1], u = A[A.length - 1]; let g = R(4, 112, 176, 46, u === 1 ? '#BFDCA5' : '#E6D3A7', { r: 8, s: NV, w: 1.2 }) + Tn(72, 74, (m - 5.5) * 3.6, 16, 1.55); for (let i = 0; i < 12; i++) g += u === 1 ? C(16 + i * 14, 134 + acaso(i) * 16, 2.6, AM, NV, .8) : i % 3 ? '' : El(26 + i * 14, 138 + acaso(i) * 8, 7, 5.4, '#8A6A4A', NV, 1.2);
    const X = i => 212 + i * 16.5, Y = v => 140 - (v - 8.4) * 36; g += Ln(206, 144, 350, 144, CZ, 1.6) + Ln(206, 144, 206, 28, CZ, 1.6) + Pt(H.map((v, i) => [X(i), Y(v)]), LJ, 3) + H.map((v, i) => C(X(i), Y(v), 4.4, !i ? '#fff' : A[i - 1] ? AZ : LJ, NV, 1.2)).join('') + T(280, 16, `bico médio: ${dec(m, 1)} mm`, { fs: 13 }) + T(280, 160, 'anos', { fs: 11, c: CZ });
    return { f: [360, 166, g], n: !A.length ? 'Tentilhões de Daphne Major. Faça secar ou chover.' : u ? 'Sementes miúdas por todo lado: os bicos <b>menores</b> rendem mais.' : 'Só restam sementes duras: morrem muitos, sobram os bicos <b>grossos</b>.' + (A.slice(-3).join() == '0,0,0' ? ' Três secas seguidas: a espécie vai mudando de cara.' : '') };
  });
};
BW.curva = function (el) {
  cena(el, [{ id: 'q', r: 'Quem ganha', op: ['um lado', 'o meio', 'as pontas'] }, { id: 'g', r: 'gerações', a: 0, b: 20, v: 0 }], s => {
    const n = 61, B = [...Array(n).keys()].map(i => Math.exp(-(((i - 30) / 9) ** 2) / 2)), w = i => s.q == 0 ? Math.exp((i - 30) * .013) : s.q == 1 ? Math.exp(-(((i - 30) / 34) ** 2)) : Math.exp(((i - 30) / 34) ** 2 * 1.0); let P = B.slice();
    P = P.map((v, i) => v * w(i) ** s.g * (s.q == 2 ? Math.exp(-((Math.max(0, Math.abs(i - 30) - 16) / 5) ** 2) * s.g / 4) : 1)); const t = P.reduce((a, b) => a + b), b = B.reduce((a, b) => a + b), Q = P.map(v => v / t), Z = B.map(v => v / b), mx = Math.max(...Q, ...Z), X = i => 20 + i * 5.33, Y = v => 128 - 104 * v / mx;
    let g = Pa('M' + Q.map((v, i) => `${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(' L') + ` L${X(60)} 128 L20 128z`, 'rgba(247,130,31,.22)', LJ, 3) + Pt(Z.map((v, i) => [X(i), Y(v)]), '#9AA6BC', 2.4) + Ln(16, 128, 344, 128, NV, 2);
    [0, 1, 2, 3, 4].forEach(i => g += Tn(44 + i * 68, 150, 3 + i * 3.4, 13, .52)); return { f: [360, 168, g], n: !s.g ? 'Cinza: a população no começo. Bicos finos à esquerda, grossos à direita.' : ['<b>Direcional</b>: a curva inteira anda para o lado que ganha, como na seca.', '<b>Estabilizadora</b>: a média fica, e os extremos rareiam.', '<b>Disruptiva</b>: o meio encolhe. Se cada ponta só cruzar com a sua, podem nascer <b>duas</b> espécies.'][s.q] };
  });
};
BW.cauda = function (el) {
  // modelo: pares crescem com a cauda; sobrevivência cai com cauda x perigo
  cena(el, [{ id: 'p', r: 'Predadores', op: ['nenhum', 'alguns', 'muitos'], v: 1 }, { id: 'c', r: 'cauda', a: 10, b: 90, v: 30, st: 5, u: 'cm' }], s => {
    const f = c => { const par = c / 10, vida = 10 / (1 + (c / 60) ** 2 * [.12, 1, 4][s.p]); return [par, vida, par * vida]; }, [a, v, r] = f(s.c), L = [...Array(17).keys()].map(i => 10 + i * 5), M = L.map(c => f(c)[2]), mx = Math.max(...M), k = L[M.indexOf(mx)];
    const l = 6 + s.c * 1.25; let g = R(4, 4, 196, 90, '#DCEBFA', { r: 8 }) + [0, 1, 2, 3].map(i => Pa(`M150 42 Q${140 - l * .35} ${26 - i * 3} ${142 - l} ${54 + i * 6}`, 'none', '#1F2937', 3.6)).join('') + El(158, 42, 18, 10, '#1F2937') + C(175, 33, 7.4, '#1F2937') + Pa('M182 30 l9 3 l-9 3z', '#CBD5E1', 'none') + C(177, 32, 1.5, '#fff') + Pa('M150 36 q9 -5 14 3 q-7 5 -14 -3z', VM, 'none');
    g += T(12, 116, 'pares', { a: 'start', fs: 11.5 }) + R(68, 106, 13 * a, 12, LJ, { r: 4 }) + T(12, 140, 'vida', { a: 'start', fs: 11.5 }) + R(68, 130, 11.5 * v, 12, VD, { r: 4 });
    const X = c => 222 + (c - 10) * 1.55, Y = q => 140 - 104 * q / mx; g += Ln(216, 142, 352, 142, CZ, 1.6) + Pt(L.map((c, i) => [X(c), Y(M[i])]), AZ, 3) + C(X(s.c), Y(r), 6, LJ, NV, 1.6) + T(284, 18, `filhotes: ${Math.round(r)}`, { fs: 13 }) + T(284, 158, 'tamanho da cauda', { fs: 10.5, c: CZ });
    return { f: [360, 164, g], n: s.c == k ? `<b>Melhor cauda aqui: ${k} cm.</b> Um pouco mais, e o perigo cobra.` : s.c < k ? 'Vive bastante, mas poucas fêmeas escolhem. Estique.' : 'Encanta as fêmeas, mas vive pouco. Encurte.' };
  });
};
BW.deriva = function (el) {
  const K = [AZ, LJ, VD, VM, RX2]; let L = []; const N = [5, 25, 200], go = s => { const n = 2 * N[s.q]; L = K.map(() => { let p = .5; const l = [p]; for (let i = 0; i < 25; i++) { let c = 0; for (let j = 0; j < n; j++) c += Math.random() < p; p = c / n; l.push(p); } return l; }); };
  cena(el, [{ id: 'q', r: 'Pessoas em cada ilha', op: N.map(String), on: () => L = [] }, { id: 'go', bt: 'Sortear 25 gerações', on: go }], s => {
    const X = i => 46 + i * 11.6, Y = p => 138 - p * 120; let g = Ln(46, 138, 340, 138, CZ, 1.6) + Ln(46, 138, 46, 18, CZ, 1.6) + Ln(46, 78, 340, 78, '#C3CAD6', 1.4, '4 4') + T(40, 22, '100%', { a: 'end', fs: 10.5, c: CZ }) + T(40, 82, '50%', { a: 'end', fs: 10.5, c: CZ }) + T(40, 141, '0%', { a: 'end', fs: 10.5, c: CZ }) + T(193, 158, 'gerações', { fs: 11, c: CZ }); L.forEach((l, j) => g += Pt(l.map((p, i) => [X(i), Y(p)]), K[j], 2.6) + C(X(25), Y(l[25]), 4, K[j])); if (!L.length) g += C(46, 78, 6, NV);
    const f = L.filter(l => l[25] == 0 || l[25] == 1).length; return { f: [360, 164, g], n: !L.length ? 'Cinco ilhas. Em todas, metade dos genes é da versão A. Nenhuma versão é melhor.' : `Em <b>${f}</b> de 5 ilhas, uma das versões <b>sumiu</b> de vez. ` + (s.q == 2 ? 'Com muita gente, o acaso quase não mexe.' : 'Sem motivo nenhum: só sorteio. Aperte de novo.') };
  });
};
BW.gargalo = function (el) {
  const K = [AZ, AM, '#E4574F', '#8CCB9B', RX2], F = [.4, .3, .15, .1, .05], Nm = 100, ini = [...Array(Nm).keys()].map(i => { let a = 0, k = 0; const u = ((i * 37) % 100 + .5) / 100; while (u > (a += F[k])) k++; return k; }); let S = [], P = [];
  cena(el, [{ id: 'n', r: 'sobram', a: 2, b: 40, v: 4, st: 2, on: () => { S = []; P = []; } }, { id: 'go', bt: 'Mandar o tufão', on: s => { S = shuffle(ini.slice()).slice(0, s.n); P = [...Array(Nm)].map(() => pick(S)); } }], () => {
    const bl = (L, x) => L.map((c, i) => C(x + (i % 10) * 11, 34 + Math.floor(i / 10) * 11, 4.7, K[c], NV, .7)).join(''); let g = T(62, 16, 'antes', { fs: 12, c: CZ }) + bl(ini, 12) + T(298, 16, 'depois', { fs: 12, c: CZ }) + (P.length ? bl(P, 248) : T(298, 92, '?', { fs: 40, c: '#C3CAD6' })) + T(180, 16, 'sobraram', { fs: 12, c: CZ }) + S.map((c, i) => C(158 + (i % 5) * 11, 54 + Math.floor(i / 5) * 11, 4.7, K[c], NV, .7)).join('') + (S.length ? '' : T(180, 92, '?', { fs: 40, c: '#C3CAD6' }));
    const d = new Set(P).size; return { f: [360, 156, g], n: !P.length ? 'Cem habitantes, cinco cores de gene. Escolha quantos sobram.' : `Restaram <b>${d}</b> de 5 cores.` + (d < 5 ? ' As outras não voltam: só com mutação ou gente de fora.' : ' Desta vez, nenhuma se perdeu.') + ' Aperte de novo: o resultado muda.' };
  });
};
BW.barreira = function (el) {
  // modelo simples: diferença cresce com o tempo isolado; cruzam bem < 30%, mal < 60%, não cruzam depois
  const Lg = (x, y, c, k, r) => G(x, y, k, Pa('M-12 0 Q-26 4 -34 -4 Q-40 -10 -46 -4', 'none', NV, 4.6) + Pa('M-12 0 Q-26 4 -34 -4 Q-40 -10 -46 -4', 'none', c, 2.4) + ['M-8 -3 l-6 -8 l-5 1', 'M-8 3 l-6 8 l-5 -1', 'M7 -3 l6 -8 l5 1', 'M7 3 l6 8 l5 -1'].map(d => Pa(d, 'none', NV, 2)).join('') + El(0, 0, 14, 5.4, c, NV, 1.3) + El(18, 0, 6.5, 4.4, c, NV, 1.3) + C(20, -1.6, 1.1, NV), r);
  cena(el, [{ id: 'q', r: 'Rio', op: ['separa', 'secou'] }, { id: 'a', r: 'tempo', a: 0, b: 20, v: 0, fmt: v => v ? dec(v / 10, 1) + ' mi' : 'início' }], s => {
    const d = s.a / 20, mx = (a, b) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * d)).join(',')})`, c1 = mx([138, 90, 51], [214, 150, 40]), c2 = mx([138, 90, 51], [52, 112, 160]); let g = R(4, 4, 352, 130, '#A9D18E', { r: 10, s: NV, w: 1.4 }) + Pa('M166 5 Q194 40 168 70 T176 133 L204 133 Q184 100 200 70 T196 5z', s.q ? '#C9DDA9' : '#8CB8E8', 'none');
    const hy = s.q && d < .3; for (let i = 0; i < 8; i++) { const e = i % 2; let x = e ? 226 + acaso(i * 3) * 100 : 56 + acaso(i * 3 + 1) * 74, y = 24 + Math.floor(i / 2) * 30; if (s.q && i > 1 && i < 6) x = e ? 214 : 150; g += Lg(x, y, hy ? mx([138, 90, 51], [133, 131, 100]) : e ? c2 : c1, .8, e && s.q && i > 1 && i < 6 ? 180 : 0); }
    g += T(180, 156, s.q ? (d < .3 ? 'cruzam bem' : d < .6 ? 'poucas crias vingam' : 'não se cruzam mais') : 'sem contato', { fs: 13, c: s.q ? (d < .3 ? VD : d < .6 ? '#B7860B' : VM) : AZ });
    return { f: [360, 164, g], n: s.q ? (d < .3 ? 'Pouco tempo: ainda se reconhecem e <b>voltam a ser um grupo só</b>.' : d < .6 ? 'Meio do caminho: são espécies <b>em formação</b>.' : 'Tempo demais. Agora são <b>duas espécies</b>, mesmo lado a lado.') : s.a ? 'Cada margem muda para o seu lado. Agora seque o rio e veja.' : 'Um rio corta a mata. Avance o tempo, em milhões de anos.' };
  });
};
BW.mosca = function (el) {
  cena(el, [{ id: 'd', r: 'distância', a: 0, b: 8, v: 0, fmt: v => v + ' sem.' }, { id: 'f', r: 'Na outra fruta, namoram', op: ['muito', 'pouco'], v: 0 }], s => {
    const X = d => 20 + d * 2.05, f = (x, m) => Math.exp(-(((x - m) / 13) ** 2) / 2), m1 = 50, m2 = 50 + s.d * 7; let o = 0, t = 0; for (let x = 0; x < 160; x++) { o += Math.min(f(x, m1), f(x, m2)); t += f(x, m1); } const p = 50 * o / t * (s.f ? .3 : 1); const cv = (m, c, a) => Pa('M' + [...Array(54).keys()].map(i => `${X(i * 3).toFixed(1)} ${(112 - 80 * f(i * 3, m)).toFixed(1)}`).join(' L') + ` L${X(159)} 112 L20 112z`, a, c, 2.6);
    let g = cv(m1, VM, 'rgba(228,87,79,.28)') + cv(m2, AZ, 'rgba(36,87,214,.24)') + Ln(16, 112, 350, 112, NV, 2) + T(X(m1) - (s.d < 4 ? 26 : 0), 22, 'maçã', { fs: 12, c: VM }) + T(X(m2) + (s.d < 4 ? 40 : 0), 22, 'espinheiro', { fs: 12, c: AZ }) + T(180, 130, 'verão → outono', { fs: 11, c: CZ }) + T(180, 156, `casais misturados: ${p < 1 ? 'menos de 1' : Math.round(p)} em cada 100`, { fs: 13 });
    return { f: [360, 164, g], n: p > 25 ? 'Um grupo só: os genes se misturam o tempo todo.' : p > 8 ? 'Ainda há mistura, mas cada fruta começa a ter a <b>sua</b> turma.' : 'Quase não se encontram. Na natureza são uns <b>6 em 100</b>: duas raças a caminho de ser duas espécies.' };
  });
};
BW.trigo = function (el) {
  const E = (x, y, k, c) => G(x, y, k, Ln(0, 34, 0, 0, '#8A7A2C', 2.4) + [0, 1, 2, 3].map(i => G(0, 2 - i * 9, 1, El(-5, 0, 3.6, 6, c, NV, 1) + El(5, 0, 3.6, 6, c, NV, 1))).join('') + El(0, -34, 3.6, 6.4, c, NV, 1) + [-8, 0, 8].map(a => Ln(a * .4, -36, a, -52, '#8A7A2C', 1.2)).join(''));
  const S = [[[['#E9C46A', 7, 2], ['#E4774F', 7, 2]], 'Duas gramas selvagens, com 14 cromossomos cada.', ['trigo selvagem', 'capim'], ''], [[['mix', 7, 1]], 'A cria leva 7 de cada. Sem pares, é <b>estéril</b>.', ['cria'], '7 + 7 = 14'], [[['mix', 7, 2]], 'Os cromossomos dobram por acidente: há pares de novo. É o avô do trigo do <b>macarrão</b>.', ['espécie nova'], '14 · 2 = 28'], [[['mix', 7, 2], ['#7FA8D9', 7, 2]], 'Milhares de anos depois, já nas roças, ela encontra um terceiro capim.', ['a de 28', 'outro capim'], ''], [[['tri', 7, 1]], 'De novo: 14 + 7, sem pares, estéril.', ['cria'], '14 + 7 = 21'], [[['tri', 7, 2]], 'E dobra outra vez. Nasce o trigo do <b>pão</b>: três gramas numa planta só.', ['trigo do pão'], '21 · 2 = 42']];
  cena(el, [{ id: 'p', r: 'passo', a: 1, b: 6, v: 1 }], s => {
    const [L, n, N, c] = S[s.p - 1]; let g = ''; L.forEach(([k, q, m], i) => { const x = L.length == 2 ? 92 + i * 176 : 180, cs = k == 'mix' ? ['#E9C46A', '#E4774F'] : k == 'tri' ? ['#E9C46A', '#E4774F', '#7FA8D9'] : [k]; g += E(x - 52, 72, [.8, .8, 1, 1, 1, 1.25][s.p - 1], cs[cs.length - 1] == '#7FA8D9' && k == 'tri' ? '#F0C05A' : cs[0]); cs.forEach((co, j) => { for (let a = 0; a < q; a++) for (let b = 0; b < m; b++) g += R(x - 18 + a * 11 + b * 4.6, 34 + j * 26, 3.6, 20, co, { r: 1.8, s: NV, w: .7 }); }); g += T(x, 134, N[i], { fs: 12.5 }) + (L.length == 2 ? T(x, 150, `${cs.length * q * m} cromossomos`, { fs: 11, c: CZ }) : ''); }); if (L.length == 2) g += T(180, 74, '×', { fs: 24, c: LJ }); else g += T(180, 152, c, { fs: 13, c: LJ });
    return { f: [360, 160, g], n };
  });
};
BW.potes = function (el) {
  // aptidão relativa pela lei de potência w = (1 + 0,00515 g)^0,0950 (ajuste publicado do experimento), com pequena variação entre frascos
  cena(el, [{ id: 'g', r: 'gerações', a: 0, b: 80, v: 0, fmt: v => v ? v + ' mil' : '0' }], s => {
    const n = s.g * 1000, w = (g, i) => (1 + .00515 * g) ** (.095 * (1 + (acaso(i * 7) - .5) * .16)); let g = ''; for (let i = 0; i < 12; i++) { const x = 24 + (i % 6) * 32, y = 40 + Math.floor(i / 6) * 62, ct = i == 8 && n >= 31000; g += G(x, y, .85, Pa('M-10.6 2 L-15 12 Q-17 18 -10 18 H10 Q17 18 15 12 L10.6 2z', ct ? '#E6B422' : '#FBF0C9', 'none') + Pa('M-6 -20 V-8 L-15 12 Q-17 18 -10 18 H10 Q17 18 15 12 L6 -8 V-20 M-9 -20 H9')) + (ct ? T(x, y + 32, 'citrato', { fs: 10, c: VM }) : ''); }
    const X = q => 222 + q * 1.58, Y = v => 138 - (v - 1) * 122; g += Ln(220, 140, 352, 140, CZ, 1.6) + Ln(220, 140, 220, 26, CZ, 1.6); for (let i = 0; i < 12; i++) g += Pt([...Array(Math.max(2, Math.ceil(s.g / 2) + 1)).keys()].map(j => { const q = Math.min(s.g, j * 2); return [X(q), Y(w(q * 1000, i))]; }), i == 8 ? VM : 'rgba(36,87,214,.45)', 1.8);
    g += T(286, 16, `${dec(w(n, .5), 2)} vez a avó`, { fs: 12.5 }) + T(286, 156, 'gerações', { fs: 10.5, c: CZ }); return { f: [360, 162, g], n: !s.g ? 'Doze frascos, a mesma bactéria. Avance: cada mil gerações levam uns cinco meses.' : n < 31000 ? 'Todas crescem mais depressa que as avós congeladas. O ganho é <b>rápido no começo</b> e depois mais lento.' : 'Um frasco, só um, aprendeu a comer <b>citrato</b> e ficou turvo. Os outros onze, não.' };
  });
};
BW.remedio = function (el) {
  // modelo simples, em milhões: com remédio, sensíveis caem 70% ao dia e resistentes, com ajuda do corpo, 15%; sem ele, crescem até 130
  cena(el, [{ id: 'q', r: 'O que fazer', op: ['nada', 'parar no 3º dia', 'tratar como indicado'], v: 1 }, { id: 'd', r: 'dia', a: 0, b: 14, v: 0 }], s => {
    const A = [[100, 1]], fim = [0, 3, 10][s.q]; for (let d = 0; d < 14; d++) { let [a, r] = A[d]; if (d < fim) { a *= .3; r *= .85; } else { a *= 1.5; r *= s.q ? 1.9 : 1.5; } if (a + r < .3) a = r = 0; const c = Math.min(1, 130 / Math.max(1, a + r)); A.push([a * c, r * c]); }
    const [a, r] = A[s.d], t = a + r; let g = R(4, 6, 170, 150, '#FDEBE6', { r: 10, s: NV, w: 1.4 }); const na = Math.min(40, Math.ceil(a / 3)), nr = r > .05 ? Math.min(40 - Math.min(na, 30), Math.ceil(r / 3)) : 0; for (let i = 0; i < na + nr; i++) { const k = (i * 17) % 42; g += Ba(24 + (k % 6) * 26 + acaso(i) * 6, 22 + Math.floor(k / 6) * 19 + acaso(i + 40) * 5, i < na ? '#8CCB9B' : VM, .95); }
    const X = d => 204 + d * 10.3, Y = v => 136 - v * .78; if (fim) g += R(X(0), 28, fim * 10.3, 108, 'rgba(36,87,214,.1)') + T(X(fim / 2), 24, 'remédio', { fs: 10, c: AZ }); g += Ln(202, 138, 352, 138, CZ, 1.6) + Ln(202, 138, 202, 26, CZ, 1.6) + Pt(A.slice(0, s.d + 1).map((q, i) => [X(i), Y(q[0])]), VD, 3) + Pt(A.slice(0, s.d + 1).map((q, i) => [X(i), Y(q[1])]), VM, 3) + C(X(s.d), Y(a), 4, VD) + C(X(s.d), Y(r), 4, VM) + T(276, 154, 'dias', { fs: 11, c: CZ });
    return { f: [360, 162, g], n: !s.d ? 'Verdes: sensíveis. Vermelhas: as raras <b>resistentes</b>. Avance os dias.' : !t ? '<b>Curado.</b> O remédio derrubou o grosso, e o corpo terminou o serviço.' : s.q == 1 && r > a && t > 40 ? 'Voltou, e agora quase todas são <b>resistentes</b>. Elas podem passar a outra pessoa.' : s.q == 1 && s.d >= 3 ? 'Sentiu-se melhor e parou. Sobraram algumas. Avance.' : s.q ? 'O remédio elimina as sensíveis primeiro.' : 'O corpo luta sozinho. Às vezes basta; às vezes, não.' };
  });
};
