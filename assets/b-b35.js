// B35 · Evolução
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');
const IL = ' (Valores ilustrativos.)', VE = '#8FCFA0', VF = '#2F7A4A', TE = '#A67B45', OR = '#F7821F';
const flx = (x1, x2, y, c = OR) => Ln(x1, y, x2, y, c, 2.6) + Pa(`M${x2 - 6} ${y - 5} l6 5 l-6 5`, 'none', c, 2.6);
const dado = n => { let a = n * 9301 + 49297; return () => { a = (a * 9301 + 49297) % 233280; return a / 233280; }; };
// 1
BW.baleia = function (el) {
  const L = [['Pakicetus', '50', 'Quatro patas, casco nos dedos, vida em terra e em água rasa. O ouvido já é de <b>baleia</b>.', 1, 1, 0], ['Ambulocetus', '49', 'Patas curtas, pés grandes. Anda <b>e</b> nada.', .75, .9, .15], ['Basilosaurus', '35', 'Corpo de baleia, com perninhas de trás que não sustentam <b>nada</b>.', .14, 0, .6], ['baleia de hoje', '0', 'Por fora, nenhuma perna. Por dentro, restos do <b>quadril</b>.', 0, 0, 1]];
  cena(el, [{ id: 'k', r: 'Bicho', op: L.map(l => l[0]) }], s => {
    const l = L[s.k], w = 46 + s.k * 8; let g = Pa(`M${108 - w} 54 Q${108 - w * .8} 30 108 32 Q${108 + w * .8} 34 ${108 + w} 50 L${108 + w + 16} ${s.k > 1 ? 38 : 46} L${108 + w + 12} 54 ${s.k > 1 ? `L${108 + w + 18} 68` : ''} L${108 + w * .8} 62 Q108 78 ${108 - w * .7} 70 Q${108 - w} 66 ${108 - w} 54 Z`, ['#B58A5E', '#8C8A6E', '#6E87A8', '#4A6FC9'][s.k], NV, 2) + C(108 - w * .72, 50, 2.6, NV); if (l[4]) g += Ln(76, 68, 74, 68 + 26 * l[4], NV, 6) + Ln(88, 70, 87, 70 + 24 * l[4], NV, 6); else g += Pa('M80 68 q-4 18 14 22 q4 -10 2 -20 Z', '#3C5A92', NV, 1.6); if (l[3] > .2) g += Ln(130, 70, 132, 70 + 26 * l[3], NV, 6) + Ln(140, 68, 143, 68 + 27 * l[3], NV, 6); else if (l[3]) g += Ln(138, 68, 142, 78, NV, 3.4) + Ln(142, 78, 138, 82, NV, 3.4); else g += Pa('M132 56 l12 3', 'none', '#FFF4DC', 4); g += T(286, 46, l[0], { fs: 14.5, c: AZ }) + T(286, 66, s.k < 3 ? 'há ' + l[1] + ' milhões de anos' : 'hoje', { fs: 10.5, c: CZ }); return { f: [360, 108, g], n: l[2] };
  });
};
BW.braco = function (el) {
  const B = ['pessoa', 'baleia', 'morcego', 'cavalo'], D = [[40, 34, 24, 5, 0], [22, 20, 40, 5, 4], [34, 46, 60, 5, 10], [30, 36, 46, 1, 0]], O = ['segurar', 'nadar', 'voar', 'correr'];
  cena(el, [{ id: 'k', r: 'Braço de', op: B }], s => {
    const d = D[s.k]; let x = 14, g = R(x, 48, d[0], 13, '#4A6FC9', { s: NV, w: 1.4, r: 5 }); x += d[0] + 3; g += R(x, 45, d[1], 7, '#D7263D', { s: NV, w: 1.2, r: 3 }) + R(x, 56, d[1], 7, '#F5B700', { s: NV, w: 1.2, r: 3 }); x += d[1] + 3; for (let i = 0; i < 4; i++) g += C(x + 4 + (i % 2) * 8, 50 + Math.floor(i / 2) * 9, 4, '#8FCFA0', NV, 1); x += 18; for (let i = 0; i < d[3]; i++) { const y = d[3] == 1 ? 54 : 40 + i * 7, dy = d[3] == 1 ? 0 : (i - 2) * (4 + d[4]); g += Ln(x, y, x + d[2] * (d[3] > 1 && i == 0 ? .5 : 1), y + dy, NV, d[3] == 1 ? 9 : 5) + Ln(x + 1, y, x + d[2] * (d[3] > 1 && i == 0 ? .5 : 1) - 1, y + dy, '#F7821F', d[3] == 1 ? 6 : 2.6); } g += T(286, 48, B[s.k], { fs: 17, c: AZ }) + T(286, 68, 'serve para ' + O[s.k], { fs: 11.5, c: CZ }); return { f: [360, 108, g], n: ['Azul, vermelho, amarelo, verde, laranja. Guarde a <b>ordem</b>.', 'Mesma ordem, braço curto e dedos compridos dentro da <b>nadadeira</b>.', 'Mesma ordem. A <b>asa</b> é uma mão de dedos enormes.', 'Mesma ordem, mas sobrou <b>um</b> dedo grande.'][s.k] };
  });
};
// 2
BW.olho = function (el) {
  cena(el, [{ id: 'd', r: 'Gene tirado de', op: ['mosca', 'camundongo'] }, { id: 'l', r: 'Ligado em', op: ['nenhum lugar novo', 'perna', 'asa', 'antena'], v: 1 }], s => {
    const oj = (x, y, r) => C(x, y, r, VM, NV, 1.4) + C(x - r * .3, y - r * .3, r * .3, '#F5A3AC'); let g = El(112, 60, 34, 15, '#B58A5E', NV, 1.8) + Ln(104, 46, 102, 74, NV, 1.4) + Ln(122, 46, 124, 74, NV, 1.4) + C(66, 58, 15, '#B58A5E', NV, 1.8) + oj(60, 53, 6.5) + El(122, 32, 34, 11, '#E3ECFA', NV, 1.4) + Pa('M58 45 L46 28 M66 44 L62 26', 'none', NV, 2.4) + Pa('M94 72 L84 88 L74 98 M112 75 L112 90 L106 100 M130 72 L142 86 L150 98', 'none', NV, 2.6); if (s.l == 1) g += oj(142, 86, 6); if (s.l == 2) g += oj(140, 30, 6); if (s.l == 3) g += oj(46, 28, 5.4); g += T(284, 46, s.l ? 'olho ' + ['', 'na perna', 'na asa', 'na antena'][s.l] : 'mosca comum', { fs: 14.5, c: s.l ? VM : CZ }) + T(284, 66, s.l ? 'e é olho de mosca!' : 'dois olhos', { fs: 11, c: CZ }); return { f: [360, 108, g], n: !s.l ? 'O gene só trabalha onde o olho deve nascer.' : s.d ? 'O gene do camundongo dá a ordem, e a mosca obedece com as <b>peças dela</b>. O botão é o mesmo, muito antigo.' : 'O gene é um <b>botão</b>: ligado ali, a mosca monta um olho ali.' };
  });
};
BW.pares = function (el) {
  const P = [['asa de morcego', 'braço humano', 1, 'Mesmos ossos, usos diferentes: vêm do <b>mesmo</b> ancestral.'], ['asa de morcego', 'asa de borboleta', 0, 'Mesmo uso, construção sem nada em comum. Surgiram <b>separadas</b>.'], ['tubarão', 'golfinho', 0, 'Peixe e mamífero. A água “premiou” a mesma <b>forma</b>.'], ['pata de cavalo', 'nadadeira de baleia', 1, 'Por fora, nada a ver. Por dentro, os <b>mesmos</b> ossos.'], ['espinho de cacto', 'folha', 1, 'O espinho é uma folha <b>modificada</b>.']];
  cena(el, [{ id: 'k', r: 'par', a: 1, b: 5, v: 1, st: 1 }, { id: 'r', r: 'Seu palpite', op: ['homólogos', 'análogos'] }], s => {
    const p = P[s.k - 1], ok = (s.r == 0) == !!p[2]; const g = R(10, 26, 108, 52, '#CFE0F7', { s: NV, w: 1.6, r: 10 }) + T(64, 56, p[0], { fs: 11.5 }) + T(131, 57, 'e', { fs: 13, c: CZ }) + R(144, 26, 108, 52, '#FFE9A8', { s: NV, w: 1.6, r: 10 }) + T(198, 56, p[1], { fs: 11.5 }) + T(306, 50, ok ? 'certo!' : 'não', { fs: 17, c: ok ? VD : VM }) + T(306, 70, p[2] ? 'origem' : 'uso', { fs: 11, c: CZ }); return { f: [360, 104, g], n: ok ? p[3] : 'Pergunte: a semelhança está na <b>construção</b> ou só no <b>uso</b>?' };
  });
};
// 3
BW.lingua = function (el) {
  cena(el, [{ id: 'f', r: 'fundo da flor, em cm', a: 5, b: 35, v: 30, st: 1 }, { id: 'l', r: 'língua, em cm', a: 5, b: 35, v: 12, st: 1 }], s => {
    const k = 2.2, y0 = 26, d = s.l - s.f; let g = Pa('M112 26 Q84 -2 66 22 Q88 26 112 26 Q104 52 92 46 M112 26 Q140 -2 158 22 Q136 26 112 26 Q120 52 132 46', '#fff', NV, 1.8) + R(107, y0, 10, s.f * k, '#D5EEDC', { s: NV, w: 1.5, r: 5 }) + R(109, y0 + s.f * k - 8, 6, 6, '#F5B700', { r: 2 }) + Ln(112, y0 - 8, 112, y0 - 8 + Math.min(s.l * k, s.f * k + 4), VM, 2.2) + El(112, 12, 7, 5, '#8A5A33', NV, 1.4) + El(100, 7, 9, 4, '#C9A27A', NV, 1) + El(124, 7, 9, 4, '#C9A27A', NV, 1); const c = d < -2 ? 0 : d > 4 ? 2 : 1; g += T(284, 46, ['não alcança', 'encaixe certo', 'não encosta'][c], { fs: 15, c: c == 1 ? VD : VM }) + T(284, 66, ['a mariposa passa fome', 'néctar e pólen', 'a flor fica sem pólen'][c], { fs: 10.5, c: CZ }); return { f: [360, 112, g], n: ['Flor funda pede língua <b>comprida</b>.', 'Uma alimenta, a outra poliniza. Os dois deixam mais <b>filhos</b>.', 'Ela bebe de longe, sem tocar na flor. Flores mais <b>fundas</b> levam vantagem.'][c] + IL };
  });
};
BW.corrida = function (el) {
  cena(el, [{ id: 't', r: 'gerações, em centenas', a: 0, b: 20, v: 4, st: 1 }, { id: 'p', r: 'Há outro inseto que poliniza?', op: ['não', 'sim'] }], s => {
    const f = s.p ? 8 + s.t * .15 : 8 + 22 * (1 - Math.exp(-s.t / 8)), l = s.p ? 8 + s.t * .12 : f - 1.6 * Math.exp(-s.t / 14); let a = 'M', b = 'M'; for (let i = 0; i <= s.t; i++) { const F = s.p ? 8 + i * .15 : 8 + 22 * (1 - Math.exp(-i / 8)); a += `${i ? 'L' : ''}${30 + i * 8.6} ${98 - F * 2.6} `; b += `${i ? 'L' : ''}${30 + i * 8.6} ${101 - F * 2.6 + 3} `; } const g = Ln(30, 100, 206, 100, NV, 1.4) + Ln(30, 100, 30, 12, NV, 1.4) + Pa(a, 'none', VD, 2.8) + Pa(b, 'none', VM, 2.8) + T(284, 40, 'flor: ' + dec(f, 0) + ' cm', { fs: 14, c: VD }) + T(284, 62, 'língua: ' + dec(l, 0) + ' cm', { fs: 14, c: VM }); return { f: [360, 108, g], n: (s.p ? 'Com outros visitantes, ser fundo não traz ganho. A corrida <b>não começa</b>.' : 'Uma puxa a outra. É a <b>coevolução</b>.') + IL };
  });
};
// 4
BW.tres = function (el) {
  cena(el, [{ id: 'k', r: 'Quem deixa mais filhos', op: ['os do meio', 'um extremo', 'os dois extremos'], v: 1 }, { id: 't', r: 'gerações', a: 0, b: 20, v: 10, st: 1 }], s => {
    const t = s.t / 20, G_ = (x, m, w) => Math.exp(-((x - m) ** 2) / (2 * w * w)), F = x => s.k == 0 ? G_(x, 0, 1 - .55 * t) / (1 - .4 * t) : s.k == 1 ? G_(x, 1.5 * t, 1 - .15 * t) : (G_(x, -1.4 * t, 1 - .45 * t) + G_(x, 1.4 * t, 1 - .45 * t)) * (.5 + .22 * t), ln = (f, c, d, w) => { let p = 'M'; for (let i = 0; i <= 60; i++) { const x = -3 + i * .1; p += `${i ? 'L' : ''}${14 + i * 3.2} ${98 - 48 * f(x)} `; } return Pa(p, c == CZ ? 'none' : '#CFE0F7', c, w); }; const g = ln(F, AZ, 0, 2.6) + ln(x => G_(x, 0, 1), CZ, 1, 1.6) + Ln(10, 98, 210, 98, NV, 1.5) + T(34, 110, 'pequeno', { fs: 9.5, c: CZ }) + T(186, 110, 'grande', { fs: 9.5, c: CZ }) + T(286, 50, ['estabilizadora', 'direcional', 'disruptiva'][s.k], { fs: 15, c: AZ }) + T(286, 70, 'cinza: o começo', { fs: 10.5, c: CZ }); return { f: [360, 114, g], n: ['O meio vence: a curva <b>afina</b>. Peso de bebê ao nascer é um caso.', 'Um lado vence: a curva <b>anda</b>. Foi assim com a cabeça dos lagartos.', 'O meio perde: a curva <b>racha</b> em duas.'][s.k] + IL };
  });
};
BW.ilha = function (el) {
  cena(el, [{ id: 'c', r: 'Comida da ilha', op: ['insetos', 'folhas duras'], v: 1 }, { id: 'a', r: 'anos', a: 0, b: 36, v: 18, st: 1 }], s => {
    const f = s.c ? s.a / 36 : 0, h = 1 + .45 * f; const g = Pa('M70 64 Q120 44 160 66 Q190 80 212 60', 'none', '#6B8E4E', 14) + Pa('M92 66 l-8 22 M108 64 l6 22 M146 66 l-6 22 M158 70 l8 20', 'none', '#6B8E4E', 6) + G(56, 58, h, El(0, 0, 24, 13, '#7FA65A', NV, 2) + Ln(-24, 3, -2, 5, NV, 1.6) + C(-6, -5, 2.6, NV)) + T(290, 42, 'cabeça: ' + dec(100 + 45 * f, 0) + '%', { fs: 13.5, c: f ? OR : CZ }) + T(290, 62, 'do tamanho inicial', { fs: 10, c: CZ }) + T(290, 88, dec(4 + 60 * f, 0) + '% de plantas', { fs: 12, c: VD }); return { f: [360, 106, g], n: (s.c ? 'Quem morde mais forte come mais e deixa mais filhos. A cabeça <b>cresce</b>, geração após geração.' : 'Com a comida de sempre, nada <b>empurra</b> a mudança.') + IL };
  });
};
// 5
BW.hw = function (el) {
  cena(el, [{ id: 'p', r: 'frequência de A, em %', a: 0, b: 100, v: 70, st: 5 }], s => {
    const p = s.p / 100, q = 1 - p, L = 92; const g = R(14, 10, L * p, L * p, '#4A6FC9', { s: NV, w: 1.2 }) + R(14 + L * p, 10, L * q, L * p, '#8FB0EE', { s: NV, w: 1.2 }) + R(14, 10 + L * p, L * p, L * q, '#8FB0EE', { s: NV, w: 1.2 }) + R(14 + L * p, 10 + L * p, L * q, L * q, '#F5B700', { s: NV, w: 1.2 }) + [['AA', p * p, '#4A6FC9'], ['Aa', 2 * p * q, '#8FB0EE'], ['aa', q * q, '#F5B700']].map((e, i) => T(146, 32 + i * 28, e[0], { fs: 14 }) + barra(168, 21 + i * 28, 118, 14, e[1], e[2]) + T(322, 33 + i * 28, dec(e[1] * 100, 1) + '%', { fs: 12 })).join(''); return { f: [360, 112, g], n: p == .5 ? 'Meio a meio: 1, 2, 1. É o quadro de <b>Mendel</b>.' : q < .25 && q > 0 ? 'Letra <b>a</b> rara: quase toda ela está escondida nos Aa.' : 'O quadrado inteiro vale 100%. Cada pedaço é um <b>produto</b>.' };
  });
};
BW.estavel = function (el) {
  cena(el, [{ id: 'k', r: 'O que acontece', op: ['nada', 'aa morre cedo', 'chega gente aa'] }, { id: 't', r: 'gerações', a: 0, b: 20, v: 8, st: 1 }], s => {
    let q = .5, P = `M24 ${100 - 88 * q}`; for (let i = 1; i <= s.t; i++) { if (s.k == 1) q = q / (1 + q); if (s.k == 2) q = q + (1 - q) * .08; P += ` L${24 + i * 9} ${100 - 88 * q}`; } const g = Ln(24, 100, 208, 100, NV, 1.4) + Ln(24, 100, 24, 10, NV, 1.4) + Ln(24, 56, 208, 56, '#C9CDD8', 1.2) + Pa(P, 'none', [AZ, VM, OR][s.k], 3) + C(24 + s.t * 9, 100 - 88 * q, 4.5, [AZ, VM, OR][s.k], NV, 1.2) + T(284, 46, 'letra a: ' + dec(q * 100, 0) + '%', { fs: 16, c: [AZ, VM, OR][s.k] }) + T(284, 66, 'começou em 50%', { fs: 10.5, c: CZ }); return { f: [360, 106, g], n: ['Sem empurrão, a frequência <b>não muda</b>. Dominante não “toma conta”.', 'Cai depressa e depois <b>devagar</b>: as últimas ficam escondidas nos Aa.', 'Migração também muda a mistura. Evoluir é isto: a <b>frequência</b> mudar.'][s.k] };
  });
};
// 6
BW.deriva = function (el) {
  cena(el, [{ id: 'n', r: 'Tamanho do grupo', op: ['10', '50', '500'] }, { id: 's', r: 'sorteio', a: 1, b: 12, v: 1, st: 1 }], s => {
    const N = [10, 50, 500][s.n], CO = ['#2457D6', '#D7263D', '#2F7A4A', '#F5B700', '#8E4B9E']; let g = Ln(20, 102, 210, 102, NV, 1.4) + Ln(20, 102, 20, 8, NV, 1.4), fim = 0; for (let k = 0; k < 5; k++) { const r = dado(s.s * 97 + k * 531 + s.n * 7); let p = .5, P = `M20 ${102 - 92 * p}`; for (let i = 1; i <= 30; i++) { let c = 0; for (let j = 0; j < 2 * N; j++) if (r() < p) c++; p = c / (2 * N); P += ` L${20 + i * 6.2} ${102 - 92 * p}`; } if (p == 0 || p == 1) fim++; g += Pa(P, 'none', CO[k], 2); } g += T(286, 42, 'grupo de ' + N, { fs: 14 }) + T(286, 64, fim + ' de 5 linhas', { fs: 13, c: fim ? VM : VD }) + T(286, 80, 'perderam uma letra', { fs: 10.5, c: CZ }); return { f: [360, 110, g], n: s.n == 0 ? 'Grupo pequeno: a sorte <b>manda</b>. Letras somem sem ser piores.' : s.n == 1 ? 'Ainda balança bastante. Troque o sorteio.' : 'Grupo grande: a sorte se <b>compensa</b>. As linhas quase não saem do meio.' };
  });
};
BW.gargalo = function (el) {
  cena(el, [{ id: 'n', r: 'sobreviventes', a: 2, b: 60, v: 8, st: 1 }, { id: 's', r: 'sorteio', a: 1, b: 9, v: 1, st: 1 }], s => {
    const CO = ['#2457D6', '#D7263D', '#2F7A4A', '#F5B700', '#8E4B9E', '#F7821F'], W = [30, 24, 18, 14, 9, 5], r = dado(s.s * 211), pk = () => { let u = r() * 100; for (let i = 0; i < 6; i++) { u -= W[i]; if (u < 0) return i; } return 0; }, S = Array.from({ length: s.n }, pk), V = new Set(S).size; let g = ''; for (let i = 0; i < 48; i++) g += C(14 + (i % 6) * 10, 12 + Math.floor(i / 6) * 12, 4, CO[pk()], NV, .6); g += Pa('M78 10 L104 44 V66 L78 100 M158 10 L132 44 V66 L158 100', 'none', NV, 2.4); S.slice(0, 12).forEach((c, i) => { g += C(112 + (i % 2) * 12, 24 + Math.floor(i / 2) * 12, 4, CO[c], NV, .6); }); for (let i = 0; i < 48; i++) g += C(172 + (i % 6) * 10, 12 + Math.floor(i / 6) * 12, 4, CO[S[Math.floor(r() * S.length)]], NV, .6); g += T(298, 48, V + ' de 6 cores', { fs: 14.5, c: V < 5 ? VM : VD }) + T(298, 68, 'depois do gargalo', { fs: 10.5, c: CZ }); return { f: [360, 110, g], n: V < 6 ? 'O número volta a crescer, mas a <b>variedade</b> não volta. Só mutação nova, bem devagar.' : 'Sobraram bastantes: todas as cores passaram, desta vez.' };
  });
};
// 7
BW.lago = function (el) {
  const E = [['lago seco', 'Há mais de 16 mil anos, o fundo era <b>terra</b>.', 0], ['a água volta', 'Rios trazem alguns peixes de linhagens <b>diferentes</b>. Elas se cruzam.', 3], ['muitos lugares vazios', 'Raso, fundo, pedra, areia. Cada canto “premia” um corpo.', 7], ['muitas espécies', 'Comedor de alga, de caramujo, de peixe… Mais de <b>500</b> espécies.', 16]];
  cena(el, [{ id: 'k', r: 'momento', a: 1, b: 4, v: 1, st: 1 }], s => {
    const e = E[s.k - 1], CO = ['#2457D6', '#D7263D', '#F5B700', '#2F7A4A', '#8E4B9E', '#F7821F']; let g = Pa('M6 22 Q24 24 34 48 Q60 104 112 102 Q172 104 188 48 Q196 24 214 22 V112 H6 Z', '#C9A25E', NV, 1.8); if (e[2]) g += Pa('M32 42 Q60 100 112 98 Q170 100 190 42 Z', '#BFD8F5', NV, 1); for (let i = 0; i < e[2]; i++) { const x = 58 + (i * 41) % 104, y = 50 + (i * 23) % 33, k = .7 + (i % 3) * .2; g += G(x, y, k, El(0, 0, 8, 4 + (i % 2) * 1.6, CO[i % (s.k == 2 ? 3 : 6)], NV, 1) + Pa('M7 0 l6 -4 v8 Z', CO[i % (s.k == 2 ? 3 : 6)], NV, 1)); } g += T(288, 58, e[0], { fs: 12.5, c: AZ }); return { f: [360, 114, g], n: e[1] };
  });
};
BW.barreira = function (el) {
  cena(el, [{ id: 't', r: 'tempo separados', a: 0, b: 10, v: 4, st: 1 }, { id: 'm', r: 'Alguém atravessa?', op: ['nunca', 'sempre'] }], s => {
    const d = s.m ? 0 : s.t, mix = (a, b, f) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * f)).join(',')})`, A = mix([142, 75, 158], [36, 87, 214], d / 10), B = mix([142, 75, 158], [215, 38, 61], d / 10); let g = Pa('M104 4 Q88 40 108 62 Q124 86 104 112 L120 112 Q140 86 124 62 Q104 40 120 4 Z', '#BFD8F5', '#4A6FC9', 1.6); for (let i = 0; i < 9; i++) { g += C(22 + (i % 3) * 26, 24 + Math.floor(i / 3) * 32, 8, A, NV, 1.3) + C(148 + (i % 3) * 24, 24 + Math.floor(i / 3) * 32, 8, B, NV, 1.3); } if (s.m) g += flx(88, 136, 40) + Ln(136, 78, 88, 78, OR, 2.6) + Pa('M94 73 l-6 5 l6 5', 'none', OR, 2.6); const z = d < 4 ? 0 : d < 8 ? 1 : 2; g += T(290, 46, ['uma espécie', 'quase duas', 'duas espécies'][z], { fs: 14, c: [CZ, OR, VD][z] }) + T(290, 66, ['cruzam-se bem', 'filhos raros ou fracos', 'já não se cruzam'][z], { fs: 10.5, c: CZ }); return { f: [360, 116, g], n: (s.m ? 'Com troca constante, as diferenças se <b>misturam</b>.' : z == 2 ? 'Mesmo que o rio seque, elas não formam mais <b>um</b> grupo.' : 'Cada lado acumula as suas mudanças.') + IL };
  });
};
// 8
BW.presa = function (el) {
  cena(el, [{ id: 'c', r: 'Caça ao marfim', op: ['sem caça', 'fraca', 'pesada'], v: 2 }, { id: 'a', r: 'anos', a: 0, b: 15, v: 15, st: 1 }], s => {
    const w = [1, .965, .9][s.c], r = 18.5 / 81.5 / Math.pow(w, s.a), p = r / (1 + r), n = Math.round(p * 20); let g = ''; for (let i = 0; i < 20; i++) { const x = 18 + (i % 7) * 28, y = 20 + Math.floor(i / 7) * 34, t = i >= n; g += El(x, y, 9, 8, '#9AA3B2', NV, 1.2) + Pa(`M${x + 8} ${y - 2} q6 4 3 13`, 'none', '#9AA3B2', 4) + (t ? Pa(`M${x + 6} ${y + 5} q4 6 9 3`, 'none', '#F5B700', 2.6) : ''); } g += T(290, 46, dec(p * 100, 0) + '%', { fs: 21, c: OR }) + T(290, 64, 'das fêmeas sem presas', { fs: 10, c: CZ }); return { f: [360, 114, g], n: (s.c ? 'O caçador quer presa. Quem nasce <b>sem</b> tem mais chance de viver e deixar filhas.' : 'Sem caça, não ter presas não traz vantagem.') + ' Amarelo: presa.' + IL };
  });
};
