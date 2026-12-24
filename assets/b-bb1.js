// BB1 · Características dos Seres Vivos: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6';
const CESTO = { 'grão de feijão cru': 0, 'joaninha': 0, 'pedaço de bolor': 0, 'folha de caderno': 1, 'colher de aço': 2, 'pedra': 2, 'copo de vidro': 2, 'moeda': 2, 'cubo de gelo': 2, 'minhoca': 0, 'musgo': 0, 'cogumelo fresco': 0, 'muda de alface': 0, 'botão de couro': 1, 'palito de madeira': 1, 'novelo de lã': 1, 'concha vazia': 1 }; // 0 vivo, 1 já foi vivo, 2 nunca foi
const NIVEIS = ['átomo', 'molécula', 'célula', 'tecido', 'órgão', 'sistema', 'organismo', 'população', 'comunidade', 'ecossistema', 'biosfera'];
const hm = m => (m >= 60 ? Math.floor(m / 60) + ' h' : '') + (m % 60 ? (m >= 60 ? ' ' : '') + m % 60 + ' min' : '');
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const mist = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - k) + parseInt(b.substr(i, 2), 16) * k).toString(16).padStart(2, '0')).join('');
const acaso = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));

BW.marte = function (el) {
  const cur = [d => 100 * Math.min(1, .04 * (2 ** (d * .9) - 1)), d => 2 * Math.min(1, d), d => 84 * (1 - Math.exp(-d / 1.6)), d => 5 * (1 - Math.exp(-d))], cor = [VD, CZ, VM, AZ], nome = ['terra de jardim', 'terra de jardim aquecida', 'solo de Marte', 'solo de Marte aquecido'];
  cena(el, [{ id: 'a', r: 'Amostra', op: nome, v: 2 }, { id: 'd', r: 'dia', a: 0, b: 10, v: 0, st: .5, fmt: v => dec(v) }], s => {
    s.vi = s.vi || {}; s.vi[s.a] = Math.max(s.vi[s.a] || 0, s.d); const X = d => 128 + d * 21, Y = v => 142 - v * 1.2; let g = Ln(128, 16, 128, 142) + Ln(128, 142, 344, 142) + T(236, 164, 'dias', { fs: 11, c: CZ }) + T(132, 12, 'gás solto', { fs: 11, c: CZ, a: 'start' });
    for (const k in s.vi) { const P = []; for (let d = 0; d <= s.vi[k] + .01; d += .25) P.push([X(d), Y(cur[k](d))]); if (P.length > 1) g += Pt(P, cor[k], k == s.a ? 4 : 2); }
    const v = cur[s.a](s.d); g += C(X(s.d), Y(v), 5, cor[s.a]) + R(22, 30, 70, 112, '#EAF4FF', { r: 12, s: NV, w: 2 }) + R(24, 104, 66, 36, s.a > 1 ? '#C5532D' : '#6B4A2B', { r: 8 }) + R(42, 18, 30, 14, '#9AA6BD', { r: 3, s: NV }); for (let i = 0; i < v / 5; i++) g += C(32 + acaso(i) * 50, 40 + acaso(i + 50) * 58, 3.4, '#fff', cor[s.a], 1.4); g += T(57, 160, 'câmara', { fs: 11, c: CZ });
    return { f: [360, 172, g], n: s.d < 2 ? 'A gota de alimento foi pingada. Avance os dias.' : ['O gás sai <b>cada vez mais rápido</b>: as bactérias se multiplicam. Só para quando o alimento acaba.', 'Quase nada. O calor matou os micróbios: este é o <b>controle</b>.', 'Muito gás logo no começo e depois <b>para</b>. Parece um reagente que se gasta, e não seres que se multiplicam.', 'O calor também destrói certas <b>substâncias</b>. Sozinho, este controle não prova vida.'][s.a] };
  });
};
const desCel = {
  b: h => Pa('M52 4 q14 -12 26 0 t26 0 t18 -2', 'none', h == 5 ? VM : '#8A6414', h == 5 ? 4 : 2) + R(-52, -26, 104, 52, '#FDEBC8', { r: 26, s: h == 3 ? VM : '#B8860B', w: h == 3 ? 6 : 3 }) + Pa('M-26 0 c8 -16 18 14 28 -2 c8 -12 18 12 24 0 c-6 14 -20 4 -28 12 c-10 6 -22 2 -24 -10z', 'none', h == 2 ? VM : AZ, h == 2 ? 4 : 2) + (h == 1 ? El(0, 0, 40, 18, 'rgba(215,38,61,.18)') : ''),
  n: (h, x, y) => C(x, y, 20, '#CFC2EC', h == 4 ? VM : '#7A4BB5', h == 4 ? 5 : 2) + Pa(`M${x - 10} ${y} c6 -12 10 10 18 -2 c-2 12 -14 4 -16 12`, 'none', h == 2 ? VM : AZ, h == 2 ? 4 : 2)
};
BW.celulas = function (el) {
  const partes = ['membrana', 'citoplasma', 'DNA', 'parede', 'núcleo', 'flagelo', 'cloroplasto', 'vacúolo grande'], tem = [[1, 1, 1, 1, 0, 1, 0, 0], [1, 1, 1, 0, 1, 0, 0, 0], [1, 1, 1, 1, 1, 0, 1, 1]], nm = ['bactéria', 'célula animal', 'célula vegetal'];
  const faz = ['separa dentro e fora e escolhe o que passa', 'é o recheio onde as reações acontecem', 'guarda as instruções', 'dá firmeza por fora da membrana', 'guarda o DNA', 'é um fio que gira e empurra a célula', 'capta luz e fabrica açúcar', 'armazena água e mantém a célula firme'];
  cena(el, [{ id: 'c', r: 'Célula', op: nm }, { id: 'p', r: 'Parte', op: partes }], s => {
    const h = s.p; let g = ''; if (s.c == 0) g = G(140, 84, 1.7, desCel.b(h) + (h == 0 ? R(-48, -22, 96, 44, 'none', { r: 22, s: VM, w: 3 }) : ''));
    if (s.c == 1) g = Pa('M100 74 c-8 -46 44 -62 82 -56 c46 -10 86 18 80 58 c6 46 -36 66 -78 60 c-44 8 -84 -16 -84 -62z', h == 1 ? '#FBD5DA' : '#E9F1FF', h == 0 ? VM : AZ, h == 0 ? 6 : 3) + desCel.n(h, 184, 78) + [[132, 100], [234, 96], [140, 50], [226, 46]].map(([x, y]) => El(x, y, 14, 7, '#F9B4A6', '#B4442F', 1.5)).join('');
    if (s.c == 2) g = R(84, 14, 196, 136, '#C9E3B4', { r: 10, s: h == 3 ? VM : '#3F7D2B', w: h == 3 ? 7 : 4 }) + R(93, 23, 178, 118, h == 1 ? '#FBD5DA' : '#F3FAEA', { r: 9, s: h == 0 ? VM : AZ, w: h == 0 ? 5 : 2 }) + R(148, 46, 96, 72, '#CDE9F7', { r: 24, s: h == 7 ? VM : '#5AA9CF', w: h == 7 ? 5 : 2 }) + desCel.n(h, 122, 104) + [[116, 44], [180, 34], [196, 130], [258, 70], [240, 128]].map(([x, y]) => El(x, y, 13, 7.5, '#7DBB57', h == 6 ? VM : '#3F7D2B', h == 6 ? 4 : 1.5)).join('');
    const q = tem[s.c][h]; return { f: [360, 166, g], n: q ? `A <b>${partes[h]}</b> está em vermelho: ${faz[h]}.`.replace(/^A (<b>)(citoplasma|DNA|núcleo|flagelo|cloroplasto|vacúolo)/, 'O $1$2') + (h < 3 ? ' <b>Toda</b> célula tem.' : h == 5 ? ' Algumas bactérias têm, outras não.' : '') : `Nesta ${s.c ? nm[s.c] : 'bactéria'} <b>não há</b> ${partes[h]}.` + (h == 4 ? ' O DNA fica solto: ela é procarionte.' : '') };
  });
};
BW.zoom = function (el) {
  const L = [['10 cm', 'a palma da mão', 'a olho nu'], ['1 cm', 'uma joaninha', 'a olho nu'], ['1 mm', 'a cabeça de um alfinete', 'a olho nu'], ['100 µm', 'a grossura de um fio de cabelo', 'no limite do olho'], ['10 µm', 'um glóbulo vermelho (8 µm)', 'microscópio de luz'], ['1 µm', 'uma bactéria pequena', 'microscópio de luz'], ['100 nm', 'um vírus da gripe', 'microscópio eletrônico'], ['10 nm', 'uma proteína do sangue (6 nm)', 'microscópio eletrônico'], ['1 nm', 'uma molécula de açúcar', 'aparelhos especiais'], ['0,1 nm', 'um átomo', 'aparelhos especiais']];
  const D = [Pa('M130 128 V72 q0 -8 7 -8 t7 8 V34 q0 -7 7 -7 t7 7 V24 q0 -7 7 -7 t7 7 V32 q0 -7 7 -7 t7 7 V74 q12 -14 20 -6 q-14 34 -32 60z', '#F3C9A5'), El(180, 78, 46, 40, VM, NV, 2) + Ln(180, 38, 180, 118) + C(160, 64, 7, NV) + C(200, 64, 7, NV) + C(162, 94, 6, NV) + C(198, 94, 6, NV) + C(134, 72, 15, NV), C(180, 58, 38, AZ, NV, 2) + Ln(180, 96, 180, 136, CZ, 5), R(20, 52, 320, 52, '#7A4A2B') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => Pa(`M${30 + i * 40} 54 l12 24 l-12 24`, 'none', '#4A2A16')).join(''), El(180, 78, 48, 46, '#E0443E', '#9C1C1C', 3) + El(180, 78, 22, 20, '#C5312C'), G(180, 78, 1.1, desCel.b(9)), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const a = i * Math.PI / 6; return Ln(180 + 40 * Math.cos(a), 78 + 40 * Math.sin(a), 180 + 54 * Math.cos(a), 78 + 54 * Math.sin(a), VD, 3) + C(180 + 56 * Math.cos(a), 78 + 56 * Math.sin(a), 4, VD); }).join('') + C(180, 78, 41, '#CFE8C6', VD, 3) + Pa('M160 80 q10 -20 20 0 t20 0', 'none', VM, 3), Pa('M140 80 c-10 -40 40 -50 44 -20 c10 -30 60 -10 40 20 c20 30 -30 50 -44 22 c-20 26 -56 8 -40 -22z', '#F7C59F', LJ, 5), [0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3; return Ln(180, 78, 180 + 36 * Math.cos(a), 78 + 36 * Math.sin(a), CZ, 4) + C(180 + 36 * Math.cos(a), 78 + 36 * Math.sin(a), 13, i % 2 ? VM : '#3B3F46', NV); }).join(''), C(180, 78, 52, 'rgba(36,87,214,.12)', AZ, 1.5) + C(180, 78, 32, 'rgba(36,87,214,.25)') + C(180, 78, 4, VM)];
  cena(el, [{ id: 'z', r: 'zoom', a: 0, b: 9, v: 0, fmt: v => L[v][0] }], s => ({ f: [360, 172, D[s.z] + Ln(110, 148, 250, 148, NV, 2) + Ln(110, 143, 110, 153, NV, 2) + Ln(250, 143, 250, 153, NV, 2) + T(180, 167, 'cerca de ' + L[s.z][0], { fs: 12 })], n: `<b>${L[s.z][1][0].toUpperCase() + L[s.z][1].slice(1)}</b>. Vê-se: ${L[s.z][2]}. ` + (s.z ? `Já é ${fmt(10 ** s.z)} vezes menor que a palma.` : 'Cada passo é dez vezes menor.') + (s.z == 5 ? ' Aqui está a <b>menor vida</b>: daqui para baixo não há célula.' : '') }));
};
BW.esponja = function (el) {
  const N = 150, A = [], B = [], F = []; for (let i = 0; i < N; i++) { const a = acaso(i) * 6.283, r = Math.sqrt(acaso(i + 300)); A.push([180 + 52 * r * Math.cos(a), 92 + 46 * r * Math.sin(a)]); B.push([20 + acaso(i + 600) * 320, 40 + acaso(i + 900) * 104]); const k = i % 4, b = acaso(i + 1200) * 6.283, q = Math.sqrt(acaso(i + 1500)); F.push([62 + k * 79 + 25 * q * Math.cos(b), 122 + 22 * q * Math.sin(b)]); }
  cena(el, [{ id: 'd', r: 'dias', a: 0, b: 21, v: 0, on: s => { if (!s.p) s.poe('d', 0); } }, { id: 'pe', bt: 'Peneirar', on: s => { s.p = 1; s.k = 0; s.poe('d', 0); } }, { id: 'ze', bt: 'Esponja nova', c: 'alt', on: s => { s.p = 0; s.poe('d', 0); } }], s => {
    s.p = s.p || 0; s.k = Math.min(1, (s.k || 0) + .03); const e = s.d / 21, u = Math.min(1, e * 1.5); let g = R(6, 6, 348, 150, '#E3F2FB', { r: 12, s: '#9CC7E4' });
    if (!s.p) g += El(180, 92, 60, 54, '#F0876B', '#A63D22', 2);
    for (let i = 0; i < N; i++) { const b = s.p ? [A[i][0] + (B[i][0] - A[i][0]) * s.k, A[i][1] + (B[i][1] - A[i][1]) * s.k] : A[i], x = b[0] + (F[i][0] - b[0]) * (s.p ? u : 0), y = b[1] + (F[i][1] - b[1]) * (s.p ? u : 0); g += C(x, y, 3.4, '#F0876B', '#A63D22', .8); }
    if (s.p && e > .7) for (let k = 0; k < 4; k++) g += `<g opacity="${(e - .7) / .3}">` + El(62 + k * 79, 122, 28, 25, '#F0876B', '#A63D22', 2) + El(62 + k * 79, 104, 7, 4, '#7A2413') + C(50 + k * 79, 122, 3, '#7A2413') + C(74 + k * 79, 126, 3, '#7A2413') + '</g>';
    return { f: [360, 162, g], n: !s.p ? 'Uma esponja viva. Aperte <b>Peneirar</b>.' : s.d < 2 ? 'Uma nuvem de células soltas. Avance os dias.' : e < .7 ? 'As células se arrastam, se tocam e <b>grudam</b>.' : 'Pequenas esponjas inteiras, com canais. As células são as mesmas; voltou a <b>organização</b>.' };
  }, true);
};
BW.niveis = function (el) {
  const I = [['carbono, oxigênio, hidrogênio…', 'proteína do músculo', 'célula do músculo do coração', 'tecido muscular', 'coração', 'sistema circulatório', 'uma pessoa', 'moradores de uma cidade', 'pessoas, cães, árvores, micróbios da cidade', 'a cidade com ar, água e solo', 'toda a vida da Terra'], ['carbono, oxigênio, hidrogênio…', 'clorofila', 'célula verde da folha', 'tecido que capta luz', 'folha', 'copa, com galhos e folhas', 'um ipê', 'os ipês da mata', 'todos os seres da mata', 'a mata com solo, água e luz', 'toda a vida da Terra'], ['carbono, oxigênio, hidrogênio…', 'DNA', 'a bactéria inteira', '', '', '', 'a mesma célula: ela é o organismo', 'as bactérias da mesma espécie no iogurte', 'todas as espécies de micróbios do iogurte', 'os micróbios e o leite com açúcar e ácido', 'toda a vida da Terra']];
  cena(el, [{ id: 'q', r: 'Ser vivo', op: ['pessoa', 'ipê', 'bactéria'] }, { id: 'n', r: 'nível', a: 0, b: 10, v: 2, fmt: v => (v + 1) + 'º' }], s => {
    let g = ''; NIVEIS.forEach((t, i) => { const x = 8 + i * 13, y = 176 - i * 16, on = i == s.n, falta = !I[s.q][i]; g += R(x, y, 104, 15, falta ? '#fff' : on ? LJ : i < 2 ? '#E5E7EB' : i < 7 ? '#FDE9D8' : '#DDF1E2', { r: 4, s: falta ? '#C3CBDA' : NV }) + T(x + 52, y + 11.5, t, { fs: 10, c: falta ? '#B4BCCB' : on ? '#fff' : NV }); });
    const t = I[s.q][s.n]; return { f: [360, 196, g + T(352, 170, ['uma pessoa', 'um ipê', 'uma bactéria'][s.q], { fs: 14, a: 'end' })], n: t ? `<b>${NIVEIS[s.n]}</b>: ${t}. ` + (s.n < 2 ? 'Ainda não está vivo.' : s.n == 2 ? 'Aqui a vida <b>começa</b>.' : s.n < 7 ? 'Parte de um ser vivo, ou ele inteiro.' : 'Muitos seres vivos juntos.') : `A bactéria <b>não tem</b> ${NIVEIS[s.n]}: ela tem uma célula só.` };
  });
};
BW.bolhas = function (el) {
  cena(el, [{ id: 'g', r: 'Gás carbônico na água', op: ['pouco', 'normal', 'muito'], v: 1 }, { id: 'l', r: 'luz', a: 0, b: 100, v: 30, u: '%' }], s => {
    const max = [9, 21, 40][s.g], t = s.l ? Math.min(max, s.l * .45) : 0; let g = R(84, 26, 150, 134, '#DDF0FB', { r: 8, s: NV, w: 2 }) + `<g opacity="${.15 + s.l / 118}">` + C(312, 60, 22, '#F5B700', '#D99A1C', 2) + [0, 1, 2, 3, 4].map(i => Ln(284, 44 + i * 9, 284 - s.l * .35, 40 + i * 11, '#F5B700', 3)).join('') + '</g>' + R(304, 82, 16, 60, CZ, { r: 3 });
    for (const [x, h] of [[128, 76], [160, 96], [192, 70]]) { g += Ln(x, 156, x, 156 - h, '#3F7D2B', 4); for (let y = 12; y < h; y += 12) g += El(x - 9, 156 - y, 9, 3.4, '#7DBB57', '#3F7D2B') + El(x + 9, 156 - y, 9, 3.4, '#7DBB57', '#3F7D2B'); }
    for (let i = 0; i < t; i++) { const y = 150 - ((s.t * .8 + acaso(i) * 118) % 118); g += C(110 + acaso(i + 40) * 104, y, 3.6, '#fff', AZ, 1.4); }
    return { f: [360, 166, g], n: `<b>${Math.round(t)} bolhas por minuto.</b> ` + (!s.l ? 'No escuro não há fotossíntese. A planta continua <b>respirando</b>.' : t < max ? 'Mais luz, mais bolhas: a <b>luz</b> é o limite.' : 'Mais luz não adianta: agora falta <b>gás carbônico</b>.' + (s.g < 2 ? ' Aumente-o.' : '')) };
  }, true);
};
BW.lanche = function (el) {
  const L = [['banana', 90], ['pão de queijo', 120], ['coxinha', 280], ['sanduíche', 350], ['refrigerante (lata)', 140]], A = [['dormindo', 1], ['caminhando', 4], ['pedalando', 6], ['correndo', 10]];
  cena(el, [{ id: 'l', r: 'Lanche (valores aproximados)', op: L.map(x => x[0]) }, { id: 'a', r: 'Atividade', op: A.map(x => x[0]), v: 1 }, { id: 'm', r: 'tempo', a: 0, b: 360, v: 0, st: 5, fmt: v => v ? hm(v) : '0' }], s => {
    const e = L[s.l][1], q = A[s.a][1], f = e / q, r = Math.max(0, e - q * s.m), k = r / e; let g = R(40, 50, 270, 56, '#EEF1F6', { r: 10, s: NV, w: 2 }) + R(311, 66, 12, 24, NV, { r: 3 }) + R(44, 54, 262 * k, 48, k > .5 ? VD : k > .2 ? '#F5B700' : VM, { r: 7 }) + T(175, 85, `${fmt(Math.round(r))} kcal`, { fs: 20, c: k > .35 ? '#fff' : NV }) + T(175, 34, `${L[s.l][0]}: ${e} kcal`, { fs: 14 }) + T(175, 132, `${A[s.a][0]}: ${q} kcal por minuto`, { fs: 13, c: CZ });
    return { f: [360, 146, g], n: r > 0 ? `Já gastou ${fmt(q * s.m)} kcal. O lanche dura <b>${hm(Math.round(f))}</b>.` : `Acabou em <b>${hm(Math.round(f))}</b>. Daí em diante, o corpo usa o que tem guardado, como gordura.` };
  });
};
BW.clima = function (el) {
  cena(el, [{ id: 'q', r: 'Quem?', op: ['pessoa', 'lagarto na sombra', 'lagarto que pode se mover'] }, { id: 'a', r: 'ar', a: 0, b: 45, v: 20, u: '°C' }], s => {
    const c = s.q == 0 ? 36.5 + (s.a > 35 ? (s.a - 35) * .12 : s.a < 6 ? -(6 - s.a) * .05 : 0) : s.q == 1 ? s.a + 1 : lim(s.a + 14, 0, 35), cor = mist('#5B9BD5', '#E0443E', lim(c / 42, 0, 1)); const te = (x, v, r) => { const h = v * 2.3; return R(x - 8, 20, 16, 118, '#fff', { r: 8, s: NV, w: 2 }) + C(x, 142, 13, VM, NV, 2) + R(x - 4, 138 - h, 8, h, VM) + T(x, 14, dec(v) + ' °C', { fs: 12 }) + T(x, 170, r, { fs: 11, c: CZ }); };
    const tr = s.q == 0 && s.a < 16 ? Math.sin(s.t * 1.2) * 1.6 : 0; let g = R(110, 20, 140, 134, mist('#CFE3F7', '#FCE0BF', s.a / 45), { r: 12 });
    if (s.q == 0) { g += C(180 + tr, 52, 17, cor, NV, 2) + R(162 + tr, 71, 36, 50, cor, { r: 12, s: NV, w: 2 }) + Ln(172 + tr, 121, 172 + tr, 148, NV, 6) + Ln(188 + tr, 121, 188 + tr, 148, NV, 6); if (s.a > 27) for (let i = 0; i < (s.a - 25) / 2; i++) g += El(160 + acaso(i) * 42, 50 + ((s.t * .5 + acaso(i + 9) * 70) % 76), 2.2, 3.6, '#3BA0E6'); }
    else { if (s.q == 2) g += s.a < 24 ? C(228, 40, 13, '#F5B700', '#D99A1C') : R(116, 60, 128, 14, '#6B7280', { r: 7 }); g += El(182, 116, 40, 12, cor, NV, 2) + El(134, 108, 13, 8, cor, NV, 2) + C(129, 105, 1.8, NV) + Pa('M220 116 q20 2 24 -18', 'none', NV, 5) + Ln(160, 126, 154, 140, NV, 4) + Ln(204, 126, 210, 140, NV, 4); }
    return { f: [360, 176, te(56, s.a, 'ar') + g + te(304, c, 'corpo')], n: s.q == 0 ? (s.a < 16 ? 'Treme e fica pálida: <b>produz e guarda</b> calor. Um casaco ajuda.' : s.a > 27 ? 'Sua e fica vermelha: <b>solta</b> calor.' + (s.a > 40 ? ' No limite: precisa de sombra e muita água.' : '') : 'Conforto: o corpo quase não precisa corrigir.') : s.q == 1 ? `O corpo <b>acompanha</b> o ar. ` + (s.a < 15 ? 'Frio, o lagarto fica lento.' : s.a > 39 ? 'Perigoso até para ele.' : '') : s.a < 24 ? 'Vai para o <b>sol</b> e esquenta acima do ar.' : 'Procura a <b>sombra</b> e a toca. Regula pelo comportamento.' };
  }, true);
};
BW.reacao = function (el) {
  let st = 0, t0 = 0, tm = 0; const L = [];
  el.innerHTML = '<div class="fig" id="fg" style="text-align:center"><button type="button" id="alvo" style="width:100%;height:170px;border:0;border-radius:16px;font:600 19px Poppins,sans-serif;color:#fff;background:#2457D6;touch-action:manipulation">Toque para começar</button></div><div class="placar" id="pl">Nenhuma medida ainda</div><div class="nota" id="nt">Quando ficar <b>verde</b>, toque o mais rápido que puder.</div>';
  const b = $('alvo'), p = (c, t) => { b.style.background = c; b.textContent = t; };
  b.addEventListener('pointerdown', () => {
    if (st == 0) { st = 1; p(VM, 'Espere o verde…'); tm = setTimeout(() => { st = 2; p(VD, 'TOQUE!'); t0 = performance.now(); }, 1200 + Math.random() * 2500); }
    else if (st == 1) { clearTimeout(tm); st = 0; p(LJ, 'Cedo demais! Toque para tentar de novo'); }
    else { const d = Math.round(performance.now() - t0); st = 0; L.push(d); p(AZ, fmt(d) + ' milésimos de segundo. De novo?'); const m = L.reduce((a, x) => a + x, 0) / L.length; $('pl').textContent = `Melhor: ${Math.min(...L)} · Média de ${L.length}: ${Math.round(m)}`; $('nt').innerHTML = `O sinal foi do olho ao cérebro e do cérebro ao dedo. De bicicleta, a 5 m/s, você andaria <b>${dec(5 * m / 1000, 1)} m</b> nesse tempo. ` + (L.length < 5 ? 'Meça 5 vezes: a média vale mais.' : 'Agora repita conversando com alguém.'); }
  });
};
BW.variedade = function (el) {
  const nova = s => { s.P = Array.from({ length: 40 }, (_, i) => s.m ? Math.floor(Math.random() * 5) : 2); s.z = 0; }, CO = ['#F0876B', '#F5C84C', '#6FA8DC', '#7DBB57', '#B79AE0'];
  cena(el, [{ id: 'm', r: 'Como nasceram os filhos?', op: ['sem parceiro (cópias)', 'com dois pais (misturas)'], on: nova }, { id: 'do', bt: 'Soltar uma doença', on: s => { if (!s.P) nova(s); if (!s.z) { s.v = Math.floor(Math.random() * 5); s.z = 1; } } }, { id: 'nv', bt: 'Nova geração', c: 'alt', on: nova }], s => {
    if (!s.P) nova(s); let g = '', v = 0; s.P.forEach((k, i) => { const x = 26 + (i % 10) * 34, y = 26 + Math.floor(i / 10) * 36, mo = s.z && k != s.v; if (!mo) v++; g += C(x, y, 13, mo ? '#E5E7EB' : CO[k], mo ? '#AEB6C5' : NV, 1.5) + (mo ? Ln(x - 6, y - 6, x + 6, y + 6, '#8A93A6', 2) + Ln(x + 6, y - 6, x - 6, y + 6, '#8A93A6', 2) : C(x - 4, y - 2, 1.6, NV) + C(x + 4, y - 2, 1.6, NV)); });
    s.h = s.h || [0, 0, 0, 0]; if (s.z == 1) { s.h[s.m * 2]++; if (!v) s.h[s.m * 2 + 1]++; s.z = 2; }
    return { f: [360, 158, g], n: (!s.z ? 'Cada cor é uma variedade. Neste modelo, só <b>uma</b> cor resiste a cada doença, e não se sabe qual.' : v ? `Sobraram <b>${v} de 40</b>.` + (v == 40 ? ' Sorte: a cópia era a que resistia!' : ' Eles podem refazer a população.') : '<b>Todos caíram.</b> Eram iguais, e nenhum resistia.') + `<br>População perdida: cópias, ${s.h[1]} de ${s.h[0]} vezes; misturas, ${s.h[3]} de ${s.h[2]}.` };
  });
};
BW.dobra = function (el) {
  const TD = [20, 60, 720], big = n => n < 1e6 ? fmt(n) : n < 1e9 ? dec(n / 1e6) + ' milhões' : n < 1e12 ? dec(n / 1e9) + ' bilhões' : dec(n / 1e12) + ' trilhões';
  cena(el, [{ id: 'q', r: 'Onde ficou a comida?', op: ['quente (35 °C)', 'fresca (20 °C)', 'geladeira (5 °C)'] }, { id: 'h', r: 'tempo', a: 0, b: 12, v: 0, u: 'h' }], s => {
    const k = Math.floor(s.h * 60 / TD[s.q]), n = 2 ** k, X = h => 40 + h * 25, Y = v => 142 - v * 3.3; let g = Ln(40, 14, 40, 142) + Ln(40, 142, 348, 142) + [0, 3, 6, 9, 12].map(h => T(X(h), 158, h + ' h', { fs: 11, c: CZ })).join(''); for (let i = 0; i < Math.min(n, 400); i++) g += R(48 + acaso(i) * 284, 18 + acaso(i + 777) * 112, 9, 4.5, '#F5C84C', { r: 2, s: '#B8860B', w: .8 }); if (n > 400) g += R(94, 52, 206, 42, 'rgba(255,255,255,.92)', { r: 10, s: NV }) + T(197, 80, big(n), { fs: 19 }); g += C(X(s.h), 142, 6, LJ);
    return { f: [360, 166, g], n: `${k} ${k == 1 ? 'divisão' : 'divisões'}: <b>${big(n)}</b> ${n == 1 ? 'bactéria' : n < 1e6 ? 'bactérias' : 'de bactérias'}. ` + (s.q == 2 ? 'O frio não mata, mas atrasa muito.' : n > 1e9 ? 'Na prática, o alimento acaba e o crescimento para antes.' : 'Dobra a cada ' + TD[s.q] + ' min.') };
  });
};
BW.brilha = function (el) {
  const nm = ['bactéria', 'verme', 'peixe', 'pedra'];
  cena(el, [{ id: 'q', r: 'Quem recebe o gene?', op: nm }, { id: 'g', r: 'Gene da água-viva', op: ['sem', 'com'] }, { id: 'l', r: 'Luz', op: ['branca', 'azul, no escuro'] }], s => {
    const on = s.g && s.l && s.q < 3, V = '#39E75F', f = s.l ? '#0A1230' : '#EAF4FF', c = on ? V : s.l ? '#2C3C70' : ['#FDEBC8', '#F3E3D3', '#C9D7EA', '#A9AFBA'][s.q], o = s.l ? '#5B6FA8' : NV, h = on ? `<g opacity=".25">` + El(180, 84, 118, 58, V) + '</g>' : ''; let g = R(6, 6, 348, 156, f, { r: 14 }) + h;
    if (s.q == 0) for (let i = 0; i < 9; i++) g += G(70 + (i % 3) * 110, 42 + Math.floor(i / 3) * 42, 1, R(-22, -9, 44, 18, c, { r: 9, s: o, w: 1.6 }), acaso(i) * 50 - 25); if (s.q == 1) g += Pa('M70 110 q34 -70 72 -26 t72 -4 t74 -22', 'none', o, 22) + Pa('M70 110 q34 -70 72 -26 t72 -4 t74 -22', 'none', c, 18); if (s.q == 2) g += Pa('M238 84 L286 56 V112z', c, o, 2) + El(176, 84, 72, 32, c, o, 2) + C(130, 78, 6, '#fff', o) + C(129, 78, 3, NV) + Pa('M170 54 q20 -22 40 2', c, o, 2); if (s.q == 3) g += Pa('M96 128 L112 74 L160 46 L226 56 L262 98 L250 128z', c, o, 2.5);
    return { f: [360, 168, g], n: s.q == 3 ? 'A pedra não tem célula para <b>ler</b> o gene. Um gene sozinho não faz nada.' : !s.g ? `Sem o gene, ${['a', 'o', 'o'][s.q]} ${nm[s.q]} não fabrica a proteína verde.` : !s.l ? 'A proteína já está lá. Agora troque a luz.' : `Brilhou! ${['A', 'O', 'O'][s.q]} ${nm[s.q]} <b>leu</b> uma instrução de água-viva. O código é o mesmo.` };
  });
};
BW.orelhas = function (el) {
  const alvo = [6, 10, 16], ini = s => { s.P = Array.from({ length: 60 }, () => 10 + (Math.random() + Math.random() + Math.random() - 1.5) * 3); s.n = 0; s.H = [10]; };
  const passa = (s, k) => { if (!s.P) ini(s); for (let j = 0; j < k; j++) { const w = s.P.map(v => Math.exp(-((v - alvo[s.c]) ** 2) / 60)), tot = w.reduce((a, b) => a + b, 0), pega = () => { let r = Math.random() * tot, i = 0; while (i < 59 && (r -= w[i]) > 0) i++; return s.P[i]; }; s.P = s.P.map(() => lim((pega() + pega()) / 2 + (Math.random() + Math.random() + Math.random() - 1.5) * (s.v ? 0 : 1.7), 3, 20)); s.n++; s.H.push(s.P.reduce((a, b) => a + b, 0) / 60); } };
  cena(el, [{ id: 'c', r: 'Lugar', op: ['gelado', 'ameno', 'quente'], v: 2 }, { id: 'um', bt: '1 geração', c: 'alt', on: s => passa(s, 1) }, { id: 'de', bt: '10 gerações', on: s => passa(s, 10) }, { id: 'ze', bt: 'Recomeçar', c: 'alt', on: ini }], s => {
    if (!s.P) ini(s); const m = s.H[s.H.length - 1], h = m * 3.6, co = ['#EDEFF3', '#C9A27A', '#D9B48A'][s.c]; let g = R(6, 6, 150, 150, ['#DCEBFB', '#E2F2DE', '#FCE7C8'][s.c], { r: 12 }) + G(92, 112, 1.2, El(0, 12, 26, 15, co, NV, 1.6) + [-10, 12].map(r => G(-22, -6, 1, El(0, -h / 2.4, 4.4, h / 2.4 + 3, co, NV, 1.4), r)).join('') + C(-22, 0, 11, co, NV, 1.6) + C(-26, -2, 1.7, NV) + C(26, 8, 5, '#fff', NV)); const X = i => 186 + i * 160 / Math.max(20, s.n), Y = v => 146 - v * 6.4; g += Ln(186, 14, 186, 146) + Ln(186, 146, 350, 146) + [5, 10, 15, 20].map(v => T(180, Y(v) + 4, v, { fs: 10, a: 'end', c: CZ })).join('') + T(268, 162, 'gerações', { fs: 11, c: CZ }) + T(190, 12, 'orelha média (cm)', { fs: 10, a: 'start', c: CZ }); if (s.H.length > 1) g += Pt(s.H.map((v, i) => [X(i), Y(v)]), LJ, 3); g += C(X(s.n), Y(m), 4.5, LJ);
    return { f: [360, 168, g], n: `Geração ${s.n}: média de <b>${dec(m)} cm</b>, de ${dec(Math.min(...s.P))} a ${dec(Math.max(...s.P))} cm. ` + (!s.n ? 'Já nascem diferentes. Passe as gerações.' : s.n < 8 ? 'Uma geração quase não muda nada.' : 'Nenhuma lebre esticou a orelha: mudou <b>quem teve mais filhotes</b>.') };
  });
};
BW.cofre = function (el) {
  const T0 = [['gaveta no verão, 35 °C', 35], ['armário, 25 °C', 25], ['geladeira, 5 °C', 5], ['cofre, −18 °C', -18]];
  cena(el, [{ id: 'l', r: 'Onde guardar (sempre seco)?', op: T0.map(x => x[0]), v: 1 }, { id: 'a', r: 'tempo', a: 0, b: 40, v: 0, fmt: v => fmt(Math.round(v * v / 2)) + ' anos' }], s => {
    const an = Math.round(s.a * s.a / 2), me = 3 * 2 ** ((25 - T0[s.l][1]) / 5), p = Math.round(100 / (1 + (an / me) ** 3)), k = Math.round(p / 2.5); let g = ''; for (let i = 0; i < 40; i++) { const x = 28 + (i % 10) * 34, y = 34 + Math.floor(i / 10) * 36, v = i * 17 % 40 < k; g += El(x, y + 6, 9, 6, v ? '#C98A4B' : '#C5CAD4', NV, 1.2) + (v ? Pa(`M${x} ${y} V${y - 10} M${x} ${y - 9} q-9 -1 -9 -8 q8 0 9 8 M${x} ${y - 9} q9 -1 9 -8 q-8 0 -9 8`, '#7DBB57', '#3F7D2B', 1.4) : ''); }
    return { f: [360, 164, g], n: `Depois de ${fmt(an)} ${an == 1 ? 'ano' : 'anos'}, germinam cerca de <b>${p}%</b>. ` + (p > 85 ? 'Ótimas.' : p > 50 ? 'Já é hora de plantar e colher sementes novas.' : 'O lote está se perdendo.') + ' Modelo: a cada 5 °C a menos, dura o dobro. Sementes reais variam muito.' };
  });
};
