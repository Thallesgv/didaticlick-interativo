// B28 · Invertebrados
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');
const IL = ' (Valores ilustrativos.)', VE = '#8FCFA0', VF = '#2F7A4A', TE = '#A67B45';
const pol = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">` + Pa('M-6 0 Q-9 -20 -7 -30 H7 Q9 -20 6 0 Z', '#F2B8AE', NV, 1.6) + [-9, -5, 0, 5, 9].map(d => Pa(`M${d * .7} -30 q${d * .5} -8 ${d} -14`, 'none', NV, 1.6)).join('') + '</g>';
const med = (x, y, k, t = 1) => `<g transform="translate(${x} ${y}) scale(${k})">` + Pa('M-22 0 Q-22 -26 0 -26 Q22 -26 22 0 Q11 -5 0 0 Q-11 -5 -22 0 Z', '#DCE9FA', NV, 1.7) + C(0, -11, 6, VM, NV, 1.2) + [-18, -10, 0, 10, 18].map(d => Pa(`M${d} -2 q${5} ${10 * t} 0 ${22 * t}`, 'none', NV, 1.3)).join('') + '</g>';
const estr = (x, y, r, c, b = 5) => { let p = ''; for (let i = 0; i < b * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / b, q = i % 2 ? r * .45 : r; p += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1) + ' '; } return Pa(p + 'Z', c, NV, 1.6); };
// 1
BW.imortal = function (el) {
  const N = ['medusa adulta', 'susto', 'bolinha', 'pólipo', 'medusas novas'], D = ['Tem uns <b>4,5 milímetros</b>. Cabe na unha do mindinho.', 'Falta comida, ou ela se machuca. Encolhe e recolhe os tentáculos.', 'Cai no fundo e vira uma <b>bolinha</b>. As células trocam de função.', 'Em um ou dois dias, volta a ser <b>pólipo</b>, a forma jovem.', 'O pólipo solta medusas <b>iguais</b> à primeira. Pode começar de novo.'];
  cena(el, [{ id: 'k', r: 'etapa', a: 1, b: 5, v: 1, st: 1 }], s => {
    const k = s.k - 1; let g = R(8, 6, 180, 102, '#EAF3FD', { s: NV, w: 1.4, r: 6 }) + Ln(9, 98, 187, 98, '#A67B45', 3); if (k == 0) g += med(98, 58, 1.35); if (k == 1) g += med(98, 74, .95, .4); if (k == 2) g += El(98, 90, 13, 8, '#F2B8AE', NV, 1.8); if (k == 3) g += pol(98, 97, 1.35); if (k == 4) g += pol(44, 97, 1.1) + med(100, 44, .7) + med(150, 64, .7);
    g += T(272, 50, N[k], { fs: 15, c: AZ }) + T(272, 70, 'etapa ' + s.k + ' de 5', { fs: 11, c: CZ }); return { f: [360, 114, g], n: D[k] };
  });
};
BW.filtro = function (el) {
  cena(el, [{ id: 'v', r: 'volume da esponja', a: 10, b: 500, v: 100, st: 10, u: ' mL' }, { id: 'h', r: 'horas', a: 0, b: 24, v: 6, st: 1 }], s => {
    const L = s.v * 200 * s.h / 24 / 1000 * 5, z = .55 + Math.sqrt(s.v / 500) * .5; let g = Ln(8, 104, 190, 104, '#A67B45', 3) + `<g transform="translate(98 103) scale(${z})">` + Pa('M-30 0 Q-40 -50 -24 -78 H24 Q40 -50 30 0 Z', '#F0C987', NV, 1.8) + El(0, -78, 24, 7, '#C98B4A', NV, 1.6); for (let i = 0; i < 16; i++) g += C(-24 + (i % 4) * 16, -14 - Math.floor(i / 4) * 16, 2.6, '#8A5A33'); g += '</g>'; for (const d of [-1, 1]) for (const y of [84, 66]) g += Ln(98 + d * 74, y, 98 + d * 48, y, AZ, 2.2) + Pa(`M${98 + d * 53} ${y - 4} l${-d * 6} 4 l${d * 6} 4`, 'none', AZ, 2.2); g += Pa(`M98 ${98 - 78 * z} v-14 M93 ${90 - 78 * z} l5 -7 l5 7`, 'none', AZ, 2.4);
    g += T(272, 46, fmt(Math.round(L)) + ' L', { fs: 21, c: AZ }) + T(272, 64, 'de água filtrada', { fs: 11, c: CZ }); return { f: [360, 114, g], n: 'A água entra pelos <b>poros</b> dos lados e sai por cima. A esponja come o que fica preso.' + IL };
  });
};
// 2
BW.verme = function (el) {
  const N = ['ovo na água', 'larva', 'caramujo', 'outra larva', 'gente'], D = ['Fezes caem no rio, com <b>ovos</b>.', 'Do ovo sai uma larva que nada até um <b>caramujo</b>.', 'Dentro dele, uma larva vira <b>milhares</b>.', 'Saem para a água e furam a <b>pele</b> de quem entra.', 'Os vermes moram nas <b>veias do intestino</b>. Põem ovos, e recomeça.'];
  cena(el, [{ id: 'k', r: 'etapa', a: 1, b: 5, v: 1, st: 1 }], s => {
    const k = s.k - 1; let g = R(8, 60, 184, 48, '#CFE0F7', { s: 'none', r: 4 }) + Pa('M8 60 q11 -6 23 0 t23 0 t23 0 t23 0 t23 0 t23 0 t23 0 t23 0', 'none', AZ, 1.8); if (k == 0) g += El(100, 82, 20, 11, '#F5DFA8', NV, 1.8) + Pa('M108 73 l7 -9 l1 11 Z', '#F5DFA8', NV, 1.6); if (k == 1) g += El(90, 84, 17, 8, '#F0C7AE', NV, 1.7) + [-10, -3, 4, 11].map(d => Ln(90 + d, 92, 88 + d, 99, NV, 1.3) + Ln(90 + d, 76, 88 + d, 69, NV, 1.3)).join(''); if (k == 2) g += C(98, 78, 21, '#C98B4A', NV, 1.8) + Pa('M98 78 m0 -3 q7 0 6 7 q-3 8 -12 4 q-8 -7 0 -16 q12 -8 19 5', 'none', NV, 1.6) + Pa('M84 97 q-28 6 -32 -4 q14 1 24 -6 Z', '#E8CFA8', NV, 1.6); if (k == 3) for (const [x, y] of [[50, 74], [90, 90], [130, 74], [154, 92]]) g += El(x, y, 9, 4.4, '#F0C7AE', NV, 1.4) + Pa(`M${x + 9} ${y} h14 l6 -5 M${x + 23} ${y} l6 5`, 'none', NV, 1.6); if (k == 4) g += C(100, 24, 12, '#F0C7AE', NV, 1.7) + Pa('M80 74 V48 Q80 38 100 38 Q120 38 120 48 V74 Z', '#F7821F', NV, 1.7) + R(84, 74, 12, 24, '#F0C7AE', { s: NV, w: 1.5 }) + R(104, 74, 12, 24, '#F0C7AE', { s: NV, w: 1.5 });
    g += T(274, 46, N[k], { fs: 17, c: AZ }) + T(274, 66, 'etapa ' + s.k + ' de 5', { fs: 11, c: CZ }); return { f: [360, 114, g], n: D[k] };
  });
};
BW.barreira = function (el) {
  cena(el, [{ id: 'e', r: 'Esgoto tratado', op: ['não', 'sim'] }, { id: 'r', r: 'Remédio para os doentes', op: ['não', 'sim'] }, { id: 'a', r: 'anos', a: 0, b: 15, v: 5, st: 1 }], s => {
    let c = 30; for (let i = 0; i < s.a; i++) { const eq = s.e ? 1 : 30; c = c + (eq - c) * (s.e ? .3 : .45); if (s.r && i % 5 == 0) c *= .25; } const n = Math.round(c / 100 * 60); let g = ''; for (let i = 0; i < 60; i++) { const x = 22 + (i % 12) * 15, y = 20 + Math.floor(i / 12) * 19; g += C(x, y - 4, 3.6, (i * 37) % 60 < n ? VM : VE, NV, .9) + R(x - 4, y, 8, 8, (i * 37) % 60 < n ? VM : VE, { s: NV, w: .9, r: 2 }); }
    g += T(278, 48, Math.round(c) + '%', { fs: 24, c: c > 12 ? VM : VD }) + T(278, 66, 'com o verme', { fs: 11, c: CZ }); return { f: [360, 114, g], n: (s.e && s.r ? 'O remédio cura já, e o esgoto tratado <b>impede a volta</b>.' : s.r ? 'O remédio cura, mas a água suja <b>traz de volta</b>.' : s.e ? 'Sem ovos na água, o ciclo se <b>quebra</b> aos poucos.' : 'Sem mudar nada, tudo fica como está.') + IL };
  });
};
// 3
BW.lula = function (el) {
  cena(el, [{ id: 'p', r: 'profundidade', a: 0, b: 1000, v: 200, st: 50, u: ' m' }], s => {
    const l = Math.exp(-s.p / 90), v = Math.round(200 * l + 14), L = s.p >= 850 && s.p <= 950; let g = R(8, 6, 184, 102, `rgb(${Math.round(20 + 130 * l)},${Math.round(30 + 170 * l)},${Math.round(60 + 185 * l)})`, { s: NV, w: 1.5, r: 5 }) + Ln(150, 7, 150, 42, '#fff', 1.2) + R(141, 42, 18, 13, '#C4CBDA', { s: '#fff', w: 1.2, r: 2 }) + C(150, 48, 3.6, NV, '#fff', 1); if (L) { g += Pa('M44 30 L30 48 L36 52 L36 72 Q48 82 60 72 L60 52 L66 48 Z', '#D9614C', '#fff', 1.5) + C(41, 68, 4, '#fff', NV, 1.2) + C(55, 68, 4, '#fff', NV, 1.2); for (let i = 0; i < 6; i++) g += Pa(`M${39 + i * 3.6} 77 q${i * 3 - 8} 12 ${i * 4 - 10} 24`, 'none', '#D9614C', 2.6); g += Pa('M60 74 Q100 98 144 64', 'none', '#D9614C', 2.8) + C(144, 63, 4.5, '#D9614C', '#fff', 1.2); } else if (s.p < 250) for (const [x, y] of [[50, 40], [90, 70], [60, 86]]) g += El(x, y, 10, 4.6, '#F7C948', NV, 1.2) + Pa(`M${x + 9} ${y} l7 -5 v10 Z`, '#F7C948', NV, 1.1);
    g += T(274, 36, L ? 'lula-gigante!' : s.p < 200 ? 'zona clara' : s.p < 850 ? 'penumbra' : 'escuro', { fs: 16, c: L ? VM : AZ }) + T(274, 62, 'luz do Sol', { fs: 11 }) + barra(212, 70, 124, 11, l, '#F5B700'); return { f: [360, 114, g], n: L ? 'Foi por volta de <b>900 metros</b>, no Japão, que a câmera a pegou. Mais de quinhentas fotos!' : 'Desça a câmera com a isca até achar alguém grande.' };
  });
};
BW.concha = function (el) {
  const N = ['caracol', 'mexilhão', 'polvo'], D = ['<b>Gastrópode</b>: uma concha só, enrolada. Raspa a comida com a rádula.', '<b>Bivalve</b>: duas conchas. Sem cabeça, filtra a água pelas brânquias.', '<b>Cefalópode</b>: sem concha de fora. Oito braços, bom cérebro e três corações.'];
  cena(el, [{ id: 'k', r: 'Molusco', op: N }], s => {
    const k = s.k; let g = Ln(8, 100, 192, 100, '#A67B45', 3); if (k == 0) g += Pa('M40 99 Q36 86 58 86 H128 Q148 84 148 64 L156 64 Q162 96 140 99 Z', '#E8CFA8', NV, 1.8) + C(88, 62, 27, '#C98B4A', NV, 1.9) + Pa('M88 62 q8 0 7 8 q-4 9 -14 4 q-9 -9 1 -19 q15 -9 23 6', 'none', NV, 1.8) + Ln(149, 64, 145, 50, NV, 1.7) + Ln(155, 64, 158, 50, NV, 1.7) + C(145, 49, 2.4, NV) + C(158, 49, 2.4, NV); if (k == 1) g += Pa('M50 84 Q60 30 130 34 Q158 44 150 76 Z', '#3B4C7A', NV, 1.9) + Pa('M50 86 Q90 112 146 92 L150 78 Z', '#5D72A8', NV, 1.9) + Pa('M66 72 Q80 46 128 46 M78 74 Q92 58 138 60', 'none', '#9FB0DA', 1.6); if (k == 2) { g += Pa('M76 62 Q66 18 100 16 Q134 18 124 62 Z', '#D9614C', NV, 1.9) + C(90, 54, 5, '#fff', NV, 1.4) + C(110, 54, 5, '#fff', NV, 1.4) + C(90, 54, 2, NV) + C(110, 54, 2, NV); for (let i = 0; i < 8; i++) { const x = 77 + i * 6.6; g += Pa(`M${x} 62 q${(i - 3.5) * 7} 18 ${(i - 3.5) * 14} 34`, 'none', NV, 6) + Pa(`M${x} 62 q${(i - 3.5) * 7} 18 ${(i - 3.5) * 14} 34`, 'none', '#D9614C', 3.6); } }
    g += T(274, 50, N[k], { fs: 18, c: AZ }) + T(274, 70, ['1 concha', '2 conchas', 'nenhuma por fora'][k], { fs: 12, c: CZ }); return { f: [360, 114, g], n: D[k] };
  });
};
// 4
BW.orelha = function (el) {
  cena(el, [{ id: 'q', r: 'Tratamento', op: ['sem sanguessuga', 'com sanguessuga'] }, { id: 'd', r: 'dias', a: 0, b: 10, v: 2, st: 1 }], s => {
    const veia = lim((s.d - 3) / 5, 0, 1), sg = s.q ? .12 : lim(s.d / 4, 0, 1), ok = s.q || s.d < 3, c = `rgb(${Math.round(244 - 130 * sg)},${Math.round(199 - 120 * sg)},${Math.round(190 - 20 * sg)})`; let g = Pa('M70 88 Q48 60 60 32 Q80 6 110 20 Q134 40 116 64 Q108 74 106 88 Q92 106 70 88 Z', c, NV, 2) + Pa('M76 72 Q66 50 78 36 Q94 26 106 38 Q112 52 98 60 Q92 70 92 80', 'none', NV, 1.7) + Ln(64, 92, 116, 92, NV, 1.4, '3 3'); if (s.q && s.d < 8) g += Pa('M112 26 q18 -10 26 4 q6 14 -4 22', 'none', NV, 10) + Pa('M112 26 q18 -10 26 4 q6 14 -4 22', 'none', '#5C6B3A', 7);
    g += T(270, 34, 'sangue parado', { fs: 11 }) + barra(208, 42, 124, 11, sg, VM) + T(270, 76, 'veias novas', { fs: 11 }) + barra(208, 84, 124, 11, ok ? veia : 0, AZ); return { f: [360, 114, g], n: (s.q ? 'Ela tira o excesso e <b>afina</b> o sangue, até as veias se religarem.' : s.d < 3 ? 'O sangue entra pela artéria e <b>não consegue sair</b>.' : 'Sem saída, o sangue coagula, e o tecido <b>morre</b>.') + IL };
  });
};
BW.anel = function (el) {
  cena(el, [{ id: 't', r: 'passo do movimento', a: 0, b: 12, v: 0, st: 1 }], s => {
    let g = R(0, 78, 360, 36, '#EBD9BC', { s: 'none' }) + Ln(4, 78, 356, 78, '#A67B45', 2.2); let x = 30 + s.t * 7; for (let i = 13; i >= 0; i--) { const f = (Math.sin((i - s.t * 1.2) * .75) + 1) / 2, w = 9 + 9 * f, h = 25 - 11 * f; g += R(x, 60 - h / 2 + 5, w, h, i % 14 == 4 ? '#E8A08C' : '#D98C7A', { s: NV, w: 1.3, r: 4 }); x += w - 1; }
    g += T(180, 26, 'anel fino: estica · anel grosso: segura', { fs: 11.5, c: AZ }) + T(180, 100, 'cada anel tem músculos, nervos e cerdas próprios', { fs: 10.5, c: '#8A5A33' }); return { f: [360, 114, g], n: 'A onda corre pelos <b>anéis</b>. Sem osso, ela se apoia na água de dentro do corpo.' };
  });
};
// 5
BW.danca = function (el) {
  cena(el, [{ id: 'a', r: 'ângulo da flor com o Sol', a: -90, b: 90, v: 40, st: 10, u: '°' }, { id: 'd', r: 'distância', a: 200, b: 4000, v: 1000, st: 200, u: ' m' }], s => {
    const r = s.a / 57.3, z = 14 + s.d / 4000 * 22, x = 74, y = 58; let g = R(18, 6, 112, 104, '#F6D98A', { s: NV, w: 1.6, r: 5 }); for (let i = 0; i < 30; i++) g += C(28 + (i % 6) * 18.4 + (Math.floor(i / 6) % 2) * 5, 16 + Math.floor(i / 6) * 21, 7, 'none', '#D9AE4A', 1.1); const x2 = x + z * Math.sin(r), y2 = y - z * Math.cos(r); let p = `M${x - z * Math.sin(r)} ${y + z * Math.cos(r)} `; for (let i = 1; i <= 8; i++) { const t = -1 + i / 4, o = i % 2 ? 4 : -4; p += `L${x + z * t * Math.sin(r) + o * Math.cos(r)} ${y - z * t * Math.cos(r) + o * Math.sin(r)} `; } g += Pa(p, 'none', VM, 2.4) + `<g transform="translate(${x2} ${y2}) rotate(${s.a})">` + El(0, 2, 6, 10, '#F5B700', NV, 1.5) + Ln(-5, 0, 5, 0, NV, 2) + Ln(-5, 5, 5, 5, NV, 2) + '</g>';
    const cx = 200, cy = 92; g += R(cx - 9, cy - 8, 18, 16, '#F5B700', { s: NV, w: 1.4, r: 2 }) + Ln(cx, cy - 10, cx, 26, '#F5B700', 2, '3 3') + C(cx, 17, 9, '#F7C948', NV, 1.3) + Ln(cx, cy - 8, cx + 58 * Math.sin(r), cy - 8 - 58 * Math.cos(r), AZ, 2) + [0, 1, 2, 3, 4].map(i => C(cx + 58 * Math.sin(r) + 5 * Math.cos(i * 1.257), cy - 8 - 58 * Math.cos(r) + 5 * Math.sin(i * 1.257), 3.6, '#E58AB0', NV, .9)).join('') + T(312, 52, dec(s.d / 1000, 1) + ' s', { fs: 19, c: VM }) + T(312, 68, 'de rebolado', { fs: 10.5, c: CZ }); return { f: [360, 114, g], n: 'No favo escuro, <b>para cima</b> quer dizer “rumo ao Sol”. O tempo do rebolado diz a distância: perto de 1 segundo por quilômetro.' };
  });
};
BW.patas = function (el) {
  const N = ['inseto', 'aracnídeo', 'crustáceo', 'miriápode'], P = ['6 patas', '8 patas', '10 ou mais', 'muitas'], A = ['1 par de antenas', 'sem antenas', '2 pares de antenas', '1 par de antenas'], D = ['Formiga, abelha, barata. É o <b>único</b> invertebrado que voa.', 'Aranha, escorpião, carrapato. Come líquido.', 'Caranguejo, camarão e o tatuzinho-de-jardim.', 'Lacraia, um par por anel, e piolho-de-cobra, <b>dois</b>.'];
  cena(el, [{ id: 'k', r: 'Grupo', op: N }], s => {
    const k = s.k; let g = ''; const pt = (x, y, d, a, b) => Pa(`M${x} ${y} l${d * a} ${-6} l${d * b} ${16}`, 'none', NV, 1.8);
    if (k == 0) { for (const d of [-1, 1]) for (let i = 0; i < 3; i++) g += Pa(`M100 ${44 + i * 9} L${100 + d * 26} ${34 + i * 15} L${100 + d * 34} ${46 + i * 18}`, 'none', NV, 1.9); g += Pa('M96 22 Q90 10 80 10 M104 22 Q110 10 120 10', 'none', NV, 1.6) + C(100, 28, 9, '#C9764A', NV, 1.7) + El(100, 50, 9, 13, '#C9764A', NV, 1.7) + El(100, 82, 13, 20, '#C9764A', NV, 1.7); }
    if (k == 1) { for (const d of [-1, 1]) for (let i = 0; i < 4; i++) g += Pa(`M100 ${42 + i * 5} L${100 + d * 32} ${18 + i * 16} L${100 + d * 46} ${34 + i * 19}`, 'none', NV, 1.9); g += El(100, 46, 13, 13, '#8A6A5A', NV, 1.7) + El(100, 78, 19, 21, '#8A6A5A', NV, 1.7); }
    if (k == 2) { for (const d of [-1, 1]) { for (let i = 0; i < 4; i++) g += Pa(`M${100 + d * 26} ${62 + i * 5} L${100 + d * 48} ${58 + i * 9} L${100 + d * 54} ${72 + i * 10}`, 'none', NV, 2); g += Pa(`M${100 + d * 26} 50 Q${100 + d * 56} 48 ${100 + d * 50} 24`, 'none', NV, 5) + El(100 + d * 50, 20, 11, 9, '#E3483A', NV, 1.7) + Ln(100 + d * 7, 40, 100 + d * 9, 28, NV, 1.7) + C(100 + d * 9, 26, 3, NV) + Ln(100 + d * 13, 42, 100 + d * 24, 32, NV, 1.2); } g += El(100, 62, 33, 22, '#E3483A', NV, 1.9); }
    if (k == 3) { for (let i = 0; i < 12; i++) g += Ln(32 + i * 12, 62, 28 + i * 12, 82, NV, 1.7) + Ln(32 + i * 12, 54, 28 + i * 12, 34, NV, 1.7); for (let i = 0; i < 12; i++) g += R(25 + i * 12, 49, 13, 18, '#B5653A', { s: NV, w: 1.4, r: 4 }); g += Pa('M170 52 L188 38 M170 64 L188 78', 'none', NV, 1.6); }
    g += T(278, 46, P[k], { fs: 18, c: AZ }) + T(278, 66, A[k], { fs: 11.5, c: CZ }); return { f: [360, 114, g], n: D[k] };
  });
};
// 6
BW.azul = function (el) {
  cena(el, [{ id: 'q', r: 'Vacina a testar', op: ['lote limpo', 'lote com bactéria'] }, { id: 'm', r: 'minutos', a: 0, b: 60, v: 0, st: 5 }], s => {
    const c = s.q ? lim(s.m / 45, 0, 1) : 0; let g = ''; for (const [x, t] of [[62, 'água pura'], [136, 'vacina']]) { const cc = x > 100 ? c : 0; g += Pa(`M${x - 14} 14 V84 Q${x - 14} 98 ${x} 98 Q${x + 14} 98 ${x + 14} 84 V14`, '#fff', NV, 1.9) + Pa(`M${x - 13} 44 V84 Q${x - 13} 97 ${x} 97 Q${x + 13} 97 ${x + 13} 84 V44 Z`, cc > .9 ? '#4A6FC9' : '#A9C4F2', 'none', 0); if (cc > 0) for (let i = 0; i < Math.round(cc * 22); i++) g += C(x - 9 + (i % 5) * 4.6, 92 - Math.floor(i / 5) * 10, 3.2, '#2B4C9E'); g += T(x, 110, t, { fs: 10 }); }
    g += T(272, 48, c > .9 ? 'virou gel!' : s.m >= 45 ? 'continua líquido' : 'esperando', { fs: 17, c: c > .9 ? VM : s.m >= 45 ? VD : CZ }) + T(272, 70, c > .9 ? 'lote reprovado' : s.m >= 45 ? 'lote aprovado' : 'leva uns 45 minutos', { fs: 11.5, c: CZ }); return { f: [360, 116, g], n: 'As células do sangue azul <b>coagulam</b> ao menor sinal de bactéria.' + IL };
  });
};
BW.muda = function (el) {
  cena(el, [{ id: 'd', r: 'dias', a: 0, b: 80, v: 10, st: 2 }], s => {
    const f = s.d % 20, m = Math.floor(s.d / 20), tr = f < 4 && s.d > 3, z = .5 + m * .14, b = z * (.82 + .18 * f / 20); let g = Ln(8, 104, 192, 104, '#A67B45', 3); const cr = (x, y, k, c, o) => `<g transform="translate(${x} ${y}) scale(${k})" opacity="${o}">` + [-1, 1].map(d => [0, 1, 2].map(i => Pa(`M${d * 24} ${2 + i * 5} l${d * 18} ${-2 + i * 3} l${d * 5} 13`, 'none', NV, 2)).join('') + Pa(`M${d * 24} -8 q${d * 24} -4 ${d * 20} -22`, 'none', NV, 4) + El(d * 45, -32, 10, 8, c, NV, 1.8)).join('') + El(0, 0, 31, 20, c, NV, 2) + '</g>'; if (tr) g += cr(165, 92, .34 + (m - 1) * .06, '#E6E9F2', .8); g += cr(82, 78, tr ? z : z, tr ? '#F5B8AC' : '#E3483A', 1);
    g += T(276, 30, 'tamanho da casca', { fs: 11 }) + barra(214, 38, 124, 11, z, VM) + T(276, 68, 'tamanho do corpo', { fs: 11 }) + barra(214, 76, 124, 11, tr ? z * .8 : b * .98, AZ) + T(276, 106, m + (m == 1 ? ' muda' : ' mudas'), { fs: 12, c: CZ }); return { f: [360, 114, g], n: (tr ? 'Casca nova, ainda <b>mole</b>. É a hora de se esconder.' : 'O corpo cresce por dentro, mas a casca <b>não</b>. Vai ficar apertado.') + IL };
  });
};
// 7
BW.floresta = function (el) {
  cena(el, [{ id: 'e', r: 'estrelas-do-mar', a: 0, b: 100, v: 100, st: 5, u: '%' }, { id: 'a', r: 'anos', a: 0, b: 10, v: 5, st: 1 }], s => {
    const f = s.a / 10, o = lim(.15 + (1 - s.e / 100) * f * .95, 0, 1), k = lim(1 - (1 - s.e / 100) * f * 1.05, .04, 1); let g = R(8, 6, 184, 102, '#DDEBFA', { s: NV, w: 1.5, r: 5 }) + R(9, 96, 182, 11, '#D9C49A', { s: 'none' }); for (let i = 0; i < Math.round(k * 9); i++) { const x = 20 + ((i * 4) % 9) * 20; g += Pa(`M${x} 97 q-9 -20 0 -40 t0 -38`, 'none', '#7A8B3A', 4) + El(x + 6, 48, 6, 2.6, '#9DAF4E', NV, .8) + El(x - 6, 70, 6, 2.6, '#9DAF4E', NV, .8); } for (let i = 0; i < Math.round(o * 16); i++) { const x = 16 + ((i * 7) % 16) * 11.2; g += C(x, 94, 4.4, '#5B3B7A', NV, 1) + [-60, -20, 20, 60].map(a => Ln(x, 94, x + 8.5 * Math.sin(a / 57.3), 94 - 8.5 * Math.cos(a / 57.3), '#5B3B7A', 1.2)).join(''); } for (let i = 0; i < Math.round(s.e / 25); i++) g += estr(34 + i * 44, 86, 11, '#F7821F', 8);
    g += T(276, 28, 'ouriços', { fs: 11 }) + barra(214, 36, 124, 11, o, '#5B3B7A') + T(276, 72, 'floresta de algas', { fs: 11 }) + barra(214, 80, 124, 11, k, '#7A8B3A'); return { f: [360, 114, g], n: (s.e > 60 ? 'A estrela come ouriços, e as algas <b>crescem</b>.' : 'Sem quem os coma, os ouriços <b>devoram</b> a floresta de algas.') + IL };
  });
};
BW.pezinho = function (el) {
  cena(el, [{ id: 'p', r: 'água na bombinha', a: 0, b: 100, v: 20, st: 5, u: '%' }], s => {
    const h = Math.min(14 + s.p * .7, 67), cola = s.p >= 80; let g = R(20, 8, 160, 18, '#F7821F', { s: NV, w: 1.7, r: 5 }) + Ln(14, 100, 190, 100, '#A67B45', 4); for (const x of [50, 100, 150]) { const e = 9 - s.p * .055; g += El(x, 17, e, e * .8, '#A9C4F2', NV, 1.4) + R(x - 5, 26, 10, h, '#A9C4F2', { s: NV, w: 1.5, r: 3 }) + El(x, 28 + h, 10, 4, '#F2B8AE', NV, 1.5); }
    g += T(272, 50, cola ? 'grudou' : 'solto', { fs: 19, c: cola ? VD : CZ }) + T(272, 70, 'pé ambulacral', { fs: 11, c: CZ }); return { f: [360, 114, g], n: 'A bombinha <b>aperta</b>, a água entra e o pé estica. Centenas deles, em turnos, movem a estrela.' };
  });
};
// 8
BW.dardo = function (el) {
  cena(el, [{ id: 'q', r: 'Toxina do caracol', op: ['sem', 'com'] }, { id: 'd', r: 'sinais de dor', a: 0, b: 10, v: 6, st: 1 }], s => {
    const p = s.q ? Math.round(s.d * .15) : s.d; let g = Pa('M6 44 H76 Q90 44 90 32 H104 V82 H90 Q90 70 76 70 H6', '#F8DFB0', NV, 1.8) + Pa('M184 28 H150 Q140 28 140 40 V76 Q140 86 150 86 H184', '#CFE0F7', NV, 1.8); for (const y of [44, 57, 70]) { g += R(99, y - 5, 10, 10, s.q ? '#5B3B7A' : '#fff', { s: NV, w: 1.4, r: 2 }); } for (let i = 0; i < p; i++) g += C(114 + (i % 3) * 8, 38 + Math.floor(i / 3) * 12, 2.8, VM); for (let i = 0; i < s.d; i++) g += Ln(12 + i * 6.6, 52, 12 + i * 6.6, 62, LJ, 2.4); g += T(48, 88, 'nervo da dor', { fs: 9.5 }) + T(166, 102, 'medula', { fs: 9.5 });
    g += T(276, 38, 'dor sentida', { fs: 11 }) + barra(214, 46, 124, 12, p / 10, VM) + T(276, 86, s.q ? 'porta fechada' : 'porta aberta', { fs: 14, c: s.q ? VD : VM }); return { f: [360, 114, g], n: (s.q ? 'A toxina <b>tampa</b> a entrada de cálcio. Quase nenhum recado passa.' : 'O sinal abre portas de <b>cálcio</b>, e o recado de dor segue.') + IL };
  });
};
