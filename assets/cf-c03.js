// C03 · Visão e Lentes: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', RX = '#7A4BB5';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const lim = (v, a, b) => Math.max(a, Math.min(b, v)), N_ = n => Array.from({ length: n }, (_, i) => i);
const sin = v => (v > 0 ? '+' : v < 0 ? '−' : '') + fmt(Math.abs(v));
// olho em corte, luz da esquerda. L = centro até a retina (40 = normal), p = meia pupila, c = meia espessura do cristalino
const olho = (L = 40, p = 8, c = 6.5) => Pa(`M-33 -22 C-24 -36 -12 -40 ${L - 40} -40 C${L - 14} -40 ${L} -20 ${L} 0 C${L} 20 ${L - 14} 40 ${L - 40} 40 C-12 40 -24 36 -33 22`, '#F4F8FE', NV, 2.4) + Pa(`M-20 -32 C-12 -36 -4 -36.5 ${L - 40} -36.5 C${L - 15} -36.5 ${L - 3.5} -18 ${L - 3.5} 0 C${L - 3.5} 18 ${L - 15} 36.5 ${L - 40} 36.5 C-4 36.5 -12 36 -20 32`, 'none', '#E8793A', 2.6) + Pa('M-33 -22 C-52 -14 -52 14 -33 22', '#E3F0FC', AZ, 2.4) + Ln(-31, -21, -31, -p, '#7FB2EA', 4) + Ln(-31, 21, -31, p, '#7FB2EA', 4) + El(-23, 0, c, 14, '#CFE3F7', AZ, 1.8) + Pa(`M${L - 3} 13 L${L + 14} 19 M${L - 7} 23 L${L + 10} 29`, 'none', NV, 2) + Pa(`M${L - 5} 18 L${L + 12} 24`, 'none', '#F2C54B', 6);
const lconv = (x, y, h, w) => Pa(`M${x} ${y - h} Q${x + w} ${y} ${x} ${y + h} Q${x - w} ${y} ${x} ${y - h}z`, '#CFE3F7', AZ, 2);
const ldiv = (x, y, h, w) => Pa(`M${x - w} ${y - h} H${x + w} Q${x} ${y} ${x + w} ${y + h} H${x - w} Q${x} ${y} ${x - w} ${y - h}z`, '#CFE3F7', AZ, 2);

BW.caminho = function (el) {
  // imagem na retina = altura · 17 mm ÷ distância; pupila de 2 a 8 mm
  cena(el, [{ id: 'd', r: 'distância da árvore de 5 m', a: 5, b: 100, v: 30, st: 5, u: 'm' }, { id: 'l', r: 'luz do lugar', a: 1, b: 10, v: 6 }], s => {
    const h = 5 * 17 / s.d, p = lim(16 - s.l * 1.3, 3, 15), X = 150 - s.d * 1.15, H = lim(560 / s.d, 12, 78), im = lim(h * 2.6, 2.5, 30), xo = 262, k = 1.35, esp = lim(5.5 + 12 / s.d, 5.5, 8);
    let b = R(0, 0, 360, 170, `rgb(${120 + s.l * 13},${135 + s.l * 12},${165 + s.l * 9})`, { r: 8 }) + Ln(X, 86 + H / 2, X, 86 - H / 4, '#7A5230', Math.max(2, H / 12)) + C(X, 86 - H * .25, H * .27, '#5FA83A', '#3F7D2B', 1.5) + G(xo, 86, k, olho(40, p, esp));
    const cx = xo - 34 * k, rx = xo + 34 * k; b += Ln(X, 86 - H / 2, cx, 86, LJ, 1.8) + Ln(cx, 86, rx, 86 + im / 2, LJ, 1.8) + Ln(X, 86 + H / 2, cx, 86, AZ, 1.8) + Ln(cx, 86, rx, 86 - im / 2, AZ, 1.8) + Ln(rx - 1, 86 - im / 2, rx - 1, 86 + im * .2, '#7A5230', 3) + C(rx - 1, 86 + im * .3, Math.max(1.4, im * .24), '#5FA83A');
    return { f: [360, 170, b], n: `Imagem na retina: <b>${dec(h, 1)} mm</b>, invertida. ${s.l <= 3 ? 'Pouca luz: a <b>pupila abriu</b>.' : s.l >= 8 ? 'Muita luz: a <b>pupila fechou</b>.' : 'Luz média.'} ${s.d <= 10 ? 'Mais perto, o cristalino fica um pouco mais curvo.' : 'De longe, o cristalino fica relaxado e fino.'} (Árvore e distância fora de escala.)` };
  });
};
BW.camara = function (el) {
  // borrão aproximado = furo · (1 + caixa ÷ distância); clareza cresce com a área do furo
  cena(el, [{ id: 'f', r: 'furo', a: 1, b: 12, v: 2, u: 'mm' }, { id: 'd', r: 'distância da vela', a: 10, b: 60, v: 20, u: 'cm' }], s => {
    const X = 150 - s.d * 2, h = 20 * 20 / s.d, k = lim(h / 20, .3, 2), op = lim(.3 + s.f * .09, .3, 1), bl = (s.f - 1) * .55; const vela = (c = 1) => R(-5, 0, 10, 26, '#F4E3B0', { s: '#B8963E', w: 1.4 }) + Pa('M0 -22 Q10 -6 0 0 Q-10 -6 0 -22z', '#F9A53A', VM, 1.4);
    let b = `<defs><filter id="bf" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${bl.toFixed(2)}"/></filter></defs>` + R(186, 24, 150, 124, '#2B3550', { r: 4 }) + R(183, 24, 7, 62 - s.f, NV) + R(183, 86 + s.f, 7, 62 - s.f, NV) + R(330, 28, 5, 116, '#F7F3E4') + G(X, 82, 1, vela());
    b += Ln(X, 60, 186, 86, LJ, 1.4) + Ln(186, 86, 328, lim(86 + 22 * k, 30, 142), LJ, 1.4) + Ln(X, 106, 186, 86, AZ, 1.4) + Ln(186, 86, 328, lim(86 - 20 * k, 30, 142), AZ, 1.4) + `<g opacity="${op}" filter="url(#bf)">${G(300, 88, k, vela(), 180)}</g>` + T(260, 18, 'dentro da caixa', { fs: 11, c: CZ });
    return { f: [345, 156, b], n: `${s.f <= 2 ? 'Furo pequeno: imagem <b>nítida e escura</b>.' : s.f >= 7 ? 'Furo grande: entra muita luz, mas a imagem fica <b>clara e borrada</b>.' : 'No meio do caminho: um pouco mais clara, um pouco menos nítida.'} A vela aparece sempre <b>invertida</b>. ${s.d < 20 ? 'De perto, a imagem fica maior que a vela.' : s.d > 20 ? 'De longe, fica menor.' : 'A 20 cm, com caixa de 20 cm, fica do mesmo tamanho.'}` };
  });
};
BW.cego = function (el) {
  let st = 0, p = 0, an = 0, ini = 0;
  el.innerHTML = '<ol style="margin:4px 0 8px;padding-left:20px;line-height:1.5"><li>Tape o olho <b>esquerdo</b>.</li><li>Segure o celular bem perto, a uns <b>15 cm</b> do olho. Pode ficar borrado.</li><li>Olhe só para a <b>cruz</b> e toque em Mover.</li><li>Toque em Sumiu e, depois, em Voltou.</li></ol><div class="fig" id="fg"></div><div class="row" style="margin-top:8px"><button type="button" class="or" id="mv">Mover</button><button type="button" class="alt" id="su">Sumiu</button><button type="button" class="alt" id="vo">Voltou</button></div><div class="nota" id="nt">A bola vai andar para a direita. Não siga a bola com o olho.</div>';
  const D = () => { $('fg').innerHTML = SVG(360, 90, R(0, 0, 360, 90, '#fff') + Ln(22, 34, 22, 56, NV, 4) + Ln(11, 45, 33, 45, NV, 4) + C(50 + p * 295, 45, 8, VM) + (st == 2 && ini ? Ln(50 + ini * 295, 78, 50 + p * 295, 78, LJ, 5) : '')); }; D();
  const go = () => { if (st != 1) return; p += .0022; if (p >= 1) { p = 1; st = 0; } D(); if (st == 1) an = requestAnimationFrame(go); else if (!ini) $('nt').innerHTML = 'Não sumiu? Aproxime o celular um pouco e tente de novo, sempre olhando para a cruz.'; };
  $('mv').onclick = () => { cancelAnimationFrame(an); if (p >= 1 || st == 2) { p = 0; ini = 0; } st = 1; go(); };
  $('su').onclick = () => { if (st == 1) { ini = p || .001; $('nt').innerHTML = 'A imagem da bola está caindo na <b>saída do nervo óptico</b>. Continue olhando para a cruz.'; } };
  $('vo').onclick = () => { if (st == 1 && ini) { st = 2; D(); $('nt').innerHTML = 'A faixa laranja é o seu <b>ponto cego</b>, a esta distância. Repare: você não viu um buraco. O cérebro pintou de branco.'; } };
};
BW.cores = function (el) {
  // simulação aproximada de daltonismo: matrizes simplificadas de protanopia e deuteranopia
  const M = [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[.567, .433, 0], [.558, .442, 0], [0, .242, .758]], [[.625, .375, 0], [.7, .3, 0], [0, .3, .7]]];
  const nome = (r, g, b) => { const a = v => v > 65 ? 2 : v > 25 ? 1 : 0, k = '' + a(r) + a(g) + a(b); return ({ '000': 'preto', '222': 'branco', '111': 'cinza', '200': 'vermelho', '020': 'verde', '002': 'azul', '220': 'amarelo', '022': 'ciano (azul-claro)', '202': 'magenta (rosa forte)', '210': 'laranja', '100': 'vermelho-escuro', '010': 'verde-escuro', '001': 'azul-escuro', '110': 'verde-oliva', '221': 'amarelo-claro', '122': 'azul bem claro', '212': 'rosa', '102': 'roxo', '201': 'rosa avermelhado' })[k] || 'uma mistura'; };
  cena(el, [{ id: 'q', r: 'Quem olha', op: ['três cones', 'sem o cone do vermelho', 'sem o cone do verde'] }, { id: 'r', r: 'vermelho', a: 0, b: 100, v: 100, st: 5, u: '%' }, { id: 'g', r: 'verde', a: 0, b: 100, v: 100, st: 5, u: '%' }, { id: 'b', r: 'azul', a: 0, b: 100, v: 0, st: 5, u: '%' }], s => {
    const c = [s.r, s.g, s.b], m = M[s.q], v = m.map(l => Math.round((l[0] * c[0] + l[1] * c[1] + l[2] * c[2]) * 2.55)), n = [[s.r, '#F08A80', VM], [s.g, '#8CCB5E', VD], [s.b, '#7FB2EA', AZ]];
    let b = R(10, 12, 150, 116, `rgb(${v})`, { r: 14, s: NV, w: 2.5 }) + n.map(([x, f, o], i) => { const X = 196 + i * 52; if (s.q == 1 && i == 1) x = Math.round(m[1][0] * c[0] + m[1][1] * c[1]); if (s.q == 2 && i == 0) x = Math.round(m[0][0] * c[0] + m[0][1] * c[1]); const fa = (s.q == 1 && i == 0) || (s.q == 2 && i == 1); return Pa(`M${X - 13} 112 L${X} 24 L${X + 13} 112z`, '#EEF1F7', '#C2CADA', 1.4) + (fa ? Pa(`M${X - 10} 54 l20 34 m0 -34 l-20 34`, 'none', CZ, 3) : `<clipPath id="k${i}"><rect x="${X - 14}" y="${112 - x * .88}" width="28" height="${x * .88}"/></clipPath><g clip-path="url(#k${i})">${Pa(`M${X - 13} 112 L${X} 24 L${X + 13} 112z`, f, o, 1.6)}</g>`) + T(X, 128, fa ? 'falta' : x + '%', { fs: 11 }); }).join('') + T(248, 146, 'resposta dos cones', { fs: 11, c: CZ });
    return { f: [345, 152, b], n: s.q ? 'Vermelho e verde ficam parecidos. Teste só vermelho, depois só verde, e compare. (Simulação aproximada.)' : `Você vê <b>${nome(...c)}</b>. ${s.r > 65 && s.g > 65 && s.b <= 25 ? 'Não há luz amarela aqui: são dois cones respondendo juntos.' : 'O cérebro compara as três respostas.'}` };
  });
};
BW.ilusoes = function (el) {
  const fl = (x1, x2, y, s) => Ln(x1, y, x2, y, NV, 4) + [[x1, 1], [x2, -1]].map(([x, d]) => [1, -1].map(k => Ln(x, y, x + d * s * 18, y + k * 16, NV, 4)).join('')).join('');
  const K = [
    ['traços', () => fl(90, 250, 50, 1) + fl(90, 250, 120, -1), ['o de cima', 'o de baixo', 'são iguais'], 2, () => Ln(90, 20, 90, 150, LJ, 2, '5 4') + Ln(250, 20, 250, 150, LJ, 2, '5 4'), 'Iguais. As pontas para fora fazem o cérebro esticar o traço.'],
    ['círculos', () => C(95, 85, 20, LJ) + N_(6).map(i => C(95 + 56 * Math.cos(i * 1.047), 85 + 56 * Math.sin(i * 1.047), 26, '#B9C6DC')).join('') + C(255, 85, 20, LJ) + N_(8).map(i => C(255 + 33 * Math.cos(i * .785), 85 + 33 * Math.sin(i * .785), 7, '#B9C6DC')).join(''), ['o da esquerda', 'o da direita', 'são iguais'], 2, () => Ln(60, 65, 290, 65, NV, 2, '5 4') + Ln(60, 105, 290, 105, NV, 2, '5 4'), 'Iguais. O cérebro compara com os vizinhos.'],
    ['trilhos', () => Ln(130, 10, 50, 165, '#7A5230', 5) + Ln(210, 10, 290, 165, '#7A5230', 5) + N_(7).map(i => Ln(130 - i * 13, 18 + i * 23, 210 + i * 13, 18 + i * 23, '#C9B08A', 3)).join('') + R(140, 40, 60, 11, LJ, { r: 3 }) + R(140, 128, 60, 11, LJ, { r: 3 }), ['a de cima', 'a de baixo', 'são iguais'], 2, () => Ln(140, 25, 140, 155, NV, 2, '5 4') + Ln(200, 25, 200, 155, NV, 2, '5 4'), 'Iguais. As linhas fazem a de cima parecer longe, e o cérebro a aumenta.'],
    ['cinzas', () => `<defs><linearGradient id="gd"><stop offset="0" stop-color="#1F2430"/><stop offset="1" stop-color="#F2F4F8"/></linearGradient></defs>` + R(10, 20, 320, 130, 'url(#gd)', { r: 8 }) + R(50, 68, 60, 34, '#8A909C') + R(230, 68, 60, 34, '#8A909C'), ['o da esquerda', 'o da direita', 'são iguais'], 2, () => R(50, 68, 240, 34, '#8A909C'), 'Iguais. No fundo escuro, o cinza parece mais claro.'],
    ['linhas', () => N_(5).map(j => N_(10).map(i => R(i * 36 + [0, 12, 24, 12, 0][j] - 24, 10 + j * 30, 18, 28, NV)).join('') + Ln(0, 39 + j * 30, 340, 39 + j * 30, '#9AA3B5', 2)).join(''), ['são tortas', 'são retas'], 1, () => N_(5).map(j => Ln(0, 39 + j * 30, 340, 39 + j * 30, LJ, 3)).join(''), 'Retas e paralelas. Os blocos deslocados confundem o cérebro.'],
    ['triângulo', () => { const p = (x, y, a, b) => `<path d="M${x} ${y} L${x + 26 * Math.cos(a)} ${y + 26 * Math.sin(a)} A26 26 0 1 1 ${x + 26 * Math.cos(b)} ${y + 26 * Math.sin(b)} z" fill="${NV}"/>`, r = Math.PI / 180; return p(170, 36, 120 * r, 60 * r) + p(108, 143, 0, -60 * r) + p(232, 143, 240 * r, 180 * r); }, ['há um triângulo desenhado', 'não há triângulo'], 1, () => [[170, 36], [108, 143], [232, 143]].map(([x, y]) => C(x, y, 26, 'none', LJ, 3)).join(''), 'Só há três discos cortados. O cérebro inventou as bordas do triângulo.']];
  let q = 0, a = -1, v = false; el.innerHTML = '<p style="margin:6px 0 4px"><b>Ilusão</b></p>' + chipsQ('iq', K.map(k => k[0]), 0) + '<div class="fig" id="fg"></div><p style="margin:8px 0 4px"><b>Sua aposta</b></p><div id="ia"></div><div class="row" style="margin-top:8px"><button type="button" class="or" id="ok">OK</button></div><div class="nota" id="nt"></div>';
  const D = () => { const k = K[q]; $('fg').innerHTML = SVG(340, 172, k[1]() + (v ? k[4]() : '')); }, N = () => { a = -1; v = false; $('ia').innerHTML = chipsQ('ib', K[q][2], -1); chipsOn('ib', x => { if (!v) a = x; }); $('nt').innerHTML = 'Aposte antes de medir.'; D(); };
  chipsOn('iq', x => { q = x; N(); }); N(); $('ok').onclick = () => { if (a < 0) return $('nt').innerHTML = 'Escolha uma opção e toque em OK.'; v = true; D(); $('nt').innerHTML = (a == K[q][3] ? '<b>Isso!</b> ' : '<b>O cérebro enganou você.</b> ') + K[q][5]; };
};
BW.dois = function (el) {
  // olhos separados por 6 cm; fundo a 5 m; pulo do dedo sobre o fundo em graus
  cena(el, [{ id: 'd', r: 'distância do dedo', a: 10, b: 70, v: 25, st: 5, u: 'cm' }], s => {
    const g = 2 * Math.atan(3 / s.d) * 180 / Math.PI, dx = lim(g * 1.35, 4, 48), w = lim(260 / s.d, 5, 26); const vis = (x, k, n) => `<clipPath id="v${k + 1}"><rect x="${x}" y="8" width="150" height="100" rx="10"/></clipPath><g clip-path="url(#v${k + 1})">` + R(x, 8, 150, 100, '#DCEBFA') + R(x, 74, 150, 34, '#B9DB9B') + R(x + 66, 40, 18, 36, '#F2B38C', { s: NV, w: 1.4 }) + Pa(`M${x + 62} 41 L${x + 75} 27 L${x + 88} 41z`, '#C4553B', NV, 1.4) + R(x + 75 + k * dx - w / 2, 46, w, 90, '#F9D3B4', { r: w / 2, s: NV, w: 1.8 }) + '</g>' + R(x, 8, 150, 100, 'none', { r: 10, s: NV, w: 2 }) + T(x + 75, 124, n, { fs: 12 });
    return { f: [345, 132, vis(10, 1, 'olho esquerdo') + vis(185, -1, 'olho direito')], n: `Entre um olho e outro, o dedo muda <b>${dec(g, 0)} graus</b> de direção. ${s.d <= 20 ? 'Diferença enorme: o cérebro conclui que está <b>muito perto</b>.' : s.d >= 50 ? 'Diferença pequena: está <b>mais longe</b>. A centenas de metros, ela quase some, e outras pistas assumem.' : 'O cérebro transforma essa diferença em distância.'}` };
  });
};
const raios = (x0, xl, y, f, W, hs, extra = '') => hs.map(h => { const y2 = isFinite(f) ? y + h - h * (W - xl) / f : y + h; return Ln(x0, y + h, xl, y + h, LJ, 2) + Ln(xl, y + h, W, lim(y2, -400, 600), LJ, 2) + (f < 0 ? Ln(xl, y + h, Math.max(x0, xl + f), y + h - h * (Math.max(x0, xl + f) - xl) / f, LJ, 1.2, '4 4') : ''); }).join('') + extra;
BW.lentes = function (el) {
  // 1 cm = 2 px; foco em cm = 100 ÷ grau
  cena(el, [{ id: 'q', r: 'Lente', op: ['convergente', 'divergente'] }, { id: 'g', r: 'grau', a: 1, b: 10, v: 4, st: .5 }], s => {
    const g = s.q ? -s.g : s.g, f = 200 / g, x = 110, w = 4 + s.g * 1.7, b = `<clipPath id="q1"><rect x="0" y="0" width="350" height="150"/></clipPath><g clip-path="url(#q1)">` + Ln(0, 75, 350, 75, '#D5DEEC', 1.5) + raios(0, x, 75, f, 350, [-40, -20, 20, 40]) + '</g>' + (s.q ? ldiv(x, 75, 56, 4 + s.g * .9) : lconv(x, 75, 56, w)) + C(x + f, 75, 5, VM) + T(lim(x + f, 24, 326), 97, 'foco', { fs: 12, c: VM });
    const cm = fmt(Math.round(1000 / s.g) / 10); return { f: [350, 150, b], n: `Lente de <b>${sin(g)}</b>: foco a 1 ÷ ${fmt(s.g)} m, ou <b>${cm} cm</b>. ${s.q ? 'Os raios se espalham como se saíssem do foco, atrás da lente.' : 'Os raios se juntam no foco e depois se abrem.'} ${s.g >= 7 ? 'Lente bem curva, foco perto.' : s.g <= 2 ? 'Lente quase plana, foco longe.' : ''}` };
  });
};
BW.soma = function (el) {
  cena(el, [{ id: 'a', r: 'primeira lente', a: -6, b: 6, v: 3, fmt: sin }, { id: 'b', r: 'segunda lente', a: -6, b: 6, v: -1, fmt: sin }], s => {
    const g = s.a + s.b, f = g ? 200 / g : Infinity, L = (x, v) => v > 0 ? lconv(x, 75, 52, 5 + v * 1.8) : v < 0 ? ldiv(x, 75, 52, 4 - v * .9) : R(x - 3, 23, 6, 104, '#CFE3F7', { s: AZ, w: 2 });
    return { f: [350, 150, `<clipPath id="q2"><rect x="0" y="0" width="350" height="150"/></clipPath><g clip-path="url(#q2)">` + Ln(0, 75, 350, 75, '#D5DEEC', 1.5) + raios(0, 110, 75, f, 350, [-36, -18, 18, 36]) + '</g>' + L(100, s.a) + L(122, s.b) + (g ? C(110 + f, 75, 5, VM) : '')], n: `${sin(s.a) || 0} com ${sin(s.b) || 0} dá <b>${sin(g) || 'zero'}</b>. ${g > 0 ? `Juntas, são convergentes, com foco a ${fmt(Math.round(1000 / g) / 10)} cm.` : g < 0 ? 'Juntas, são divergentes.' : 'Os raios saem como entraram: uma desfaz a outra.'}` };
  });
};
BW.corrige = function (el) {
  // erro do olho em graus (negativo = míope); o que sobra é a lente menos o erro; o foco anda 4,5 px por grau que sobra
  const K = [['míope de 3 graus', -3, 50], ['hipermetrope de 2 graus', 2, 33], ['sem defeito', 0, 40], ['míope de 1 grau', -1, 43]];
  cena(el, [{ id: 'q', r: 'Olho', op: K.map(k => k[0]) }, { id: 'g', r: 'grau da lente', a: -6, b: 6, v: 0, st: .5, fmt: v => sin(v) || '0' }], s => {
    const [n, e, L] = K[s.q], so = s.g - e, k = 1.5, x = 196, y = 84, ret = L - 3.5, F = ret - so * 4.5, X = v => x + v * k; let b = G(x, y, k, olho(L, 12)); const hs = [-14, 14];
    hs.forEach(h => { const h0 = lim(h * (1 + s.g * .05), -24, 24); b += Ln(0, y + h0, 74, y + h0, LJ, 2) + Ln(74, y + h0, X(-46), y + h, LJ, 2); const at = h * (1 - (ret + 46) / (F + 46)); b += Ln(X(-46), y + h, X(ret), y + at, LJ, 2) + (F > ret + .4 ? Ln(X(ret), y + at, X(F), y, LJ, 1.4, '4 4') : ''); });
    b += (s.g > 0 ? lconv(74, y, 34, 6 + s.g * 2.4) : s.g < 0 ? ldiv(74, y, 34, 5 - s.g) : '') + C(X(F), y, 4.5, VM); const bl = Math.min(7, Math.abs(so) * 1.5);
    b += `<defs><filter id="bz" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${bl.toFixed(2)}"/></filter></defs>` + R(286, 8, 58, 44, '#fff', { r: 6, s: NV, w: 1.6 }) + `<g filter="url(#bz)">${T(315, 41, 'E', { fs: 32, w: 700 })}</g>` + T(315, 64, 'o que vê', { fs: 10, c: CZ });
    return { f: [350, 154, b], n: so == 0 ? `<b>Nítido!</b> O foco caiu na retina. ${e ? `Lente de ${sin(e)}.` : 'Este olho não precisa de lente.'}` : `O foco cai <b>${so > 0 ? 'antes' : 'depois'}</b> da retina. ${so > 0 ? 'É preciso espalhar mais os raios: vá para o lado do menos.' : 'É preciso juntar mais os raios: vá para o lado do mais.'}` };
  });
};
BW.tabela = function (el) {
  // a 2 m, a letra 6/6 mede 2000 · tan(5') = 2,9 mm; 1 px CSS ≈ 0,16 mm num celular comum (1 cm na tela do teste ≈ 63 px)
  const F = [60, 36, 24, 18, 12, 9, 6], dir = ['→', '↓', '←', '↑'], nm = ['direita', 'baixo', 'esquerda', 'cima']; let i = 0, o = rnd(0, 3), ac = 0, er = 0, fim = false, esc = 63;
  el.innerHTML = '<p style="margin:4px 0 6px;line-height:1.5"><b>1.</b> Encoste uma régua na tela e ajuste até a barra ter 1 cm. <b>2.</b> Fique a <b>2 metros</b>, tape um olho e diga para onde o E aponta. O ajudante marca.</p>' + slQ('es', 'barra de 1 cm', 35, 95, 63) + '<div id="ba" style="height:8px;background:#F7821F;border-radius:2px"></div><div class="fig" id="fg" style="background:#fff"></div>' + '<div class="chips" id="dr">' + dir.map((d, k) => `<button type="button" data-v="${k}" aria-label="${nm[k]}" style="font-size:20px">${d}</button>`).join('') + '</div><div class="row" style="margin-top:8px"><button type="button" class="alt" id="re">Recomeçar</button></div><div class="nota" id="nt"></div>';
  const D = t => { $('ba').style.width = esc + 'px'; $('esv').textContent = ''; const mm = 2.909 * F[i] / 6, h = Math.min(200, mm * esc / 10), u = h / 5; $('fg').innerHTML = `<svg viewBox="0 0 320 210" width="320" height="210" style="max-width:none" xmlns="http://www.w3.org/2000/svg"><g transform="translate(160 105) rotate(${o * 90}) translate(${-h / 2} ${-h / 2})">${R(0, 0, u, h, '#000')}${[0, 2, 4].map(k => R(0, k * u, h, u, '#000')).join('')}</g></svg>`; $('nt').innerHTML = t || `Linha 6/${F[i]}. Acerte 3 vezes para descer.`; };
  const N = () => { let n; do n = rnd(0, 3); while (n == o); o = n; };
  $('es').oninput = e => { esc = +e.target.value; D(); }; $('re').onclick = () => { i = ac = er = 0; fim = false; N(); D(); };
  $('dr').querySelectorAll('button').forEach(b => b.onclick = () => { if (fim) return; const ok = +b.dataset.v == o; ok ? ac++ : er++; if (er >= 2) { fim = true; return D(i ? `Você parou em <b>6/${F[i - 1]}</b>. É só uma brincadeira de medir: se ficou acima de 6/9 ou um olho foi pior, faça um exame de vista.` : 'Confira a distância e a régua. Se foi isso mesmo, procure um exame de vista.'); } if (ac >= 3) { if (i == F.length - 1) { fim = true; return D('<b>6/6!</b> Você leu a 2 metros o que se espera de um olho comum. Isso não substitui o exame.'); } i++; ac = er = 0; } N(); D(); }); D();
};
BW.leque = function (el) {
  // olho com astigmatismo de 2 graus, eixo 90; sobra calculada como vetor de ângulo dobrado
  cena(el, [{ id: 'c', r: 'grau cilíndrico', a: 0, b: 4, v: 0, st: .5 }, { id: 'x', r: 'eixo', a: 0, b: 170, v: 0, st: 10, u: '°' }], s => {
    const r = Math.PI / 90, vx = 2 * Math.cos(90 * r) - s.c * Math.cos(s.x * r), vy = 2 * Math.sin(90 * r) - s.c * Math.sin(s.x * r), m = Math.hypot(vx, vy), ax = Math.atan2(vy, vx) / 2; let b = '';
    b += N_(12).map(i => { const a = i * Math.PI / 12, h = Math.abs(Math.cos(a - ax)) * m, c = lim(1 - h * .22, .28, 1), w = 3 + h * 1.9; return `<g opacity="${c.toFixed(2)}">` + [1, -1].map(k => Ln(120 + k * 16 * Math.cos(a), 86 - k * 16 * Math.sin(a), 120 + k * 72 * Math.cos(a), 86 - k * 72 * Math.sin(a), NV, w)).join('') + '</g>'; }).join('');
    b += C(280, 80, 44, '#EAF4FC', AZ, 3) + Ln(280 - 40 * Math.cos(s.x * r / 2), 80 + 40 * Math.sin(s.x * r / 2), 280 + 40 * Math.cos(s.x * r / 2), 80 - 40 * Math.sin(s.x * r / 2), s.c ? LJ : '#C9D3E6', 4) + T(280, 142, 'eixo da lente', { fs: 11, c: CZ });
    return { f: [345, 172, b], n: m < .05 ? '<b>Leque limpo!</b> Todas as linhas estão iguais: cilíndrico 2, eixo 90°.' : m < 1.1 ? 'Quase! Ajuste um pouco o grau ou o eixo.' : s.c == 0 ? 'Sem lente: as linhas <b>deitadas</b> borram, e as em pé estão nítidas. Aumente o grau e gire o eixo.' : m > 2.6 ? 'Piorou: a lente está girada para o lado errado, ou forte demais.' : 'Ainda há linhas mais fracas. Continue girando.' };
  });
};
BW.idade = function (el) {
  // aperto do cristalino (graus) por idade, valores médios aproximados
  const A = [[10, 14], [20, 10], [30, 7], [40, 4.5], [50, 2], [60, 1.2], [70, 1]], ap = i => { for (let k = 1; k < A.length; k++) if (i <= A[k][0]) return A[k - 1][1] + (A[k][1] - A[k - 1][1]) * (i - A[k - 1][0]) / 10; return 1; };
  cena(el, [{ id: 'i', r: 'idade', a: 10, b: 70, v: 15, u: 'anos' }, { id: 'd', r: 'livro a', a: 5, b: 100, v: 30, u: 'cm' }, { id: 'l', r: 'lente para perto', a: 0, b: 3, v: 0, st: .5, fmt: v => sin(v) || '0' }], s => {
    const tot = ap(s.i) + s.l, pp = 100 / tot, fal = Math.max(0, 100 / s.d - tot), lg = s.l > 0 && s.d > 100 / s.l ? s.l - 100 / s.d : 0, bl = Math.min(6, (fal + lg) * 1.3), X = v => 64 + v * 2.65; let b = `<defs><filter id="by" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="${bl.toFixed(2)}"/></filter></defs>`;
    b += C(34, 96, 24, '#FBE6D8', NV, 2) + C(46, 92, 3, NV) + Pa('M56 96 l7 5 l-7 3', '#FBE6D8', NV, 2) + Pa('M12 88 Q20 66 44 72', 'none', s.i > 55 ? '#C4CAD6' : '#6B4A2E', 7) + (s.l ? C(47, 92, 8, 'none', AZ, 2.2) : '') + Pa(`M${X(s.d)} 72 l10 -5 v44 l-10 5z`, '#fff', NV, 2) + Ln(X(0), 130, X(100), 130, '#D5DEEC', 6) + Ln(X(Math.min(100, pp)), 130, X(100), 130, VD, 6) + Ln(X(Math.min(100, pp)), 122, X(Math.min(100, pp)), 138, NV, 2.5) + T(X(Math.min(92, pp)), 152, `${fmt(Math.round(pp))} cm`, { fs: 11 });
    b += R(150, 6, 180, 44, '#fff', { r: 6, s: '#C9D3E6', w: 1.5 }) + `<g filter="url(#by)">${T(240, 34, 'letra miúda', { fs: 19 })}</g>`;
    return { f: [345, 160, b], n: `Aos ${s.i} anos, ${s.l ? 'com a lente, ' : ''}dá para ler a partir de <b>${fmt(Math.round(pp))} cm</b>. ${fal > .05 ? 'O livro está <b>perto demais</b>: afaste-o ou use lente.' : lg > .05 ? 'Com esta lente, o que está longe borra. Ela só serve para perto.' : 'O texto está nítido.'}` };
  });
};
BW.doencas = function (el) {
  const cenaR = R(0, 0, 340, 100, '#BFE0F7') + R(0, 100, 340, 80, '#9CCB7B') + Pa('M150 100 H200 L290 180 H60z', '#A6ADB8', 'none', 0) + [[166, 116], [158, 140], [148, 166]].map(([x, y], i) => R(173 - 2 * i, y, 4 + i * 3, 12 + i * 2, '#fff')).join('') + R(24, 48, 78, 64, '#F2B38C', { s: NV, w: 2 }) + Pa('M14 50 L63 18 L112 50z', '#C4553B', NV, 2) + R(54, 78, 20, 34, '#7A5230') + R(262, 70, 10, 40, '#7A5230') + C(267, 54, 32, '#5FA83A') + R(148, 104, 52, 24, VM, { r: 7, s: NV, w: 2 }) + R(158, 92, 32, 15, '#DCEBFA', { r: 5, s: NV, w: 2 }) + C(160, 129, 6, NV) + C(188, 129, 6, NV) + R(218, 58, 26, 26, '#FBD04A', { r: 3, s: NV, w: 2 }) + T(231, 77, '40', { fs: 14 }) + Ln(231, 84, 231, 116, NV, 3);
  const M = ['Visão comum: compare com as outras.', '<b>Catarata:</b> tudo embaça e amarela, porque o cristalino está turvo. Trocar óculos não resolve; a cirurgia, sim.', '<b>Glaucoma:</b> a visão some de fora para dentro. No começo, a pessoa nem percebe.', '<b>Doença da mácula:</b> some o centro, justo onde se lê e se reconhecem rostos. As bordas ficam.', '<b>Retina do diabetes:</b> manchas de sangue e inchaço atrapalham em pontos soltos. Controlar o açúcar previne.'];
  cena(el, [{ id: 'q', r: 'Como vê quem tem', op: ['visão comum', 'catarata', 'glaucoma', 'doença da mácula', 'diabetes na retina'] }, { id: 'g', r: 'gravidade', a: 1, b: 10, v: 6 }], s => {
    const g = s.g / 10; let d = '', b = cenaR;
    if (s.q == 1) b = `<filter id="fc"><feGaussianBlur stdDeviation="${(g * 6).toFixed(1)}"/></filter><g filter="url(#fc)">${cenaR}</g>` + R(0, 0, 340, 180, '#EFDFB0', { op: g * .6 });
    if (s.q == 2) d = `<radialGradient id="fg1" cx=".5" cy=".6" r=".75"><stop offset="${(.95 - g * .85).toFixed(2)}" stop-color="#1B2233" stop-opacity="0"/><stop offset="${Math.min(1, 1.2 - g * .85).toFixed(2)}" stop-color="#1B2233" stop-opacity="${(.4 + g * .6).toFixed(2)}"/></radialGradient>`, b += R(0, 0, 340, 180, 'url(#fg1)');
    if (s.q == 3) d = `<radialGradient id="fm"><stop offset=".4" stop-color="#30384A" stop-opacity="${(.4 + g * .6).toFixed(2)}"/><stop offset="1" stop-color="#30384A" stop-opacity="0"/></radialGradient>`, b += El(174, 112, 25 + g * 95, 20 + g * 75, 'url(#fm)');
    if (s.q == 4) b += N_(Math.round(g * 16)).map(i => El(12 + 316 * Math.abs(Math.sin(i * 12.99 + 1) * 43758.5 % 1), 10 + 160 * Math.abs(Math.sin(i * 78.2 + 2) * 12543.7 % 1), 9 + (i * 7) % 15, 7 + (i * 5) % 11, i % 3 ? '#2B2230' : '#7B2130')).join('').replace(/\/>/g, ' opacity=".78"/>');
    return { f: [340, 180, `<defs><clipPath id="cd"><rect width="340" height="180" rx="10"/></clipPath>${d}</defs><g clip-path="url(#cd)">${b}</g>`], n: M[s.q] + (s.q ? ' (Imagem aproximada.)' : '') };
  });
};
BW.consulta = function (el) {
  // grau do paciente em passos de 0,5; borrão proporcional à diferença
  const GR = [-4, -3.5, -3, -2.5, -2, -1.5, -1, 1, 1.5, 2, 2.5, 3, 3.5]; let al = pick(GR), g = 0, n = 0, fim = false;
  el.innerHTML = '<div class="fig" id="fg"></div><p style="margin:8px 0 4px"><b>Mude a lente</b></p><div class="row"><button type="button" class="alt" data-d="-1">−1</button><button type="button" class="alt" data-d="-0.5">−0,5</button><button type="button" class="alt" data-d="0.5">+0,5</button><button type="button" class="alt" data-d="1">+1</button></div><div class="row" style="margin-top:8px"><button type="button" class="or" id="ok">É esta!</button><button type="button" class="alt" id="nv">Outro paciente</button></div><div class="nota" id="nt"></div>';
  const D = t => { const bl = Math.min(8, Math.abs(g - al) * 1.9); $('fg').innerHTML = SVG(340, 150, `<defs><filter id="bc" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${bl.toFixed(2)}"/></filter></defs>` + R(40, 8, 260, 104, '#fff', { r: 10, s: NV, w: 2 }) + `<g filter="url(#bc)">${T(170, 62, 'E F P', { fs: 44, w: 700 })}${T(170, 96, 'T O Z L P', { fs: 22, w: 700 })}</g>` + T(170, 136, `lente: ${sin(g) || '0'}`, { fs: 15, c: LJ })); $('nt').innerHTML = t || `Trocas: ${n}. Ficou melhor ou pior que a anterior?`; };
  el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { if (fim) return; g = lim(g + +b.dataset.d, -6, 6); n++; D(); });
  $('ok').onclick = () => { if (g == al) { fim = true; D(`<b>Certo!</b> Lente de ${sin(al)}: ${al < 0 ? 'o paciente é <b>míope</b>' : 'o paciente é <b>hipermetrope</b>'}. Você trocou ${n} vezes.`); } else D(`Ainda não. ${Math.abs(g - al) <= .5 ? 'Falta meio grau.' : 'As letras ainda estão borradas.'}`); };
  $('nv').onclick = () => { let x; do x = pick(GR); while (x == al); al = x; g = 0; n = 0; fim = false; D(); }; D();
};
