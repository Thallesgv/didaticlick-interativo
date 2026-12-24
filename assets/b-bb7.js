// BB7 · Lamarck, Darwin e a Evolução: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const Gi = (x, y, p, k = 1, c = '#F3C56B') => { const a = 14 + p * .28, b = -34 - p; return G(x, y, k, [-11, -6, 7, 12].map(d => Ln(d, -22, d, 0, '#B07A2C', 3.4)).join('') + Pa(`M10 -30 L${a} ${b}`, 'none', NV, 8.6) + El(0, -27, 17, 9, c, NV, 1.4) + Pa(`M10 -30 L${a} ${b}`, 'none', c, 5.8) + El(a + 4, b - 1, 7.5, 4, c, NV, 1.4) + Ln(a - 1, b - 4, a - 2, b - 10, NV, 1.6) + Ln(a + 2, b - 4, a + 2, b - 10, NV, 1.6) + [[-8, -29], [0, -25], [6, -30]].map(q => C(...q, 2.4, '#B07A2C')).join('') + Pa('M-16 -30 q-6 5 -4 12', 'none', NV, 1.4)); };
const Be = (x, y, c, k = 1) => G(x, y, k, [-1, 1].map(s => [0, 1, 2].map(i => Ln(s * 5, -4 + i * 5, s * 12, -7 + i * 7, NV, 1.2)).join('')).join('') + El(0, 0, 7.5, 10, c, NV, 1.4) + Ln(0, -9, 0, 10, NV, 1.1) + C(0, -11, 4, NV));
const Linha = (h, x, y, l, a) => R(x, y, l, a, '#F8FAFD', { r: 8, s: '#D5DDEC' }) + h;

BW.esforco = function (el) {
  cena(el, [{ id: 'q', r: 'Bicho', op: ['girafa', 'garça', 'toupeira'] }, { id: 'g', r: 'gerações', a: 0, b: 8, v: 0 }], s => {
    const k = s.g; let g = '';
    const des = (x, n, forte) => s.q == 0 ? Gi(x, 158, 8 + n * 5, 1) : s.q == 1 ? G(x, 158, 1, Ln(-4, 0, -4, -20 - n * 6, LJ, 3) + Ln(6, 0, 6, -20 - n * 6, LJ, 3) + G(0, -30 - n * 6, 1, El(0, 0, 20, 11, '#F4F8FD', NV, 1.6) + Pa('M14 -6 q12 -14 4 -28', 'none', NV, 8) + Pa('M14 -6 q12 -14 4 -28', 'none', '#F4F8FD', 5) + C(18, -36, 6.5, '#F4F8FD', NV, 1.6) + Pa('M24 -38 L42 -34 L24 -33z', AM, NV, 1) + C(20, -37, 1.3, NV))) : G(x, 128, 1, El(0, 0, 34, 21, '#7C6A63', NV, 1.8) + Pa('M30 -6 L48 4 L30 10z', '#F3C9B0') + [-20, 14].map(d => Pa(`M${d} 18 l-6 9 h14z`, '#F3C9B0')).join('') + C(22, -6, Math.max(.8, 8 - n * .85), '#fff', NV, 1.2) + C(23, -6, Math.max(.5, 4 - n * .42), NV));
    g += Ln(10, 160, 350, 160, MR, 3) + des(84, 0) + des(256, k) + T(84, 178, 'antes', { fs: 12, c: CZ }) + T(256, 178, k ? `depois de ${k}` : 'agora', { fs: 12, c: CZ }) + seta(146, 120, 186, 120);
    const N = [['O pescoço está curto para as folhas.', 'Cada uma <b>estica</b> um pouco e passa o ganho à cria.'], ['Ela não quer molhar o corpo.', 'Cada uma <b>estica as pernas</b>, e a cria nasce com mais.'], ['No túnel, não há o que ver.', 'O olho <b>sem uso</b> encolhe, e a cria nasce com menos.']][s.q];
    return { f: [360, 184, g], n: k ? N[1] + ' É o que Lamarck <b>esperaria</b>. ' + (k > 5 ? 'Mas o que o corpo ganha em vida não chega aos gametas: não é assim que acontece.' : '') : N[0] + ' Avance as gerações.' };
  });
};
BW.escada = function (el) {
  const N = ['bactéria', 'planta', 'peixe', 'macaco', 'gente'], K = ['#8CCB9B', VD, AZ, MR, LJ];
  cena(el, [{ id: 'm', r: 'Desenho', op: ['escada', 'árvore'] }, { id: 'q', r: 'Ser vivo de hoje', op: N, v: 2 }], s => {
    let g = '', n;
    if (!s.m) { N.forEach((t, i) => { const y = 142 - i * 31, x = 14 + i * 68; g += R(x, y, 68, 168 - y, i == s.q ? '#FFE3C7' : '#EEF3FF', { s: NV, w: 1.4 }) + T(x + 34, y - 7, t, { fs: 12, c: i == s.q ? LJ : NV }); }); n = `Na escada, ${['a bactéria', 'a planta', 'o peixe', 'o macaco', 'o ser humano'][s.q]} de hoje fica no degrau ${s.q + 1}, como se uns fossem <b>melhores</b> e os outros, atrasados.`; }
    else { const X = [30, 104, 178, 252, 326], P = [[180, 158], [215, 124], [252, 92], [289, 62]]; const L = (a, b) => Ln(...a, ...b, NV, 3); g += L([180, 172], P[0]); X.forEach((x, i) => { const p = P[Math.min(i, 3)]; g += Ln(p[0], p[1], x, 30, i == s.q ? LJ : NV, i == s.q ? 5 : 3) + C(x, 28, 7, K[i], NV, 1.4) + T(x, 14, N[i], { fs: 12, c: i == s.q ? LJ : NV }); if (i < 3) g += L(P[i], P[i + 1]); }); P.forEach(p => g += C(...p, 4.5, AM, NV, 1.3)); n = `Todos estão no <b>hoje</b>, na mesma altura. ${['A bactéria', 'A planta', 'O peixe', 'O macaco', 'O ser humano'][s.q]} de hoje tem tanto tempo de história quanto qualquer outro. Os pontos são avós comuns.`; }
    return { f: [360, 178, g], n };
  });
};
BW.camadas = function (el) {
  const M = [[8, '#E6D3A7', 'solo e cascalho', '20 mil anos', 'mamute', 'Viveu junto com gente. Restos de mamute são quase de ontem.'], [22, '#B9C4CF', 'calcário azulado', '190 milhões de anos', 'ictiossauro', 'O réptil marinho de <b>Mary Anning</b>. Havia dinossauros em terra.'], [36, '#D79B7A', 'arenito', '240 milhões de anos', 'amonite antiga', 'Parentes extintos das lulas, com concha enrolada.'], [50, '#8FA08C', 'ardósia', '450 milhões de anos', 'trilobita', 'Nenhum animal vivia em terra. E <b>nada de coelhos</b>.']];
  const F = [G(0, 0, 1, Pa('M-20 14 Q-26 -14 2 -14 Q22 -14 20 6 M20 4 q14 18 -2 20 M10 6 q2 16 14 14', 'none', '#fff', 5) + Pa('M-12 12 v10 M4 12 v10', 'none', '#fff', 5)), G(0, 0, 1, Pa('M-44 0 Q-20 -14 14 -8 L44 0 L14 8 Q-20 12 -44 0z M-44 0 l-12 -10 M-44 0 l-12 12 M-6 9 l-6 12 M-4 -10 l-4 -10', 'none', '#fff', 3) + C(12, -2, 3.4, '#fff')), G(0, 0, 1, Pa('M0 0 q6 -6 8 3 q-2 12 -14 8 q-12 -8 -4 -20 q12 -12 24 0 q8 14 -4 24 q-14 8 -26 0', 'none', '#fff', 3.4)), G(0, 0, 1, El(0, 0, 15, 22, 'none', '#fff', 3) + Pa('M-15 -8 H15 M-14 0 H14 M-13 8 H13 M-5 -21 V21 M5 -21 V21', 'none', '#fff', 1.8))];
  cena(el, [{ id: 'd', r: 'fundo', a: 0, b: 56, v: 0, st: 2, u: 'm' }], s => {
    let g = R(0, 0, 360, 18, '#CFE3F7'); const y0 = 18, e = 2.75; M.forEach((m, i) => { const y = y0 + i * 14 * e; g += R(0, y, 230, 14 * e, m[1]) + (s.d >= m[0] ? G(130, y + 19, .72, F[i]) : T(130, y + 24, '?', { c: 'rgba(14,35,84,.35)', fs: 18 })) + T(238, y + 17, s.d >= m[0] ? m[4] : m[2], { a: 'start', fs: 12, c: s.d >= m[0] ? NV : CZ }) + (s.d >= m[0] ? T(238, y + 31, m[3], { a: 'start', fs: 10.5, c: LJ }) : ''); });
    g += R(18, 14, 26, 4 + s.d * e, '#fff', { s: NV, w: 1.6 }) + Ln(31, 6, 31, 14 + s.d * e, MR, 3) + Pa(`M25 ${10 + s.d * e} h12 l-6 10z`, '#C3CAD6');
    const m = M.filter(q => s.d >= q[0]).pop(); return { f: [360, 178, g], n: m ? m[5] : 'Um penhasco de exemplo. Cave: quanto mais fundo, mais <b>velho</b>.' };
  });
};
BW.relogio = function (el) {
  const N = ['carbono 14', 'potássio 40', 'urânio 238'], H = [5730, 1250, 4500];
  cena(el, [{ id: 'q', r: 'Átomo', op: N, on: s => s.poe('n', 0) }, { id: 'n', r: 'meias-vidas', a: 0, b: 6, v: 0 }], s => {
    const n = s.n, f = .5 ** n, v = Math.round(64 * f); let g = ''; for (let i = 0; i < 64; i++) g += C(20 + (i % 8) * 18, 18 + Math.floor(i / 8) * 18, 7, (i * 27) % 64 < v ? LJ : '#DDE3EE', NV, .8);
    const x0 = 196, y0 = 146, P = []; for (let t = 0; t <= 6; t += .1) P.push([x0 + t * 24, y0 - 116 * .5 ** t]); g += Ln(x0, y0, 346, y0, CZ, 1.6) + Ln(x0, y0, x0, 22, CZ, 1.6) + Pt(P, AZ, 3) + C(x0 + n * 24, y0 - 116 * f, 6, LJ, NV, 1.6) + T(270, 20, `sobram ${dec(100 * f, n > 3 ? 1 : n > 2 ? 1 : 0)}%`, { fs: 14 }) + T(270, 163, 'tempo', { fs: 11, c: CZ });
    const t = s.q ? (H[s.q] * n >= 1000 ? dec(H[s.q] * n / 1000, H[s.q] * n % 1000 ? (H[s.q] * n % 100 ? 2 : 1) : 0) + (H[s.q] * n < 2000 ? ' bilhão' : ' bilhões') : '0') + ' de anos' : fmt(H[0] * n) + ' anos';
    return { f: [360, 168, g], n: !n ? `64 átomos de ${N[s.q]}. Deixe o tempo passar.` : `Sobraram <b>${v}</b> de 64. Idade: <b>${t}</b>.` + (s.q && H[s.q] * n > 4600 ? ' Mais do que a idade da Terra: nenhuma rocha daqui chegou a tanto.' : !s.q && n > 5 ? ' Já é pouco para medir: além de uns 50 mil anos, use outro relógio.' : '') };
  });
};
BW.viagem = function (el) {
  const P = [['Plymouth, dezembro de 1831', 172, 34, 'Parte da Inglaterra, enjoado. O plano era de dois anos; durou quase <b>cinco</b>.'], ['Salvador, fevereiro de 1832', 138, 100, 'A primeira floresta tropical. E a escravidão, que ele detestou.'], ['Rio de Janeiro, abril de 1832', 128, 114, 'Aranhas e besouros às centenas, em Botafogo.'], ['Argentina, 1832 e 1833', 108, 136, 'Fósseis de <b>tatus gigantes</b>. Por que na terra dos tatus?'], ['Andes, Chile, 1835', 94, 128, 'Um terremoto ergue a costa. No alto, conchas do mar.'], ['Galápagos, setembro de 1835', 62, 92, 'Jabutis e pássaros de ilha em ilha. <b>Cinco semanas</b> que renderam a vida toda.'], ['Austrália, janeiro de 1836', 330, 128, 'Animais tão diferentes. Dois criadores teriam trabalhado aqui?'], ['Ilhas Cocos, abril de 1836', 288, 108, 'Como nasce um anel de coral? A ilha afunda, e o coral cresce.'], ['Falmouth, outubro de 1836', 168, 36, 'Em casa. Os cadernos estão cheios; a teoria começa em 1837.']];
  const R0 = [[172, 34], [150, 60], [138, 100], [128, 114], [122, 128], [108, 136], [98, 156], [86, 146], [94, 128], [80, 104], [62, 92], [20, 116], [0, 122], null, [360, 122], [330, 128], [310, 128], [288, 108], [250, 122], [206, 140], [190, 128], [140, 98], [150, 60], [168, 36]], At = [0, 2, 3, 5, 8, 10, 15, 17, 23];
  cena(el, [{ id: 'i', r: 'parada', a: 1, b: 9, v: 1 }], s => {
    const k = s.i - 1, fim = At[k]; let g = R(0, 0, 360, 172, '#DCEBFA', { r: 6 });
    const T0 = ['M54 18 L118 14 L128 34 L104 48 L98 66 L84 62 L62 38z', 'M84 62 L96 76 L104 84 L92 82 L78 66z', 'M100 82 L122 84 L142 98 L132 118 L118 132 L108 152 L102 164 L96 150 L98 118 L88 98z', 'M176 44 L200 40 L214 48 L236 62 L228 90 L214 124 L202 138 L194 126 L190 96 L166 86 L164 64z', 'M172 40 L186 18 L220 12 L300 12 L340 28 L316 54 L300 74 L286 70 L270 82 L258 62 L230 58 L214 46 L190 40z', 'M306 120 L324 110 L340 116 L344 134 L328 142 L308 136z', 'M168 22 l8 -4 l2 12 l-9 2z']; T0.forEach(d => g += Pa(d, '#D5E3C3', '#8CA878', 1));
    let d = '', pen = 0; for (let j = 0; j <= fim; j++) { if (!R0[j]) { pen = 0; continue; } d += (pen ? 'L' : 'M') + R0[j].join(' '); pen = 1; } g += Pa(d, 'none', LJ, 2.6);
    P.forEach(([, x, y], j) => { if (j <= k) g += C(x, y, j == k ? 7 : 4, j == k ? VM : '#fff', NV, 1.6); });
    return { f: [360, 172, g], n: `<b>${P[k][0]}.</b> ${P[k][3]}` };
  });
};
BW.bicos = function (el) {
  // rendimento por minuto, valores de exemplo
  const I = ['sementes duras', 'sementinhas', 'insetos em frestas'], B = ['grosso', 'médio', 'fino'], V = [[9, 2, 0], [3, 10, 2], [0, 3, 9]], D = [[17, 15], [8, 13], [5, 22]];
  cena(el, [{ id: 'q', r: 'Ilha com', op: I }, { id: 'p', r: 'Bico', op: B, v: 2 }], s => {
    const v = V[s.q][s.p], [h, l] = D[s.p]; let g = R(6, 128, 200, 32, '#E6D3A7', { r: 8 });
    for (let i = 0; i < 10; i++) { const x = 104 + i * 10, y = 136 + acaso(i * 5) * 14; g += s.q == 0 ? (i % 2 ? '' : El(x, y, 7, 5.5, '#8A6A4A', NV, 1.3)) : s.q == 1 ? C(x, y, 2.6, AM, NV, .8) : (i % 2 ? '' : Pa(`M${x - 3} ${y - 10} l4 16`, 'none', '#7A6A44', 3) + C(x + 5, y, 2.6, VD, NV, .8)); }
    g += G(66, 82, 1.7, Pa('M-24 6 L-38 12 L-24 12', '#8A6A4A') + El(-6, 4, 21, 13, '#A98560', NV, 1.6) + C(14, -8, 10, '#A98560', NV, 1.6) + Pa(`M22 ${-8 - h / 2} L${22 + l} -6 L22 ${-8 + h / 2}z`, '#F5D08A') + C(16, -10, 1.8, NV) + Ln(-6, 16, -8, 26, NV, 1.6) + Ln(2, 16, 2, 26, NV, 1.6));
    g += T(284, 26, 'comidas por minuto', { fs: 12, c: CZ }); B.forEach((b, i) => { const y = 42 + i * 36; g += T(224, y + 14, b, { a: 'start', fs: 11.5, c: i == s.p ? LJ : NV }) + R(272, y, 7 * V[s.q][i], 20, i == s.p ? LJ : '#C3CAD6', { r: 4 }) + T(278 + 7 * V[s.q][i], y + 15, V[s.q][i], { a: 'start', fs: 12 }); });
    const m = v == Math.max(...V[s.q]); return { f: [360, 166, g], n: m ? 'É a ferramenta certa. Quem nasceu com este bico come mais e <b>deixa mais filhos</b> nesta ilha.' : v ? 'Come pouco. Num ano de seca, faria falta.' : 'Não consegue comer nada aqui. Em outra ilha, este bico ganharia.' };
  });
};
BW.besouros = function (el) {
  // sobrevivência: 0,9 da cor do chão; 0,45 da outra
  const K = ['#7FB069', MR];
  cena(el, [{ id: 'q', r: 'Chão', op: ['mato verde', 'terra marrom'], v: 1 }, { id: 'g', r: 'gerações', a: 0, b: 10, v: 0 }], s => {
    const p = n => { let a = s.q ? .1 : .9; for (let i = 0; i < n; i++) { const m = a * (s.q ? .9 : .45), v = (1 - a) * (s.q ? .45 : .9); a = m / (m + v); } return a; };
    const a = p(s.g), n = Math.round(a * 24); let g = R(4, 4, 196, 160, s.q ? '#B98F66' : '#BFDCA5', { r: 8, s: NV }); for (let i = 0; i < 24; i++) g += Be(24 + (i % 6) * 31, 26 + Math.floor(i / 6) * 40, K[(i * 7) % 24 < n ? 1 : 0], .9);
    const x0 = 224, y0 = 144; g += Ln(x0, y0, 350, y0, CZ, 1.6) + Ln(x0, y0, x0, 30, CZ, 1.6); [0, 1].forEach(c => g += Pt([...Array(s.g + 1).keys()].map(i => [x0 + i * 12, y0 - 110 * (c ? p(i) : 1 - p(i))]), K[c], 3.4) + C(x0 + s.g * 12, y0 - 110 * (c ? a : 1 - a), 5, K[c], NV, 1.2)); g += T(288, 20, `marrons: ${Math.round(100 * a)}%`, { fs: 13 }) + T(288, 162, 'gerações', { fs: 11, c: CZ });
    return { f: [360, 170, g], n: !s.g ? (s.q ? 'O mato queimou: chão marrom. Os marrons são só 10%.' : 'Nasceu mato: chão verde. Os verdes são só 10%.') + ' Avance.' : s.g < 5 ? 'O pássaro vê melhor quem <b>não</b> combina com o chão. Os outros deixam mais filhos.' : 'Nenhum besouro mudou de cor. Mudou a <b>população</b>.' };
  });
};
BW.multiplica = function (el) {
  cena(el, [{ id: 'f', r: 'filhos do casal', a: 2, b: 12, v: 4, st: 2 }, { id: 'g', r: 'gerações', a: 0, b: 12, v: 0 }], s => {
    const N = 2 * (s.f / 2) ** s.g, m = Math.min(N, 400); let g = R(4, 4, 210, 156, '#EAF5E4', { r: 8, s: NV }); const c = Math.ceil(Math.sqrt(m * 1.35)), q = Math.min(26, 200 / c); for (let i = 0; i < m; i++) { const x = 9 + (i % c + .5) * q, y = 9 + (Math.floor(i / c) + .5) * q; g += q > 9 ? El(x, y, q * .32, q * .26, '#C9A98A', NV, 1) + C(x + q * .3, y - q * .14, q * .17, '#C9A98A', NV, .8) : C(x, y, q * .4, MR); }
    const t = N >= 1e9 ? dec(N / 1e9, 1) + (N < 2e9 ? ' bilhão' : ' bilhões') : N >= 1e6 ? dec(N / 1e6, 1) + (N < 2e6 ? ' milhão' : ' milhões') : fmt(N); g += T(288, 56, t, { fs: 18 }) + T(288, 76, 'na última geração', { fs: 11, c: CZ }) + (N > 400 ? T(288, 116, 'o quadro mostra', { fs: 11, c: CZ }) + T(288, 131, 'só 400', { fs: 11, c: CZ }) : '');
    return { f: [360, 166, g], n: s.f == 2 ? 'Dois filhos por casal: a população <b>não cresce</b>.' : !s.g ? 'Um casal. Avance as gerações.' : N < 1e4 ? `Cada geração tem ${s.f / 2} vezes a anterior, se <b>todos</b> viverem.` : 'Não há comida nem chão para tantos. Na natureza, a maioria <b>não chega</b> a ter filhos. Quem chega?' };
  });
};
BW.lado = function (el) {
  cena(el, [{ id: 'q', r: 'Quem conta', op: ['Lamarck', 'Darwin'] }, { id: 'g', r: 'gerações', a: 0, b: 6, v: 0 }], s => {
    const P = [6, 12, 20, 28, 36], L = s.g; let g = Ln(6, 160, 354, 160, MR, 3) + R(6, 18, 348, 20, '#8CCB9B', { r: 8 }) + T(180, 32, 'folhas', { fs: 11 });
    const base = s.q ? [[6, 12, 20, 28, 36], [12, 12, 20, 28, 36], [12, 20, 28, 28, 36], [20, 20, 28, 36, 36], [20, 28, 36, 36, 44], [28, 36, 36, 36, 44], [36, 36, 36, 44, 44]][L] : [10, 14, 12, 15, 13].map(v => v + L * 5); base.forEach((p, i) => g += Gi(38 + i * 68, 158, p, 1, s.q && p >= 28 ? '#F7A35C' : '#F3C56B'));
    return { f: [360, 168, g], n: s.q ? (L ? 'Umas já <b>nasciam</b> com mais pescoço. Viveram melhor, tiveram mais filhos e ficaram mais comuns.' + (L > 3 ? ' De vez em quando, uma mutação traz um pescoço ainda maior.' : '') : 'Repare: já no começo, <b>nenhuma é igual</b> à outra.') : (L ? '<b>Todas</b> esticam o pescoço, e todas as crias nascem com um pouco mais.' + (L > 3 ? ' Mas o ganho não passa aos gametas: a conta não fecha.' : '') : 'No começo, todas têm pescoço curto.') };
  });
};
BW.ossos = function (el) {
  const O = ['braço', 'antebraço', 'punho', 'dedos'], K = [AZ, AM, '#8CCB9B', '#E4574F'];
  const M = { gente: [[[0, 0, 0, 26]], [[-3, 32, -3, 54], [3, 32, 3, 54]], [0, 59, 7], [0, 1, 2, 3, 4].map(i => [-7 + i * 3.5, 64, -13 + i * 6.5, 82]), [7, 4, 2.6]], cavalo: [[[0, 0, 3, 20]], [[3, 26, -1, 44]], [-1, 49, 7], [[-1, 54, -1, 72], [-1, 75, -1, 84]], [8, 6, 5]], baleia: [[[0, 0, 0, 12]], [[-5, 19, -6, 31], [5, 19, 6, 31]], [0, 39, 12], [0, 1, 2, 3].map(i => [-10 + i * 6.6, 45, -14 + i * 8, i == 1 || i == 2 ? 82 : 68]), [12, 8, 3.4]], morcego: [[[0, 0, 8, 18]], [[8, 21, -6, 40]], [-6, 42, 7], [0, 1, 2, 3].map(i => [-6, 44, -30 + i * 13, i ? 82 : 78]), [4, 3.4, 1.8]] };
  cena(el, [{ id: 'q', r: 'Acender', op: O }], s => {
    let g = ''; Object.entries(M).forEach(([n, [a, b, p, d, w]], j) => { const c = i => i == s.q ? K[i] : '#E3E8F1', L = (l, i, w) => l.map(q => Ln(...q, i == s.q ? NV : '#A9B4C8', w + 2.4) + Ln(...q, c(i), w)).join(''); g += G(48 + j * 88, 12, 1.45, L(a, 0, w[0]) + L(b, 1, w[1]) + El(p[0], p[1], p[2], 4, c(2), s.q == 2 ? NV : '#A9B4C8', 1.3) + L(d, 3, w[2])) + T(48 + j * 88, 156, n, { fs: 12.5 }) + T(48 + j * 88, 171, ['pega', 'corre', 'nada', 'voa'][j], { fs: 11, c: CZ }); });
    return { f: [360, 176, g], n: ['<b>Um</b> osso, do ombro ao cotovelo. Curto e forte na baleia, fino no morcego.', '<b>Dois</b> ossos, lado a lado. No cavalo, eles se juntaram.', 'Vários ossinhos. No cavalo, o “joelho” da frente é, na verdade, o <b>punho</b>.', 'O cavalo corre na ponta de <b>um</b> dedo só. No morcego, os dedos esticam a asa.'][s.q] };
  });
};
BW.letras = function (el) {
  // diferenças no citocromo c em relação ao humano (104 peças), valores aproximados
  const N = ['chimpanzé', 'cachorro', 'galinha', 'atum', 'levedura'], D = [0, 11, 13, 21, 45], Q = ['6 a 7', '90', '320', '430', 'mais de 1 000'];
  cena(el, [{ id: 'q', r: 'Comparar com', op: N, v: 1 }], s => {
    const d = D[s.q], o = [...Array(104).keys()].sort((a, b) => acaso(a * 3 + 1) - acaso(b * 3 + 1)).slice(0, d), S = new Set(o); let g = ''; for (let i = 0; i < 104; i++) g += R(12 + (i % 26) * 13, 12 + Math.floor(i / 26) * 20, 11, 15, S.has(i) ? VM : '#BFD3F5', { r: 3 });
    g += T(180, 108, `${d} ${d == 1 ? 'diferença' : 'diferenças'} em 104 peças`, { fs: 14 }) + D.map((v, i) => { const x = 24 + v * 6.7; return C(x, 142, i == s.q ? 7 : 4.5, i == s.q ? LJ : '#C3CAD6', NV, 1.2) + (i == s.q ? T(lim(x, 44, 318), 164, N[i], { fs: 12 }) : ''); }).join('') + Ln(24, 142, 326, 142, 'rgba(14,35,84,.3)', 1.6);
    return { f: [360, 170, g], n: `O citocromo c ajuda a célula a tirar energia da comida. Avô comum: há <b>${Q[s.q]}</b> milhões de anos.` + (d ? '' : ' Nesta proteína, igualzinho a você. No DNA inteiro, há pequenas diferenças.') };
  });
};
BW.parentes = function (el) {
  const N = ['gente', 'chimpanzé', 'gorila', 'camundongo', 'galinha', 'sapo', 'peixe'], A = [0, 6.5, 9, 90, 320, 350, 430];
  cena(el, [{ id: 'p', r: 'Um', op: N }, { id: 'q', r: 'Outro', op: N, v: 4 }], s => {
    const a = Math.min(s.p, s.q), b = Math.max(s.p, s.q), y = i => 20 + i * 22, X = [0, 232, 206, 172, 136, 100, 64]; let g = ''; const seg = (x1, y1, x2, y2, on) => Ln(x1, y1, x2, y2, on ? LJ : '#A9B4C8', on ? 5 : 2.6);
    const Y = [y(0)]; for (let i = 1; i < 7; i++) Y[i] = (Y[i - 1] + y(i)) / 2; let hi = ''; const add = (on, ...q) => { if (on) hi += seg(...q, 1); else g += seg(...q, 0); };
    for (let i = 0; i < 7; i++) { const x = i ? X[i] : X[1]; add(a != b && (i == a || i == b), x, y(i), 256, y(i)); }
    for (let i = 1; i < 7; i++) { add(a != b && i == b, X[i], Y[i], X[i], y(i)); add(a != b && i == b && 1, X[i], Y[i - 1], X[i], Y[i]); if (i == a && a != b) hi += seg(X[i], y(i), X[i], Y[i], 1); if (i > 1) add(a != b && i <= b && i > a, X[i], Y[i - 1], X[i - 1], Y[i - 1]); }
    g += seg(40, Y[6], X[6], Y[6], 0) + hi; N.forEach((n, i) => g += T(264, y(i) + 4, n, { a: 'start', fs: 12.5, c: i == a || i == b ? LJ : NV })); if (a != b) g += C(X[b], Y[b], 7, AM, NV, 1.8);
    return { f: [360, 172, g], n: a == b ? 'Escolha dois seres <b>diferentes</b>.' : `O avô comum viveu há uns <b>${b == 1 ? '6 a 7' : A[b]} milhões de anos</b>.` + (a == 0 && b == 1 ? ' São os nossos parentes vivos mais próximos.' : a == 1 && b == 2 ? ' O chimpanzé é mais parente <b>seu</b> do que do gorila.' : '') };
  });
};
BW.tempo = function (el) {
  const E = [['Australopitecos', 4200, 2000, '#C9A227'], ['Homo erectus', 1900, 110, '#7A4BB5'], ['Neandertais', 400, 40, AZ], ['Denisovanos', 300, 50, VD], ['Homo floresiensis', 190, 50, '#0E8C9B'], ['Homo sapiens', 300, 0, LJ]], D = [4000, 3200, 1500, 350, 200, 100, 60, 30, 0];
  const nm = v => !v ? 'hoje' : v >= 1000 ? dec(v / 1000, 1) + (v < 2000 ? ' milhão' : ' milhões') : v + ' mil', tr = ['Lucy viveu há 3,2 milhões.', 'Fogo e longas viagens.', 'Caçavam em grupo e enterravam seus mortos.', 'Conhecidos por poucos ossos e muito DNA.', 'Pouco mais de 1 metro, numa ilha da Indonésia.', 'Nós.'];
  cena(el, [{ id: 'q', r: 'anos atrás', a: 0, b: 8, v: 0, fmt: v => nm(D[v]) }], s => {
    const d = D[s.q], X = v => 128 + 212 * (1 - Math.log10(1 + v / 20) / Math.log10(1 + 4400 / 20)), V = E.filter(e => d <= e[1] && d >= e[2]); let g = '';
    E.forEach((e, i) => { const y = 14 + i * 23, on = V.includes(e); g += T(120, y + 11, e[0], { a: 'end', fs: 11.5, c: on ? NV : '#A9B4C8' }) + R(X(e[1]), y, X(e[2]) - X(e[1]), 15, e[3], { r: 5, op: on ? 1 : .25 }); });
    g += Ln(X(d), 8, X(d), 154, VM, 2.4) + T(lim(X(d), 150, 326), 168, nm(d), { fs: 12, c: VM }); return { f: [360, 174, g], n: `${V.length == 1 ? 'Uma' : V.length} ${V.length == 1 ? 'espécie' : 'espécies'} deste quadro: <b>${V.map(e => e[0]).join(', ')}</b>. ${V.length == 1 ? tr[E.indexOf(V[0])] : 'Viviam ao mesmo tempo.'}` + (d == 0 ? ' Sobrou um galho só.' : '') };
  });
};
BW.enzima = function (el) {
  // cada variante multiplica a atividade por um fator ao acaso; a maioria piora
  let r = 0, v = 1, H = [1], f = [], esc = -1; const nova = () => [...Array(8).keys()].map(() => { const a = Math.random(); return a < .3 ? 0 : a < .72 ? .3 + Math.random() * .6 : a < .86 ? 1 : 1.2 + Math.random() * 1.4; });
  cena(el, [{ id: 'cop', bt: 'Copiar com erros', on: () => { if (r >= 8) return; if (esc < 0 && f.length) return; f = nova(); if (Math.max(...f) <= 1) f[3] = 1.3; esc = -1; } }, { id: 'mel', bt: 'Ficar com a melhor', c: 'alt', on: () => { if (!f.length || esc >= 0) return; const m = Math.max(...f); esc = f.indexOf(m); v *= m; r++; H.push(v); } }, { id: 'zer', bt: 'Recomeçar', c: 'alt', on: () => { r = 0; v = 1; H = [1]; f = []; esc = -1; } }], () => {
    let g = ''; const b = esc >= 0 ? H[H.length - 2] : v; for (let i = 0; i < 8; i++) { const x = 12 + i * 25, h = f.length ? lim(46 * f[i], 2, 118) : 0; g += R(x, 134 - h, 18, h, i == esc ? LJ : f[i] > 1 ? '#8CCB9B' : '#C3CAD6', { r: 3 }) + R(x, 138, 18, 10, '#EEF3FF', { r: 3, s: NV }); }
    g += f.length ? Ln(8, 88, 210, 88, AZ, 1.6, '4 4') + T(110, 14, 'variantes da rodada', { fs: 11.5, c: CZ }) + T(110, 164, 'linha azul: a enzima de antes', { fs: 10.5, c: AZ }) : T(110, 80, 'aperte para começar', { fs: 12, c: CZ });
    const mx = Math.max(4, ...H); g += Ln(236, 134, 350, 134, CZ, 1.6) + Ln(236, 134, 236, 40, CZ, 1.6) + Pt(H.map((q, i) => [236 + i * 13.5, 134 - 90 * q / mx]), LJ, 3) + H.map((q, i) => C(236 + i * 13.5, 134 - 90 * q / mx, 3.4, LJ, NV, 1)).join('') + T(292, 24, `${dec(v, v < 100 ? 1 : 0)} vezes`, { fs: 15 }) + T(292, 152, 'rodadas', { fs: 11, c: CZ });
    return { f: [360, 170, g], n: r >= 8 ? `Em 8 rodadas, <b>${dec(v, 0)} vezes</b> melhor, sem entender a enzima.` : !f.length ? 'Oito cópias por rodada, cada uma com um erro.' : esc < 0 ? 'A maioria <b>piora</b>, e algumas nem funcionam. Mas basta uma boa.' : 'A melhor vira mãe da próxima rodada. Copie de novo.' };
  });
};
BW.refugio = function (el) {
  // modelo: resistência recessiva, veneno mata sensíveis; sobrevivência no campo: rr 1, demais 0,02; refúgio: todos 1
  cena(el, [{ id: 'r', r: 'refúgio', a: 0, b: 30, v: 0, st: 10, u: '%' }, { id: 'a', r: 'anos', a: 0, b: 20, v: 0 }], s => {
    const F = s.r / 100, p = [.008]; for (let i = 0; i < 20; i++) { const q = p[i], w = F + (1 - F) * .02, A = q * q * (F + 1 - F), B = 2 * q * (1 - q) * w, c = (1 - q) ** 2 * w; p.push((A + B / 2) / (A + B + c)); }
    const z = p[s.a] ** 2; let g = R(6, 10, 190, 150, '#DDEBC8', { r: 8, s: NV }) + (s.r ? R(6, 160 - 150 * F, 190, 150 * F, '#A9D18E', { s: NV }) + T(101, 156, 'sem veneno', { fs: 10.5 }) : ''); const n = 24, m = Math.round(n * z); for (let i = 0; i < n; i++) g += G(24 + (i % 6) * 31, 26 + Math.floor(i / 6) * 28, 1, [0, 1, 2].map(j => C(j * 6 - 6, j % 2 ? -2 : 0, 4.4, (i * 7) % n < m ? VM : '#8CCB9B', NV, 1)).join(''));
    g += Ln(224, 144, 350, 144, CZ, 1.6) + Ln(224, 144, 224, 34, CZ, 1.6) + Pt(p.slice(0, s.a + 1).map((q, i) => [224 + i * 6, 144 - 106 * q * q]), VM, 3) + C(224 + s.a * 6, 144 - 106 * z, 5, VM, NV, 1.2) + T(286, 20, `resistentes: ${z < .01 ? 'até 1' : Math.round(100 * z)}%`, { fs: 12.5 }) + T(286, 162, 'anos', { fs: 11, c: CZ });
    return { f: [360, 168, g], n: !s.a ? 'Escolha o refúgio e deixe os anos passarem. Vermelhas: lagartas <b>resistentes</b>.' : z > .5 ? 'O veneno <b>deixou de funcionar</b>. Aumente o refúgio e compare.' : s.r ? 'Os sensíveis do refúgio cruzam com os raros resistentes, e o veneno <b>continua servindo</b>.' : 'Só os resistentes deixam filhos.' };
  });
};
