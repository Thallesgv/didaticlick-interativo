// C20 Prevenção da Gravidez e das ISTs: simulações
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
const vir = (x, y, r, f = '#F7B5BC') => N_(8).map(i => Ln(x + r * .9 * Math.cos(i * .785), y + r * .9 * Math.sin(i * .785), x + r * 1.5 * Math.cos(i * .785), y + r * 1.5 * Math.sin(i * .785), VM, 1.6)).join('') + C(x, y, r, f, NV, 1.2);
const esp = (x, y, z = 0) => Pa(`M${x} ${y} q-6 ${z} -11 0 t-9 0`, 'none', AZ, 1.4) + El(x + 3, y, 4.5, 3, AZ);
BW.encontro = function (el) {
  cena(el, [{ id: 'r', r: 'dia da relação', a: 1, b: 28, v: 8 }, { id: 'o', r: 'dia em que o óvulo sai', a: 8, b: 24, v: 14 }], s => {
    const X = d => 12 + (d - 1) * 7.5, ok = s.r >= s.o - 5 && s.r <= s.o + 1; let b = R(0, 0, 230, 150, '#FDF3F5', { r: 6 }) + N_(28).map(i => R(X(i + 1), 62, 6.6, 26, i + 1 >= s.o - 5 && i + 1 <= s.o + 1 ? '#FDE7D2' : '#E6ECF6', { r: 2 })).join('') + R(X(s.r), 40, Math.min(5.5, 28 - s.r + .9) * 7.5, 12, '#8FC1EA', { s: NV, w: 1.2, r: 5 }) + esp(X(s.r) + 6, 28) + R(X(s.o), 98, 14, 12, '#FBE08A', { s: NV, w: 1.2, r: 5 }) + C(X(s.o) + 6, 126, 8, '#FBE08A', NV, 1.4);
    b += T(4, 146, 'dia 1', { fs: 10, a: 'start', c: CZ }) + T(226, 146, 'dia 28', { fs: 10, a: 'end', c: CZ }) + Ln(X(s.r) + 3, 40, X(s.r) + 3, 90, AZ, 1.6, '3 3') + lado(50, 'encontro?', ok ? 'pode' : 'não', ok ? VM : VD, 20);
    return { f: [345, 150, b], n: ok ? (s.r < s.o ? 'Ele chegou antes e <b>esperou</b> o óvulo.' : 'O óvulo ainda estava lá.') + ' Pode haver gravidez.' : s.r > s.o ? 'O óvulo já se desfez. Mas quem sabia o dia certo?' : 'Os espermatozoides morreram antes. Se o óvulo <b>adiantar</b>, tudo muda: experimente.' };
  });
};
BW.divide = function (el) {
  cena(el, [{ id: 'd', r: 'dias depois do encontro', a: 0, b: 10, v: 0 }], s => {
    const n = [1, 1, 4, 8, 16, 64, 100, 120, 150, 200, 256][s.d] * (s.d == 1 ? 2 : 1), P = [[30, 70], [58, 40], [84, 26], [112, 26], [138, 38], [158, 62], [176, 82], [180, 90], [183, 94], [186, 97], [188, 100]][s.d]; let b = R(0, 0, 230, 156, '#FDF3F5', { r: 6 }) + Pa('M22 84 Q46 10 98 14 Q140 16 164 62', 'none', '#F3C2CE', 26) + Pa('M146 52 q40 -10 76 6 v88 h-56 q-34 -44 -20 -94z', '#F3A6B8', NV, 1.8) + Pa('M166 68 q24 -6 44 4 v60 h-34 q-20 -32 -10 -64z', '#FBE9ED', NV, 1) + El(20, 104, 16, 12, '#FBE08A', NV, 1.6);
    const q = Math.min(n, 30), r = s.d < 5 ? 12 / Math.sqrt(Math.max(1, q)) * 1.05 : 2.6; b += s.d < 5 ? N_(q).map(i => { const a = i * 2.4, m = q == 1 ? 0 : 11 * Math.sqrt((i + .5) / q); return C(P[0] + m * Math.cos(a), P[1] + m * Math.sin(a), Math.max(3.2, r), '#FBE08A', NV, 1); }).join('') : C(P[0], P[1], 13, '#fff', NV, 1) + N_(16).map(i => C(P[0] + 12 * Math.cos(i * .3927), P[1] + 12 * Math.sin(i * .3927), 2.8, '#FBE08A', NV, .8)).join('') + N_(5).map(i => C(P[0] - 6 + (i % 3) * 4, P[1] + 5 + (i > 2 ? 3 : 0), 2.4, LJ)).join('');
    b += lado(40, 'dia', String(s.d), NV, 20) + lado(94, 'células, umas', String(n), LJ, 20);
    return { f: [345, 156, b], n: s.d == 0 ? 'Uma célula só, com metade da mãe e metade do pai.' : s.d < 4 ? 'Divide-se <b>sem crescer</b>: as células ficam menores.' : s.d < 6 ? 'Uma bolinha chega ao útero.' : s.d < 9 ? 'Ela <b>gruda</b> no forro. Começa a soltar hCG.' : 'Agora o hCG passa ao sangue. Em poucos dias, o <b>teste</b> o acha.' };
  });
};
BW.semanas = function (el) {
  const D = [[4, .2, .1, 'Um grão. O coração vai começar a bater.'], [8, 1.6, 1, 'Coração batendo, dedos aparecendo.'], [12, 6, 14, 'Já tem todos os órgãos, miúdos. Mexe-se.'], [16, 12, 100, 'Faz caretas. Os ossos endurecem.'], [20, 25, 330, 'A mãe sente os chutes.'], [24, 30, 600, 'Ouve sons. Fora, só com UTI.'], [28, 37, 1000, 'Abre os olhos.'], [32, 42, 1700, 'Engorda e treina a respiração.'], [36, 47, 2600, 'Vira de cabeça para baixo.'], [40, 50, 3300, 'Pronto. Pode nascer.']];
  cena(el, [{ id: 'w', r: 'semanas de gravidez', a: 4, b: 40, v: 12, p: 4 }], s => {
    const d = D[lim(Math.round(s.w / 4) - 1, 0, 9)], k = Math.max(.08, d[1] / 50 * 1.55), j = Math.sin(s.t / 14) * (s.w > 8 ? 3 : 0); let b = R(0, 0, 230, 176, '#101828', { r: 6 }) + Pa('M115 8 L214 158 Q115 184 16 158z', '#2A3347', '#4B5870', 1.5) + El(115, 104, 26 + 52 * k / 1.5, 18 + 46 * k / 1.5, '#0B1020', '#6B7A99', 1.4);
    b += G(115, 100, k, Pa('M-4 -20 a15 15 0 1 1 14 22 q12 8 8 22 q-6 16 -24 12 q-18 -6 -14 -24 q2 -10 12 -14 q-10 -8 4 -18z', '#C9D2E3', '#fff', 1.4 / k) + Pa('M-2 10 q10 0 14 -8 M-6 34 q12 4 18 -8', 'none', '#6B7A99', 3), j - 20);
    b += lado(36, 'tamanho', dec(d[1], d[1] < 10 ? 1 : 0) + ' cm', LJ) + lado(90, 'peso', d[2] < 1 ? 'menos de 1 g' : d[2] < 1000 ? d[2] + ' g' : dec(d[2] / 1000, 1) + ' kg', NV, 15) + lado(140, 'faltam', 40 - s.w + ' semanas', CZ, 13);
    return { f: [345, 176, b], n: d[3] + ' (Valores aproximados.)' };
  }, true);
};
BW.dia24 = function (el) {
  cena(el, [{ id: 'm', r: 'mamadas por dia', a: 6, b: 12, v: 8 }, { id: 'e', r: 'escola e lição (h)', a: 0, b: 8, v: 6 }, { id: 'o', r: 'sono (h)', a: 4, b: 9, v: 8 }, { id: 'a', r: 'Quem ajuda', op: ['ninguém', 'o pai', 'pai e avós'] }], s => {
    const f = [1, .55, .3][s.a], be = (s.m * .5 + 2.5 + 1.5) * f, ca = 3, u = be + s.e + s.o + ca, L = [['bebê', be, LJ], ['escola', s.e, AZ], ['sono', s.o, RX], ['casa e comida', ca, '#8FA3C8']]; let x = 10, b = R(0, 0, 345, 150, '#F7F9FD', { r: 6 }); const K = 13; L.forEach((l, i) => { const w = l[1] * K; b += R(x, 34, w, 34, l[2], { s: '#fff', w: 1 }); x += w; b += R(14 + (i % 2) * 160, 94 + (i >> 1) * 20, 11, 11, l[2], { r: 2 }) + T(30 + (i % 2) * 160, 104 + (i >> 1) * 20, `${l[0]}: ${dec(l[1], 1)} h`, { fs: 12, a: 'start', c: NV }); });
    b += Ln(10 + 24 * K, 24, 10 + 24 * K, 78, NV, 2.5) + T(10 + 24 * K, 18, '24 h', { fs: 12, a: 'end' }) + T(14, 18, u > 24.05 ? `passou ${dec(u - 24, 1)} h` : `sobram ${dec(24 - u, 1)} h`, { fs: 15, a: 'start', c: u > 24.05 ? VM : VD });
    return { f: [345, 150, b], n: u > 24.05 ? '<b>Não cabe.</b> Quase sempre, corta-se o sono ou a escola.' : s.a ? 'Com quem divida, cabe. Criar é tarefa de <b>dois</b>, no mínimo.' : 'Coube no papel, mas mamadas não têm hora marcada. (Valores de exemplo.)' };
  });
};
BW.poros = function (el) {
  const Q = [['espermatozoide', 0.005], ['bactéria', 0.001], ['vírus HIV', 0.0001]];
  cena(el, [{ id: 'b', r: 'Barreira', op: ['látex inteiro', 'látex com óleo', 'nada', 'diafragma'] }, { id: 'q', r: 'Invasor', op: Q.map(a => a[0]) }], s => {
    const pass = s.b == 1 || s.b == 2 || (s.b == 3 && s.q > 0), u = (s.t / 2) % 210; let b = R(0, 0, 230, 156, '#EAF3FD', { r: 6 }); N_(6).forEach(i => { const y = 22 + i * 22, x = (u + i * 47) % 210, fura = pass && (s.b != 1 || i == 2 || i == 3), xx = fura ? x + 6 : Math.min(x + 6, 100 - (s.q ? 6 : 8)); b += s.q == 0 ? esp(xx, y, Math.sin(s.t / 5 + i) * 3) : s.q == 1 ? R(xx - 8, y - 4, 16, 8, '#8CCB5E', { s: NV, w: 1.1, r: 4 }) : vir(xx, y, 4.5); });
    if (s.b == 0) b += R(108, 6, 16, 144, '#F7ECCB', { s: NV, w: 1.8, r: 4 }); if (s.b == 1) b += R(108, 6, 16, 48, '#F7ECCB', { s: NV, w: 1.8, r: 4 }) + R(108, 100, 16, 50, '#F7ECCB', { s: NV, w: 1.8, r: 4 }) + Pa('M108 54 l5 6 l5 -5 l6 6 M108 100 l5 -6 l5 5 l6 -6', 'none', NV, 1.6); if (s.b == 3) b += Pa('M112 6 q28 72 0 144', 'none', '#D9893B', 9) + (s.q ? T(116, 152, '', {}) : '');
    b += lado(40, 'passa?', pass ? 'sim' : 'não', pass ? VM : VD, 22) + lado(96, 'tamanho', dec(Q[s.q][1], s.q == 2 ? 4 : 3) + ' mm', NV, 13);
    return { f: [345, 156, b], n: s.b == 0 ? 'O látex inteiro <b>não tem furos</b>: nem o vírus passa.' : s.b == 1 ? 'O óleo desmancha a borracha, e ela <b>rasga</b>.' : s.b == 2 ? 'Porta aberta.' : s.q == 0 ? 'Tampa o fundo da vagina: evita gravidez, com um creme próprio.' : 'As secreções tocam a pele em volta: o diafragma <b>não</b> evita IST.' };
  }, true);
};
BW.pilula = function (el) {
  cena(el, [{ id: 'n', r: 'pílulas esquecidas seguidas', a: 0, b: 6, v: 0 }, { id: 'd', r: 'a partir do dia', a: 2, b: 14, v: 5 }], s => {
    let h = 100, v = [], solta = 0, baixo = 0; for (let i = 1; i <= 21; i++) { const f = i >= s.d && i < s.d + s.n; h = f ? h * .45 : Math.min(100, h + 45); if (h < 25) { baixo++; if (baixo >= 1 && !solta) solta = i; } v.push([f, h]); } const X = i => 14 + i * 10.2; let b = R(0, 0, 230, 156, '#F7F9FD', { r: 6 }) + Ln(8, 82, 224, 82, VM, 1.6, '5 4') + T(224, 113, 'abaixo daqui, o óvulo pode sair', { fs: 10, c: VM, a: 'end' }) + Pa('M' + v.map((p, i) => `${X(i)} ${(106 - p[1] * .84).toFixed(1)}`).join(' L'), 'none', LJ, 3) + v.map((p, i) => C(X(i), 124, 4.4, p[0] ? '#fff' : '#F3A6B8', p[0] ? VM : NV, p[0] ? 2 : 1)).join('') + T(8, 146, 'cartela: 21 dias', { fs: 11, a: 'start', c: CZ });
    if (solta) b += C(X(solta - 1), 60, 8, '#FBE08A', LJ, 2);
    b += lado(44, 'protegida?', solta ? 'não' : s.n ? 'quase' : 'sim', solta ? VM : s.n ? LJ : VD, 20);
    return { f: [345, 156, b], n: s.n == 0 ? 'Hormônio alto, óvulo guardado. Agora <b>esqueça</b> uns dias.' : s.n == 1 ? 'Uma só: tome <b>assim que lembrar</b> e siga a cartela.' : 'Duas ou mais: use <b>camisinha</b> por 7 dias e pergunte no posto.' + (solta ? ' O cérebro pode pedir um óvulo.' : '') + ' (Modelo simples; siga a bula.)' };
  });
};
BW.cem = function (el) {
  const M = [['nada', 85, 85], ['tabelinha', 24, 4], ['tirar antes', 22, 4], ['camisinha', 18, 2], ['pílula', 9, .3], ['DIU de cobre', .6, .6], ['implante', .05, .05]];
  cena(el, [{ id: 'm', r: 'Método', op: M.map(a => a[0]) }, { id: 'u', r: 'Uso', op: ['comum', 'perfeito'] }], s => {
    const v = M[s.m][1 + s.u], n = Math.round(v); let b = R(0, 0, 230, 176, '#F7F9FD', { r: 6 }) + N_(100).map(i => { const k = (i * 37) % 100 < n; return C(16 + (i % 10) * 22, 15 + Math.floor(i / 10) * 16.3, k ? 7 : 5.4, k ? LJ : '#C9D6EA', k ? NV : 'none', 1.2); }).join('');
    b += lado(50, 'gravidezes', dec(v, v < 1 ? (v < .1 ? 2 : 1) : 0), v > 15 ? VM : v > 5 ? LJ : VD, 24) + lado(110, 'em 100 casais,', 'um ano', CZ, 13);
    return { f: [345, 176, b], n: s.m == 0 ? 'Sem nada, <b>85</b> em cada 100.' : v < 1 ? (s.m > 4 ? 'Menos de <b>1</b> em cada 100: não depende da memória.' : 'Quase zero, para quem <b>nunca</b> esquece.') : s.u ? 'Perfeito é todo dia, toda vez, do jeito certo. Pouca gente consegue.' : 'O uso da <b>vida real</b>. Compare com o perfeito.' };
  });
};
BW.escolha = function (el) {
  const M = [['camisinha', 1, 0, 0, 1], ['pílula', 0, 1, 1, 0], ['injeção', 0, 1, 0, 0], ['implante', 0, 1, 0, 0], ['DIU de cobre', 0, 0, 0, 0], ['DIU hormonal', 0, 1, 0, 0], ['diafragma', 0, 0, 0, 1]];
  cena(el, [{ id: 'i', r: 'Evitar IST', op: ['não pesa', 'sim'] }, { id: 'h', r: 'Hormônio', op: ['tudo bem', 'não quero'] }, { id: 'l', r: 'Lembrar todo dia', op: ['consigo', 'esqueço'] }, { id: 'v', r: 'Usar na hora', op: ['tudo bem', 'prefiro não'] }], s => {
    const f = m => (!s.i || m[1]) && (!s.h || !m[2]) && (!s.l || !m[3]) && (!s.v || !m[4]), k = M.filter(f).length; let b = R(0, 0, 345, 150, '#F7F9FD', { r: 6 }) + M.map((m, i) => { const ok = f(m), x = 10 + (i % 3) * 110, y = 34 + Math.floor(i / 3) * 38; return R(x, y, 104, 30, ok ? '#DDF0D0' : '#EEF1F6', { s: ok ? VD : '#C9D2E3', w: 1.6, r: 7 }) + T(x + 52, y + 20, m[0], { fs: 12.5, c: ok ? NV : '#A9B4C8' }); }).join('') + T(172, 20, k ? `sobram ${k}` : 'nenhum sozinho', { fs: 15, c: k ? VD : VM });
    return { f: [345, 150, b], n: !k ? 'Então <b>some</b>: implante ou DIU para a gravidez, mais camisinha para as IST.' : s.i ? 'Contra IST, só a <b>camisinha</b>. Junte um método mais eficaz.' : 'Leve esta lista ao <b>posto</b>: quem decide é você, com um profissional.' };
  });
};
BW.rede = function (el) {
  cena(el, [{ id: 'g', r: 'Quem se trata', op: ['ninguém', 'um da 1ª roda', 'dois da 1ª roda', 'a 1ª pessoa'] }, { id: 'r', r: 'rodadas', a: 0, b: 3, v: 0 }], s => {
    let b = R(0, 0, 230, 170, '#F7F9FD', { r: 6 }), n = 0, tot = 0; const pos = (r, i) => r == 0 ? [115, 85] : [115 + [0, 32, 58, 78][r] * Math.cos((i + .5) / (3 * 2 ** (r - 1)) * 6.283 - 1.57) * 1.25, 85 + [0, 32, 56, 77][r] * Math.sin((i + .5) / (3 * 2 ** (r - 1)) * 6.283 - 1.57)], inf = (r, i) => { if (s.g == 3) return r == 0; if (r == 0) return true; const ra = r == 1 ? i : i >> (r - 1); return ra >= s.g || r == 1; };
    for (let r = s.r; r >= 0; r--) { const q = r ? 3 * 2 ** (r - 1) : 1; for (let i = 0; i < q; i++) { const p = pos(r, i), k = r > 1 && s.g < 3 ? inf(r, i) : s.g == 3 ? r == 0 : true, tr = (s.g == 3 && r == 0) || (r == 1 && s.g < 3 && i < s.g); if (r) { const o = pos(r - 1, r == 1 ? 0 : i >> 1); b += Ln(o[0], o[1], p[0], p[1], k ? VM : '#D9DEE8', k ? 1.8 : 1); } if (k) n++; tot++; b += C(p[0], p[1], r == 3 ? 6 : 8, tr ? '#8CCB5E' : k ? '#F08A94' : '#fff', k ? NV : '#C9D2E3', 1.4); } } b += C(115, 85, 10, s.g == 3 ? '#8CCB5E' : '#D7263D', NV, 1.8);
    b += lado(44, 'infectados', String(n), VM, 24) + lado(104, 'poupados', String(tot - n), VD, 24);
    return { f: [345, 170, b], n: s.r == 0 ? 'No centro, a primeira pessoa. <b>Passe as rodadas.</b>' : s.g == 0 ? 'Em três rodadas, de 1 a <b>22</b>.' : s.g == 3 ? 'Tratou-se logo: a corrente <b>nem começou</b>.' : 'Verde se tratou: o galho inteiro foi <b>poupado</b>. (Rede de exemplo.)' };
  });
};
BW.fases = function (el) {
  const E = [['3 semanas', 'ferida sem dor', 'Aparece onde a bactéria entrou. Muita gente nem vê.'], ['2 meses', 'nada', 'A ferida <b>sumiu sozinha</b>. A bactéria, não.'], ['3 meses', 'manchas', 'No corpo, até nas palmas e solas. Não coçam. E somem.'], ['1 a 2 anos', 'nada', 'Silêncio. Só o <b>teste</b> a encontra. Na gravidez, passa ao bebê.'], ['10 anos ou mais', 'coração e cérebro', 'Danos graves, que o remédio já não desfaz.']];
  cena(el, [{ id: 'f', r: 'tempo (etapas)', a: 0, b: 4, v: 0 }, { id: 'q', r: 'Tratou?', op: ['não', 'logo na 1ª ferida'] }], s => {
    const t = s.q == 1, e = E[s.f], q = t ? (s.f ? 0 : 6) : [6, 12, 26, 14, 20][s.f]; let b = R(0, 0, 230, 170, '#F7F9FD', { r: 6 }) + G(115, 22, 1, C(0, 12, 14, '#F2CDA8', NV, 1.7) + Pa('M-22 78 V44 q0 -14 14 -14 h16 q14 0 14 14 V78z M-22 44 L-46 82 M22 44 L46 82', '#F2CDA8', NV, 1.7) + Pa('M-22 76 h44 v24 h-44z', '#35507F', NV, 1.7) + Pa('M-12 100 V134 M12 100 V134', 'none', '#F2CDA8', 13));
    b += N_(q).map(i => { const a = i * 2.4, m = 3 + 18 * Math.sqrt((i + .5) / 26); return Pa(`M${115 + m * Math.cos(a) - 3} ${84 + m * 1.1 * Math.sin(a)} q1.5 -3 3 0 t3 0`, 'none', RX, 1.6); }).join(''); if (!t || s.f == 0) { if (s.f == 0) b += C(127, 120, 4.5, VM, NV, 1); if (s.f == 2) b += N_(12).map(i => C(98 + (i * 13) % 36, 56 + (i * 17) % 40, 2.6, '#D9658A')).join('') + C(70, 105, 3, '#D9658A') + C(160, 105, 3, '#D9658A'); if (s.f == 4) b += C(120, 66, 8, 'none', VM, 3) + C(115, 30, 10, 'none', VM, 3); }
    b += lado(40, 'passaram', e[0], NV, 13) + lado(90, 'o que se vê', t && s.f ? 'nada' : e[1], (t && s.f) || e[1] == 'nada' ? VD : VM, 13) + lado(140, 'a bactéria', t && s.f ? 'morreu' : 'está lá', t && s.f ? VD : VM, 14);
    return { f: [345, 170, b], n: t ? (s.f ? '<b>Curado.</b> Mas pode pegar de novo: camisinha e par tratado.' : 'Teste rápido e penicilina, no posto, de graça.') : e[2] };
  });
};
BW.cd4 = function (el) {
  cena(el, [{ id: 'a', r: 'anos com o vírus', a: 0, b: 15, v: 3 }, { id: 'q', r: 'Começa a tratar', op: ['nunca', 'logo', 'após 8 anos'] }], s => {
    const ini = [99, .5, 8][s.q]; let c = 1000, v = 5; const Lc = [], Lv = []; for (let i = 0; i <= 60; i++) { const a = i / 4; if (a >= ini) { c = Math.min(950, c + (950 - c) * .06); v = Math.max(1, v * .3); } else { c = Math.max(10, c - 20); v = a < .5 ? 60 : Math.min(100, 28 + a * 6); } Lc.push(c); Lv.push(v); }
    const X = i => 26 + i * 3.25, k = s.a * 4, cc = Lc[k], pt = (L, m) => 'M' + L.map((u, i) => `${X(i).toFixed(1)} ${(134 - u / m * 116).toFixed(1)}`).join(' L'); let b = R(0, 0, 230, 160, '#F7F9FD', { r: 6 }) + R(26, 134 - 23, 196, 23, '#FBE3E6') + T(30, 130, 'nível da aids', { fs: 10, c: VM, a: 'start' }) + Ln(26, 134, 222, 134, NV, 1.5) + Pa(pt(Lc, 1000), 'none', AZ, 3) + Pa(pt(Lv, 100), 'none', VM, 2.2) + Ln(X(k), 12, X(k), 138, NV, 1.6, '4 3') + T(222, 152, '15 anos', { fs: 10.5, c: CZ, a: 'end' }) + T(26, 152, 'infecção', { fs: 10.5, c: CZ, a: 'start' });
    b += lado(38, 'defesa (CD4)', mil(cc), cc <= 200 ? VM : cc < 500 ? LJ : AZ, 20) + lado(94, 'vírus', Lv[k] < 3 ? 'indetectável' : 'alto', Lv[k] < 3 ? VD : VM, 13);
    return { f: [345, 160, b], n: cc <= 200 ? 'Defesa no chão: é a <b>aids</b>. Ainda dá para tratar!' : Lv[k] < 3 ? 'Vírus dormindo: vida normal, e <b>não transmite</b>.' : s.a ? 'Não sente nada, mas a defesa <b>cai</b>, e o vírus passa adiante.' : 'Começo. Passe os anos. (Modelo simples.)' };
  });
};
BW.hpv = function (el) {
  cena(el, [{ id: 'p', r: 'vacinados (%)', a: 0, b: 100, v: 40, p: 5 }, { id: 'q', r: 'Quem toma', op: ['só meninas', 'todos'] }], s => {
    const co = s.q ? s.p : s.p / 2, r = 3.2 * (1 - co / 100), inf = r <= 1 ? 0 : 1 - 1 / r, n = Math.round(inf * (100 - co) * .6); let b = R(0, 0, 230, 170, '#F7F9FD', { r: 6 }) + N_(60).map(i => { const h = i % 2, o = ((i * 7 + 3) % 60) / 60 * 100, vac = s.q ? o < s.p : !h && ((i / 2 * 7) % 30) / 30 * 100 < s.p, k = !vac && (((i * 11 + 5) % 60) / 60) < inf * .75; return G(16 + (i % 10) * 22, 28 + Math.floor(i / 10) * 26, .8, C(0, -14, 5, '#F2CDA8', NV, 1.2) + Pa('M-7 4 v-7 q0 -6 7 -6 q7 0 7 6 v7z', vac ? '#8CCB5E' : k ? '#F08A94' : '#fff', NV, 1.3)); }).join('');
    b += lado(38, 'cada um passa a', dec(r, 1), r > 1 ? VM : VD, 20) + lado(94, 'o HPV', r <= 1 ? 'some' : r < 1.8 ? 'circula menos' : 'circula', r <= 1 ? VD : r < 1.8 ? LJ : VM, 14);
    return { f: [345, 170, b], n: r <= 1 ? 'Abaixo de 1, a corrente <b>se apaga</b>: até quem não tomou fica protegido.' : !s.q && s.p > 80 ? 'Só com meninas, o vírus ainda anda entre os meninos. Vacine <b>todos</b>.' : 'Verde: vacinado. Rosa: com o vírus. A meta do Brasil é <b>90%</b>. (Modelo simples.)' };
  });
};
BW.relogio = function (el) {
  cena(el, [{ id: 'h', r: 'horas depois do acidente', a: 0, b: 168, v: 24, p: 12 }], s => {
    const L = [['PEP, contra o HIV', 72, 72], ['pílula de emergência', 120, 72]]; let b = R(0, 0, 345, 156, '#F7F9FD', { r: 6 }); const X = h => 16 + h * 1.86; L.forEach((l, i) => { const y = 30 + i * 46, ok = s.h <= l[1]; b += T(16, y - 6, l[0], { fs: 12.5, a: 'start' }) + R(16, y, 313, 16, '#E6ECF6', { r: 5 }) + R(16, y, X(l[1]) - 16, 16, ok ? '#8CCB5E' : '#C9D2E3', { r: 5 }) + T(329, y - 6, ok ? (s.h <= 24 ? 'agora!' : 'ainda dá') : 'passou', { fs: 12.5, a: 'end', c: ok ? VD : VM }); });
    b += Ln(X(s.h), 18, X(s.h), 104, NV, 2.4) + C(X(s.h), 18, 4, NV) + N_(8).map(i => T(X(i * 24), 118, i ? i + ' d' : '0', { fs: 10.5, c: CZ })).join('') + T(172, 144, 'teste de HIV: hoje e de novo após 30 dias', { fs: 12.5, c: AZ });
    return { f: [345, 156, b], n: s.h <= 24 ? 'Quanto antes, melhor. Posto, UPA ou hospital: <b>vá já</b>.' : s.h <= 72 ? 'Ainda dá para as <b>duas</b>. Não espere amanhã.' : s.h <= 120 ? 'A PEP passou. A de emergência ainda vale, com menos força.' : 'Passou o prazo das duas. <b>Vá mesmo assim</b>: há testes, tratamento e acolhimento.' };
  });
};
