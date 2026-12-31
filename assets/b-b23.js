/* B23 Bactérias: simulações */
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');
const PL = '#F4C7BE', CE = '#CFE0F7', IL = ' (Valores ilustrativos.)';
const bac = (x, y, a, b, f = '#CFEAD6', r = 0, w = 1.4) => `<g transform="rotate(${r} ${x} ${y})">${R(x - a, y - b, 2 * a, 2 * b, f, { r: b, s: NV, w })}</g>`;

BW.formas = function (el) {
  const O = ['coco', 'bacilo', 'espirilo', 'vibrião'], D = ['Redonda. Em cacho é <b>estafilococo</b>; em fila, estreptococo.', 'Bastão. A <i>E. coli</i> do intestino é assim.', 'Saca-rolha: gira e <b>avança</b> até em muco.', 'Vírgula. A mais famosa causa a <b>cólera</b>.'];
  cena(el, [{ id: 'q', r: 'Forma', op: O }, { id: 'g', r: 'Coloração de Gram', op: ['roxa', 'rosa'] }], s => {
    const f = s.g ? '#F2A7B8' : '#9B7FD1'; let g = ''; if (s.q == 0) for (const [x, y] of [[80, 40], [98, 34], [90, 54], [108, 52], [74, 60], [98, 72], [118, 70]]) g += C(x, y, 10, f, NV, 1.6); if (s.q == 1) g += bac(80, 40, 28, 9, f, -20, 1.8) + bac(130, 62, 28, 9, f, 25, 1.8) + bac(70, 80, 28, 9, f, 5, 1.8); if (s.q == 2) g += Pa('M36 50 q12 -26 24 0 t24 0 t24 0 t24 0 t24 0', 'none', NV, 13) + Pa('M36 50 q12 -26 24 0 t24 0 t24 0 t24 0 t24 0', 'none', f, 9.5); if (s.q == 3) for (const [x, y] of [[60, 34], [110, 60]]) g += Pa(`M${x} ${y} q22 -14 36 12`, 'none', NV, 15) + Pa(`M${x} ${y} q22 -14 36 12`, 'none', f, 11.5) + Pa(`M${x + 38} ${y + 17} q10 8 16 0 t16 4`, 'none', NV, 1.8);
    g += T(280, 42, O[s.q], { fs: 18, c: AZ }) + T(280, 68, s.g ? 'parede fina' : 'parede grossa', { fs: 12, c: CZ }) + T(280, 82, s.g ? '+ membrana externa' : '', { fs: 12, c: CZ }); return { f: [360, 104, g], n: D[s.q] + (s.q > 1 && !s.g ? ' Na vida real, esta forma quase sempre fica <b>rosa</b>.' : '') + ' A cor de Gram mostra o tipo de <b>parede</b> e ajuda a escolher o remédio.' };
  });
};
BW.cultura = function (el) {
  cena(el, [{ id: 'q', r: 'Meio', op: ['gelatina', 'ágar'] }, { id: 'c', r: 'temperatura', a: 15, b: 50, v: 37, u: ' °C' }], s => {
    const mole = !s.q && s.c > 27, cr = Math.exp(-(((s.c - 37) / 9) ** 2)), n = Math.round(14 * cr) + 1; let g = R(20, 22, 200, 70, '#F7FAFF', { r: 10, s: NV, w: 2.2 }) + Pa(mole ? 'M24 62 q24 -10 48 0 t48 0 t48 0 t48 0 V84 Q216 88 210 88 H30 Q24 88 24 84 Z' : 'M24 52 H216 V84 Q216 88 210 88 H30 Q24 88 24 84 Z', s.q ? '#F5DFA8' : '#F7E9C4', 'none', 0); for (let i = 0; i < n; i++) { const x = 40 + acaso(i) * 160; g += mole ? El(x, 66 + acaso(i + 9) * 16, 6, 2.4, '#8FBF9C', NV, .7) : El(x, 51, 6 + cr * 3, 4.5, '#8FBF9C', NV, 1); } g += T(290, 48, mole ? 'derreteu!' : 'firme', { fs: 18, c: mole ? VM : VD }) + T(290, 68, mole ? 'tudo misturado' : 'colônias separadas', { fs: 11, c: CZ });
    return { f: [360, 106, g], n: mole ? 'No calor de que os germes gostam, a gelatina vira sopa. E alguns ainda a <b>comem</b>.' : s.q ? 'O ágar só derrete perto de 85 °C. Aguenta os 37 °C, e quase nenhum germe o digere.' : 'Fria, a gelatina firma, mas os germes de gente crescem <b>devagar</b>.' };
  });
};
BW.esporo = function (el) {
  const D = ['Com comida e água, ela vive e se divide.', 'Faltou alimento: ela copia o DNA e o <b>embala</b>.', 'A casca engrossa. A célula em volta morre.', 'O esporo <b>espera</b>: seco, sem gastar nada, por anos.', 'Achou um corte fundo, sem ar? <b>Acorda</b> e volta a crescer.'];
  cena(el, [{ id: 'k', r: 'etapa', a: 0, b: 4, v: 0 }, { id: 'c', r: 'Ferver a 100 °C', op: ['não', 'sim'] }], s => {
    const esp = s.k == 2 || s.k == 3, mor = s.c && !esp; let g = ''; const cel = (x, f) => bac(x, 56, 44, 17, f, 0, 2.2); if (s.k < 2) g += cel(110, mor ? '#D9DEE8' : '#CFEAD6') + El(s.k ? 134 : 104, 56, s.k ? 10 : 20, 8, s.k ? '#FBE0B5' : 'none', s.k ? NV : AZ, 2.4); if (s.k == 2) g += Pa('M66 56 q0 -17 17 -17 h54 q17 0 17 17 q0 17 -17 17 h-54 q-17 0 -17 -17', 'none', '#9FB3D9', 2) + C(136, 56, 13, '#E9B45C', NV, 4); if (s.k == 3) g += C(110, 56, 14, '#E9B45C', NV, 5); if (s.k == 4) g += cel(80, mor ? '#D9DEE8' : '#CFEAD6') + bac(160, 56, 36, 15, mor ? '#D9DEE8' : '#CFEAD6', 0, 2);
    g += T(284, 50, mor ? 'morreu' : 'viva', { fs: 18, c: mor ? VM : VD }) + T(284, 70, esp && s.c ? 'o esporo resistiu' : esp ? 'como esporo' : '', { fs: 11.5, c: CZ }); return { f: [360, 104, g], n: D[s.k] + (esp && s.c ? ' Nem a fervura comum o mata: hospitais usam vapor a <b>121 °C</b>.' : '') };
  });
};
BW.oxigenio = function (el) {
  const O = ['precisa de ar', 'morre com ar', 'tanto faz'], D = ['Fica em cima, onde há oxigênio. A da <b>tuberculose</b> é assim, e gosta do pulmão.', 'Fica no fundo. É a do <b>tétano</b> e a do botulismo: por isso o corte fundo e a lata são perigosos.', 'Cresce em todo lugar, e mais em cima, onde respira. É a <i>E. coli</i>.'];
  cena(el, [{ id: 'q', r: 'Bactéria', op: O }], s => {
    let g = R(20, 14, 150, 118, 'none') + Pa('M70 8 V108 Q70 128 95 128 Q120 128 120 108 V8', '#FFF7E6', NV, 2.4); for (let i = 0; i < 46; i++) { const u = acaso(i + 2), y = s.q == 0 ? 20 + u * u * 22 : s.q == 1 ? 122 - u * u * 40 : 20 + (u ** 1.6) * 96; g += C(77 + acaso(i + 60) * 36, Math.min(y, 120), 2.6, VD, NV, .6); } g += T(58, 24, 'ar', { fs: 12, c: AZ, a: 'end' }) + T(58, 122, 'sem ar', { fs: 12, c: CZ, a: 'end' }) + T(250, 72, O[s.q], { fs: 16, c: AZ }); return { f: [360, 138, g], n: D[s.q] };
  });
};
BW.conjuga = function (el) {
  cena(el, [{ id: 'm', r: 'minutos', a: 0, b: 100, st: 5, v: 20 }], s => {
    const p = lim(s.m / 100, 0, 1), arc = (x, f, c) => { let P = []; for (let i = 0; i <= 40; i++) { const a = -1.57 + i / 40 * 6.283 * f; P.push([x + 24 * Math.cos(a), 60 + 14 * Math.sin(a)]); } return Pt(P, c, 4); }; let g = bac(86, 60, 60, 26, '#FBE0DC', 0, 2.2) + bac(274, 60, 60, 26, '#DDE7FA', 0, 2.2) + R(146, 55, 68, 10, '#F5EBDC', { s: NV, w: 1.8 }) + arc(78, 1, VM) + arc(282, 1, AZ) + (p > 0 ? arc(262, p * .98, VM) + Ln(146, 60, 214, 60, VM, 3) : '');
    g += T(86, 104, 'doadora', { fs: 12, c: VM }) + T(274, 104, 'receptora', { fs: 12, c: AZ }); return { f: [360, 114, g], n: p == 0 ? 'Uma pontezinha une as duas.' : p < 1 ? `Já passaram uns <b>${Math.round(p * 100)}%</b> do DNA. Na natureza, a ponte costuma se romper antes.` : 'Em cerca de 100 minutos passaria o DNA inteiro. Um anel pequeno, o plasmídeo, vai em <b>poucos</b> minutos.' };
  });
};
BW.modos = function (el) {
  const O = ['pega do chão', 'vem de carona', 'pela ponte'], N = ['transformação', 'transdução', 'conjugação'], D = ['A bactéria engole DNA de uma <b>morta</b>.', 'Um <b>vírus</b> leva, por engano, um gene de uma para outra.', 'Contato direto, de uma <b>viva</b> para outra.'];
  cena(el, [{ id: 'q', r: 'Como o gene chega', op: O }], s => {
    let g = bac(270, 60, 58, 26, '#DDE7FA', 0, 2.2) + El(280, 60, 22, 12, 'none', AZ, 3); const gn = (x, y) => Pa(`M${x} ${y} q6 -8 12 0 t12 0`, 'none', VM, 4); if (s.q == 0) g += Pa('M30 50 q10 -16 30 -14 M80 34 q26 2 30 22 M110 72 q-10 16 -32 16 M54 88 q-20 -4 -26 -18', 'none', '#9FB3D9', 3) + gn(60, 62) + gn(140, 60) + Ln(172, 60, 202, 60, LJ, 3); if (s.q == 1) g += bac(66, 60, 46, 22, '#EEF2FA', 0, 1.8) + Pa('M150 36 l14 8 v14 l-14 8 l-14 -8 v-14 Z', '#C9B6EA', NV, 2) + gn(139, 52) + Ln(172, 52, 204, 56, LJ, 3); if (s.q == 2) g += bac(76, 60, 58, 26, '#FBE0DC', 0, 2.2) + R(134, 55, 78, 10, '#F5EBDC', { s: NV, w: 1.8 }) + gn(162, 60) + gn(66, 60);
    g += T(180, 110, N[s.q], { fs: 16, c: AZ }); return { f: [360, 118, g], n: D[s.q] + ' Assim a <b>resistência</b> a remédio se espalha entre espécies.' };
  });
};
BW.leite = function (el) {
  cena(el, [{ id: 'c', r: 'temperatura', a: 40, b: 100, st: 1, v: 60, u: ' °C' }, { id: 't', r: 'Tempo', op: ['15 segundos', '30 minutos'] }], s => {
    const seg = s.t ? 1800 : 15, D = 12 / 10 ** ((s.c - 65) / 6), red = lim(seg / D, 0, 12), n = Math.round(60 * 10 ** -(red / 3)), ok = red >= 5; let g = Pa('M66 14 H114 L120 34 V104 Q120 112 112 112 H68 Q60 112 60 104 V34 Z', '#FFFDF6', NV, 2.4); for (let i = 0; i < n; i++) g += bac(70 + acaso(i) * 40, 42 + acaso(i + 70) * 62, 4, 2, VM, acaso(i + 9) * 180, .6); g += T(240, 48, ok ? 'seguro' : 'ainda há risco', { fs: 18, c: ok ? VD : VM }) + T(240, 70, s.c >= 98 ? 'fervido' : ok ? 'pasteurizado' : 'cru ou mal aquecido', { fs: 12, c: CZ });
    return { f: [360, 122, g], n: 'Dois jeitos usados: 63 °C por 30 minutos, ou 72 °C por 15 segundos. Mais <b>quente</b>, menos <b>tempo</b>.' + IL };
  });
};
BW.geladeira = function (el) {
  cena(el, [{ id: 'c', r: 'temperatura', a: 0, b: 45, v: 25, u: ' °C' }, { id: 'h', r: 'horas', a: 0, b: 12, v: 6 }], s => {
    const g0 = s.c < 5 ? 20 : 20 + (37 - Math.min(s.c, 37)) ** 1.55 * 1.4, n = 2 ** (s.h * 60 / (s.c < 5 ? 1400 : g0)), l = Math.log10(100 * n), P = lim(l / 12, 0, 1); let g = R(20, 14, 110, 84, '#FFFDF6', { r: 12, s: NV, w: 2 }); for (let i = 0; i < Math.round(P * 90); i++) g += C(28 + acaso(i) * 94, 22 + acaso(i + 99) * 68, 2.4, VM); g += T(250, 44, '100 bactérias viraram', { fs: 11.5, c: CZ }) + T(250, 70, 100 * n < 1e6 ? fmt(Math.round(100 * n)) : 100 * n < 1e9 ? `${dec(100 * n / 1e6, 0)} milhões` : `${dec(n / 1e7, 0)} bilhões`, { fs: 18, c: P > .5 ? VM : VD });
    return { f: [360, 112, g], n: (s.c < 5 ? 'O frio não mata: só <b>freia</b>.' : s.c > 20 ? 'Entre 5 e 60 °C é a <b>zona de perigo</b>. Duas horas fora da geladeira já é muito.' : 'Mais devagar, mas crescem.') + IL };
  });
};
BW.cozinha = function (el) {
  cena(el, [{ id: 'm', r: 'Lavar as mãos', op: ['não', 'sim'] }, { id: 'f', r: 'Prato', op: ['quente', 'sobremesa fria'], v: 1 }], s => {
    const n = Math.round(20 * (s.m ? .06 : .6) * (s.f ? 1 : .1)); let g = C(40, 36, 14, PL, NV, 2) + Pa('M26 28 q0 -16 14 -16 q14 0 14 16 Z', '#fff', NV, 1.8) + Pa('M14 96 Q14 56 40 56 Q66 56 66 96 Z', '#EEF2FA', NV, 2) + Ln(76, 70, 106, 70, LJ, 3) + El(136, 78, 22, 8, '#fff', NV, 1.8) + (s.f ? C(136, 66, 11, '#F9C9A8', NV, 1.6) : Pa('M120 72 q16 -14 32 0 Z', '#C98B4A', NV, 1.6) + Pa('M130 56 q-4 -7 0 -13 M142 56 q-4 -7 0 -13', 'none', CZ, 2)); for (let i = 0; i < 20; i++) { const x = 194 + (i % 5) * 20, y = 22 + Math.floor(i / 5) * 24, k = i < n; g += C(x, y, 5.6, k ? VM : '#CFEAD6', NV, 1.1) + Pa(`M${x - 7} ${y + 14} q7 -12 14 0 Z`, k ? VM : '#CFEAD6', NV, 1.1); }
    g += T(324, 52, n, { fs: 26, c: n > 2 ? VM : VD }) + T(324, 68, 'doentes', { fs: 11, c: CZ }); return { f: [360, 114, g], n: (n > 5 ? 'Mãos sujas e prato que <b>não vai ao fogo</b>: caminho livre.' : n ? 'Um cuidado só já ajuda muito.' : 'Mãos limpas e fogo: quase ninguém adoece.') + IL };
  });
};
BW.portador = function (el) {
  cena(el, [{ id: 'q', r: 'Pessoa', op: ['adoeceu e sarou', 'portadora'] }, { id: 's', r: 'semanas', a: 0, b: 20, v: 4 }], s => {
    const f = m => s.q ? .55 * (1 - Math.exp(-m / 2)) : Math.exp(-(((m - 3.5) / 2.2) ** 2)), sy = m => s.q ? 0 : Math.exp(-(((m - 4) / 1.8) ** 2)), X = m => 36 + m * 10, Y = v => 100 - v * 80, A = [], B = []; for (let m = 0; m <= 20; m += .25) { A.push([X(m), Y(f(m))]); B.push([X(m), Y(sy(m))]); } let g = Ln(36, 10, 36, 100, NV, 2) + Ln(36, 100, 240, 100, NV, 2) + Pt(A, VM, 3.2) + Pt(B, AZ, 3.2) + C(X(s.s), Y(f(s.s)), 6, VM, NV, 1.4) + T(138, 115, 'semanas', { fs: 10, c: CZ }) + T(298, 40, 'bactérias', { fs: 12, c: VM }) + T(298, 58, 'febre', { fs: 12, c: AZ }) + T(298, 88, f(s.s) > .08 ? 'transmite' : 'não transmite', { fs: 13.5, c: f(s.s) > .08 ? VM : VD });
    return { f: [360, 120, g], n: (s.q ? 'Sem febre nenhuma, e soltando bactérias por <b>anos</b>. Ela não tem como saber sem um exame.' : 'As bactérias sobem, vem a febre, e a defesa limpa tudo.') + IL };
  });
};
BW.halo = function (el) {
  const O = ['comum', 'resistente'], N = ['A', 'B', 'C', 'D'], Z = [[24, 17, 9, 20], [0, 17, 0, 6]];
  cena(el, [{ id: 'q', r: 'Bactéria do paciente', op: O }, { id: 'd', r: 'Escolha o antibiótico', op: N }], s => {
    const P = [[81, 43], [129, 43], [81, 87], [129, 87]]; let g = C(105, 65, 60, '#D9C79B', NV, 2.4); P.forEach(([x, y], i) => { g += C(x, y, 7 + Z[s.q][i] * .68, '#FFFDF6') + C(x, y, 6.5, '#fff', s.d == i ? LJ : NV, s.d == i ? 3 : 1.4) + T(x, y + 4, N[i], { fs: 9.5 }); }); const z = Z[s.q][s.d], ok = z >= 15; g += T(270, 58, ok ? 'funciona' : z ? 'fraco' : 'não faz nada', { fs: 18, c: ok ? VD : VM }) + T(270, 78, `halo de ${z} mm`, { fs: 12, c: CZ });
    return { f: [360, 132, g], n: 'Em volta do papelzinho, o claro mostra até onde o remédio <b>matou</b>. Este exame evita o tiro no escuro.' + IL };
  });
};
BW.dose = function (el) {
  cena(el, [{ id: 'q', r: 'Tratamento', op: ['completo', 'parou no meio', 'nenhum'] }, { id: 'd', r: 'dias', a: 0, b: 14, v: 3 }], s => {
    const cm = (d, q) => { let a = 60, r = 4; for (let i = 0; i < d; i++) { const t = q == 0 ? i < 10 : q == 1 ? i < 4 : 0; a = t ? a * .35 : Math.min(64 - r, a * 1.7); r = t ? r * .72 : Math.min(64, r * 1.6); if (a < .5) a = 0; if (r < .45) r = 0; a = Math.max(0, Math.min(a, 64 - r)); } return [a, r]; }, [a, r] = cm(s.d, s.q), A = Math.round(a), Z = Math.round(r); let g = R(12, 8, 214, 98, '#FFF3E4', { r: 14, s: NV, w: 2 }); for (let i = 0; i < 64; i++) { const x = 24 + (i % 16) * 12.6, y = 22 + Math.floor(i / 16) * 23; if (i < Z) g += bac(x, y, 5.5, 3.4, VM, 40, .8); else if (i < Z + A) g += bac(x, y, 5.5, 3.4, '#8FCFA0', 40, .8); } g += T(292, 42, `${A} comuns`, { fs: 14, c: VD }) + T(292, 66, `${Z} resistentes`, { fs: 14, c: VM });
    return { f: [360, 114, g], n: (s.q == 0 ? 'Até o fim, a defesa do corpo ajuda a limpar as últimas.' : s.q == 1 ? 'Melhorou e parou? As que sobraram eram as mais <b>fortes</b>, e agora têm espaço.' : 'Sem remédio nem defesa forte, elas tomam conta.') + IL };
  });
};
BW.quorum = function (el) {
  cena(el, [{ id: 'n', r: 'bactérias na gota', a: 1, b: 60, v: 6 }], s => {
    const on = s.n >= 35; let g = R(16, 8, 200, 100, on ? '#0F3B66' : '#0E2354', { r: 14, s: NV, w: 2 }); for (let i = 0; i < s.n * 2; i++) g += C(26 + acaso(i + 200) * 180, 18 + acaso(i + 400) * 80, 1.5, '#F5B700'); for (let i = 0; i < s.n; i++) { const x = 30 + acaso(i) * 172, y = 20 + acaso(i + 70) * 76; if (on) g += El(x, y, 11, 8, '#5FE3FF55'); g += bac(x, y, 6, 3, on ? '#7DEBFF' : '#7A8BB0', acaso(i + 31) * 180, .6); } g += T(290, 46, on ? 'luz!' : 'escuro', { fs: 22, c: on ? AZ : CZ }) + T(290, 68, `recado: ${s.n * 2}`, { fs: 12, c: LJ });
    return { f: [360, 116, g], n: on ? 'Recado bastante: <b>todas</b> acendem juntas.' : 'Cada uma solta um recado (amarelo). Poucas? Ninguém gasta energia à toa.' };
  });
};
BW.biofilme = function (el) {
  cena(el, [{ id: 'd', r: 'dias sem escovar', a: 0, b: 5, v: 2 }, { id: 'q', r: 'Fazer', op: ['nada', 'só enxaguar', 'escovar'] }], s => {
    const v = [1, .85, .1][s.q] * s.d / 5; let g = Pa('M40 112 V58 Q40 24 74 28 Q90 34 106 28 Q140 24 140 58 V112 Z', '#FFFDF6', NV, 2.4); for (let i = 0; i < Math.round(v * 110); i++) { const a = acaso(i), b = acaso(i + 150); g += bac(46 + a * 88, 104 - b * b * 40 * (.4 + v), 4, 2.4, ['#8FBF9C', '#D9B45C', '#C98BA8'][i % 3], a * 180, .5); } g += T(258, 44, 'placa no dente', { fs: 12, c: CZ }) + barra(186, 52, 144, 14, v, v > .4 ? VM : VD) + T(258, 92, v > .6 ? 'cárie à vista' : v > .15 ? 'já gruda' : 'limpo', { fs: 15, c: v > .4 ? VM : VD });
    return { f: [360, 120, g], n: (s.q == 1 ? 'Enxaguar quase não tira: elas estão <b>coladas</b> numa gosma.' : s.q == 2 ? 'A escova e o fio <b>rasgam</b> a gosma.' : 'Juntas, as bactérias constroem uma cidade grudada: o <b>biofilme</b>.') + IL };
  });
};
BW.garrafa = function (el) {
  cena(el, [{ id: 's', r: 'semanas', a: 0, b: 6, v: 0 }, { id: 'q', r: 'Enzima', op: ['da natureza', 'melhorada'] }], s => {
    const v = lim(1 - s.s / (s.q ? 1.2 : 6), 0, 1); let g = `<g opacity="${(.15 + v * .85).toFixed(2)}">` + R(74, 8, 20, 10, AZ, { r: 2, s: NV, w: 1.6 }) + Pa('M76 18 V28 Q58 36 58 52 V104 Q58 112 66 112 H102 Q110 112 110 104 V52 Q110 36 92 28 V18 Z', '#DCEBFB', NV, 2.2) + '</g>'; for (let i = 0; i < Math.round((1 - v) * 30); i++) g += C(60 + acaso(i) * 48, 34 + acaso(i + 44) * 74, 5, '#fff'); for (let i = 0; i < 9; i++) g += bac(58 + acaso(i + 6) * 54, 42 + acaso(i + 90) * 64, 5, 2.6, '#8FBF9C', acaso(i) * 180, .7); g += T(236, 50, `${dec(v * 100, 0)}%`, { fs: 24, c: AZ }) + T(236, 68, 'do filme de plástico', { fs: 11, c: CZ });
    return { f: [360, 122, g], n: (s.q ? 'Cientistas mudam a enzima para trabalhar mais depressa e no calor.' : 'Um filme <b>fino</b> some em umas 6 semanas. Uma garrafa grossa demora muito mais.') + IL };
  });
};
