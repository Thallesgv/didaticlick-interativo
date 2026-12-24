const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', RX = '#7A4BB5';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const lim = (v, a, b) => Math.max(a, Math.min(b, v)), N_ = n => Array.from({ length: n }, (_, i) => i);
const sin = v => (v > 0 ? '+' : v < 0 ? '−' : '') + fmt(Math.abs(v));
// C04 · Ossos, Músculos e Movimento
const OS = '#FBF3DC', MU = '#E58A7B', MB = '#A3392B', PE = '#FBE6D8';
// osso comprido deitado, centro na origem
const osso = (L, e, f = OS) => { const h = L / 2, a = e / 2, p = e * .62; return Pa(`M${-h + e} ${-a} C${-h + e * .8} ${-a - p} ${-h - e * .5} ${-a - p} ${-h} 0 C${-h - e * .5} ${a + p} ${-h + e * .8} ${a + p} ${-h + e} ${a} H${h - e} C${h - e * .8} ${a + p} ${h + e * .5} ${a + p} ${h} 0 C${h + e * .5} ${-a - p} ${h - e * .8} ${-a - p} ${h - e} ${-a}z`, f, NV, 1.8); };
const fuso = (x1, y1, x2, y2, e, f) => { const L = Math.hypot(x2 - x1, y2 - y1), p = L * .15, q = L * .85; return G(x1, y1, 1, Ln(0, 0, p, 0, '#E0D0A5', 5) + Ln(q, 0, L, 0, '#E0D0A5', 5) + Pa(`M${p} 0 C${L * .3} ${-e} ${L * .7} ${-e} ${q} 0 C${L * .7} ${e} ${L * .3} ${e} ${p} 0z`, f, MB, 1.8), Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI); };
const seg = (x1, y1, x2, y2, e = 10) => G((x1 + x2) / 2, (y1 + y2) / 2, 1, osso(Math.hypot(x2 - x1, y2 - y1), e), Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI);
const ponta = (x, y, a, c, t = 9) => `<polygon points="${[0, 2.5, -2.5].map(k => (k ? [x - t * 1.6 * Math.cos(a + k * .18), y - t * 1.6 * Math.sin(a + k * .18)] : [x, y]).map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${c}"/>`;
const flx = (x1, y1, x2, y2, c, w = 4) => { const a = Math.atan2(y2 - y1, x2 - x1); return Ln(x1, y1, x2 - 8 * Math.cos(a), y2 - 8 * Math.sin(a), c, w) + ponta(x2, y2, a, c); };
const barra = (x, y, w, p, c, r) => R(x, y, w, 14, '#E8EDF6', { r: 7 }) + R(x, y, w * lim(p, 0, 1), 14, c, { r: 7 }) + (r ? T(x, y - 6, r, { fs: 12, a: 'start' }) : '');

const ale = (i, k) => Math.abs(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1;
BW.gigante = function (el) {
  // peso = k³; área do osso = k² · (g/100)²; o osso comum trabalha a 20% do limite
  cena(el, [{ id: 'k', r: 'tamanho (vezes)', a: 1, b: 12, v: 1 }, { id: 'g', r: 'grossura extra do osso', a: 100, b: 300, v: 100, st: 10, u: '%' }], s => {
    const q = s.g / 100, ten = s.k / (q * q), uso = ten * .2, z = .42 + s.k * .048, qb = uso > 1, pw = 9 * q, cor = qb ? VM : uso > .6 ? LJ : VD, y = 158;
    const pn = x => qb ? Pa(`M${x} ${-34} l${pw * .7} 16 l${-pw * .9} 16`, 'none', NV, pw + 3) + Pa(`M${x} ${-34} l${pw * .7} 16 l${-pw * .9} 16`, 'none', OS, pw) : R(x - pw / 2, -36, pw, 36, OS, { r: 3, s: NV, w: 1.8 });
    let b = Ln(0, y, 350, y, CZ, 2) + G(100, y, z, pn(-38) + pn(34) + G(0, qb ? 5 : 0, 1, El(0, -56, 62, 30, '#B9C6DC', NV, 2) + C(66, -84, 20, '#B9C6DC', NV, 2) + C(72, -88, 3, NV) + Pa('M-60 -60 q-16 6 -14 22', 'none', NV, 3)));
    b += barra(215, 40, 125, uso, cor, 'aperto no osso') + T(277, 74, qb ? 'quebrou!' : dec(uso * 100, 0) + '% do limite', { fs: 13, c: cor }) + T(277, 104, 'peso: ' + fmt(s.k ** 3) + ' ×', { fs: 13 }) + T(277, 124, 'área do osso: ' + dec(s.k * s.k * q * q, 0) + ' ×', { fs: 13 });
    return { f: [350, 170, b], n: `Peso: ${s.k} · ${s.k} · ${s.k} = <b>${fmt(s.k ** 3)}</b>. ${qb ? 'O peso venceu. Engrosse os ossos ou diminua o animal.' : s.k == 1 ? 'Aumente o tamanho e veja o aperto subir.' : q > 1.2 ? 'O osso mais grosso segura, mas o animal ganha pernas de coluna.' : 'O peso cresce mais depressa do que o osso.'} (Modelo: o osso comum trabalha a 20% do limite.)` };
  });
};
BW.osso = function (el) {
  const K = [['osso compacto', '<b>Osso compacto:</b> a parede do tubo, dura e pesada. Fica mais grosso no meio, onde a dobra força mais.'], ['osso esponjoso', '<b>Osso esponjoso:</b> parece uma esponja dura. As travessas seguem a direção do peso e deixam a ponta leve.'], ['medula vermelha', '<b>Medula vermelha:</b> nos buraquinhos do esponjoso. Fabrica milhões de células do sangue por segundo.'], ['medula amarela', '<b>Medula amarela:</b> gordura guardada no miolo do tubo. É o tutano.'], ['cartilagem', '<b>Cartilagem:</b> cobre a ponta que encontra outro osso. Lisa, quase sem atrito.'], ['pele do osso', '<b>Pele do osso (periósteo):</b> tem vasos e nervos. É ela que dói na canelada.']];
  const zoom = [
    () => N_(6).map(i => { const x = 232 + (i % 3) * 44, y = 45 + (i / 3 | 0) * 46; return [20, 14, 8].map(r => C(x, y, r, 'none', '#B79B5B', 2)).join('') + C(x, y, 4, VM); }).join(''),
    () => N_(5).map(i => Ln(212 + i * 30, 12, 196 + i * 36, 126, '#C8A95E', 6) + Ln(204, 24 + i * 24, 346, 16 + i * 26, '#C8A95E', 5)).join(''),
    () => N_(26).map(i => C(212 + (i % 6) * 24 + ale(i, 1) * 9, 22 + (i / 6 | 0) * 23 + ale(i, 2) * 8, 6 + i % 3, i % 6 == 0 ? '#CFC2EC' : '#E5524A', i % 6 == 0 ? RX : '#A32018', 1.2)).join(''),
    () => N_(17).map(i => C(214 + (i % 5) * 28 + (i / 5 & 1) * 12, 24 + (i / 5 | 0) * 28, 14, '#FBE08C', '#C99A1E', 1.4)).join(''),
    () => R(196, 8, 154, 64, '#CFE7FA') + R(196, 72, 154, 58, OS) + N_(9).map(i => El(208 + i * 16, 28 + (i % 3) * 15, 5, 3.5, '#7FB2EA', AZ, 1)).join('') + Ln(196, 72, 350, 72, NV, 2),
    () => R(196, 60, 154, 70, OS) + R(196, 30, 154, 30, '#F3B9A6') + Pa('M196 45 q38 -14 77 0 t77 0', 'none', VM, 4) + Pa('M230 45 V96 M300 46 V100', 'none', VM, 3) + Pa('M196 36 h154', 'none', '#E0A800', 3)];
  cena(el, [{ id: 'q', r: 'Parte', op: K.map(k => k[0]) }], s => {
    const o = i => s.q == i ? 1 : .32, hl = (i, d) => s.q == i ? d : '';
    let b = `<g opacity="${o(5)}">` + Pa('M34 78 V190 M100 78 V190', 'none', VM, 4) + '</g>' + `<g opacity="${s.q == 0 ? 1 : .55}">` + Pa('M38 74 V196 H96 V74', '#EAD9A8', NV, 2) + '</g>' + `<g opacity="${o(3)}">` + R(53, 84, 28, 112, '#F5B942', { r: 8 }) + '</g>';
    b += `<g opacity="${s.q == 1 || s.q == 2 ? 1 : .55}">` + Pa('M38 76 C2 62 14 14 48 20 Q67 30 86 20 C120 14 132 62 96 76z', OS, NV, 2) + '</g>' + N_(20).map(i => C(28 + ale(i, 1) * 78, 32 + ale(i, 2) * 36, 3.4, s.q == 2 ? '#E5524A' : '#D9C48B')).join('') + (s.q == 4 ? Pa('M20 40 C22 14 40 14 48 20 Q67 30 86 20 C100 14 114 18 116 40', 'none', '#6FB1E8', 8) : Pa('M20 40 C22 14 40 14 48 20 Q67 30 86 20 C100 14 114 18 116 40', 'none', '#BFD9EE', 4));
    const p = [[96, 140], [96, 52], [70, 50], [80, 150], [106, 22], [101, 110]][s.q];
    b += Ln(p[0], p[1], 196, 70, LJ, 2, '5 4') + `<clipPath id="zo"><rect x="196" y="8" width="150" height="122" rx="14"/></clipPath>` + R(196, 8, 150, 122, '#FFFBF0', { r: 14 }) + `<g clip-path="url(#zo)">${zoom[s.q]()}</g>` + R(196, 8, 150, 122, 'none', { r: 14, s: LJ, w: 3 }) + T(271, 150, 'visto de perto', { fs: 12, c: CZ });
    return { f: [352, 204, b], n: K[s.q][1] };
  });
};
BW.massa = function (el) {
  // modelo ilustrativo: pico aos 30 anos conforme hábitos; perda anual menor para quem se exercita
  const P = (id, ex, ca) => { const pico = 72 + ex * 5 + ca * 4, pe = .75 - ex * .1 - ca * .05; if (id <= 30) return 18 + (pico - 18) * Math.pow(Math.sin(Math.PI / 2 * id / 30), 1.3); return pico - (id - 30) * pe - Math.max(0, id - 50) * .12; };
  cena(el, [{ id: 'e', r: 'Exercício', op: ['quase nenhum', 'às vezes', 'quase todo dia'], v: 1 }, { id: 'c', r: 'Cálcio na comida', op: ['pouco', 'médio', 'bastante'], v: 1 }, { id: 'i', r: 'idade', a: 5, b: 90, v: 13, u: 'anos' }], s => {
    const X = i => 40 + i * 3.3, Y = v => 150 - v * 1.35, l = N_(91).map(i => [X(i), Y(P(i, s.e, s.c))]), v = P(s.i, s.e, s.c), fr = N_(90).find(i => i > 30 && P(i, s.e, s.c) < 48);
    let b = R(40, Y(48), 297, 150 - Y(48), '#FDE8E4') + Ln(40, 14, 40, 150, NV, 2) + Ln(40, 150, 340, 150, NV, 2) + [0, 30, 60, 90].map(i => T(X(i), 166, i, { fs: 11, c: CZ })).join('') + T(334, 180, 'idade (anos)', { fs: 11, a: 'end' }) + T(46, 140, 'zona de fratura fácil', { fs: 11, a: 'start', c: VM }) + `<text transform="translate(26 84) rotate(-90)" font-family="Poppins,sans-serif" font-size="12" font-weight="600" fill="${NV}" text-anchor="middle">massa óssea</text>`;
    b += Pt(N_(91).map(i => [X(i), Y(P(i, 0, 0))]), '#C5CEDF', 2) + Pt(l, AZ, 3.5) + Ln(X(s.i), Y(v), X(s.i), 150, LJ, 1.5, '4 4') + C(X(s.i), Y(v), 7, LJ, '#fff', 2);
    return { f: [345, 186, b], n: `${s.i < 25 ? 'Fase de <b>guardar</b>: a poupança está enchendo.' : s.i <= 35 ? 'Perto do <b>pico</b>: a maior massa óssea da vida.' : 'Fase de <b>gastar devagar</b>.'} ${fr ? `Com estes hábitos, a zona de risco começa perto dos <b>${fr} anos</b>.` : 'Com estes hábitos, não se chega à zona de risco <b>antes dos 90</b>.'} Linha cinza: pouco de tudo. (Modelo ilustrativo; genética e doenças também contam.)` };
  });
};
BW.cura = function (el) {
  cena(el, [{ id: 'q', r: 'O osso está', op: ['imobilizado', 'solto, sem gesso'] }, { id: 't', r: 'semanas', a: 0, b: 52, v: 0 }], s => {
    const t = s.q ? Math.min(s.t, 3) : s.t, dy = s.q ? 9 * Math.sin(s.t * 1.3) + 9 : 0, m = lim((t - 1) / 2, 0, 1), d = lim((t - 3) / 6, 0, 1), r = lim((t - 14) / 34, 0, 1), cg = t < 2 ? 1 : lim(1 - (t - 1) / 2, 0, 1); const bx = (x, w, a) => R(x, 60 + a, w, 44, OS, { r: 3, s: NV, w: 2 }) + R(x, 74 + a, w, 16, '#F5D98F');
    let b = bx(10, 154, 0) + G(0, 0, 1, bx(176, 154, dy)); const h = 44 + 34 * Math.max(m, d) * (1 - r);
    b += El(170, 82 + dy / 2, 26 * cg + 2, 30 * cg + 2, '#C93A33') + (m > 0 && d < 1 ? El(170, 82 + dy / 2, 34 * m, h / 2 + 4, '#BBD9F2', AZ, 2) : '') + (d > 0 ? `<g opacity="${d}">` + R(170 - 38 * (1 - r * .75), 82 - h / 2, 76 * (1 - r * .75), h, '#EBD9A6', { r: 16 * (1 - r) + 2, s: '#B79B5B', w: 2 }) + (r > .5 ? R(158, 74, 24, 16, '#F5D98F') : '') + '</g>' : '');
    if (!s.q && s.t < 7 && s.t > 0) b += R(30, 22, 280, 20, '#F2F4F8', { r: 8, s: CZ, w: 1.6 }) + R(30, 122, 280, 20, '#F2F4F8', { r: 8, s: CZ, w: 1.6 }) + T(62, 37, 'gesso', { fs: 12, c: CZ });
    const e = s.t == 0 ? 'Acabou de quebrar. O sangue escapa e forma o <b>coágulo</b>.' : t < 2 ? '<b>Coágulo:</b> limpeza dos pedacinhos. Dói e incha.' : t < 5 ? '<b>Calo mole:</b> cartilagem une os pedaços. Ainda dobra.' : t < 15 ? '<b>Calo duro:</b> osso novo, grosso e meio torto.' + (t >= 7 ? ' O gesso já pode sair, se a radiografia confirmar.' : '') : r < .9 ? '<b>Remodelação:</b> o excesso é desmanchado aos poucos.' : '<b>Remodelado.</b> Quase não dá para achar o lugar.';
    return { f: [340, 156, b], n: s.q && s.t > 2 ? 'Os pedaços se mexem, e o calo <b>se rompe de novo</b>. Sem ficar parado, o osso pode colar torto ou não colar.' : e };
  });
};
BW.raiox = function (el) {
  const BG = '#1B2436', O = '#DDE6F2'; const ob = (b, r = 0) => G(170, 88, 1, b, r), tb = (x, y, w, h = 34) => R(x, y, w, h, O, { r: 4 }) + R(x, y + 9, w, h - 18, '#9FB0C8');
  const K = [['osso inteiro', () => ob(tb(-150, -17, 300)), 'A borda é lisa e contínua dos dois lados.'],
    ['fissura', () => ob(tb(-150, -17, 300) + Pa('M8 -17 L2 -4 L12 6', 'none', BG, 3)), 'Só uma linha fina, que nem chega ao outro lado.'],
    ['galho verde', () => ob(Pa('M-150 -5 Q0 -40 150 -5 L150 29 Q0 -6 -150 29z', O, 'none', 0) + Pa('M-150 12 Q0 -23 150 12', 'none', '#9FB0C8', 14) + Pa('M-6 -26 L4 -12 M8 -24 L10 -12', 'none', BG, 4)), 'Entortou e abriu só de um lado. É osso de criança.'],
    ['completa, no lugar', () => ob(tb(-150, -17, 300) + Pa('M14 -19 L-2 -4 L8 4 L-10 19', 'none', BG, 5)), 'A linha atravessa o osso todo, mas os pedaços seguem alinhados.'],
    ['com desvio', () => ob(tb(-150, -30, 152) + tb(-14, 10, 164)), 'Dois pedaços fora de linha. É preciso pôr no lugar, no hospital.'],
    ['placa de crescimento', () => ob(tb(-150, -17, 214) + Pa('M72 -20 C104 -36 150 -30 150 0 C150 30 104 36 72 20z', O, 'none', 0)), 'Não é fratura! É a faixa de cartilagem de quem ainda cresce. Cartilagem quase não aparece no raio X.']];
  let L = shuffle(N_(6)), i = 0, a = -1, fim = false, ac = 0, tt = 0; el.innerHTML = '<div class="placar" id="pl">Acertos: 0 de 0</div><div class="fig" id="fg"></div>' + chipsQ('rx', K.map(k => k[0]), -1) + '<div class="row" style="margin-top:10px"><button type="button" class="or" id="ok">OK</button><button type="button" class="alt" id="nv">Próxima</button></div><div class="nota" id="nt"></div>';
  const N = () => { a = -1; fim = false; $('fg').innerHTML = SVG(340, 176, R(0, 0, 340, 176, BG, { r: 10 }) + K[L[i]][1]() + T(16, 24, 'E', { fs: 14, c: O })); document.querySelectorAll('#rx button').forEach(b => b.className = ''); $('nt').innerHTML = 'Siga a borda do osso com os olhos, de ponta a ponta.'; };
  chipsOn('rx', v => { if (!fim) a = v; }); $('nv').onclick = () => { i = (i + 1) % 6; if (!i) L = shuffle(N_(6)); N(); };
  $('ok').onclick = () => { if (fim) return; if (a < 0) return $('nt').innerHTML = 'Escolha uma opção e toque em OK.'; fim = true; tt++; const c = L[i]; if (a == c) ac++; $('pl').textContent = `Acertos: ${ac} de ${tt}`; $('nt').innerHTML = (a == c ? '<b>Certo!</b> ' : `<b>Ainda não.</b> É: ${K[c][0]}. `) + K[c][2]; }; N();
};
BW.juntas = function (el) {
  const K = [['dobradiça (cotovelo)', 0, 145, 'Só dobra e estica. Passou de reto, trava.'], ['bola (ombro)', -50, 180, 'Vai para todo lado: frente, trás, lado e giro.'], ['pivô (pescoço)', -80, 80, 'Gira em torno do próprio eixo: é o “não” com a cabeça.'], ['sela (polegar)', -20, 50, 'Dois sentidos: abre e fecha, vai à frente e volta.'], ['quase parada (vértebras)', -6, 6, 'Cada uma cede pouquinho. Mas são muitas: somadas, dobram as costas.'], ['fixa (crânio)', 0, 0, 'Não se move. Os ossos se encaixam em zigue-zague.']];
  cena(el, [{ id: 'q', r: 'Articulação', op: K.map(k => k[0]) }, { id: 'a', r: 'movimento', a: -100, b: 100, v: 30, u: '%' }], s => {
    const [n, mi, ma, tx] = K[s.q], g = Math.round(s.q == 0 ? (s.a + 100) / 200 * ma : s.a > 0 ? s.a / 100 * ma : -s.a / 100 * mi), r = g * Math.PI / 180, x = 170, y = 92; let b = '';
    if (s.q == 0) b = seg(x - 96, y + 40, x, y + 40, 15) + seg(x, y + 40, x + 88 * Math.cos(r), y + 40 - 88 * Math.sin(r), 13) + C(x, y + 40, 11, '#BFD9EE', AZ, 2);
    else if (s.q == 1) b = Pa(`M${x - 34} ${y - 58} a30 30 0 1 0 24 48`, 'none', NV, 14) + Pa(`M${x - 34} ${y - 58} a30 30 0 1 0 24 48`, 'none', OS, 10) + Ln(x - 22, y - 30, x - 22 + 104 * Math.sin(r), y - 30 + 104 * Math.cos(r), NV, 18) + Ln(x - 22, y - 30, x - 22 + 104 * Math.sin(r), y - 30 + 104 * Math.cos(r), OS, 14) + C(x - 22, y - 30, 19, '#BFD9EE', AZ, 2);
    else if (s.q == 2) b = El(x, y + 6, 66, 30, OS, NV, 2) + El(x, y + 6, 24, 13, '#fff', NV, 2) + C(x, y + 2, 8, '#BFD9EE', AZ, 2) + flx(x, y + 2, x + 58 * Math.sin(r), y + 2 - 26 * Math.cos(r), LJ) + T(x, y + 62, 'visto de cima', { fs: 11, c: CZ });
    else if (s.q == 3) b = Pa(`M${x - 60} ${y + 52} L${x - 40} ${y + 14} Q${x} ${y + 40} ${x + 40} ${y + 14} L${x + 60} ${y + 52}z`, OS, NV, 2) + G(x, y + 12, 1, Pa('M-22 -6 Q0 28 22 -6 L13 -78 H-13z', '#F7E7BE', NV, 2), g);
    else if (s.q == 4) b = N_(4).map(i => { const t = (i - 1.5) * g; return G(x + (1.5 - i) * 0 + Math.sin(r) * (3 - i) * 26, 150 - i * 0 - (3 - i) * 38, 1, R(-34, -13, 68, 24, OS, { r: 5, s: NV, w: 2 }) + (i < 3 ? R(-30, 12, 60, 12, '#BFD9EE', { r: 6, s: AZ, w: 1.4 }) : ''), (3 - i) * g * .8); }).join('');
    else b = Pa(`M${x - 90} ${y - 50} H${x} l12 14 l-22 14 l22 14 l-22 14 l22 14 l-12 16 H${x - 90}z`, OS, NV, 2) + Pa(`M${x + 90} ${y - 50} H${x + 1} l12 14 l-22 14 l22 14 l-22 14 l22 14 l-12 16 H${x + 90}z`, '#F3E2B4', NV, 2);
    return { f: [340, 184, b], n: `${tx} ${s.q == 5 ? 'Alcance: <b>zero</b>.' : `Agora: <b>${g}°</b>. Alcance aproximado: de ${mi < 0 ? '−' + -mi : mi}° a ${ma}°.`}` };
  });
};
BW.atrito = function (el) {
  // coeficientes de ordem real: cartilagem sadia ~0,01; sem líquido ~0,1; gasta ~0,2; osso com osso ~0,4 (valores ilustrativos)
  cena(el, [{ id: 'c', r: 'Cartilagem', op: ['inteira', 'gasta', 'osso com osso'] }, { id: 'l', r: 'Líquido', op: ['normal', 'pouco'] }, { id: 'm', r: 'carga no joelho', a: 20, b: 200, v: 60, st: 10, u: 'kg' }], s => {
    const mu = [[.01, .08], [.1, .2], [.3, .4]][s.c][s.l], f = mu * s.m, x = 105 + Math.sin(s.t * .045) * lim(20 - mu * 42, 3, 20), e = [13, 6, 0][s.c]; let b = Pa(`M${x - 34} 8 H${x + 34} V44 C${x + 62} 60 ${x + 44} 88 ${x} 88 C${x - 44} 88 ${x - 62} 60 ${x - 34} 44z`, OS, NV, 2) + Pa('M40 118 Q105 96 170 118 L148 176 H62z', OS, NV, 2);
    if (e) b += Pa(`M${x - 46} 70 Q${x} 104 ${x + 46} 70`, 'none', '#6FB1E8', e) + Pa('M46 114 Q105 94 164 114', 'none', '#6FB1E8', e); b += s.l == 0 ? N_(7).map(i => C(62 + i * 14, 98 + (i % 2) * 3, 2.4, LJ)).join('') : ''; if (s.c == 2) b += N_(5).map(i => Pa(`M${74 + i * 15} 88 l5 8 l5 -8`, VM, 'none', 0)).join('');
    b += barra(205, 62, 130, f / 80, f < 5 ? VD : f < 20 ? LJ : VM, 'força para deslizar') + T(270, 100, dec(f, 1) + ' kg', { fs: 20, c: f < 5 ? VD : f < 20 ? '#B45309' : VM }) + T(270, 124, 'atrito: ' + dec(mu, 2), { fs: 12, c: CZ }) + T(270, 142, 'gelo com gelo: 0,03', { fs: 11, c: CZ });
    return { f: [345, 184, b], n: s.c == 0 && s.l == 0 ? 'Mais lisa do que gelo: o joelho desliza quase sem esforço.' : s.c == 2 ? 'Osso raspando em osso: <b>dor, rangido e rigidez</b>. É a artrose avançada.' : 'O atrito subiu. A cartilagem quase não se refaz: <b>cuidar</b> é melhor do que consertar. (Valores aproximados.)' };
  }, true);
};
BW.fios = function (el) {
  cena(el, [{ id: 'c', r: 'contração', a: 0, b: 100, v: 0, u: '%' }], s => {
    const x = 172, d = 150 - s.c * .55, at = 88; let b = '';
    [34, 66, 98].forEach(y => { [-1, 1].forEach(k => { const z = x + k * d; b += Ln(z, y, z - k * at, y, AZ, 5); }); }); [50, 82].forEach(y => { b += Ln(x - 66, y, x + 66, y, VM, 9); N_(9).forEach(i => { const p = i - 4; if (!p) return; const X = x + p * 15, ab = Math.abs(p * 15) > d - at + 2 && s.c > 0, dx = ab ? (p > 0 ? -1 : 1) * 4 : 0; b += Ln(X, y - 3, X + dx, y - 11, ab ? LJ : '#E9A79F', 3) + Ln(X, y + 3, X + dx, y + 11, ab ? LJ : '#E9A79F', 3); }); });
    b += [-1, 1].map(k => Pa(`M${x + k * d} 20 l5 11 l-10 12 l10 12 l-10 12 l10 12 l-10 12 l5 21`, 'none', NV, 4)).join('') + Ln(x - d, 128, x + d, 128, CZ, 1.6) + T(x, 146, `comprimento: ${dec(100 * d / 150, 0)}%`, { fs: 13 });
    b += fuso(x - d, 180, x + d, 180, 10 + s.c * .1, MU) + T(12, 12, 'actina', { fs: 12, c: AZ, a: 'start' }) + T(332, 12, 'miosina', { fs: 12, c: VM, a: 'end' });
    return { f: [344, 206, b], n: s.c == 0 ? 'Relaxado: os fios quase não se encaixam.' : `Os fios azuis têm o <b>mesmo tamanho</b> de antes, e os vermelhos também. O que mudou foi o <b>encaixe</b>. ${s.c > 85 ? 'Encaixe máximo: não dá para puxar mais.' : 'As cabeças laranja puxam e gastam ATP.'}` };
  });
};
BW.par = function (el) {
  let ant = 40, dir = 0;
  cena(el, [{ id: 'a', r: 'dobra do cotovelo', a: 0, b: 140, v: 40, u: '°' }], s => {
    if (s.a != ant) { dir = s.a > ant ? 1 : -1; ant = s.a; } const p = s.a / 140, r = (90 - s.a) * Math.PI / 180, cx = 110, cy = 128, L = 92, px = cx + L * Math.cos(r - Math.PI / 2 + Math.PI / 2), ang = (s.a - 90) * Math.PI / 180, ux = Math.cos(ang), uy = -Math.sin(ang), qx = cx + L * ux, qy = cy + L * uy, on = '#D9534F', of = '#F3CDC6';
    const b = seg(cx, cy - 108, cx, cy, 13) + seg(cx - ux * 8, cy - uy * 8, qx, qy, 12) + fuso(cx + 6, cy - 106, cx + 24 * ux + 4, cy + 24 * uy, 9 + p * 13, dir > 0 ? on : of) + fuso(cx - 6, cy - 106, cx - 17 * ux - 4, cy - 17 * uy, 17 - p * 8, dir < 0 ? on : of) + C(qx + 10 * ux, qy + 10 * uy, 11, PE, NV, 2) + C(cx, cy, 5, AZ);
    const bx = (y, n, c, t) => R(236, y, 106, 46, c ? '#FBE1DC' : '#F2F4F8', { r: 8, s: c ? on : '#C2CADA', w: 2 }) + T(289, y + 19, n, { fs: 13 }) + T(289, y + 37, t, { fs: 12, c: c ? VM : CZ });
    return { f: [348, 236, b + bx(24, 'bíceps', dir > 0, dir > 0 ? 'puxa' : dir ? 'solta' : 'parado') + bx(82, 'tríceps', dir < 0, dir < 0 ? 'puxa' : dir ? 'solta' : 'parado')], n: dir > 0 ? 'Dobrando: o <b>bíceps</b> encurta e engrossa. O tríceps se deixa esticar.' : dir < 0 ? 'Esticando contra uma resistência: agora quem puxa é o <b>tríceps</b>.' : 'Arraste para dobrar ou esticar.' };
  });
};
BW.biceps = function (el) {
  cena(el, [{ id: 'm', r: 'carga', a: 1, b: 15, v: 2, u: 'kg' }, { id: 'd', r: 'distância da carga', a: 8, b: 32, v: 32, st: 4, u: 'cm' }], s => {
    const F = s.m * s.d / 4, k = 6.2, cx = 70, y = 138, X = cx + s.d * k, xm = cx + 4 * k, h = 14 + s.m * 1.7, fe = lim(18 + F * .6, 18, 92);
    const b = seg(cx, 18, cx, y, 14) + seg(cx - 6, y, cx + 212, y, 13) + fuso(cx + 8, 22, xm, y - 2, 11 + F * .06, '#D9534F') + C(cx, y, 6, AZ) + flx(xm + 22, y - 12, xm + 22, y - 12 - fe, VM, 5) + T(xm + 32, y - 30, dec(F, 0) + ' kg', { fs: 16, c: VM, a: 'start' }) + R(X - h / 2, y + 8, h, h, '#7FB2EA', { r: 3, s: NV, w: 2 }) + Ln(X, y, X, y + 8, NV, 2) + T(X, y + h + 24, s.m + ' kg', { fs: 13 }) + Ln(cx, y + 62, xm, y + 62, VM, 3) + T(cx - 2, y + 78, '4 cm', { fs: 11, c: VM }) + Ln(cx, y + 86, X, y + 86, AZ, 3) + T((cx + X) / 2 + 14, y + 102, s.d + ' cm', { fs: 11, c: AZ });
    return { f: [345, 246, b], n: `${s.m} · ${s.d} ÷ 4 = <b>${dec(F, 0)} kg</b>: ${fmt(s.d / 4)} vezes a carga. ${s.d <= 12 ? 'Perto do cotovelo, fica bem mais leve.' : F > 80 ? 'Difícil para a maioria das pessoas!' : ''} (Sem contar o peso do braço.)` };
  });
};
BW.alavanca = function (el) {
  // comprimento 40 cm; carga 10 kg; apoio, carga e força em cm a partir da ponta esquerda
  const K = [['apoio no meio', s => [20, 0, 20 + s.d, 20, s.d], 'Como a gangorra e o pescoço.'], ['carga no meio', s => [0, 10, 10 + s.d, 10, 10 + s.d], 'Como o carrinho de mão. A força fica sempre mais longe do apoio: é <b>menor</b> que a carga.'], ['força no meio', s => [0, 40, s.d, 40, s.d], 'Como a pinça e o antebraço. A força fica mais perto do apoio: é <b>maior</b> que a carga.']];
  cena(el, [{ id: 'q', r: 'Alavanca', op: K.map(k => k[0]) }, { id: 'd', r: 'posição da força', a: 4, b: 20, v: 10, st: 2, fmt: v => v + ' cm' }], s => {
    const [ap, ca, fo, dc, df] = K[s.q][1](s), F = 10 * dc / df, X = v => 30 + v * 7, y = 100, l = lim(14 + F * .5, 14, 62), up = s.q > 0; let b = R(X(0) - 4, y - 5, 288, 10, OS, { r: 5, s: NV, w: 2 }) + Pa(`M${X(ap)} ${y + 6} l-13 24 h26z`, '#CBD5EA', NV, 2) + R(X(ca) - 15, y - 35, 30, 30, '#7FB2EA', { r: 3, s: NV, w: 2 }) + T(X(ca), y - 15, '10', { fs: 13 });
    b += up ? flx(X(fo), y - 6, X(fo), y - 10 - l, VM, 5) : flx(X(fo), y + 6, X(fo), y + 10 + l, VM, 5); b += T(X(fo) + (X(fo) > 280 ? -12 : 12), up ? y - 24 : y + 44, dec(F, 1) + ' kg', { fs: 15, c: VM, a: X(fo) > 280 ? 'end' : 'start' }) + T(X(ap), y + 44, 'apoio', { fs: 11, c: CZ });
    return { f: [345, 182, b], n: `10 · ${dc} ÷ ${df} = <b>${dec(F, 1)} kg</b>. ${K[s.q][2]}` };
  });
};
BW.comando = function (el) {
  const K = [['tudo bom', -1, 'O cérebro decide, o sinal desce, o músculo puxa, o osso se move. <b>Chute!</b>'], ['lesão na medula', 1, 'O cérebro manda, mas a ordem <b>não desce</b>. O músculo está bom e não sabe de nada.'], ['nervo cortado', 2, 'A ordem para no <b>corte</b>. Nervos podem crescer de novo, cerca de 1 mm por dia.'], ['curare', 3, 'O sinal chega à ponta do nervo, mas o recado químico <b>não é recebido</b>.'], ['músculo rasgado', 4, 'O recado chega, e a fibra não consegue <b>puxar</b>.'], ['tendão rompido', 5, 'O músculo puxa, mas o puxão <b>não chega ao osso</b>.']];
  let t0 = null; const P = [[52, 34], [52, 70], [52, 118], [120, 146], [150, 152], [214, 150]];
  cena(el, [{ id: 'q', r: 'O que aconteceu?', op: K.map(k => k[0]), on: () => { t0 = null; } }, { id: 'go', bt: 'Mandar chutar', on: s => { t0 = s.t; } }], s => {
    const f = K[s.q][1], lim_ = f < 0 ? 5 : f - (f == 1 ? .4 : f == 2 ? .5 : 0), u = t0 == null ? 0 : lim((s.t - t0) / 26, 0, lim_), fim = t0 != null && (s.t - t0) / 26 >= lim_, ch = f < 0 && fim ? lim((s.t - t0 - 130) / 16, 0, 1) : 0, cx = 232, cy = 150, a = (88 - ch * 74) * Math.PI / 180, fx = cx + 74 * Math.cos(a), fy = cy + 74 * Math.sin(a);
    const co = fim && (f < 0 || f == 5); let b = C(52, 34, 27, PE, NV, 2) + Pa('M34 36 c-4 -14 10 -22 20 -16 c12 -4 20 8 14 18 c-6 8 -26 8 -34 -2z', '#F4B6C2', '#B4455F', 1.6) + Ln(52, 58, 52, 124, '#C9B8EC', 8) + Pa('M52 118 Q90 128 120 146 L150 152', 'none', '#F2C54B', 5);
    b += seg(126, 170, cx, 164, 15) + fuso(140, 150, cx - 4, 146, co ? 15 : 10, f == 4 ? '#E9B9AF' : co ? '#D9534F' : MU) + Ln(cx - 6, 146, cx + 8, 160, f == 5 ? 'none' : '#E0D0A5', 5) + seg(cx + 4, 164, fx, fy + 12, 13) + Pa(`M${fx} ${fy + 14} l${18 * Math.sin(a) + 4} ${-18 * Math.cos(a) + 4}`, 'none', NV, 13) + C(cx + 2, 162, 8, '#BFD9EE', AZ, 2) + C(284 + ch * 34, 236 - ch * 60, 12, '#fff', NV, 2);
    if (f > 0) { const z = [0, [52, 92], [86, 128], [147, 152], [182, 148], [cx - 2, 150]][f]; b += Pa(`M${z[0] - 8} ${z[1] - 8} l16 16 m0 -16 l-16 16`, 'none', VM, 5); }
    if (t0 != null && !fim) { const i = Math.min(4, u | 0), k = u - i; b += C(P[i][0] + (P[i + 1][0] - P[i][0]) * k, P[i][1] + (P[i + 1][1] - P[i][1]) * k, 8, LJ, '#fff', 2); }
    b += T(88, 32, 'cérebro', { fs: 12, a: 'start' }) + T(64, 92, 'medula', { fs: 12, a: 'start' }) + T(98, 122, 'nervo', { fs: 12, a: 'start' }) + T(186, 126, 'músculo', { fs: 12 });
    return { f: [345, 256, b], n: t0 == null ? 'Toque em <b>Mandar chutar</b>.' : fim ? K[s.q][2] : 'O sinal está descendo…' };
  }, true);
};
BW.fibras = function (el) {
  const K = [['mão', 100, 5, 'kg'], ['coxa', 1500, 80, 'kg']];
  cena(el, [{ id: 'q', r: 'Músculo', op: K.map(k => k[0]) }, { id: 'p', r: 'esforço', a: 0, b: 100, v: 5, u: '%' }], s => {
    const [n, fb, mx] = K[s.q], on = Math.ceil(s.p * .24), col = ['#D9534F', LJ, AZ, VD, RX, '#0E9AA7']; let b = '';
    b += N_(24).map(i => { const y = 14 + i * 7.6; return Ln(24, y, 92, y, i < on ? LJ : '#D5DCE8', 2.6) + C(18, y, 3.4, i < on ? LJ : '#B9C3D6'); }).join('') + El(170, 104, 76, 92, '#FBEDEA', MB, 2.5) + N_(96).map(i => { const r = 7.4 * Math.sqrt(i + .5), t = i * 2.39996; return C(170 + r * .92 * Math.cos(t), 104 + r * 1.15 * Math.sin(t), 5.2, (i * 7) % 24 < on ? '#D9534F' : '#F0CFC8'); }).join('');
    b += T(298, 60, on + ' de 24', { fs: 17, c: LJ }) + T(296, 78, 'grupos chamados', { fs: 9.5, c: CZ }) + T(298, 118, '≈ ' + dec(mx * s.p / 100, 1) + ' kg', { fs: 17 }) + T(298, 136, 'de esforço', { fs: 11, c: CZ }) + T(18, 208, 'neurônios', { fs: 11, a: 'start', c: CZ }) + T(170, 212, 'músculo cortado', { fs: 11, c: CZ });
    return { f: [345, 218, b], n: `${s.p == 0 ? 'Relaxado: ninguém foi chamado.' : s.p <= 10 ? 'Segurar um ovo: poucos grupos, <b>ajuste fino</b>.' : s.p < 70 ? 'Mais peso, mais grupos. E eles recebem sinais mais frequentes.' : 'Quase todos chamados. Assim, <b>cansa depressa</b>.'} Na ${n}, cada neurônio comanda ${fb == 100 ? 'umas 100' : 'mais de mil'} fibras. (Desenho com 24 grupos; o músculo real tem muitos mais.)` };
  });
};
BW.lamina = function (el) {
  // dureza ideal proporcional ao peso; retorno cai quando afunda demais ou de menos
  cena(el, [{ id: 'm', r: 'peso do atleta', a: 40, b: 100, v: 70, st: 5, u: 'kg' }, { id: 'k', r: 'dureza da lâmina', a: 1, b: 10, v: 2 }], s => {
    const z = s.m / (s.k * 12), fase = (Math.sin(s.t * .06 - 1.57) + 1) / 2, x = 96, d = lim(z * 22, 3, 46) * fase, q = lim(1 - Math.abs(z - 1) * .75, .25, 1), E = .9 * q, bom = q > .85, y = 170; let b = Ln(20, y + 4, 200, y + 4, CZ, 3) + R(x - 16, 14 + d, 32, 56, '#CBD5EA', { r: 9, s: NV, w: 2 }) + Pa(`M${x} ${68 + d} C${x + 8} ${98 + d} ${x - 50 - d * .3} ${104 + d * .8} ${x - 46 - d * .3} ${132 + d * .5} C${x - 40} ${y + 2} ${x + 10} ${y} ${x + 46} ${y - 2}`, 'none', bom ? NV : z > 1.6 ? VM : CZ, 4 + s.k * .9);
    b += barra(208, 60, 130, E, bom ? VD : LJ, 'energia devolvida') + T(273, 98, dec(E * 100, 0) + '%', { fs: 20, c: bom ? VD : '#B45309' });
    return { f: [345, 186, b], n: bom ? '<b>No ponto!</b> Dobra bastante, sem encostar, e devolve quase tudo.' : z > 1 ? 'Mole demais: afunda e perde o impulso. <b>Aumente a dureza.</b>' : 'Dura demais: quase não dobra, guarda pouco e o tranco vai para o joelho. <b>Diminua a dureza.</b>' };
  }, true);
};
BW.espaco = function (el) {
  const K = [['nenhum', 1.8], ['bicicleta', 1.4], ['força com elásticos', .7]];
  cena(el, [{ id: 'q', r: 'Exercício', op: K.map(k => k[0]) }, { id: 'n', r: 'meses no espaço', a: 0, b: 30, v: 6 }], s => {
    const p = K[s.q][1] * s.n, r = 100 - p, X = v => 40 + v * 5.4, Y = v => 150 - (v - 40) * 2.1; let b = Ln(40, 14, 40, 150, NV, 2) + Ln(40, 150, 208, 150, NV, 2) + [40, 60, 80, 100].map(v => T(34, Y(v) + 4, v + '%', { fs: 10, a: 'end', c: CZ }) + Ln(40, Y(v), 205, Y(v), '#E3E8F1', 1)).join('') + [0, 10, 20, 30].map(v => T(X(v), 165, v, { fs: 10, c: CZ })).join('') + T(124, 180, 'meses', { fs: 11 });
    b += K.map((k, i) => Ln(X(0), Y(100), X(30), Y(100 - k[1] * 30), i == s.q ? LJ : '#C5CEDF', i == s.q ? 4 : 2)).join('') + C(X(s.n), Y(r), 6, VM, '#fff', 2) + R(226, 14, 108, 124, OS, { r: 16, s: NV, w: 3 }) + N_(30).map(i => C(242 + (i % 5) * 19, 28 + (i / 5 | 0) * 19, 3.5 + p * .1 * (1 + (i * 7 % 5) * .08), '#8A6D2F')).join('') + T(280, 158, 'osso do quadril', { fs: 11, c: CZ });
    return { f: [345, 186, b], n: `Perda de cerca de <b>${dec(p, 1)}%</b>. ${s.n == 0 ? 'Avance os meses.' : r > 95 ? 'Volta quase inteiro.' : r > 85 ? 'Vai precisar de meses para recuperar, já na Terra.' : 'Risco sério de fratura ao pisar em Marte ou voltar.'} (Conta simples, com taxas ilustrativas; a pesquisa segue em andamento.)` };
  });
};
