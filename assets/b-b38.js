// B38 · Populações e Relações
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
const coelho = (x, y, k = 1, c = '#C9A98A') => G(x, y, k, El(0, 0, 9, 6.5, c, NV, 1.3) + C(-8, -5, 4.6, c, NV, 1.3) + El(-9, -13, 1.8, 5, c, NV, 1) + El(-5.5, -13, 1.8, 5, c, NV, 1) + C(9, -1, 2.6, '#fff', NV, .9) + C(-10, -5.5, .9, NV));
const rena = (x, y, k = 1) => G(x, y, k, El(0, 0, 13, 7, '#A87A50', NV, 1.4) + [-9, -4, 5, 9].map(a => Ln(a, 5, a, 15, NV, 2)).join('') + Ln(-10, -4, -16, -11, '#A87A50', 5) + C(-18, -12, 4, '#A87A50', NV, 1.2) + Pa('M-17 -16 q2 -8 -4 -12 M-15 -16 q6 -5 4 -12 M-16 -21 l-6 -1 M-13 -20 l6 -1', 'none', '#5E4324', 1.6));
// 1
BW.coelhos = function (el) {
  cena(el, [{ id: 'n', r: 'coelhos no início', a: 2, b: 24, v: 24, st: 2 }, { id: 'f', r: 'multiplica por ano', a: 1, b: 5, v: 3, st: 1 }, { id: 't', r: 'anos', a: 0, b: 6, v: 3, st: 1 }], s => {
    const v = s.n * Math.pow(s.f, s.t), M = s.n * Math.pow(s.f, 6), X = t => 16 + t * 31, Y = q => 100 - 84 * q / Math.max(M, 1); let d = ''; for (let t = 0; t <= s.t + .001; t += .1) d += (d ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(s.n * Math.pow(s.f, t)).toFixed(1); const g = Ln(16, 100, 210, 100, NV, 2) + Ln(16, 100, 16, 10, NV, 2) + Pa(d, 'none', VM, 3) + C(X(s.t), Y(v), 5, VM, NV, 1.4) + T(290, 50, fmt(v), { fs: v > 99999 ? 16 : 21, c: VM }) + T(290, 68, 'coelhos', { fs: 11, c: CZ }) + coelho(290, 96, .8); return { f: [360, 112, g], n: s.f == 1 ? 'Nasce um para cada um que morre: a população fica <b>parada</b>.' : 'Cada ano multiplica o <b>anterior</b>. Começa devagar e dispara: é o crescimento exponencial. (Valores ilustrativos.)' };
  });
};
BW.avanco = function (el) {
  cena(el, [{ id: 't', r: 'anos depois de 1859', a: 0, b: 50, v: 10, st: 2 }], s => {
    const km = s.t * 100, r = Math.min(230, km * .038); const A = 'M14 58 Q22 34 52 30 Q62 14 84 16 L96 22 L104 30 L118 12 L128 34 Q150 48 164 70 Q160 92 138 100 L118 92 Q100 82 72 84 L40 94 Q18 88 14 58 Z'; const g = `<defs><clipPath id="aus"><path d="${A}"/></clipPath></defs>` + Pa(A, '#F4E4C4', NV, 2) + `<g clip-path="url(#aus)"><circle cx="128" cy="95" r="${r}" fill="#D7263D" opacity=".45"/></g>` + Pa(A, 'none', NV, 2) + C(128, 95, 4, VM, NV, 1.3) + T(282, 46, fmt(km) + ' km', { fs: 19, c: VM }) + T(282, 64, 'de avanço', { fs: 10.5, c: CZ }) + T(282, 84, 'ano de ' + (1859 + s.t), { fs: 11, c: AZ }); return { f: [360, 112, g], n: (s.t < 6 ? 'Tudo começa numa fazenda do <b>sul</b>.' : s.t < 40 ? 'Cerca de <b>100 km por ano</b>, sem raposa nem doença que segure.' : 'Em uns 50 anos, tomaram o <b>continente</b>.') + ' (Mapa simplificado; avanço em linha reta.)' };
  });
};
// 2
BW.renas = function (el) {
  const P = [[1944, 29], [1957, 1350], [1963, 6000], [1964, 60], [1966, 42]], q = a => { for (let i = 1; i < P.length; i++) if (a <= P[i][0]) { const [x0, y0] = P[i - 1], [x1, y1] = P[i]; return Math.round(Math.exp(Math.log(y0) + (Math.log(y1) - Math.log(y0)) * (a - x0) / (x1 - x0))); } return 42; };
  cena(el, [{ id: 'a', r: 'ano', a: 1944, b: 1966, v: 1957, st: 1 }], s => {
    const v = q(s.a), med = P.some(p => p[0] == s.a && p[0] != 1964), X = a => 16 + (a - 1944) * 8.8, Y = n => 100 - n * .014; let d = ''; for (let a = 1944; a <= s.a; a += .5) d += (d ? 'L' : 'M') + X(a).toFixed(1) + ' ' + Y(q(a)).toFixed(1); const g = Ln(16, 100, 212, 100, NV, 2) + Ln(16, 100, 16, 10, NV, 2) + Pa(d, 'none', OR, 3) + P.filter(p => p[0] <= s.a && p[0] != 1964).map(p => C(X(p[0]), Y(p[1]), 4, AZ, NV, 1.2)).join('') + C(X(s.a), Y(v), 5, VM, NV, 1.4) + T(290, 34, (med ? '' : 'cerca de ') + fmt(v), { fs: med ? 19 : 14, c: VM }) + T(290, 50, med ? 'renas contadas' : 'renas, estimativa', { fs: 9.5, c: CZ }) + rena(292, 92, .95); return { f: [360, 114, g], n: s.a < 1957 ? 'Muito líquen e nenhum lobo: é um <b>paraíso</b>.' : s.a < 1964 ? 'Mais renas do que a ilha <b>aguenta</b>. O líquen some, e elas emagrecem.' : 'Um inverno terrível, sem comida. É o <b>colapso</b>. (Pontos azuis: contagens. O resto é estimativa.)' };
  });
};
BW.suporte = function (el) {
  cena(el, [{ id: 'k', r: 'a ilha aguenta', a: 100, b: 1000, v: 600, st: 100 }, { id: 'r', r: 'pressa de crescer', a: 1, b: 6, v: 3, st: 1 }], s => {
    const X = t => 16 + t * 9.6, Y = n => 100 - n * .082; let d = '', n = 10; for (let t = 0; t <= 20; t += .25) { d += (d ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(n).toFixed(1); n += .25 * s.r * .25 * n * (1 - n / s.k); } const g = Ln(16, 100, 212, 100, NV, 2) + Ln(16, 100, 16, 10, NV, 2) + `<line x1="16" x2="212" y1="${Y(s.k)}" y2="${Y(s.k)}" stroke="${VM}" stroke-width="2" stroke-dasharray="6 4"/>` + Pa(d, 'none', AZ, 3) + T(290, 40, 'limite', { fs: 10.5, c: CZ }) + T(290, 60, fmt(s.k), { fs: 20, c: VM }) + T(290, 86, 'em 20 anos: ' + dec(n, 0), { fs: 10.5, c: AZ }); return { f: [360, 112, g], n: n > .9 * s.k ? 'A curva faz um <b>S</b>: dispara, freia e para perto do limite.' : 'Ainda está <b>subindo</b>. O limite é o mesmo, com mais ou menos pressa.' };
  });
};
// 3
BW.etaria = function (el) {
  const T0 = [['cresce', [9.5, 8.4, 7.2, 5.8, 4.2, 2.6, 1.2], 'Base larga: muitas <b>crianças</b>. Vai precisar de escolas.'], ['para', [6, 6.2, 6.3, 6.2, 5.6, 4.2, 2.4], 'Quase um tubo: nascem e morrem em número <b>parecido</b>.'], ['encolhe', [3.8, 4.6, 5.6, 6.6, 7.2, 6.4, 4.4], 'Base estreita: poucas crianças, muitos <b>idosos</b>. Vai precisar de cuidadores.']];
  cena(el, [{ id: 'k', r: 'População que', op: T0.map(t => t[0]) }], s => {
    const t = T0[s.k]; const N = ['0', '15', '30', '45', '60', '75', '90']; const g = t[1].map((v, i) => R(108 - v * 9.6, 92 - i * 13.5, v * 9.6, 12, '#8FB0EE', { s: NV, w: 1 }) + R(108, 92 - i * 13.5, v * 9.6, 12, '#F2A7B0', { s: NV, w: 1 })).join('') + T(222, 102, '0 ano', { fs: 9.5, c: CZ }) + T(222, 21, '90 anos', { fs: 9.5, c: CZ }) + T(300, 52, t[0], { fs: 18, c: [VD, AZ, OR][s.k] }) + T(300, 70, 'daqui a alguns anos', { fs: 8.8, c: CZ }); return { f: [360, 110, g], n: t[2] + ' (Pirâmides inventadas.)' };
  });
};
BW.marcar = function (el) {
  cena(el, [{ id: 'm', r: 'marcados', a: 10, b: 60, v: 40, st: 10 }, { id: 'c', r: 'pegos depois', a: 10, b: 60, v: 30, st: 10 }, { id: 's', r: 'sorteio', a: 1, b: 9, v: 2, st: 1 }], s => {
    const N = 200, r = dado(s.s * 173 + s.m + s.c * 3); const L = Array.from({ length: N }, (_, i) => i < s.m); let k = 0; for (let i = 0; i < s.c; i++) { const j = i + Math.floor(r() * (N - i)); [L[i], L[j]] = [L[j], L[i]]; if (L[i]) k++; } const est = k ? s.m * s.c / k : 0; let g = R(8, 8, 206, 96, '#DCE9FA', { s: NV, w: 1.5, r: 10 }); for (let i = 0; i < s.c; i++) { const x = 24 + (i % 10) * 19.5, y = 20 + Math.floor(i / 10) * 15; g += El(x, y, 6.4, 3.6, i < k ? OR : '#9AA3B2', NV, 1) + Pa(`M${x + 6} ${y} l5 -3.4 v6.8 Z`, i < k ? OR : '#9AA3B2', NV, 1); } g += T(290, 34, k + ' com marca', { fs: 12, c: OR }) + T(290, 60, k ? 'são uns ' + dec(est, 0) : 'nenhum!', { fs: 16, c: AZ }) + T(290, 78, 'no lago há 200', { fs: 10, c: CZ }); return { f: [360, 112, g], n: 'Marcados × pegos ÷ com marca. Quanto <b>maior</b> a amostra, mais perto se chega. Mude o sorteio!' };
  });
};
// 4
const craca = (x, y, k, c) => G(x, y, k, Pa('M-8 6 L-4 -6 L4 -6 L8 6 Z', c, NV, 1.2) + Ln(-2, -6, -3, 6, NV, .8) + Ln(2, -6, 3, 6, NV, .8) + El(0, -6, 3, 1.5, NV));
BW.cracas = function (el) {
  cena(el, [{ id: 'k', r: 'Retire da rocha', op: ['nenhuma', 'a craca grande', 'a craca pequena'] }], s => {
    let g = Pa('M30 6 H210 V108 H6 Z', '#B9C0CC', NV, 1.8) + `<rect x="4" y="74" width="208" height="34" fill="#4F7FD0" opacity=".28"/>`; for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) { const x = 50 + i * 20, y = 18 + j * 16.5, alto = j < 3; if (alto) { if (s.k != 2) g += craca(x, y, .62, '#F7C948'); } else if (s.k == 1) g += craca(x, y, .62, '#F7C948'); else g += craca(x, y, .95, '#fff'); } g += T(292, 28, 'em cima: seco', { fs: 10.5, c: OR }) + T(292, 90, 'embaixo: molhado', { fs: 10.5, c: AZ }) + T(292, 58, ['cada uma na sua', 'a pequena desce', 'em cima, vazio'][s.k], { fs: 12, c: VD }); return { f: [360, 114, g], n: ['A pequena fica em cima e a grande, embaixo. Mas <b>por quê</b>?', 'Sem a rival, a pequena vive bem <b>embaixo</b> também. Quem a tirava de lá era a competição.', 'A grande <b>não</b> sobe: lá em cima, ela seca. O limite dela é o próprio corpo.'][s.k] };
  });
};
BW.nicho = function (el) {
  cena(el, [{ id: 'd', r: 'diferença entre elas', a: 0, b: 10, v: 3, st: 1 }], s => {
    const c = s.d * 6, y = (x, m) => 98 - 74 * Math.exp(-Math.pow((x - m) / 26, 2)), P = m => { let d = ''; for (let x = 8; x <= 212; x += 4) d += (d ? 'L' : 'M') + x + ' ' + y(x, m).toFixed(1); return d; }; const A = 110 - c, B = 110 + c, ov = Math.exp(-Math.pow((A - B) / (26 * 2 ** .5), 2)) * 100; const g = `<path d="${P(A)}L212 98 L8 98Z" fill="#8FB0EE" opacity=".65"/><path d="${P(B)}L212 98 L8 98Z" fill="#F2A7B0" opacity=".65"/>` + Pa(P(A), 'none', AZ, 2.6) + Pa(P(B), 'none', VM, 2.6) + Ln(6, 98, 214, 98, NV, 2) + T(110, 110, 'tamanho da semente', { fs: 10, c: CZ }) + T(290, 50, dec(ov, 0) + '%', { fs: 21, c: ov > 50 ? VM : VD }) + T(290, 68, 'de disputa', { fs: 10.5, c: CZ }); return { f: [360, 114, g], n: (ov > 70 ? 'Quase o mesmo nicho: uma tende a <b>excluir</b> a outra.' : ov > 15 ? 'Dividem parte da comida. Dá para <b>conviver</b>.' : 'Cada uma na sua: quase <b>não</b> competem.') + IL };
  });
};
// 5
BW.laranjas = function (el) {
  cena(el, [{ id: 'p', r: 'Entre as laranjas', op: ['nada', 'palitos e barreiras'] }, { id: 't', r: 'semanas', a: 0, b: 30, v: 10, st: 1 }], s => {
    const X = t => 14 + t * 6.5; let a = '', b = '', x = 10, y = 3, va = 10, vb = 3; for (let t = 0; t <= 30; t += .25) { let u, w; if (s.p) { u = 36 + 28 * Math.sin(t * .62 - 1.2); w = 22 + 16 * Math.sin(t * .62 - 2.3); } else { u = t < 6 ? 8 + t * 10 : Math.max(0, 68 - (t - 6) * 13); w = t < 5 ? 3 + t * 1.5 : t < 11 ? 10 + (t - 5) * 5.5 : Math.max(0, 43 - (t - 11) * 9); } if (t <= s.t) { a += (a ? 'L' : 'M') + X(t).toFixed(1) + ' ' + (98 - u * 1.1).toFixed(1); b += (b ? 'L' : 'M') + X(t).toFixed(1) + ' ' + (98 - w * 1.1).toFixed(1); va = u; vb = w; } } const g = Ln(14, 98, 212, 98, NV, 2) + Ln(14, 98, 14, 10, NV, 2) + Pa(a, 'none', OR, 3) + Pa(b, 'none', VM, 3) + C(266, 30, 13, OR, NV, 1.5) + C(314, 30, 13, OR, NV, 1.5) + (s.p ? Ln(290, 12, 290, 42, MR, 3) : '') + T(290, 66, va < 1 ? 'presa: acabou' : 'presa: ' + dec(va, 0), { fs: 12, c: OR }) + T(290, 84, vb < 1 ? 'predador: acabou' : 'predador: ' + dec(vb, 0), { fs: 12, c: VM }); return { f: [360, 110, g], n: (s.p ? 'A presa foge pelo ar, do alto dos palitos, e recomeça longe. As duas <b>continuam</b>, em ondas.' : s.t < 8 ? 'A presa se espalha, e o predador vem <b>atrás</b>.' : 'O predador acha todas as presas, come tudo e morre de <b>fome</b>.') + IL };
  });
};
BW.defesa = function (el) {
  const L = [['camuflagem', 'some no fundo', 'O bicho-pau parece <b>galho</b>. Quem não é visto não é comido.', 0], ['cor de aviso', 'grita: perigo!', 'Amarelo e preto dizem: tenho <b>veneno</b>. O predador aprende e evita.', 1], ['imitação', 'finge ter veneno', 'A falsa-coral pega carona no <b>medo</b> que a coral causa.', 2], ['espinho', 'dói na boca', 'Do ouriço ao cacto: comer sai <b>caro</b>.', 3]];
  cena(el, [{ id: 'k', r: 'Defesa', op: L.map(l => l[0]) }], s => {
    const F = [Pa('M20 20 L196 92 M70 40 L104 14 M120 62 L110 96', 'none', MR, 6) + Pa('M92 49 L150 73', 'none', '#7A4E2A', 6.5) + Pa('M104 54 l-6 16 M118 60 l12 -14 M132 66 l-6 16', 'none', '#7A4E2A', 2.2) + C(154, 75, 1.4, '#fff'), El(108, 60, 42, 26, AM, NV, 2) + [82, 98, 114, 130].map(x => El(x, 56 + (x % 3) * 4, 6, 9, NV)).join('') + C(150, 46, 10, AM, NV, 2) + C(153, 43, 2.6, NV) + Pa('M78 78 l-14 18 M134 80 l16 16', 'none', AM, 6), Array.from({ length: 13 }, (_, i) => C(30 + i * 13, 58 + 18 * Math.sin(i * .8), 9, [VM, NV, '#fff'][i % 3], NV, 1.2)).join(''), ourico2(108, 60)][s.k]; return { f: [360, 114, R(6, 6, 206, 102, '#EAF3E4', { r: 8 }) + F + T(290, 56, L[s.k][1], { fs: 13, c: AZ })], n: L[s.k][2] };
  });
};
const ourico2 = (x, y) => Array.from({ length: 26 }, (_, i) => { const a = i / 26 * 2 * Math.PI; return Ln(x + 20 * Math.cos(a), y + 16 * Math.sin(a), x + 42 * Math.cos(a), y + 36 * Math.sin(a), '#5B2A86', 2.6); }).join('') + El(x, y, 24, 20, '#8E4B9E', NV, 1.8);
// 6
BW.mel = function (el) {
  cena(el, [{ id: 'k', r: 'O caçador', op: ['fala qualquer coisa', 'chama: brrr-hm'], v: 1 }], s => {
    const p = [16, 54][s.k], q = [33, 66][s.k]; let g = ''; for (let i = 0; i < 100; i++) g += C(16 + (i % 20) * 10, 20 + Math.floor(i / 20) * 13, 4, i < p ? AM : i < q ? '#8FB0EE' : '#E6EBF5', NV, .8); g += C(18, 96, 4, AM, NV, .8) + T(26, 100, 'achou a colmeia', { fs: 9.5, a: 'start' }) + C(124, 96, 4, '#8FB0EE', NV, .8) + T(132, 100, 'só foi guiado', { fs: 9.5, a: 'start' }) + T(290, 48, p + '%', { fs: 23, c: OR }) + T(290, 66, 'de achar o mel', { fs: 10.5, c: CZ }); return { f: [360, 110, g], n: s.k ? 'O pássaro entende o <b>chamado</b> e guia. Ele quer a cera; a pessoa, o mel.' : 'Com outros sons, o pássaro guia bem <b>menos</b>.' };
  });
};
BW.sinais = function (el) {
  const L = [['lagarta e folha', '+', '−', 'herbivoria', 'Um come, o outro perde.'], ['onça e capivara', '+', '−', 'predação', 'Quem é comido <b>morre</b>.'], ['carrapato e cão', '+', '−', 'parasitismo', 'O hospedeiro costuma <b>viver</b>, com prejuízo.'], ['abelha e flor', '+', '+', 'mutualismo', 'As duas <b>ganham</b>.'], ['orquídea e árvore', '+', '0', 'comensalismo', 'A orquídea só <b>mora</b> ali. Não suga nada.'], ['dois pés de milho', '−', '−', 'competição', 'Os dois <b>perdem</b> luz e água.']];
  cena(el, [{ id: 'k', r: 'Quem com quem', op: L.map(l => l[0]) }], s => {
    const l = L[s.k], b = (x, t) => C(x, 48, 26, t == '+' ? '#BFE6CB' : t == '0' ? '#E6EBF5' : '#F9C9CF', NV, 2) + T(x, 59, t, { fs: 32, c: t == '+' ? VD : t == '0' ? CZ : VM }), n = l[0].split(' e '); const m = s.k == 5 ? ['um milho', 'outro milho'] : n; return { f: [360, 106, b(56, l[1]) + b(158, l[2]) + T(56, 92, m[0], { fs: 11 }) + T(158, 92, m[1], { fs: 11 }) + T(286, 54, l[3], { fs: 14.5, c: AZ })], n: l[4] };
  });
};
// 7
BW.ninho = function (el) {
  cena(el, [{ id: 'k', r: 'No ninho', op: ['um filhote comum', 'quatro filhotes', 'um cuco'], v: 2 }], s => {
    const n = [1, 4, 4][s.k]; const bic = (x, y, k, c) => G(x, y, k, C(0, 0, 9, c, NV, 1.5) + Pa('M-7 -6 L0 -22 L7 -6 Z', AM, NV, 1.5) + Pa('M-4 -8 L0 -18 L4 -8 Z', VM, 'none', 0) + C(-4, -1, 1.3, NV) + C(4, -1, 1.3, NV)); const g = (s.k == 1 ? [0, 1, 2, 3].map(i => bic(62 + i * 24, 66, .9, '#C9A98A')).join('') : s.k == 0 ? bic(98, 66, .9, '#C9A98A') : bic(98, 56, 2, '#7A8194')) + Pa('M34 70 Q98 82 162 70 Q156 108 98 108 Q40 108 34 70 Z', MR, NV, 2) + Pa('M44 80 q24 10 50 6 M64 98 q30 4 70 -8 M100 84 q28 2 52 -6', 'none', '#D9B98A', 1.8) + T(284, 34, 'grito', { fs: 10, c: CZ }) + T(284, 52, ['si, si', 'si si si si si si', 'si si si si si si'][s.k], { fs: 12.5, c: OR }) + T(284, 78, 'comida: ' + n + ' ' + (n == 1 ? 'porção' : 'porções'), { fs: 12.5, c: AZ }); return { f: [360, 114, g], n: ['Pede por um, come por <b>um</b>.', 'Quatro bocas gritando: os pais <b>correm</b>.', 'O cuco sozinho grita como uma <b>ninhada inteira</b>. Os pais adotivos trazem comida para todos os que não existem.'][s.k] + IL };
  });
};
BW.dose = function (el) {
  cena(el, [{ id: 'v', r: 'agressividade do parasita', a: 1, b: 10, v: 4, st: 1 }], s => {
    const d = Math.round(60 / s.v), c = s.v * .9, tot = c / (1 + Math.exp((s.v - 6) * .9)) * 4.2, n = Math.round(tot); let g = El(46, 58, 26, 36, s.v > 7 ? '#D9D9D9' : '#F6D9B8', NV, 2) + C(38, 50, 2.6, NV) + C(54, 50, 2.6, NV) + Pa(s.v > 5 ? 'M36 72 q10 -8 20 0' : 'M36 68 q10 6 20 0', 'none', NV, 2.2); for (let i = 0; i < s.v; i++) g += C(30 + (i * 13) % 34, 36 + (i * 17) % 48, 3, VM, NV, .7); for (let i = 0; i < n; i++) g += G(100 + (i % 6) * 20, 32 + Math.floor(i / 6) * 28, .34, El(0, 0, 26, 36, '#F6D9B8', NV, 3) + C(0, 4, 8, VM)); g += T(290, 42, 'dura ' + d + ' dias', { fs: 13, c: AZ }) + T(290, 64, 'passa a ' + n, { fs: 16, c: VM }) + T(290, 80, 'novos hospedeiros', { fs: 9.8, c: CZ }); return { f: [360, 112, g], n: (s.v < 3 ? 'Manso demais: quase não se <b>espalha</b>.' : s.v < 7 ? 'No meio-termo, passa a <b>mais</b> gente.' : 'Derruba o hospedeiro antes de se <b>espalhar</b>.') + IL };
  });
};
// 8
BW.mariposa = function (el) {
  cena(el, [{ id: 't', r: 'anos com a mariposa', a: 0, b: 8, v: 0, st: 1 }], s => {
    const v = 100 / (1 + Math.exp((s.t - 5) * .75)) * 1.02, f = lim(v, 0, 100), cac = (x, y, k) => G(x, y, k, El(0, 0, 8, 12, '#6FAE77', NV, 1.6) + El(-9, -13, 6, 9, '#6FAE77', NV, 1.6) + El(8, -15, 6, 9, '#6FAE77', NV, 1.6) + C(8, -25, 2.6, VM)); let g = R(4, 6, 212, 102, '#F6EBD2', { r: 8 }); for (let i = 0; i < 24; i++) { const x = 20 + (i % 8) * 25.6, y = 36 + Math.floor(i / 8) * 31; if (acaso(i * 7 + 3) * 100 < f) g += cac(x, y, .7); else g += Pa(`M${x - 5} ${y + 7} q3 -9 5 0 q3 -11 6 0`, 'none', VF, 1.8); } g += T(290, 48, dec(f, 0) + '%', { fs: 22, c: f > 50 ? VM : VD }) + T(290, 66, 'da terra com cacto', { fs: 10, c: CZ }) + T(290, 86, 'ano de ' + (1925 + s.t), { fs: 11, c: AZ }); return { f: [360, 114, g], n: (s.t < 2 ? 'Os primeiros ovos são poucos. Parece que <b>nada</b> muda.' : s.t < 6 ? 'As lagartas furam o cacto por dentro e se <b>multiplicam</b>.' : 'Em 1933, perto de 80% da terra tomada em Queensland está <b>limpa</b>.') + ' (A curva entre as datas é ilustrativa.)' };
  });
};
