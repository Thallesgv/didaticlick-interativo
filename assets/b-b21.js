/* B21 Classificação: simulações */
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');
const CE = '#CFE0F7', PL = '#F4C7BE', IL = ' (Valores ilustrativos.)';

BW.nomear = function (el) {
  const O = ['mandioca', 'onça-pintada', 'tangerina', 'boto'], P = [['macaxeira', 'aipim', 'mandioca'], ['jaguar', 'pintada', 'jaguaretê'], ['mexerica', 'bergamota', 'mimosa'], ['boto-cor-de-rosa', 'boto-vermelho', 'uiara']], N = [['Manihot', 'esculenta'], ['Panthera', 'onca'], ['Citrus', 'reticulata'], ['Inia', 'geoffrensis']];
  cena(el, [{ id: 'q', r: 'Ser vivo', op: O }, { id: 'v', r: 'Mostrar', op: ['nomes do povo', 'nome científico'] }], s => {
    let g = ''; P[s.q].forEach((p, i) => { g += R(12, 10 + i * 36, 148, 28, s.v ? '#EEF2FA' : '#FDE9D2', { r: 14, s: NV, w: 1.6 }) + T(86, 28.5 + i * 36, p, { fs: 13 }); if (s.v) g += Ln(162, 24 + i * 36, 200, 60, AZ, 2); });
    g += s.v ? R(202, 34, 150, 52, '#fff', { r: 10, s: AZ, w: 2.2 }) + `<g font-style="italic">${T(277, 56, N[s.q][0], { fs: 15, c: AZ })}${T(277, 75, N[s.q][1], { fs: 15, c: AZ })}</g>` + T(277, 104, 'gênero + espécie', { fs: 11, c: CZ }) : T(277, 64, 'são o mesmo?', { fs: 14, c: LJ });
    return { f: [360, 122, g], n: s.v ? 'Muitos nomes, <b>uma</b> espécie. O nome em latim vale no mundo todo.' : 'Cada região chama de um jeito. E às vezes o mesmo nome serve para bichos <b>diferentes</b>.' };
  });
};
BW.gavetas = function (el) {
  const L = ['reino', 'filo', 'classe', 'ordem', 'família', 'gênero', 'espécie'], D = [['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Canidae', 'Chrysocyon', 'C. brachyurus'], ['Animalia', 'Chordata', 'Mammalia', 'Primates', 'Hominidae', 'Homo', 'H. sapiens'], ['Animalia', 'Arthropoda', 'Insecta', 'Hymenoptera', 'Apidae', 'Apis', 'A. mellifera']], B = ['lobo-guará', 'gente', 'abelha'];
  cena(el, [{ id: 'q', r: 'Ser vivo', op: B }, { id: 'o', r: 'Comparar com', op: B, v: 1 }], s => {
    let k = 0; while (k < 7 && D[s.q][k] == D[s.o][k]) k++; let g = ''; L.forEach((l, i) => { const w = 300 - i * 24, x = 180 - w / 2, y = 5 + i * 20; g += R(x, y, w, 18, i < k ? '#CFEAD6' : '#FBE0DC', { r: 5, s: NV, w: 1.2 }) + T(x + 6, y + 13, l, { fs: 9, a: 'start', c: CZ }) + T(180 + 12, y + 13, D[s.q][i], { fs: 10.5 }); });
    return { f: [360, 148, g], n: k == 7 ? 'É a mesma espécie: todas as gavetas coincidem.' : `Verde: gavetas em comum. As duas combinam até <b>${L[k - 1]}</b>. Quanto mais gavetas iguais, mais perto o parentesco.` };
  });
};
BW.chave = function (el) {
  const Q = ['Tem ossos?', 'Tem pelos ou penas?', 'Tem pernas?'], F = (a, b, c) => a ? (b ? (c ? 'mamífero ou ave' : 'baleia ou peixe-boi') : (c ? 'sapo ou lagarto' : 'peixe ou cobra')) : (b ? 'confira: sem ossos não há penas' : (c ? 'inseto, aranha ou camarão' : 'minhoca ou caramujo'));
  cena(el, [0, 1, 2].map(i => ({ id: 'q' + 'xyz'[i], r: Q[i], op: ['sim', 'não'] })), s => {
    const a = [s.qx, s.qy, s.qz]; let x = 180, g = '', y = 14; a.forEach((v, i) => { const d = 84 / 2 ** i, X = v ? x + d : x - d, o = v ? x - d : x + d; g += Ln(x, y, o, y + 32, '#C9D3E8', 2) + Ln(x, y, X, y + 32, LJ, 4) + C(x, y, 9, i ? '#fff' : AM, NV, 1.8) + T(x, y + 4, i + 1, { fs: 11 }) + C(o, y + 32, 5, '#E6EBF5', '#9FB3D9', 1.2); x = X; y += 32; });
    g += C(x, y, 9, VD, NV, 1.8) + T(180, 142, F(!s.qx, !s.qy, !s.qz), { fs: 14.5, c: AZ }); return { f: [360, 152, g], n: 'Sim vai para a esquerda; não, para a direita. A cada pergunta, metade dos bichos <b>sai</b> da lista.' };
  });
};
BW.montagem = function (el) {
  const O = ['bico', 'pelo e leite', 'ovo', 'cauda', 'esporão'], P = [['pato', 'É mole e sente a eletricidade das presas. Não é parente do bico do pato.'], ['mamífero', 'Pelo e leite: só mamífero tem. É <b>isso</b> que decide.'], ['réptil e ave', 'Pôr ovo é herança <b>antiga</b>, que ele não perdeu.'], ['castor', 'Achatada por outro motivo: guarda gordura e ajuda no nado.'], ['cobra', 'O macho tem veneno na pata de trás. Coincidência, não parentesco.']];
  cena(el, [{ id: 'q', r: 'Olhe o detalhe', op: O }], s => {
    const f = (i, c) => s.q == i ? LJ : c; let g = Pa('M232 70 Q262 54 282 66 Q292 76 280 86 Q258 92 232 84 Z', f(3, '#6E4A2E'), NV, 2) + El(160, 74, 80, 32, f(1, '#9A6B43'), NV, 2.2) + El(84, 66, 26, 20, f(1, '#9A6B43'), NV, 2) + Pa('M66 60 Q36 54 20 66 Q18 76 34 78 Q54 80 68 76 Z', f(0, '#4B5B78'), NV, 2) + C(84, 58, 3.4, NV) + Pa('M118 100 l-10 14 h20 Z M200 100 l-6 14 h22 Z', '#6E4A2E', NV, 1.8) + Pa('M212 100 l14 8', 'none', f(4, '#F5EBDC'), 5) + (s.q == 2 ? El(300, 112, 13, 10, '#fff', LJ, 3) : El(300, 112, 13, 10, '#fff', NV, 1.6));
    g += T(180, 18, 'lembra: ' + P[s.q][0], { fs: 14, c: AZ }); return { f: [360, 128, g], n: P[s.q][1] };
  });
};
BW.cruza = function (el) {
  const O = ['poodle e labrador', 'cavalo e jumento', 'leão e tigre', 'onça e gato'], R1 = ['filhotes férteis', 'mula', 'filhote só em cativeiro', 'nada'], D = ['Diferentes por fora, e a <b>mesma</b> espécie: os filhotes também têm filhotes.', 'A mula nasce forte, mas quase nunca é fértil: são <b>duas</b> espécies.', 'Na natureza não se cruzam. Vivem, caçam e se comportam de modos <b>diferentes</b>.', 'Nem filhote há: parentes distantes demais.'], K = [2, 1, 1, 0];
  cena(el, [{ id: 'q', r: 'Casal', op: O }], s => {
    const [a, b] = O[s.q].split(' e '); let g = R(10, 12, 116, 34, CE, { r: 10, s: NV, w: 1.8 }) + T(68, 34, a, { fs: 13 }) + R(10, 74, 116, 34, '#FDE9D2', { r: 10, s: NV, w: 1.8 }) + T(68, 96, b, { fs: 13 }) + Ln(128, 29, 168, 58, CZ, 2.4) + Ln(128, 91, 168, 62, CZ, 2.4); g += K[s.q] ? C(184, 60, 15, AM, NV, 1.8) + (K[s.q] == 2 ? Ln(200, 60, 226, 60, VD, 3) + [0, 1, 2].map(i => C(238, 36 + i * 24, 9, '#CFEAD6', VD, 1.8)).join('') : T(214, 66, '×', { fs: 22, c: VM })) : T(184, 68, '×', { fs: 26, c: VM });
    g += T(s.q ? 292 : 302, 56, R1[s.q].split(' ').slice(0, 2).join(' '), { fs: 12, c: AZ }) + T(s.q ? 292 : 302, 71, R1[s.q].split(' ').slice(2).join(' '), { fs: 12, c: AZ }); return { f: [360, 120, g], n: D[s.q] };
  });
};
BW.gemeas = function (el) {
  cena(el, [{ id: 'q', r: 'O que comparar', op: ['aparência', 'canto', 'cruzamento'] }], s => {
    const ave = (x, c) => El(x, 50, 26, 17, c, NV, 2) + C(x + 25, 34, 11, c, NV, 2) + Pa(`M${x + 35} 32 l12 3 l-12 4 Z`, LJ, NV, 1.4) + C(x + 28, 32, 2, NV) + Pa(`M${x - 24} 48 l-18 -6 l4 12 Z`, c, NV, 1.8) + Ln(x - 4, 67, x - 4, 80, NV, 2) + Ln(x + 6, 67, x + 6, 80, NV, 2);
    let g = ave(74, '#A9C77E') + ave(264, '#A5C47C'); const on = (x, k) => { let P = []; for (let i = 0; i <= 80; i++) P.push([x + i, 102 - Math.sin(i / (k ? 2 : 6)) * 9 * Math.abs(Math.sin(i / (k ? 13 : 20)))]); return Pt(P, AZ, 2.2); };
    g += s.q == 0 ? T(180, 50, '=', { fs: 26, c: CZ }) + T(180, 106, 'verdes, pequenas, iguais', { fs: 12, c: CZ }) : s.q == 1 ? on(34, 0) + on(224, 1) + T(180, 50, '≠', { fs: 26, c: VM }) : T(180, 54, '×', { fs: 30, c: VM }) + T(180, 106, 'uma não atrai a outra', { fs: 12, c: CZ });
    return { f: [360, 118, g], n: ['Pelo olho, parece uma espécie só.', 'O canto é outro! Cada fêmea responde ao <b>seu</b>.', 'Não trocam genes: são <b>duas</b> espécies gêmeas. A aparência enganava.'][s.q] + ' (Aves de exemplo.)' };
  });
};
BW.ancestral = function (el) {
  const N = ['truta', 'sapo', 'jacaré', 'galinha', 'gente'], X = [36, 108, 180, 252, 324], J = [[126.6, 122], [172, 92], [240, 60], [216, 32]];
  // nós: raiz(0) truta | (1) sapo | (2) amniotas = gente + (3) jacaré+galinha
  const nod = { r: [157, 128], a: [206, 98], m: [270, 68], c: [216, 40] }, par = (i, j) => { const a = Math.min(i, j), b = Math.max(i, j); return a == b ? null : a == 0 ? 'r' : a == 1 ? 'a' : b == 4 ? 'm' : 'c'; }, T2 = { r: 'peixe antigo', a: 'animal de quatro patas', m: 'animal de ovo com bolsa d’água', c: 'réptil antigo, parente dos dinossauros' };
  cena(el, [{ id: 'p', r: 'Um', op: N, v: 2 }, { id: 'q', r: 'Outro', op: N, v: 3 }], s => {
    const k = par(s.p, s.q); let g = ''; const L = (x1, y1, x2, y2) => Ln(x1, y1, x2, y2, NV, 3); g += L(...nod.r, X[0], 20) + L(...nod.r, ...nod.a) + L(...nod.a, X[1], 20) + L(...nod.a, ...nod.m) + L(...nod.m, ...nod.c) + L(...nod.c, X[2], 20) + L(...nod.c, X[3], 20) + L(...nod.m, X[4], 20) + L(...nod.r, 157, 144);
    N.forEach((n, i) => { const o = i == s.p || i == s.q; g += T(X[i], 13, n, { fs: 12.5, c: o ? LJ : NV }) + (o ? C(X[i], 20, 5, LJ, NV, 1.4) : ''); }); if (k) g += C(...nod[k], 8, LJ, NV, 2);
    return { f: [360, 148, g], n: k ? `O ancestral comum mais recente dos dois era um <b>${T2[k]}</b>. ${k == 'c' ? 'O jacaré é mais parente da <b>galinha</b> que do lagarto!' : 'Quanto mais perto das pontas o encontro, mais perto o parentesco.'}` : 'Escolha dois diferentes.' };
  });
};
BW.matriz = function (el) {
  const N = ['tubarão', 'sapo', 'lagarto', 'gambá', 'macaco'], K = ['quatro patas', 'ovo com âmnio', 'pelo e leite', 'placenta longa'];
  cena(el, [{ id: 'k', r: 'novidades marcadas', a: 0, b: 4, v: 1 }], s => {
    const X = i => 34 + i * 58, bx = i => 34 + i * 26, by = i => 128 - i * 24; let g = ''; g += Ln(150, 146, 266, 24, s.k ? NV : '#C9D3E8', 3); for (let i = 0; i < 5; i++) { const t = i / 4.2, x = 150 + 116 * t, y = 146 - 122 * t; if (i < 4) g += Ln(x, y, X(i), 24, i < s.k || i == 0 && s.k ? NV : '#C9D3E8', 3); if (i < s.k) { const u = t + .13, a = 150 + 116 * u, c = 146 - 122 * u; g += Ln(a - 7, c - 5, a + 7, c + 5, LJ, 5) + T(a + 12, c + 9, K[i], { fs: 10.5, a: 'start', c: LJ }); } }
    N.forEach((n, i) => g += T(X(i), 15, n, { fs: 12, c: i <= s.k && s.k ? NV : '#9FB3D9' })); return { f: [360, 152, g], n: !s.k ? 'Sem pista, nenhum grupo. Junte a primeira <b>novidade</b>.' : `“${K[s.k - 1][0].toUpperCase() + K[s.k - 1].slice(1)}” aparece uma vez e passa a todos os descendentes. É <b>novidade em comum</b> que faz um grupo.` };
  });
};
BW.codigo = function (el) {
  const REF = ['ACGTTAGCCTAGATCA', 'ACGATAGCTTAGGTCA', 'TCGTTGGCCTACATGA'], N = ['atum', 'tilápia', 'pargo'], AM2 = [1, 0, 2], cor = { A: '#15803D', C: '#2457D6', G: '#0E2354', T: '#D7263D' };
  cena(el, [{ id: 'q', r: 'Amostra', op: ['A', 'B', 'C'] }, { id: 'o', r: 'Comparar com', op: N }], s => {
    const a = REF[AM2[s.q]].split(''), b = REF[s.o].split(''); let d = 0, g = T(8, 18, 'amostra', { fs: 11, a: 'start', c: CZ }) + T(8, 80, N[s.o], { fs: 11, a: 'start', c: CZ }); a.forEach((l, i) => { const x = 10 + i * 21.4, eq = l == b[i]; if (!eq) d++; g += R(x, 24, 18, 26, cor[l], { r: 3 }) + T(x + 9, 42, l, { fs: 13, c: '#fff' }) + R(x, 86, 18, 26, cor[b[i]], { r: 3 }) + T(x + 9, 104, b[i], { fs: 13, c: '#fff' }) + (eq ? Ln(x + 9, 53, x + 9, 66, '#9FB3D9', 2) : T(x + 9, 64, '×', { fs: 15, c: VM })); });
    return { f: [360, 120, g], n: d ? `<b>${d}</b> letras diferentes: não é ${N[s.o]}.` : `Combina todinho: a amostra é <b>${N[s.o]}</b>! (Sequência inventada; a de verdade tem cerca de 650 letras.)` };
  });
};
BW.feira = function (el) {
  cena(el, [{ id: 'n', r: 'amostras', a: 4, b: 60, st: 4, v: 12 }, { id: 'c', bt: 'Outra feira', c: 'alt', on: s => { s.z = (s.z || 0) + 1; } }], s => {
    let k = 0, g = ''; for (let i = 0; i < s.n; i++) { const m = acaso(i * 3.7 + (s.z || 0) * 91 + 5) < .25; if (m) k++; const x = 14 + (i % 15) * 15, y = 18 + Math.floor(i / 15) * 26; g += El(x, y, 5.6, 4, m ? VM : '#8FB6E8', NV, 1) + Pa(`M${x + 5} ${y} l5 -4 v8 Z`, m ? VM : '#8FB6E8', NV, .9); } const p = k / s.n * 100;
    g += T(296, 46, `${dec(p, 0)}%`, { fs: 26, c: VM }) + T(296, 64, `${k} de ${s.n} trocados`, { fs: 11.5, c: CZ }); return { f: [360, 114, g], n: 'Vermelho: peixe vendido com nome errado. A chance aqui é de <b>25%</b>. Com poucas amostras, o resultado pula muito.' };
  });
};
BW.reinos = function (el) {
  const O = ['ipê', 'cogumelo', 'ameba', 'bactéria', 'sabiá'], D = [['tem núcleo', 'muitas células', 'faz o próprio alimento', 'plantas'], ['tem núcleo', 'muitas células', 'absorve o alimento', 'fungos'], ['tem núcleo', 'uma célula', 'engole o alimento', 'protistas'], ['sem núcleo', 'uma célula', 'de vários modos', 'moneras'], ['tem núcleo', 'muitas células', 'come', 'animais']];
  cena(el, [{ id: 'q', r: 'Ser vivo', op: O }, { id: 'k', r: 'pistas', a: 1, b: 4, v: 1 }], s => {
    const Q = ['1. célula', '2. quantas', '3. alimento', '4. reino']; let g = ''; for (let i = 0; i < 4; i++) g += R(8, 6 + i * 28, 344, 23, i == 3 ? '#FDE9D2' : '#EEF2FA', { r: 7, s: i < s.k ? NV : '#C9D3E8', w: 1.5 }) + T(18, 22 + i * 28, Q[i], { fs: 12, a: 'start', c: CZ }) + T(236, 22.5 + i * 28, i < s.k ? D[s.q][i] : '?', { fs: 13.5, c: i == 3 ? LJ : AZ });
    return { f: [360, 120, g], n: s.k < 4 ? 'Tente adivinhar o reino antes da última pista.' : 'Whittaker usou estas três perguntas: tipo de célula, quantidade e <b>modo de se alimentar</b>.' };
  });
};
BW.mapas = function (el) {
  const O = ['Lineu', 'Whittaker', 'Woese'], A = ['século 18', '1969', '1990'], K = [['plantas', 'animais'], ['moneras', 'protistas', 'plantas', 'fungos', 'animais'], ['bactérias', 'arqueas', 'eucariontes']], Z = [[0, 1], [0, 1, 2, 3, 4], [0, 1, 2]];
  cena(el, [{ id: 'q', r: 'De quem é o mapa', op: O }], s => {
    const L = K[s.q], n = L.length, cs = ['#CFEAD6', '#CFE0F7', '#FBE0B5', '#F4C7BE', '#E3D5F0']; let g = T(180, 18, A[s.q], { fs: 15, c: AZ }); L.forEach((l, i) => { const x = 180 + (i - (n - 1) / 2) * (n > 3 ? 69 : 108); g += Ln(180, 122, x, 74, NV, 3) + El(x, 56, n > 3 ? 33 : 48, 21, cs[i], NV, 1.8) + T(x, 60, l, { fs: n > 3 ? 11 : 13 }); }); g += Ln(180, 122, 180, 134, NV, 3);
    return { f: [360, 138, g], n: ['Tudo o que era vivo cabia em <b>dois</b>. O cogumelo ia com as plantas.', 'Cinco reinos: o fungo ganha <b>casa própria</b>.', 'O RNA mostrou <b>três</b> grandes ramos. Plantas, fungos e animais ficam juntos, em um deles.'][s.q] };
  });
};
BW.nevoa = function (el) {
  cena(el, [{ id: 'n', r: 'árvores com névoa', a: 0, b: 19, v: 2 }], s => {
    const f = n => 1200 * (1 - Math.exp(-n / 6)) / (1 - Math.exp(-19 / 6)), X = n => 200 + n * 7.6, Y = v => 104 - v / 1200 * 86, P = []; for (let n = 0; n <= 19; n += .5) P.push([X(n), Y(f(n))]); let g = R(74, 60, 14, 56, MR, { s: NV, w: 1.6 }) + El(80, 42, 56, 32, '#7DB96B', NV, 2) + El(80, 122, 66, 8, '#EEF2FA', NV, 1.5); if (s.n) { g += El(50, 58, 26, 11, '#ffffffbb') + El(104, 54, 30, 12, '#ffffffbb'); for (let i = 0; i < Math.min(26, 3 + s.n * 2); i++) g += El(24 + acaso(i + 3) * 112, 74 + acaso(i + 50) * 48, 3.4, 2.4, ['#8A5A33', '#D7263D', '#0E2354'][i % 3]); }
    g += Ln(200, 14, 200, 104, NV, 2) + Ln(200, 104, 350, 104, NV, 2) + Pt(P, AZ, 3) + C(X(s.n), Y(f(s.n)), 6, LJ, NV, 1.5) + T(290, 120, 'árvores', { fs: 10, c: CZ }) + T(290, 90, `${fmt(Math.round(f(s.n) / 10) * 10)} espécies`, { fs: 13, c: LJ });
    return { f: [360, 134, g], n: s.n ? 'Erwin chegou a cerca de <b>1 200</b> espécies de besouro numa espécie só de árvore. (O caminho da curva é ilustrativo.)' : 'Solte a névoa numa árvore da floresta.' };
  });
};
BW.conta = function (el) {
  cena(el, [{ id: 'e', r: 'besouros só daquela árvore', a: 20, b: 200, st: 1, v: 163 }, { id: 'a', r: 'mil espécies de árvore', a: 10, b: 60, st: 5, v: 50 }], s => {
    const b = s.e * s.a / 1000, t = b / .4, f = t * 1.5, L = [['besouros das copas', b], ['÷ 0,4: todos os insetos e parentes', t], ['+ metade: o chão da mata', f]]; let g = ''; L.forEach((l, i) => { g += T(10, 20 + i * 38, l[0], { fs: 11.5, a: 'start', c: CZ }) + barra(10, 26 + i * 38, 236, 12, l[1] / 55, i == 2 ? LJ : AZ) + T(304, 36 + i * 38, `${dec(l[1], 1)} mi`, { fs: 15, c: i == 2 ? LJ : AZ }); });
    return { f: [360, 124, g], n: 'Mude pouco os palpites do começo, e o total <b>dispara</b>. Por isso a conta de 30 milhões foi tão discutida.' };
  });
};
BW.foto = function (el) {
  cena(el, [{ id: 'p', r: 'Fotos enviadas', op: ['só a folha', '+ flor', '+ fruto', '+ casca'] }, { id: 'l', r: 'Contou o lugar?', op: ['não', 'sim'] }], s => {
    const m = [40, 12, 5, 3][s.p], n = Math.max(1, Math.round(m / (s.l ? 3 : 1))), c = Math.min(.97, 1 / Math.sqrt(n) + (n == 1 ? -.05 : 0)); let g = ''; for (let i = 0; i < 40; i++) g += Pa(`M${18 + (i % 10) * 20} ${24 + Math.floor(i / 10) * 24} q8 -14 14 0 q-6 10 -14 0 Z`, i < n ? '#7DB96B' : '#EEF2FA', i < n ? NV : '#C9D3E8', 1.3); g += T(292, 34, `${n} ${n == 1 ? 'candidata' : 'candidatas'}`, { fs: 14, c: AZ }) + T(292, 66, 'confiança', { fs: 11, c: CZ }) + barra(236, 72, 112, 12, c, c > .7 ? VD : LJ);
    return { f: [360, 118, g], n: 'Cada pista corta candidatas: é uma <b>chave</b> feita por computador. E a última palavra é de um especialista.' + IL };
  });
};
