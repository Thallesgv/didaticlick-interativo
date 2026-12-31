// B36 · Evolução Humana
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
const osso = (x1, y1, x2, y2, w = 7, c = '#F3E6CC') => Ln(x1, y1, x2, y2, NV, w + 2.6) + Ln(x1, y1, x2, y2, c, w);
// 1
BW.pescar = function (el) {
  cena(el, [{ id: 'f', r: 'Galho', op: ['com folhas', 'sem folhas'], v: 1 }, { id: 'c', r: 'comprimento, em cm', a: 5, b: 60, v: 30, st: 5 }], s => {
    const ok = s.f ? (s.c < 15 ? 0 : s.c > 45 ? 2 : 1) : 3, n = ok == 1 ? 14 : ok == 2 ? 5 : 0, h = Math.min(s.f ? s.c : 8, 48) * 1.1; let g = Pa('M26 108 Q50 34 104 30 Q160 34 186 108 Z', '#A67B45', NV, 2) + Pa('M104 32 V88 M104 62 L76 84 M104 70 L134 92', 'none', '#5E4324', 7) + Ln(104, 30 - Math.max(8, 26 - s.c * .2), 104, 32 + h, '#8FA65A', 3); if (!s.f) g += [[-1, 8], [1, 14], [-1, 20], [1, 24]].map(([d, y]) => El(104 + d * 7, y, 7, 3.4, '#5FAE77', NV, 1)).join(''); for (let i = 0; i < n; i++) g += El(104 + (i % 2 ? 5 : -5), 40 + i * 3.4, 3.4, 2, '#FFF4DC', NV, .7); g += T(284, 50, n ? n + ' cupins' : 'nenhum cupim', { fs: 17, c: n ? VD : VM }); return { f: [360, 114, g], n: ['Curto demais: não chega aos <b>túneis</b>.', 'Limpo e do tamanho certo. O chimpanzé <b>prepara</b> a ferramenta antes.', 'Comprido demais: dobra e é difícil de mirar.', 'As folhas <b>prendem</b> na entrada. É preciso arrancá-las.'][ok] + IL };
  });
};
BW.primos = function (el) {
  const P = [['chimpanzé', 6], ['gorila', 10], ['orangotango', 13], ['macaco-prego', 40]];
  cena(el, [{ id: 'k', r: 'Quem se compara com você', op: P.map(p => p[0]) }], s => {
    const Y = [22, 38, 54, 70, 92], X = m => 214 - Math.sqrt(m) * 29; let g = Ln(X(40), 34, X(40), Y[4], CZ, 2.4) + Ln(X(40), Y[4], 214, Y[4], s.k == 3 ? VM : CZ, 3), y = 22; [6, 10, 13].forEach((m, i) => { const x = X(m), yo = Y[i + 1]; g += Ln(x, y, x, yo, s.k == i ? VM : CZ, 3) + Ln(x, yo, 214, yo, s.k == i ? VM : CZ, 3); y = y; }); g += Ln(X(40), 34, X(40), 22, CZ, 2.4) + Ln(X(40), 22, 214, 22, AZ, 3) + C(X(P[s.k][1]), 22, 5, VM, NV, 1.4) + ['você'].concat(P.map(p => p[0])).map((n, i) => T(220, Y[i] + 4, n, { fs: 10.5, a: 'start', c: i == 0 ? AZ : i == s.k + 1 ? VM : CZ })).join('') + T(327, 50, s.k == 3 ? '31 ou +' : '' + P[s.k][1], { fs: s.k == 3 ? 13 : 19, c: VM }) + T(327, 66, 'milhões', { fs: 10, c: CZ }); return { f: [360, 106, g], n: 'A bolinha é o <b>ancestral comum</b>: nem você, nem ' + ['o chimpanzé', 'o gorila', 'o orangotango', 'o macaco-prego'][s.k] + '. (Tempos aproximados.)' };
  });
};
// 2
BW.joelho = function (el) {
  cena(el, [{ id: 'k', r: 'Esqueleto de', op: ['chimpanzé', 'Lucy', 'você'], v: 1 }], s => {
    const L = [30, 34, 50][s.k], d = [0, 9, 10][s.k], w = [15, 22, 19][s.k]; let g = Pa(s.k ? `M${70 - w} 14 Q70 34 ${70 + w} 14 L${70 + w + 3} 27 Q70 43 ${70 - w - 3} 27 Z` : 'M56 4 L84 4 L88 32 Q70 42 52 32 Z', '#F3E6CC', NV, 1.8) + osso(70 - w, 30, 70 - w + d, 30 + L) + osso(70 + w, 30, 70 + w - d, 30 + L) + osso(70 - w + d, 34 + L, 70 - w + d, 30 + L * 1.8, 6) + osso(70 + w - d, 34 + L, 70 + w - d, 30 + L * 1.8, 6); const F = (x, y) => El(x, y, 9, 19, '#F3E6CC', NV, 1.8) + (s.k ? C(x - 5, y - 22, 5, '#F3E6CC', NV, 1.4) + [1, 5, 9].map((a, i) => C(x + a, y - 20 + i * 2.6, 2.8, '#F3E6CC', NV, 1.1)).join('') : El(x - 13, y - 6, 4, 10, '#F3E6CC', NV, 1.4) + [-3, 3, 8].map((a, i) => C(x + a, y - 21 + i, 3.6, '#F3E6CC', NV, 1.1)).join('')); g += F(172, 62) + T(172, 104, 'pé', { fs: 10.5, c: CZ }) + T(286, 46, ['anda de quatro', 'anda em pé', 'anda em pé'][s.k], { fs: 14.5, c: s.k ? VD : OR }) + T(286, 64, ['quase sempre', 'com pernas curtas', 'com pernas longas'][s.k], { fs: 10.5, c: CZ }); return { f: [360, 124, g], n: ['Coxa reta e dedão de <b>agarrar</b>. Em pé, ele balança para os lados.', 'Bacia larga, em <b>tigela</b>, e joelho para dentro. O corpo já é de quem anda em pé; o cérebro ainda é pequeno.', 'Joelho para dentro põe o pé <b>embaixo</b> do corpo. Dedão alinhado empurra o chão.'][s.k] };
  });
};
BW.pegadas = function (el) {
  cena(el, [{ id: 'p', r: 'perna, em cm', a: 45, b: 95, v: 55, st: 5 }, { id: 'v', r: 'Ritmo', op: ['passeio', 'pressa'] }], s => {
    const p = s.p * (s.v ? 1.15 : .8), n = Math.floor(2700 / p), k = p * .62; let g = R(6, 26, 348, 52, '#D8D2C4', { s: NV, w: 1.4, r: 6 }); for (let i = 0; 18 + i * k < 340; i++) g += El(18 + i * k, i % 2 ? 62 : 42, 9, 4.6, '#8B8371', NV, 1) + C(29 + i * k, i % 2 ? 62 : 42, 2.4, '#8B8371', NV, .8); g += T(96, 98, 'passo: ' + dec(p, 0) + ' cm', { fs: 13.5, c: AZ }) + T(264, 98, n + ' pegadas em 27 m', { fs: 12.5, c: OR }); return { f: [360, 108, g], n: (s.v ? 'Com pressa, o passo <b>estica</b>.' : 'Pernas curtas, passos curtos. As de Laetoli são assim: umas <b>70</b> em 27 metros.') + IL };
  });
};
// 3
BW.cerebro = function (el) {
  const L = [['chimpanzé', 400], ['Lucy', 450], ['menino do lago', 880], ['você', 1350]];
  cena(el, [{ id: 'k', r: 'Crânio de', op: L.map(l => l[0]), v: 2 }], s => {
    const v = L[s.k][1], r = 20 + 25 * Math.cbrt(v / 1350); let g = Pa(`M${104 - r * .9} ${66} Q${104 - r * 1.05} ${64 - r * 1.1} ${108} ${62 - r * 1.05} Q${108 + r * 1.2} ${62 - r} ${106 + r} ${70} Q${104 + r * .7} 84 ${100} 84 L${96 - r * .5} ${98 - s.k * 2} L${84 - r * (.8 - s.k * .1)} ${92 - s.k * 2} Z`, '#F3E6CC', NV, 2) + El(110, 62 - r * .25, r * .82, r * .62, '#F2A7B0', NV, 1.2) + C(98 - r * .6, 70, 5, '#fff', NV, 1.4) + T(286, 46, v + ' cm³', { fs: 20, c: AZ }) + barra(224, 58, 124, 12, v / 1350, '#F2A7B0') + T(286, 88, dec(v / 1000, 1) + ' litro, mais ou menos', { fs: 10, c: CZ }); return { f: [360, 110, g], n: ['Muito esperto, com 400 cm³.', 'Andava em pé com cérebro de <b>tamanho de chimpanzé</b>. As pernas vieram antes da cabeça.', 'Corpo quase igual ao nosso, cérebro de <b>dois terços</b>.', 'Mais de três vezes o de um chimpanzé. E gasta muita <b>energia</b>.'][s.k] + ' (Médias arredondadas.)' };
  });
};
BW.lasca = function (el) {
  cena(el, [{ id: 'b', r: 'batidas', a: 0, b: 30, v: 6, st: 1 }], s => {
    const n = Math.min(12, 1 + s.b * .5), c = s.b == 0 ? 0 : Math.min(60, 8 + s.b * 1.8); let P = ''; const K = 24; for (let i = 0; i < K; i++) { const a = i / K * 2 * Math.PI, t = Math.min(1, s.b / 24), bruto = 34, rx = bruto * (1 - .28 * t), ry = bruto * (1 + .22 * t) * (Math.sin(a) < 0 ? 1 + .12 * t : 1), z = i % 2 && i / K * 30 < s.b ? .88 : 1; P += (i ? 'L' : 'M') + (90 + rx * Math.cos(a) * z).toFixed(1) + ' ' + (58 + ry * Math.sin(a) * z).toFixed(1); } let g = Pa(P + 'Z', '#8C93A3', NV, 2); for (let i = 0; i < Math.min(12, s.b); i++) g += Pa(`M${146 + (i % 4) * 14} ${36 + Math.floor(i / 4) * 24} l8 3 l-3 9 l-7 -4 Z`, '#C3C9D5', NV, 1); g += T(286, 46, dec(c, 0) + ' cm', { fs: 20, c: c ? VD : CZ }) + T(286, 64, 'de borda que corta', { fs: 10.5, c: CZ }); return { f: [360, 112, g], n: (s.b == 0 ? 'Uma pedra redonda não corta nada.' : s.b < 12 ? 'Poucas batidas, e as <b>lascas</b> já cortam carne e couro.' : 'Muitas batidas, dos dois lados: um <b>machado de mão</b>. Exige um plano na cabeça.') + IL };
  });
};
// 4
BW.fresta = function (el) {
  cena(el, [{ id: 'w', r: 'fresta, em cm', a: 15, b: 40, v: 20, st: 1 }, { id: 'p', r: 'peito, em cm', a: 16, b: 32, v: 24, st: 1 }], s => {
    const ok = s.p < s.w, a = s.w * 1.5, b = s.p * 1.5; const g = Pa(`M10 4 H${104 - a / 2} L${104 - a / 2 - 4} 40 L${104 - a / 2} 74 L${104 - a / 2 - 6} 112 H10 Z`, '#A08A6E', NV, 1.8) + Pa(`M206 4 H${104 + a / 2} L${104 + a / 2 + 5} 36 L${104 + a / 2} 70 L${104 + a / 2 + 4} 112 H206 Z`, '#A08A6E', NV, 1.8) + (ok ? C(104, 34, 9, '#E9B48F', NV, 1.6) + R(104 - b / 2, 44, b, 40, '#F7821F', { s: NV, w: 1.6, r: 9 }) + Ln(99, 84, 98, 106, NV, 5) + Ln(109, 84, 110, 106, NV, 5) : C(104, 6, 8, '#E9B48F', NV, 1.6) + R(104 - b / 2, 14, b, 10, '#F7821F', { s: NV, w: 1.6, r: 5 })) + T(286, 50, ok ? 'passa' : 'entala!', { fs: 20, c: ok ? VD : VM }) + T(286, 70, ok ? 'folga de ' + (s.w - s.p) + ' cm' : 'faltam ' + (s.p - s.w + 1) + ' cm', { fs: 11, c: CZ }); return { f: [360, 116, g], n: ok ? 'Agora, imagine fazer isso no escuro, por <b>três semanas</b>.' : 'Há trechos com menos de <b>20 cm</b>. Por isso, procuraram cientistas magros.' };
  });
};
BW.mosaico = function (el) {
  const L = [['mão', 'dedos curvos', 1, 'Dedos curvos ajudam a <b>subir</b>.'], ['ombro', 'de macaco', 1, 'Ombro de quem ainda se <b>pendura</b>.'], ['cérebro', '465 a 560 cm³', 1, 'Menos da <b>metade</b> do nosso.'], ['dentes', 'pequenos', 0, 'Coroas parecidas com as nossas; raízes, mais <b>antigas</b>.'], ['pé', 'quase o nosso', 0, 'Pé de <b>andarilho</b>, quase igual ao seu.']];
  cena(el, [{ id: 'k', r: 'Parte do corpo', op: L.map(l => l[0]) }], s => {
    const l = L[s.k], c = i => s.k == i ? OR : '#F3E6CC'; const g = C(104, 18, 11, c(2), NV, 1.8) + R(98, 24, 11, 5, c(3), { s: NV, w: 1.2, r: 2 }) + Ln(104, 32, 104, 64, NV, 5) + osso(84, 36, 124, 36, 5, c(1)) + osso(84, 38, 74, 60, 4) + osso(124, 38, 134, 60, 4) + C(73, 66, 5, c(0), NV, 1.4) + C(135, 66, 5, c(0), NV, 1.4) + osso(97, 66, 94, 98, 5) + osso(111, 66, 114, 98, 5) + El(89, 104, 9, 4, c(4), NV, 1.4) + El(119, 104, 9, 4, c(4), NV, 1.4) + T(286, 44, l[1], { fs: 14.5, c: AZ }) + T(286, 64, l[2] ? 'lembra os antigos' : 'lembra a gente', { fs: 11.5, c: l[2] ? OR : VD }); return { f: [360, 114, g], n: l[3] + ' A evolução não muda tudo <b>ao mesmo tempo</b>.' };
  });
};
// 5
BW.linhagens = function (el) {
  cena(el, [{ id: 'g', r: 'gerações', a: 0, b: 40, v: 5, st: 1 }, { id: 's', r: 'sorteio', a: 1, b: 9, v: 1, st: 1 }], s => {
    const N = 16, CO = ['#2457D6', '#D7263D', '#F5B700', '#2F7A4A', '#8E4B9E', '#F7821F', '#6CC5D9', '#8A5A33', '#F2A7B0', '#3B3F4C', '#8FCFA0', '#C9A25E', '#4A6FC9', '#B0305C', '#A8B820', '#9AA3B2']; const r = dado(s.s * 371); let a = CO.slice(), M = [a]; for (let i = 0; i < s.g; i++) { a = a.map(() => a[Math.floor(r() * N)]); M.push(a); } const V = M.slice(-6), n = new Set(a).size; let g = ''; V.forEach((l, j) => l.slice().sort().forEach((c, i) => { g += C(14 + i * 12.6, 18 + j * 16, 5, c, NV, .8); })); g += T(290, 46, n + (n == 1 ? ' linhagem' : ' linhagens'), { fs: 15.5, c: n == 1 ? VM : AZ }) + T(290, 64, 'de 16 mães no início', { fs: 10, c: CZ }); return { f: [360, 110, g], n: n == 1 ? 'Todas descendem de <b>uma</b> só daquelas mães. Ela não era a única mulher viva: foi a única com uma linha de filhas sem quebra.' : 'Quem só tem filhos homens, ou nenhum, <b>encerra</b> a sua linhagem de mãe para filha.' };
  });
};
BW.saida = function (el) {
  const L = ['África', 'Oriente Médio', 'Europa', 'leste da Ásia', 'Américas'], V = [100, 84, 76, 70, 58];
  cena(el, [{ id: 'k', r: 'Lugar', op: L }], s => {
    let g = ''; const CO = ['#2457D6', '#D7263D', '#F5B700', '#2F7A4A', '#8E4B9E', '#F7821F', '#6CC5D9', '#8A5A33', '#F2A7B0', '#3B3F4C'], n = Math.round(V[s.k] / 10); for (let i = 0; i < 40; i++) g += C(18 + (i % 10) * 20, 24 + Math.floor(i / 10) * 21, 7, CO[i % n], NV, 1); g += T(290, 40, L[s.k], { fs: 13, c: AZ }) + barra(232, 50, 116, 13, V[s.k] / 100, OR) + T(290, 82, 'variedade', { fs: 10.5, c: CZ }); return { f: [360, 106, g], n: (s.k ? 'Cada grupo que partiu levou só <b>parte</b> das cores. É o efeito fundador, em série.' : 'Aqui está a <b>maior</b> variedade: é onde moramos há mais tempo.') + IL };
  });
};
// 6
BW.mistura = function (el) {
  const P = ['neandertal', 'denisovano', 'sapiens'], CO = ['#D7263D', '#8E4B9E', '#2457D6'];
  cena(el, [{ id: 'm', r: 'Mãe', op: P }, { id: 'p', r: 'Pai', op: P, v: 1 }], s => {
    const b = (x, c1, c2) => R(x, 14, 17, 84, c1, { s: NV, w: 1.5, r: 8 }) + R(x + 22, 14, 17, 84, c2, { s: NV, w: 1.5, r: 8 }); const g = b(14, CO[s.m], CO[s.m]) + T(33, 112, 'mãe', { fs: 10.5 }) + b(70, CO[s.p], CO[s.p]) + T(89, 112, 'pai', { fs: 10.5 }) + flx(118, 142, 56) + b(154, CO[s.m], CO[s.p]) + T(173, 112, 'filha', { fs: 10.5, c: OR }) + C(294, 38, 12, CO[s.m], NV, 1.5) + T(294, 66, 'mitocôndria: da mãe', { fs: 9.5, c: CZ }); return { f: [360, 118, g], n: s.m == 0 && s.p == 1 ? 'É o caso de <b>Denny</b>: metade de cada povo, e a mitocôndria da mãe neandertal.' : s.m == s.p ? 'Pais do mesmo povo: filha igual por inteiro.' : 'Uma filha direta tem um conjunto <b>inteiro</b> de cada lado.' };
  });
};
BW.pedacos = function (el) {
  cena(el, [{ id: 'g', r: 'gerações depois', a: 1, b: 12, v: 1, st: 1 }], s => {
    const f = Math.pow(.5, s.g), n = s.g < 3 ? 1 : Math.min(4, s.g - 1), W = 196 * 2 * f; let g = R(12, 24, 196, 18, '#CFE0F7', { s: NV, w: 1.4, r: 8 }) + R(12, 60, 196, 18, '#CFE0F7', { s: NV, w: 1.4, r: 8 }); for (let i = 0; i < n; i++) g += R(12 + (n == 1 ? 0 : 14 + i * 46), 24, Math.max(1.5, W / n), 18, VM, { r: 2 }); g += T(286, 46, (f * 100 >= 1 ? dec(f * 100, f * 100 < 10 ? 1 : 0) : dec(f * 100, 2)) + '%', { fs: 20, c: VM }) + T(286, 64, 'de DNA neandertal', { fs: 10.5, c: CZ }) + T(110, 98, 'um par de cromossomos', { fs: 10, c: CZ }); return { f: [360, 108, g], n: s.g < 3 ? 'Pedaços <b>compridos</b>: o encontro foi há pouco.' : 'A cada geração, a metade, em pedaços <b>menores</b>. O tamanho deles serve de relógio. (Um só encontro. Como houve vários, sobrou um pouco em muita gente.)' };
  });
};
// 7
BW.viagem = function (el) {
  const L = [['África', '300 mil', 112, 66, 'Os fósseis mais antigos da nossa espécie.'], ['Ásia', '77 mil', 168, 44, 'Saídas pelo Oriente Médio, em mais de uma <b>onda</b>.'], ['Austrália', '42 mil', 190, 88, 'Foi preciso atravessar o <b>mar</b>. Talvez já há 65 mil anos.'], ['Europa', '45 mil', 112, 32, 'Lá, encontraram os <b>neandertais</b>.'], ['Américas', '23 mil', 40, 56, 'Pegadas em White Sands, com o mar mais baixo e o norte coberto de <b>gelo</b>.']];
  cena(el, [{ id: 'k', r: 'Parada', op: L.map(l => l[0]) }], s => {
    const l = L[s.k], ld = '#E7D6B8'; let g = R(4, 6, 212, 102, '#DCE9FA', { r: 8 }) + Pa('M96 44 L126 44 L138 58 L128 70 L120 96 L110 96 L104 72 L92 62 Z', ld, NV, 1.2) + Pa('M98 38 L102 22 L126 16 L200 18 L204 34 L186 44 L180 60 L168 52 L158 62 L148 48 L128 40 Z', ld, NV, 1.2) + Pa('M178 80 L200 78 L204 94 L182 96 Z', ld, NV, 1.2) + Pa('M14 20 L58 18 L62 32 L46 44 L40 54 L22 34 Z', ld, NV, 1.2) + Pa('M42 56 L64 64 L58 84 L50 102 L44 80 Z', ld, NV, 1.2); const cam = [null, [112, 66, 168, 44], [168, 44, 190, 88], [112, 66, 112, 32], [200, 24, 216, 20]][s.k]; if (cam) g += Ln(cam[0], cam[1], cam[2], cam[3], OR, 3); if (s.k == 4) g += Ln(4, 20, 30, 28, OR, 3) + Ln(30, 28, 40, 46, OR, 3); g += C(s.k == 4 ? 40 : l[2], s.k == 4 ? 46 : l[3], 6, VM, NV, 1.6) + T(290, 40, l[0], { fs: 15, c: AZ }) + T(290, 62, 'ao menos ' + l[1], { fs: 12, c: OR }) + T(290, 78, 'anos atrás', { fs: 10.5, c: CZ }); return { f: [360, 114, g], n: l[4] + ' (Mapa simplificado.)' };
  });
};
BW.camada = function (el) {
  cena(el, [{ id: 'a', r: 'baixo, mil anos', a: 20, b: 26, v: 23, st: .5 }, { id: 'b', r: 'cima, mil anos', a: 16, b: 24, v: 21, st: .5 }], s => {
    const ok = s.b < s.a; const g = R(14, 10, 190, 22, '#D8C39A', { s: NV, w: 1.4 }) + R(14, 32, 190, 14, '#B79A6A', { s: NV, w: 1.4 }) + R(14, 46, 190, 26, '#E3D6BC', { s: NV, w: 1.4 }) + R(14, 72, 190, 14, '#B79A6A', { s: NV, w: 1.4 }) + R(14, 86, 190, 20, '#C9B58C', { s: NV, w: 1.4 }) + [0, 1, 2, 3, 4].map(i => El(34 + i * 36, 58, 11, 5, '#8A7A58', NV, 1.2) + C(48 + i * 36, 58, 2.4, '#8A7A58', NV, .8)).join('') + [0, 1, 2, 3, 4, 5].map(i => C(28 + i * 32, 39, 2.4, NV) + C(34 + i * 32, 79, 2.4, NV)).join('') + T(290, 44, ok ? 'entre ' + dec(s.b, 1) : 'não pode!', { fs: 15, c: ok ? AZ : VM }) + T(290, 64, ok ? 'e ' + dec(s.a, 1) + ' mil anos' : 'reveja as medidas', { fs: ok ? 15 : 11, c: ok ? AZ : CZ }); return { f: [360, 112, g], n: ok ? 'As pegadas estão no meio. São mais <b>novas</b> que as sementes de baixo e mais <b>velhas</b> que as de cima.' : 'Em camadas não reviradas, a de baixo é a mais <b>antiga</b>.' };
  });
};
// 8
BW.altitude = function (el) {
  cena(el, [{ id: 'h', r: 'altitude, em metros', a: 0, b: 5000, v: 4000, st: 250 }, { id: 'v', r: 'Variante do gene', op: ['comum', 'de altitude'] }], s => {
    const o = Math.exp(-s.h / 8000) * 100, gl = s.v ? 45 + s.h * .0009 : 45 + s.h * .0032, n = Math.round((gl - 40) * 2.2); let g = Pa('M8 108 L60 40 L82 64 L118 14 L170 84 L186 72 L212 108 Z', '#C3C9D5', NV, 1.8) + Pa('M118 14 L104 34 L116 30 L124 38 L133 34 Z', '#fff', NV, 1.2) + C(118 - 100 * (1 - s.h / 5000) * .88, 108 - s.h / 5000 * 88, 6, VM, NV, 1.6) + R(232, 14, 114, 30, '#FDE4E4', { s: VM, w: 2, r: 14 }); for (let i = 0; i < n; i++) g += El(240 + (i * 13) % 98, 20 + (i * 7) % 18, 3.4, 2.4, VM, '#8E1626', .6); g += T(289, 62, 'sangue', { fs: 10, c: CZ }) + T(289, 82, 'oxigênio: ' + dec(o, 0) + '%', { fs: 13, c: AZ }) + T(289, 96, 'do nível do mar', { fs: 9.5, c: CZ }); return { f: [360, 114, g], n: (s.v ? 'O corpo não exagera nas hemácias. O sangue continua <b>fluido</b>.' : s.h > 3000 ? 'O corpo faz hemácias <b>demais</b>. O sangue engrossa, e o coração sofre.' : 'Perto do mar, a variante não faz diferença.') + IL };
  });
};
