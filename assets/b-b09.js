// B09 · DNA e Síntese de Proteínas: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');
const BC = { A: '#8CCB9B', T: '#F4A6A0', U: '#F7C948', C: '#9CC6F0', G: '#D9C2F0' };
const Le = (x, y, c, w = 20, s = NV) => R(x, y, w, w, BC[c] || '#EEF1F7', { s, r: 3, w: s == NV ? 1 : 2.4 }) + T(x + w / 2, y + w / 2 + w * .22, c, { fs: w * .6 });
const Fi = (x, y, t, w = 20) => [...t].map((c, i) => Le(x + i * w, y, c, w)).join('');
const PR = { A: 'U', T: 'A', C: 'G', G: 'C' }, PU = { A: 'U', U: 'A', C: 'G', G: 'C' };
const LT = 'UCAG', CD = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
const NM = { F: 'Fen', L: 'Leu', S: 'Ser', Y: 'Tir', '*': 'FIM', C: 'Cis', W: 'Trp', P: 'Pro', H: 'His', Q: 'Gln', R: 'Arg', I: 'Ile', M: 'Met', T: 'Tre', N: 'Asn', K: 'Lis', V: 'Val', A: 'Ala', D: 'Asp', E: 'Glu', G: 'Gli' };
const aa = t => NM[CD[LT.indexOf(t[0]) * 16 + LT.indexOf(t[1]) * 4 + LT.indexOf(t[2])]];
const HU = ['#FFE1BD', '#D8EDDD', '#DDEBFA', '#F6D9D6', '#EADFF7', '#FFF3B8', '#E3E7EF'];
const Am = (x, y, n, r = 14) => C(x, y, r, n == 'FIM' ? '#E9ECF3' : HU[(n.charCodeAt(0) * 3 + n.charCodeAt(1) + n.charCodeAt(2)) % 7], n == 'FIM' ? VM : LJ, 1.6) + T(x, y + 3.6, n, { fs: 9.4, c: n == 'FIM' ? VM : NV });

BW.griffith = function (el) {
  const N = ['lisa viva', 'rugosa viva', 'lisa morta', 'rugosa viva + lisa morta'];
  cena(el, [{ id: 'q', r: 'Na seringa', op: N }, { id: 'h', r: 'dias', a: 0, b: 4, v: 0 }], s => {
    const mata = s.q == 0 || s.q == 3, x = mata && s.h >= 2, n = s.h == 0 ? 0 : mata ? [0, 5, 18, 26, 32][s.h] : 0; const bac = (px, py, l, m) => (l ? El(px, py, 9, 6.5, '#FDEBC8', m ? '#C9CED9' : LJ, 1.2) : '') + C(px - 2.5, py, 3, m ? '#C9CED9' : NV) + C(px + 2.5, py, 3, m ? '#C9CED9' : NV);
    let g = T(54, 16, 'injetado', { fs: 11, c: CZ }) + R(10, 24, 88, 92, '#F8FAFE', { s: '#C9CED9', r: 10 }); for (let i = 0; i < 9; i++) { const l = s.q == 0 || s.q == 2 || (s.q == 3 && i % 2), m = s.q == 2 || (s.q == 3 && i % 2); g += bac(28 + (i % 3) * 26, 44 + Math.floor(i / 3) * 26, l, m); } g += seta(102, 70, 128, 70) + G(178, 74, 1.35, El(0, 0, 22, 11, '#C9CED9', NV, 1.4) + C(20, -5, 8, '#C9CED9', NV, 1.4) + C(16, -13, 4, '#F6CBDB', NV, 1) + (x ? T(22, -3, 'x', { fs: 9 }) : C(23, -6, 1.6, NV)) + Pa('M-22 2 q-14 2 -12 -10', 'none', NV, 1.6), x ? 180 : 0) + T(178, 122, x ? 'morreu' : 'vivo', { fs: 14, c: x ? VM : VD }) + T(294, 16, 'no sangue', { fs: 11, c: CZ }) + R(240, 24, 108, 92, '#FFF4F3', { s: '#E9B8B3', r: 10 }); for (let i = 0; i < n; i++) g += bac(254 + acaso(i) * 80, 36 + acaso(i + 40) * 68, 1, 0);
    return { f: [360, 130, g], n: s.h == 0 ? 'Injete e avance os dias.' : [ 'A forma com capa escapa da defesa e <b>mata</b>.', 'Sem capa, a defesa limpa tudo.', 'Mortas pelo calor, sozinhas, não fazem nada.', '<b>Surpresa:</b> há lisas vivas no sangue! Algo das mortas transformou as rugosas.'][s.q] };
  });
};
BW.avery = function (el) {
  const N = ['nenhuma', 'corta proteína', 'corta RNA', 'corta gordura', 'corta DNA'];
  cena(el, [{ id: 'q', r: 'Tesoura (enzima)', op: N }, { id: 'e', r: 'Extrato das lisas', op: ['sem', 'com'], v: 1 }], s => {
    const ok = s.e && s.q != 4; let g = T(66, 16, 'extrato', { fs: 11, c: CZ }) + R(42, 24, 48, 88, '#F3F9FF', { s: NV, r: 12, w: 2 }); if (s.e) [['proteína', VM, 1], ['RNA', AM, 2], ['gordura', MR, 3], ['DNA', AZ, 4]].forEach((m, i) => { const y = 42 + i * 19, c = s.q == m[2]; g += c ? [0, 1, 2, 3].map(k => C(52 + k * 9, y, 1.8, m[1])).join('') : Pa(`M50 ${y} q5 -8 10 0 t10 0 t10 0`, 'none', m[1], 3); g += T(98, y + 4, m[0], { fs: 9.5, c: c ? CZ : NV, a: 'start' }); }); g += seta(150, 68, 186, 68) + C(262, 68, 56, '#FFF6EE', NV, 2); for (let i = 0; i < 26; i++) { const a = i * 2.399, r = 47 * Math.sqrt((i + .5) / 26), l = ok && [2, 7, 11, 16, 20, 23].includes(i); g += C(262 + r * Math.cos(a), 68 + r * Math.sin(a), l ? 6.5 : 3.6, l ? LJ : '#8FA3B8', l ? NV : 'none', 1); }
    return { f: [360, 134, g], n: !s.e ? 'Sem extrato, só colônias <b>rugosas</b> (cinza). É o controle.' : ok ? (s.q ? 'Ainda surgem colônias <b>lisas</b> (laranja): não era essa molécula.' : 'Surgem colônias <b>lisas</b> (laranja). Agora elimine suspeitos.') : '<b>Parou!</b> Sem DNA inteiro, ninguém se transforma. O culpado é ele.' };
  });
};
BW.centrifuga = function (el) {
  cena(el, [{ id: 'q', r: 'Hipótese', op: ['cada DNA guarda uma fita velha', 'o DNA velho fica inteiro'] }, { id: 'n', r: 'divisões', a: 0, b: 5, v: 0 }], s => {
    const t = 2 ** s.n, B = s.q ? [1, 0, t - 1] : s.n == 0 ? [1, 0, 0] : [0, 2, t - 2]; const X = [44, 116, 188], L = ['pesado', 'médio', 'leve'], K = [[NV, NV], [NV, LJ], [LJ, LJ]]; let g = R(258, 10, 52, 116, '#F3F9FF', { s: NV, r: 16, w: 2 }); B.forEach((v, i) => { const y = [104, 72, 40][i]; if (v) g += R(261, y - 7, 46, 14, '#46536F', { r: 2 }).replace('/>', ` opacity="${(.25 + .75 * v / t).toFixed(2)}"/>`); g += T(318, y + 4, L[i], { fs: 10.5, c: v ? NV : '#B8BFCC', a: 'start' }); g += Ln(X[i] - 5, 26, X[i] - 5, 78, K[i][0], 5) + Ln(X[i] + 5, 26, X[i] + 5, 78, K[i][1], 5) + T(X[i], 100, v, { fs: 19, c: v ? NV : '#B8BFCC' }) + T(X[i], 118, L[i], { fs: 10.5, c: CZ }); });
    return { f: [360, 134, g], n: s.n == 0 ? 'Todo o DNA começa pesado. Passe para o meio leve.' : s.q ? 'Esta hipótese prevê uma faixa <b>pesada</b> para sempre e nenhuma no meio. <b>Não foi o que se viu.</b>' : s.n == 1 ? '<b>Uma faixa só, no meio.</b> Foi o que Meselson e Stahl viram!' : 'As 2 fitas velhas continuam lá; os leves se multiplicam. <b>Bate com a prova.</b>' };
  });
};
BW.forquilha = function (el) {
  const S = 'ATGCCTGAACGT', C2 = { A: 'T', T: 'A', C: 'G', G: 'C' };
  cena(el, [{ id: 'k', r: 'helicase', a: 0, b: 12, v: 0 }, { id: 'l', r: 'Ligase', op: ['sem', 'com'] }], s => {
    let g = ''; for (let i = 0; i < 12; i++) { const o = i < s.k, x = 20 + i * 24; g += Le(x, o ? 14 : 54, S[i], 21) + Le(x, o ? 118 : 78, C2[S[i]], 21); if (o) { g += Le(x, 37, C2[S[i]], 21, LJ); if (i < Math.floor(s.k / 4) * 4) g += Le(x, 95, S[i], 21, AZ); } } if (s.k < 12) g += Pa(`M${17 + s.k * 24} 77 l-12 -15 v30 z`, AM, NV, 1.4); if (!s.l) for (let j = 4; j < Math.floor(s.k / 4) * 4; j += 4) g += Ln(18.5 + j * 24, 90, 18.5 + j * 24, 122, VM, 3); g += T(312, 52, 'corrida', { fs: 10.5, c: LJ, a: 'start' }) + T(312, 110, 'pedaços', { fs: 10.5, c: AZ, a: 'start' });
    return { f: [360, 146, g], n: s.k == 0 ? 'Avance a helicase para abrir a escada.' : s.k < 4 ? 'Em cima, a cópia segue atrás da helicase. Embaixo, falta espaço para um pedaço.' : s.l ? (s.k == 12 ? '<b>Duas escadas iguais</b>, cada uma com uma fita velha.' : 'A ligase <b>cola</b> os pedaços de Okazaki.') : 'Embaixo a cópia sai em <b>pedaços</b>, com falhas entre eles. Ponha a ligase.' };
  });
};
BW.bolor = function (el) {
  cena(el, [{ id: 'm', r: 'Bolor', op: ['normal', 'nº 299', 'outro mutante'] }, { id: 'c', r: 'Meio pobre', op: ['puro', '+ vitamina B6', '+ vitamina B1', 'completo'] }], s => {
    const ok = s.m == 0 || s.c == 3 || (s.m == 1 && s.c == 1) || (s.m == 2 && s.c == 2); let g = Pa('M112 20 V112 a28 26 0 0 0 56 0 V20', '#F3F9FF', NV, 2.4) + `<path d="M114 92 V112 a26 24 0 0 0 52 0 V92z" fill="${['#EFE3C8', '#F7D9A8', '#F6C9BD', '#D9B98A'][s.c]}"/>`; if (ok) for (let i = 0; i < 46; i++) { const x = 118 + acaso(i) * 44; g += Pa(`M${x.toFixed(1)} 92 q${(acaso(i + 9) * 16 - 8).toFixed(1)} -${(14 + acaso(i + 3) * 16).toFixed(1)} ${(acaso(i + 5) * 12 - 6).toFixed(1)} -${(24 + acaso(i + 7) * 30).toFixed(1)}`, 'none', i % 3 ? '#F2A65A' : '#E8863A', 1.8); } else g += C(134, 90, 2.5, '#E8863A') + C(146, 90, 2.5, '#E8863A'); g += T(270, 66, ok ? 'cresceu' : 'parou', { fs: 20, c: ok ? VD : VM }) + T(270, 88, s.m == 0 ? 'fabrica tudo' : s.m == 1 ? 'não faz B6' : s.c == 2 || s.c == 3 ? 'não faz B1' : 'o que falta?', { fs: 11, c: CZ });
    return { f: [360, 146, g], n: s.m == 0 ? 'O bolor normal vive no meio pobre: <b>fabrica</b> as vitaminas de que precisa.' : ok ? (s.c == 3 ? 'No completo, tudo cresce. Para achar o defeito, teste <b>uma coisa por vez</b>.' : `<b>Achou!</b> O gene quebrado é o de um passo da vitamina ${s.m == 1 ? 'B6' : 'B1'}.`) : 'Não cresce. Falta alguma peça que ele não faz mais.' };
  });
};
BW.esteira = function (el) {
  const P = ['peça 1', 'peça 2', 'peça 3', 'vitamina'];
  cena(el, [{ id: 'g', r: 'Gene quebrado', op: ['nenhum', 'A', 'B', 'C'] }, { id: 'p', r: 'Peça dada', op: ['nenhuma', '2', '3', 'vitamina'] }], s => {
    const q = [6, 0, 0, 0]; if (s.g == 0) q.splice(0, 4, 1, 1, 1, 6); else { q[0] = 1; for (let i = 1; i < s.g; i++) q[i] = 1; q[s.g - 1] = 6; if (s.p >= s.g) { for (let i = s.p; i < 3; i++) q[i] = 1; q[3] = 6; } } let g = ''; P.forEach((p, i) => { const x = 12 + i * 88; for (let k = 0; k < q[i]; k++) g += R(x + 14, 84 - k * 11, 40, 9, i == 3 ? '#8CCB9B' : ['#C9D8F2', '#F7D9A8', '#EADFF7'][i], { s: NV, r: 2 }); g += R(x, 96, 68, 5, NV, { r: 2 }) + T(x + 34, 117, p, { fs: 11, c: i == s.p && s.p ? LJ : NV }) + (i && s.p == i ? T(x + 34, 132, 'você deu', { fs: 9.5, c: LJ }) : ''); if (i < 3) { const b = s.g == i + 1; g += T(x + 78, 60, 'ABC'[i], { fs: 14, c: b ? VM : VD }) + (b ? Pa(`M${x + 72} 70 l12 12 m0 -12 l-12 12`, 'none', VM, 2.6) : seta(x + 70, 77, x + 87, 77, VD)); } });
    const viv = q[3] == 6; return { f: [360, 138, g], n: s.g == 0 ? 'Tudo funciona. Quebre um gene.' : viv ? '<b>Cresce!</b> A peça dada fica <b>depois</b> do defeito.' : s.p ? 'Não resolveu: essa peça fica <b>antes</b> do defeito.' : `A ${P[s.g - 1]} se <b>acumula</b>, e falta vitamina. Dê uma peça.` };
  });
};
BW.transcreve = function (el) {
  const M = ['TACGGACTTACT', 'TACCGATTTATC', 'TACAAACCGATT'];
  cena(el, [{ id: 'm', r: 'Molde', op: ['1', '2', '3'] }, { id: 'k', r: 'letras', a: 0, b: 12, v: 0 }], s => {
    const d = M[s.m], r = [...d].map(c => PR[c]).join(''); let g = T(10, 34, '3’', { fs: 11, c: CZ }) + Fi(24, 20, d, 25) + T(334, 34, '5’', { fs: 11, c: CZ }) + T(10, 76, '5’', { fs: 11, c: CZ }) + Fi(24, 62, r.slice(0, s.k), 25); for (let i = 0; i < s.k; i++) g += Ln(36 + i * 25, 46, 36 + i * 25, 61, CZ, 1.4); if (s.k > 0 && s.k < 12) g += El(24 + s.k * 25, 54, 20, 44, 'none', LJ, 2.6); g += T(180, 112, s.k == 12 ? 'RNA: ' + r.match(/.../g).join(' ') : 'DNA em cima, RNA embaixo', { fs: 12.5, c: s.k == 12 ? VD : CZ });
    return { f: [360, 124, g], n: s.k == 0 ? 'Avance e tente prever a próxima letra.' : s.k == 12 ? '<b>Mensagem pronta.</b> Começa com AUG e acaba num códon de parada.' : `Próxima do molde: <b>${d[s.k]}</b>. O par no RNA é <b>${PR[d[s.k]]}</b>${d[s.k] == 'A' ? ', e não T' : ''}.` };
  });
};
BW.recorte = function (el) {
  const E = [['1', 120, '#8CCB9B'], ['2', 90, '#F7D9A8'], ['3', 150, '#9CC6F0'], ['4', 60, '#D9C2F0']];
  cena(el, [{ id: 'x', r: 'Éxon 2', op: ['sai', 'fica'], v: 1 }, { id: 'y', r: 'Éxon 3', op: ['sai', 'fica'], v: 1 }], s => {
    const F = E.filter((e, i) => i == 0 || i == 3 || (i == 1 ? s.x : s.y)), W = [44, 34, 54, 26], n = F.reduce((q, e) => q + e[1], 0); let g = T(12, 16, 'RNA inicial', { fs: 11, c: CZ, a: 'start' }), x = 12, X = []; E.forEach((e, i) => { X.push(x); g += R(x, 24, W[i], 22, F.includes(e) ? e[2] : '#EEF1F7', { s: NV, r: 3 }) + T(x + W[i] / 2, 39, e[0], { fs: 12, c: F.includes(e) ? NV : '#B8BFCC' }); x += W[i]; if (i < 3) { g += Ln(x, 35, x + 50, 35, CZ, 3); x += 50; } }); g += T(12, 78, 'RNA pronto', { fs: 11, c: CZ, a: 'start' }); x = 12; F.forEach(e => { const w = W[E.indexOf(e)]; g += R(x, 86, w, 22, e[2], { s: NV, r: 3 }) + T(x + w / 2, 101, e[0], { fs: 12 }); x += w; }); g += T(278, 88, `${n} letras`, { fs: 14 }) + T(278, 106, `${n / 3} aminoácidos`, { fs: 12, c: VD });
    return { f: [360, 120, g], n: F.length == 4 ? 'Todos os éxons: a proteína mais longa. Tire algum.' : F.length == 2 ? 'Só as pontas: proteína curta, talvez com <b>outra função</b>.' : '<b>Mesmo gene, outra proteína.</b> Com 2 éxons opcionais, já há 4 versões.' };
  });
};
BW.repete = function (el) {
  const U = ['UC', 'AAG', 'UAUC'];
  cena(el, [{ id: 'q', r: 'Frase', op: U }, { id: 'k', r: 'começa na letra', a: 1, b: 3, v: 1 }], s => {
    const t = U[s.q].repeat(12).slice(0, 15), i0 = s.k - 1, r = t.slice(i0, i0 + 12).match(/.../g), A = r.map(aa); let g = Fi(12, 14, t, 22); r.forEach((c, i) => { const x = 12 + (i0 + i * 3) * 22; g += Pa(`M${x + 3} 40 v6 h60 v-6`, 'none', LJ, 2) + (i ? Ln(x - 21, 74, x + 18, 74, LJ, 3) : ''); }); r.forEach((c, i) => { g += Am(12 + (i0 + i * 3) * 22 + 33, 74, A[i], 17); }); const n = new Set(A).size; g += T(180, 114, n == 1 ? 'um só aminoácido, repetido' : n == 2 ? 'dois aminoácidos, alternados' : `${n} aminoácidos, em ciclo`, { fs: 13, c: VD });
    return { f: [360, 124, g], n: ['UCU e CUC se revezam. Mudar o começo só troca <b>quem vem primeiro</b>.', 'Repetição de 3: cada começo dá uma proteína de <b>um só</b> aminoácido. São três proteínas diferentes.', 'Repetição de 4: os grupos de 3 giram, e saem <b>quatro</b> aminoácidos em ciclo.'][s.q] };
  });
};
BW.troca = function (el) {
  const O = 'AUGCCUGAAUAUGGC', V = [['original', O, -1], ['silenciosa', 'AUGCCCGAAUAUGGC', 5], ['de sentido', 'AUGCCUGUAUAUGGC', 7], ['de parada', 'AUGCCUGAAUAAGGC', 11], ['letra a mais', 'AUGCACUGAAUAUGG', 4]];
  cena(el, [{ id: 'q', r: 'Mutação', op: V.map(v => v[0]) }], s => {
    const f = (t, y, m) => { let g = '', fim = 0; t.match(/.../g).forEach((c, i) => { const x = 12 + i * 68; [...c].forEach((l, k) => { g += Le(x + k * 21, y, l, 20, i * 3 + k == m ? VM : NV); }); if (!fim) g += Am(x + 31, y + 40, aa(c), 15); if (aa(c) == 'FIM') fim = 1; }); return g; }; const g = T(12, 14, 'antes', { fs: 11, c: CZ, a: 'start' }) + f(O, 20, -1) + T(12, 94, 'depois', { fs: 11, c: CZ, a: 'start' }) + f(V[s.q][1], 100, V[s.q][2]);
    return { f: [360, 160, g], n: ['Escolha uma mutação e compare as duas linhas.', 'CCU vira CCC: continua <b>Pro</b>. Ninguém percebe.', 'GAA vira GUA: sai Glu, entra <b>Val</b>. É a mesma troca da anemia falciforme.', 'UAU vira UAA: a proteína <b>acaba antes</b>.', 'Uma letra a mais, e <b>tudo muda</b> dali em diante. Aqui, surge até uma parada.'][s.q] };
  });
};
BW.ribossomo = function (el) {
  const M = ['AUGCCUGAAUGA', 'AUGGCUAAAUAG', 'AUGUUUGGCUAA'];
  cena(el, [{ id: 'm', r: 'Mensagem', op: ['1', '2', '3'] }, { id: 'k', bt: 'Próximo passo', on: s => { s.p = Math.min(7, (s.p || 0) + 1); } }, { id: 'z', bt: 'Recomeçar', c: 'alt', on: s => { s.p = 0; } }], s => {
    const c = M[s.m].match(/.../g), A = c.map(aa), p = s.p || 0, i = Math.floor(p / 2), lig = p % 2 == 0, X = k => 35 + k * 76; let g = p < 7 ? El(X(Math.min(i, 3)) + 30, 88, 60, 54, '#F3E6D5', '#B98B52', 2) + R(X(Math.min(i, 3)) - 24, 126, 108, 28, '#E3CFB3', { s: '#B98B52', r: 10, w: 2 }) : ''; c.forEach((t, k) => { [...t].forEach((l, j) => { g += Le(X(k) + j * 20, 128, l, 19); }); }); const tr = (k, ch) => R(X(k) + 2, 104, 56, 20, '#EEF3FB', { s: NV, r: 5 }) + T(X(k) + 30, 118, [...c[k]].map(l => PU[l]).join(' '), { fs: 11, c: AZ }) + Ln(X(k) + 30, 104, X(k) + 30, 84, NV, 4) + (ch ? '' : C(X(k) + 30, 82, 4, '#fff', NV, 1.4)); const n = p == 0 ? 0 : Math.min(3, Math.floor((p + 1) / 2)); if (p > 0 && p < 7) { if (p % 2 == 1) { const k = n - 1; g += tr(k, 1); for (let j = 0; j <= k; j++) g += (j ? Ln(X(k) + 30 - (k - j + 1) * 30, 68, X(k) + 30 - (k - j) * 30, 68, LJ, 3) : ''); for (let j = 0; j <= k; j++) g += Am(X(k) + 30 - (k - j) * 30, 68, A[j]); } else { const k = n - 1; g += tr(k, 1); for (let j = 1; j <= k; j++) g += Ln(X(k) + 30 - (k - j + 1) * 30, 68, X(k) + 30 - (k - j) * 30, 68, LJ, 3); for (let j = 0; j <= k; j++) g += Am(X(k) + 30 - (k - j) * 30, 68, A[j]); if (k < 2) g += G(X(k + 1) + 44, 26, 1, R(-28, 14, 56, 18, '#EEF3FB', { s: NV, r: 5 }) + T(0, 27, [...c[k + 1]].map(l => PU[l]).join(' '), { fs: 10.5, c: AZ })) + Am(X(k + 1) + 44, 24, A[k + 1], 13); } } if (p == 7) { [0, 1].forEach(j => { g += Ln(130 + j * 44, 50, 174 + j * 44, 50, LJ, 4); }); [0, 1, 2].forEach(j => { g += Am(130 + j * 44, 50, A[j], 20); }); }
    return { f: [360, 158, g], n: [`O RNAm espera. O ribossomo procura <b>AUG</b>.`, `Entra o RNAt do <b>${A[0]}</b>: o anticódon é o par de AUG.`, `Chega o próximo RNAt, com <b>${A[1]}</b>.`, `<b>Liga e anda:</b> ${A[0]} passa para ${A[1]}. O RNAt vazio foi embora.`, `Chega o RNAt com <b>${A[2]}</b>.`, `Liga e anda: já são três aminoácidos.`, `Próximo códon: <b>${c[3]}</b>. Não há RNAt para ele!`, `<b>Fim:</b> a proteína se solta: ${A.slice(0, 3).join(' · ')}.`][p] };
  });
};
BW.pausa = function (el) {
  cena(el, [{ id: 'g', r: 'glicose', a: 0, b: 5, v: 3 }, { id: 'l', r: 'lactose', a: 0, b: 5, v: 4 }, { id: 'h', r: 'horas', a: 0, b: 10, v: 0, st: .5 }], s => {
    const P = []; let n = 5, G0 = s.g * 12, L0 = s.l * 12, e = 0, fase = 0; const K = 5 + (s.g + s.l) * 12; for (let t = 0; t <= 10.001; t += .1) { P.push([t, n, G0 > .05 ? 1 : L0 > .05 ? (e < 1 ? 2 : 3) : 4]); if (G0 > .05) { const d = Math.min(G0, n * .085); n += d; G0 -= d; } else if (L0 > .05) { if (e < 1) e += .1; else { const d = Math.min(L0, n * .05); n += d; L0 -= d; } } } const X = t => 40 + t * 22, Y = v => 116 - v * .88; const q = P.filter(p => p[0] <= s.h + .01), u = q[q.length - 1]; let g = Ln(40, 8, 40, 116, NV, 1.6) + Ln(40, 116, 264, 116, NV, 1.6) + T(152, 132, 'horas', { fs: 10.5, c: CZ }) + `<text transform="rotate(-90 28 62)" x="28" y="62" font-size="10.5" font-weight="700" fill="${CZ}" text-anchor="middle">bactérias</text>` + `<path d="${P.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('')}" fill="none" stroke="#E3E8F1" stroke-width="3"/><path d="${q.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('')}" fill="none" stroke="${VD}" stroke-width="3.4"/>` + C(X(u[0]), Y(u[1]), 6, LJ, NV, 1.4); g += T(312, 54, 'come', { fs: 11, c: CZ }) + T(312, 76, ['', 'glicose', 'nada', 'lactose', 'nada'][u[2]], { fs: 15, c: u[2] == 1 ? AZ : u[2] == 3 ? LJ : VM });
    return { f: [360, 138, g], n: s.h == 0 ? 'Avance as horas e siga a curva.' : ['', 'Primeiro a <b>glicose</b>: é a mais fácil.', '<b>A pausa!</b> Elas fabricam a enzima da lactose.', 'Ferramenta pronta: crescem de novo, com <b>lactose</b>.', 'Acabou a comida: a curva fica reta.'][u[2]] + ' (Tempos ilustrativos.)' };
  });
};
BW.operon = function (el) {
  cena(el, [{ id: 'l', r: 'Lactose', op: ['não', 'sim'] }, { id: 'g', r: 'Glicose', op: ['não', 'sim'] }, { id: 'm', r: 'Repressor', op: ['normal', 'quebrado'] }], s => {
    const solto = s.l || s.m, n = !solto ? 0 : s.g ? 1 : 6; let g = R(8, 74, 344, 16, '#E6EBF5', { s: NV, r: 3 }) + R(70, 74, 60, 16, AM, { s: NV, r: 3 }) + R(130, 74, 44, 16, '#F4A6A0', { s: NV, r: 3 }) + R(174, 74, 178, 16, '#8CCB9B', { s: NV, r: 3 }) + T(100, 106, 'partida', { fs: 10, c: CZ }) + T(152, 106, 'trava', { fs: 10, c: CZ }) + T(263, 106, 'genes da lactose', { fs: 10, c: CZ }); g += El(solto ? 198 : 98, 62, 26, 13, '#F9B27A', LJ, 1.8) + T(solto ? 198 : 98, 66, 'RNA pol.', { fs: 8.6 }); if (!s.m) g += solto ? El(36, 34, 18, 13, '#B28BDC', NV, 1.5) + C(54, 27, 6, '#fff', LJ, 2) + T(40, 60, 'solto', { fs: 9.5, c: CZ }) : El(152, 66, 19, 14, '#B28BDC', NV, 1.5); else g += T(38, 40, 'sem trava', { fs: 10, c: VM }); for (let i = 0; i < n; i++) g += Pa(`M${234 + (i % 3) * 40} ${20 + Math.floor(i / 3) * 18} q6 -8 12 0 t12 0`, 'none', LJ, 2.6); g += T(90, 24, n == 6 ? 'produção forte' : n ? 'produção fraca' : 'desligado', { fs: 14, c: n == 6 ? VD : n ? LJ : VM, a: 'start' });
    return { f: [360, 114, g], n: s.m ? (s.l ? 'Com o repressor quebrado, nem precisa de lactose para ligar.' : '<b>Sempre ligado</b>, mesmo sem lactose: puro desperdício.') : !s.l ? 'Sem lactose, o repressor fica na <b>trava</b>. Nada é lido.' : s.g ? 'A trava saiu, mas com glicose por perto a leitura é <b>fraca</b>.' : '<b>Lactose sim, glicose não:</b> hora de fabricar a ferramenta.' };
  });
};
BW.fragmento = function (el) {
  const S = [['lebre', 'ATGCCTGAACGTTACGGA'], ['caribu', 'ATGCTTGAGCGTAACGGA'], ['mastodonte', 'ATACTTGCGCATAACTGA']], F = [['A', 2, 4, 9], ['B', 1, 3, 9], ['C', 0, 9, 3]];
  cena(el, [{ id: 'f', r: 'Pedaço', op: ['A', 'B', 'C (curto)'] }, { id: 'e', r: 'Comparar com', op: S.map(q => q[0]) }], s => {
    const f = F[s.f], p = S[f[1]][1].substr(f[2], f[3]), t = S[s.e][1]; let g = T(10, 14, S[s.e][0], { fs: 11.5, a: 'start' }) + Fi(10, 20, t, 18.8), ok = 0; [...p].forEach((c, i) => { const x = 10 + (f[2] + i) * 18.8, m = t[f[2] + i] == c; ok += m; g += Ln(x + 9.4, 40, x + 9.4, 56, m ? VD : VM, m ? 2.6 : 1.4, m ? 0 : 3) + Le(x, 58, c, 18.8); }); const n = S.filter(q => q[1].substr(f[2], f[3]) == p).length; g += T(10, 96, 'pedaço do barro', { fs: 11, c: CZ, a: 'start' }) + T(270, 104, `${ok} de ${p.length} iguais`, { fs: 15, c: ok == p.length ? VD : VM });
    return { f: [360, 116, g], n: (ok < p.length ? 'Letras que não batem: <b>não é daí</b>. Tente outra espécie.' : n > 1 ? '<b>Bate, mas cuidado:</b> tão curto, encaixa em mais de uma espécie.' : `<b>Encaixe perfeito:</b> é de ${S[s.e][0]}!`) + ' (Sequências inventadas.)' };
  });
};
BW.guarda = function (el) {
  const W = ['VIDA', 'GENE', 'SOL', 'BRASIL'], B = 'ACGT';
  cena(el, [{ id: 'w', r: 'Palavra', op: W }, { id: 'c', r: 'cópias', a: 1, b: 10, v: 1 }], s => {
    const w = W[s.w]; let g = ''; [...w].forEach((l, i) => { const n = l.charCodeAt(0), q = [6, 4, 2, 0].map(k => B[(n >> k) & 3]).join(''), x = 12 + (i % 3) * 114, y = 10 + Math.floor(i / 3) * 54; g += T(x + 12, y + 32, l, { fs: 24, c: LJ }) + Fi(x + 28, y + 14, q, 18.5); }); const y = w.length > 3 ? 134 : 80; g += T(180, y, `${w.length} letras = ${w.length * 4} bases` + (s.c > 1 ? `; com ${s.c} cópias, ${w.length * 4 * s.c}` : ''), { fs: 13.5, c: VD });
    return { f: [360, y + 12, g], n: s.c == 1 ? 'Cada letra vira 8 bits, e cada base guarda 2: são <b>4 bases por letra</b>.' : 'Se um pedaço estraga, outra cópia salva o texto. (Código simplificado.)' };
  });
};
