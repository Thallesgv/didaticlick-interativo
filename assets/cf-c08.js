const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', RX = '#7A4BB5';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const lim = (v, a, b) => Math.max(a, Math.min(b, v)), N_ = n => Array.from({ length: n }, (_, i) => i);
const sin = v => (v > 0 ? '+' : v < 0 ? '−' : '') + fmt(Math.abs(v));
// C08 · Máquinas Simples
const MD = '#C9A46A', CX = (x, y, w, h, t, f = '#D9DEE8') => R(x - w / 2, y - h, w, h, f, { r: 3, s: NV, w: 1.8 }) + (t ? T(x, y - h / 2 + 5, t, { fs: 12 }) : '');
const pol = (x, y, r = 11, a = 0) => C(x, y, r, '#F4E8D0', NV, 2) + Ln(x - (r - 3) * Math.cos(a), y - (r - 3) * Math.sin(a), x + (r - 3) * Math.cos(a), y + (r - 3) * Math.sin(a), CZ, 1.6) + C(x, y, 2.5, NV);
const flx = (x1, y1, x2, y2, c = LJ, w = 3.4) => { const a = Math.atan2(y2 - y1, x2 - x1), k = 8; return Ln(x1, y1, x2, y2, c, w) + `<polygon points="${x2 + 5 * Math.cos(a)},${y2 + 5 * Math.sin(a)} ${x2 - k * Math.cos(a - .6)},${y2 - k * Math.sin(a - .6)} ${x2 - k * Math.cos(a + .6)},${y2 - k * Math.sin(a + .6)}" fill="${c}"/>`; };
const dente = (x, y, r, n, f, a0 = 0) => { const p = []; for (let i = 0; i < n; i++) [[-.28, -3], [-.16, 4], [.16, 4], [.28, -3]].forEach(([d, q]) => { const a = a0 + 2 * Math.PI * (i + d) / n; p.push(`${(x + (r + q) * Math.cos(a)).toFixed(1)} ${(y + (r + q) * Math.sin(a)).toFixed(1)}`); }); return Pa('M' + p.join(' L') + 'z', f, NV, 1.6) + C(x, y, 4, NV) + C(x + (r - 9) * Math.cos(a0), y + (r - 9) * Math.sin(a0), 3.4, LJ, NV, 1); };

BW.gangorra = function (el) {
  cena(el, [{ id: 'p', r: 'esquerda (kg)', a: 10, b: 100, v: 30, st: 10 }, { id: 'a', r: 'distância esq. (m)', a: 1, b: 4, v: 2, st: .5, fmt: v => fmt(v) }, { id: 'q', r: 'direita (kg)', a: 10, b: 100, v: 60, st: 10 }, { id: 'b', r: 'distância dir. (m)', a: 1, b: 4, v: 2, st: .5, fmt: v => fmt(v) }], s => {
    const e = s.p * s.a, d = s.q * s.b, an = lim((d - e) / 12, -12, 12), k = 36; const cx = 172, cy = 96, z = v => 18 + v * .18;
    const b = G(cx, cy, 1, R(-155, -4, 310, 8, NV, { r: 4 }) + N_(9).map(i => Ln((i - 4) * k, -3, (i - 4) * k, 3, '#fff', 1.4)).join('') + CX(-s.a * k, -4, z(s.p), z(s.p), s.p, '#BFD6F4') + CX(s.b * k, -4, z(s.q), z(s.q), s.q, '#F9D3C4'), an) + Pa(`M${cx} ${cy + 4} l18 40 h-36z`, '#F4E8D0', NV, 2) + Ln(6, 142, 338, 142, CZ, 2) + T(70, 164, `${s.p} · ${fmt(s.a)} = ${fmt(e)}`, { fs: 14, c: AZ }) + T(172, 164, e == d ? '=' : e > d ? '>' : '<', { fs: 18, c: e == d ? VD : VM }) + T(274, 164, `${s.q} · ${fmt(s.b)} = ${fmt(d)}`, { fs: 14, c: LJ });
    return { f: [345, 174, b], n: e == d ? (s.p == s.q ? 'Equilíbrio simples: pesos iguais, distâncias iguais. Tente com pesos <b>diferentes</b>.' : `<b>Equilíbrio!</b> O mais leve está mais longe do apoio.`) : `Desce o lado ${e > d ? 'esquerdo' : 'direito'}: peso vezes distância é maior ali.` };
  });
};
BW.shaduf = function (el) {
  cena(el, [{ id: 'c', r: 'contrapeso (kg)', a: 0, b: 28, v: 0, st: 2 }, { id: 'q', r: 'Balde', op: ['vazio, descendo', 'cheio, subindo'] }], s => {
    const des = lim(s.c - 4, 0, 40), sob = lim(24 - s.c, -10, 24), an = s.q ? -10 : 12; const L = 110, cx = 150, cy = 62, r = an * Math.PI / 180, xb = cx - L * Math.cos(r), yb = cy + (s.q ? -1 : 1) * L * Math.sin(Math.abs(r));
    let b = Pa('M0 116 H92 V180 H0z', '#CFE6FA') + Pa('M92 104 H345 V180 H92z', '#E9DCC3') + Ln(cx, cy, cx, 112, '#8A5A35', 7) + Ln(xb, yb, cx + 80 * Math.cos(r), cy + (s.q ? 1 : -1) * 80 * Math.sin(Math.abs(r)), '#8A5A35', 5) + C(cx, cy, 4, NV);
    const xc = cx + 80 * Math.cos(r), yc = cy + (s.q ? 1 : -1) * 80 * Math.sin(Math.abs(r)); b += C(xc, yc + 6, 5 + s.c * .5, MD, NV, 1.6) + Ln(xb, yb, xb, yb + 34, CZ, 2) + Pa(`M${xb - 13} ${yb + 34} h26 l-4 22 h-18z`, s.q ? '#5FA3DC' : '#fff', NV, 2);
    const F = s.q ? sob : des; b += (F > 0 ? flx(xb + 24, s.q ? yb + 50 : yb + 14, xb + 24, s.q ? yb + 50 - 8 - F * 1.2 : yb + 14 + 8 + F * 1.2) : '') + T(262, 128, 'descer vazio', { fs: 11, c: CZ }) + T(262, 146, des + ' kgf', { fs: 16, c: s.q ? CZ : LJ }) + T(180, 128, 'erguer cheio', { fs: 11, c: CZ }) + T(180, 146, Math.max(0, sob) + ' kgf', { fs: 16, c: s.q ? LJ : CZ }) + T(221, 172, 'maior esforço: ' + Math.max(des, sob) + ' kgf', { fs: 12.5 });
    return { f: [345, 180, b], n: s.c < 6 ? 'Descer é fácil, mas erguer o balde cheio (24 kg) quebra as costas.' : s.c == 14 ? '<b>Dividido!</b> 10 kgf para descer, 10 para erguer. E para descer você usa o peso do corpo.' : s.c >= 24 ? 'O balde cheio sobe sozinho, mas descer o vazio ficou duro.' : s.c > 14 ? 'Muita gente prefere assim: puxar para baixo é mais fácil do que erguer.' : 'Está melhorando. Aumente mais.' };
  });
};
BW.ferramenta = function (el) {
  const K = [['quebra-nozes', 3, 'noz', 1], ['alicate', 2, 'fio', 0], ['tesoura de papel', 9, 'papel', 0], ['pinça', 10, 'pelo', 2], ['vassoura', 12, 'chão', 2]];
  cena(el, [{ id: 'q', r: 'Ferramenta', op: K.map(k => k[0]) }, { id: 'm', r: 'mão até o apoio (cm)', a: 2, b: 14, v: 8 }], s => {
    const [n, c, al, tp] = K[s.q], m = tp == 2 ? Math.min(s.m, c - 1) : tp == 1 ? Math.max(s.m, c + 1) : s.m, g = m / c, u = 11; const ap = tp == 0 ? 172 : 60, xc = tp == 0 ? ap + c * u : ap + c * u * 1.6, xm = tp == 0 ? ap - m * u : ap + m * u * 1.6;
    const x0 = Math.min(ap, xm, xc) - 8, x1 = Math.max(ap, xm, xc) + 8; const b = R(x0, 72, x1 - x0, 8, NV, { r: 4 }) + Pa(`M${ap} 82 l12 24 h-24z`, '#F9D3C4', LJ, 2) + T(ap, 122, 'apoio', { fs: 11, c: LJ }) + CX(xc, 71, 24, 20, '') + T(xc, 44, al, { fs: 12 }) + (tp == 0 ? flx(xm, 30, xm, 62) : flx(xm, 118, xm, 88)) + T(xm, tp == 0 ? 22 : 136, 'mão', { fs: 11, c: LJ }) + T(172, 164, 'força na ponta: ' + fmt(Math.round(g * 100) / 100) + ' × a da mão', { fs: 14, c: g > 1 ? VD : g < 1 ? VM : NV });
    return { f: [345, 174, b], n: (m != s.m ? `Nesta ferramenta a mão só chega a ${m} cm. ` : '') + (g > 1 ? '<b>Ganha força.</b> A mão anda mais do que a ponta.' : g < 1 ? '<b>Ganha alcance e rapidez.</b> A ponta anda mais do que a mão, com menos força.' : 'Empate: nem ganha nem perde.') + ` (${['Apoio', 'Carga', 'Força'][tp]} no meio.)` };
  });
};
BW.caixote = function (el) {
  const J = ['arrastar', 'roletes', 'roda e eixo'], H = ['asfalto', 'areia', 'lama'], F = [[.4, .6, .45], [.05, .25, .3], [.02, .2, .28]]; cena(el, [{ id: 'j', r: 'Jeito', op: J }, { id: 'h', r: 'Chão', op: H }, { id: 'p', r: 'caixote (kg)', a: 50, b: 300, v: 100, st: 50 }], s => {
    const f = Math.round(F[s.j][s.h] * s.p), co = ['#9BA3B5', '#F2DDA4', '#8A5A35'][s.h], y = 112, a = s.t * .05, hu = s.j ? 24 : 0; const w = 60 + s.p * .1, h = 36 + s.p * .09; let b = R(0, y, 345, 40, co) + CX(120, y - hu, w, h, s.p + ' kg', MD);
    b += s.j == 1 ? N_(5).map(i => pol(120 - w / 2 - 8 + i * (w + 16) / 4 - 4, y - 11, 11, a)).join('') : s.j == 2 ? pol(120 - w / 3, y - 12, 14, a) + pol(120 + w / 3, y - 12, 14, a) : ''; b += Ln(120 + w / 2, y - hu - 16, 120 + w / 2 + 14, y - hu - 16, NV, 2) + flx(120 + w / 2 + 14, y - hu - 16, 120 + w / 2 + 22 + Math.min(90, f * .6), y - hu - 16) + T(282, 30, 'puxar com', { fs: 11, c: CZ }) + T(282, 52, f + ' kgf', { fs: 20, c: LJ });
    return { f: [345, 152, b], n: s.j == 0 ? 'Tudo <b>raspa</b> no chão.' + '' : s.h == 2 ? 'A roda <b>afunda</b>, e quase não ajuda. Sem estrada, a roda perde a graça.' : s.h == 1 ? 'Na areia a roda afunda um pouco. Melhor que arrastar, mas longe do asfalto.' : s.j == 1 ? 'Rola bem, mas alguém tem de trazer os rolos de volta para a frente.' : `Arrastando seriam <b>${Math.round(.4 * s.p)} kgf</b>. A roda precisa de chão firme. (Valores típicos.)` };
  }, true);
};
BW.manivela = function (el) {
  cena(el, [{ id: 'm', r: 'manivela (cm)', a: 10, b: 60, v: 20, st: 5 }, { id: 'p', r: 'balde (kg)', a: 5, b: 40, v: 20, st: 5 }], s => {
    const F = s.p * 10 / s.m, a = s.t * .03, v = a / (2 * Math.PI), alt = (v * 24) % 78, cx = 96, cy = 72; const b = R(40, 152, 110, 30, '#CFE6FA', { r: 4 }) + Ln(cx + 12, cy, cx + 12, 146 - alt, '#8A5A35', 2.4) + Pa(`M${cx} ${146 - alt} h24 l-4 20 h-16z`, '#5FA3DC', NV, 2) + C(cx, cy, 60, 'none', '#D9DEE8', 1.4) + C(cx, cy, 12, MD, NV, 2) + Ln(cx, cy, cx + s.m * Math.cos(-a), cy + s.m * Math.sin(-a), LJ, 5) + C(cx + s.m * Math.cos(-a), cy + s.m * Math.sin(-a), 6, LJ, NV, 1.6) + T(252, 46, 'força na mão', { fs: 11, c: CZ }) + T(252, 72, fmt(Math.round(F * 10) / 10) + ' kgf', { fs: 21, c: LJ }) + T(252, 106, 'mão anda por volta', { fs: 11, c: CZ }) + T(252, 126, Math.round(2 * Math.PI * s.m) + ' cm', { fs: 15 }) + T(252, 152, 'balde sobe por volta', { fs: 11, c: CZ }) + T(252, 172, '63 cm', { fs: 15 });
    return { f: [345, 184, b], n: s.m == 10 ? 'A manivela tem o tamanho do eixo (10 cm): <b>não ganha nada</b>.' : `Manivela ${fmt(s.m / 10)} vezes maior que o eixo: força <b>${fmt(s.m / 10)} vezes</b> menor, caminho ${fmt(s.m / 10)} vezes maior.` };
  }, true);
};
BW.talha = function (el) {
  cena(el, [{ id: 'n', r: 'trechos de corda', a: 1, b: 6, v: 2 }, { id: 'c', r: 'corda puxada (m)', a: 0, b: 12, v: 0 }], s => {
    const n = s.n, h = s.c / n, H = Math.min(h, 3), y0 = 150 - H * 24, cx = 96, dx = 13; let b = Ln(20, 10, 190, 10, NV, 5) + R(0, 172, 345, 6, '#D9DEE8') + N_(4).map(i => Ln(6, 172 - i * 24, 12, 172 - i * 24, CZ, 1.6) + T(27, 176 - i * 24, i + ' m', { fs: 9, c: CZ })).join('');
    b += N_(n).map(i => Ln(cx + (i - (n - 1) / 2) * dx, 20, cx + (i - (n - 1) / 2) * dx, y0 - 22, LJ, 2.4)).join('') + R(cx - n * dx / 2 - 2, 14, n * dx + 4, 10, '#F4E8D0', { r: 5, s: NV, w: 1.6 }) + (n > 1 ? R(cx - n * dx / 2 - 2, y0 - 26, n * dx + 4, 10, '#F4E8D0', { r: 5, s: NV, w: 1.6 }) : '') + Ln(cx, y0 - (n > 1 ? 16 : 22), cx, y0 - 14, NV, 2); b += R(cx - 38, y0 - 14, 76, 36, '#2B2F3A', { r: 4 }) + R(cx - 34, y0 + 4, 68, 7, '#fff', { r: 1 }) + N_(9).map(i => R(cx - 30 + i * 7.5, y0 + 4, 3, 4, '#2B2F3A')).join('') + Ln(cx + n * dx / 2 + 2, 20, 190, 24, LJ, 2.4) + flx(190, 24, 190, 60 + s.c * 5);
    b += T(272, 46, 'força (240 kg)', { fs: 11, c: CZ }) + T(272, 72, fmt(240 / n) + ' kgf', { fs: 21, c: LJ }) + T(272, 106, 'piano subiu', { fs: 11, c: CZ }) + T(272, 130, dec(H, 1) + ' m', { fs: 18 });
    return { f: [345, 180, b], n: h >= 3 ? `<b>Chegou à janela.</b> Foram ${3 * n} m de corda para subir 3 m.` : n == 1 ? 'Polia fixa: 240 kgf. Ninguém consegue sozinho.' : `${n} trechos: cada um segura ${fmt(240 / n)} kg. Para subir 1 m, puxe <b>${n} m</b>.` + (240 / n > 60 ? ' Ainda é pesado.' : '') };
  });
};
BW.obelisco = function (el) {
  cena(el, [{ id: 'c', r: 'cabrestantes', a: 5, b: 50, v: 10, st: 5 }, { id: 'n', r: 'trechos por talha', a: 1, b: 8, v: 2 }], s => {
    const f = 300000 / s.c / s.n, tam = 15, cav = f / tam / 50, h = Math.ceil(cav), ok = h <= 4, ang = ok ? 0 : 62; let b = Ln(120, 20, 120, 160, '#8A5A35', 5) + Ln(214, 20, 214, 160, '#8A5A35', 5) + Ln(112, 20, 222, 20, '#8A5A35', 6) + Ln(120, 90, 214, 90, '#8A5A35', 3) + G(167, 158, 1, Pa('M-11 0 L-7 -112 L0 -124 L7 -112 L11 0z', '#D8B79A', NV, 2), ang) + Ln(0, 160, 345, 160, NV, 2);
    b += N_(Math.min(5, s.n)).map(i => Ln(150 + i * 8, 24, ok ? 164 + i * 1.4 : 200, ok ? 60 : 130, LJ, 1.4)).join('') + N_(s.c / 5).map(i => C(12 + (i % 5) * 20, 100 + (i / 5 | 0) * 26, 8, MD, NV, 1.6) + Ln(2 + (i % 5) * 20, 100 + (i / 5 | 0) * 26, 22 + (i % 5) * 20, 100 + (i / 5 | 0) * 26, NV, 2)).join('') + T(52, 148, 'cada um vale 5', { fs: 10, c: CZ }); b += T(284, 40, 'cada corda puxa', { fs: 11, c: CZ }) + T(284, 62, fmt(Math.round(f)) + ' kgf', { fs: 16, c: LJ }) + T(284, 94, 'cavalos por', { fs: 11, c: CZ }) + T(284, 108, 'cabrestante', { fs: 11, c: CZ }) + T(284, 134, h, { fs: 22, c: ok ? VD : VM });
    return { f: [345, 168, b], n: ok ? `<b>De pé!</b> No total, ${h * s.c} cavalos. Fontana usou 45 cabrestantes, 160 cavalos e 800 homens.` : `Cabem até 4 cavalos em cada cabrestante. Faltam cabrestantes ou trechos de corda.` + ' (Obelisco de 300 toneladas, tambor que multiplica por 15; sem atrito.)' };
  });
};
BW.rampa = function (el) {
  cena(el, [{ id: 'c', r: 'comprimento (m)', a: 1, b: 12, v: 3 }, { id: 'h', r: 'altura (m)', a: .5, b: 2, v: 1, st: .5, fmt: v => fmt(v) }], s => {
    const c = Math.max(s.c, s.h), F = 90 * s.h / c, k = 24, an = Math.asin(s.h / c), x1 = 300, y1 = 122 - s.h * k, x0 = x1 - c * k * Math.cos(an), mx = (x0 + x1) / 2, my = (122 + y1) / 2; let b = Pa(`M${x0} 122 L${x1} ${y1} V122z`, '#EDF1F8', NV, 2) + R(x1, y1, 40, 122 - y1, '#BFD6F4', { s: NV, w: 2 }) + Ln(4, 122, 341, 122, NV, 2) + G(mx, my, 1, R(-9, -34, 18, 30, '#fff', { r: 2, s: NV, w: 1.8 }) + Ln(-9, -22, 9, -22, NV, 1.2) + C(-6, -3, 3, NV) + C(6, -3, 3, NV), -an * 180 / Math.PI);
    b += T(76, 146, 'força', { fs: 11, c: CZ }) + T(76, 168, fmt(Math.round(F * 10) / 10) + ' kgf', { fs: 19, c: LJ }) + T(180, 146, 'caminho', { fs: 11, c: CZ }) + T(180, 168, fmt(c) + ' m', { fs: 19 }) + T(284, 146, 'força · caminho', { fs: 11, c: CZ }) + T(284, 168, fmt(Math.round(F * c)), { fs: 19, c: VD });
    return { f: [345, 176, b], n: `Geladeira de 90 kg, com carrinho e sem atrito. ${c == s.h ? 'Sem rampa: reto para cima, o peso inteiro.' : `Rampa ${fmt(Math.round(c / s.h * 10) / 10)} vezes maior que a altura: força ${fmt(Math.round(c / s.h * 10) / 10)} vezes menor.`} O número verde <b>só muda se a altura mudar</b>.` };
  });
};
BW.acesso = function (el) {
  const D = [[15, 'calçada'], [30, 'porta da loja'], [60, 'palco da escola']]; cena(el, [{ id: 'q', r: 'Lugar', op: D.map(d => d[1] + ', ' + d[0] + ' cm'), on: s => { s.r = 0; } }, { id: 'c', r: 'rampa (m)', a: .5, b: 9, v: 1, st: .1, fmt: v => dec(v, 1), on: s => { s.r = 0; } }, { id: 'ok', bt: 'OK, testar', on: s => { s.r = 1; } }], s => {
    const [h] = D[s.q], p = h / s.c, ok = p <= 8.34, k = 33, y = 118 - h * .33, x1 = 316, x0 = x1 - s.c * k, an = Math.atan2(h * .33, s.c * k) * 180 / Math.PI; const m = s.r ? (ok ? .55 : .2) : 0, x = x0 + (x1 - x0) * m, yy = 118 - (118 - y) * m;
    const cad = C(0, -12, 12, 'none', NV, 2.4) + C(13, -4, 4, 'none', NV, 2) + Pa('M-8 -34 L-6 -18 H10 L14 -6', 'none', AZ, 4) + C(-7, -42, 6, '#F0C8A0', NV, 1.6); let b = Pa(`M${x0} 118 L${x1} ${y} V118z`, s.r ? (ok ? '#CDE8B5' : '#F9D3C4') : '#EDF1F8', NV, 1.8) + R(x1, y, 29, 118 - y, '#D9DEE8', { s: NV, w: 1.8 }) + Ln(0, 118, 345, 118, NV, 2) + G(Math.max(22, s.r ? x : x0 - 22), s.r ? yy : 118, .95, cad, s.r ? -an - (ok ? 0 : 14) : 0);
    b += T(172, 146, s.r ? 'inclinação: ' + dec(p, 1) + '%' : 'inclinação: ?', { fs: 16, c: s.r ? (ok ? VD : VM) : NV }); return { f: [345, 156, b], n: !s.r ? 'Limite: 8,33%, ou 12 m para cada 1 m de altura. Faça a conta antes de testar.' : ok ? (s.c > h / 8.33 * 1.5 ? '<b>Passa</b>, com folga. Dá para gastar menos espaço?' : '<b>Passa na norma!</b> Agora falta corrimão, piso que não escorrega e lugar para manobrar.') : `<b>Íngreme demais.</b> A cadeira para ou tomba. Seriam precisos ${dec(h * 12 / 100, 1)} m.` };
  });
};
BW.cunha = function (el) {
  cena(el, [{ id: 'w', r: 'largura da cunha (cm)', a: 2, b: 10, v: 5, on: s => { s.g = 0; } }, { id: 'go', bt: 'Bater', on: s => { s.g = Math.min(20, (s.g || 0) + 1); } }, { id: 'z', bt: 'Tora nova', c: 'alt', on: s => { s.g = 0; } }], s => {
    const g = s.g || 0, w = s.w, gan = 15 / w, av = w == 2 ? 1.1 : lim(4.6 * 2.2 / w, .5, 5), pr = w <= 2 ? Math.min(g * 5, 15) : Math.min(15, g * av), ab = pr / 15 * w, ok = ab >= 4, pre = w <= 3 && pr >= 15 && !ok; const k = 5, W = w * k, ax = ab * k / 2 + (ok ? 16 : 0), y = 74;
    let b = [-1, 1].map(d => G(120 + d * ax, 0, 1, Pa(`M0 ${y} h${d * 54} v84 h${-d * 54}z`, MD, NV, 2) + N_(3).map(i => Ln(d * (12 + i * 14), y + 8, d * (12 + i * 14), y + 76, '#A9774A', 1.6)).join(''), ok ? d * 9 : 0)).join('') + (ok ? '' : Pa(`M${120 - ax} ${y} L120 ${y + 20 + pr * 4} L${120 + ax} ${y}z`, '#fff', NV, 1.4)); const yp = y + pr * k; b += ok ? G(150, 150, 1, Pa(`M${-W / 2} -75 h${W} L0 0z`, '#9BA3B5', NV, 2), 80) : Pa(`M${120 - W / 2} ${yp - 75} h${W} L120 ${yp}z`, '#9BA3B5', NV, 2) + Ln(120, yp - 90, 120, yp - 82, LJ, 3);
    b += T(280, 50, 'multiplica por', { fs: 11, c: CZ }) + T(280, 74, fmt(Math.round(gan * 10) / 10), { fs: 21, c: LJ }) + T(280, 106, 'batidas', { fs: 11, c: CZ }) + T(280, 130, g, { fs: 21 }); return { f: [345, 174, b], n: ok ? `<b>Rachou</b> em ${g} batidas. ${g <= 5 ? 'Boa largura!' : 'Grossa assim, entra devagar. Tente outra.'}` : pre ? 'Entrou inteira e <b>ficou presa</b>: fina demais para afastar os lados.' : 'A tora racha quando a fenda abre 4 cm. Bata.' };
  });
};
BW.rosca = function (el) {
  cena(el, [{ id: 'p', r: 'passo da rosca (mm)', a: 2, b: 12, v: 5 }, { id: 'l', r: 'cabo (cm)', a: 5, b: 40, v: 15, st: 5 }], s => {
    const g = 2 * Math.PI * s.l * 10 / s.p, ef = lim(s.p * .035 + .16, 0, .5), F = 600 / (g * ef), v = Math.ceil(200 / s.p); const y = 60; let b = Pa(`M20 ${y} q6 -26 40 -28 h70 q30 2 40 26 h30 v22 H20z`, '#7FB2EA', NV, 2) + C(56, y + 24, 16, '#2B2F3A') + C(56, y + 24, 7, '#D9DEE8') + Ln(4, 150, 345, 150, NV, 2) + R(150, y + 22, 34, 8, '#9BA3B5', { s: NV, w: 1.6 }) + R(160, y + 30, 14, 60, '#EDF1F8', { s: NV, w: 1.6 });
    const n = Math.floor(56 / (s.p * 1.6)); b += N_(n).map(i => Ln(157, y + 38 + i * s.p * 1.6, 177, y + 38 + i * s.p * 1.6 - s.p * .8, VD, 2.6)).join('') + Ln(174, y + 58, 174 + s.l * 1.6, y + 58, LJ, 5) + C(174 + s.l * 1.6, y + 58, 5, LJ, NV, 1.4); b += T(290, 34, 'força na mão', { fs: 11, c: CZ }) + T(290, 58, fmt(Math.round(F * 10) / 10) + ' kgf', { fs: 19, c: LJ }) + T(290, 86, 'voltas p/ 20 cm', { fs: 11, c: CZ }) + T(290, 106, v, { fs: 16 });
    return { f: [345, 158, b], n: `Carro: 600 kg nesse canto. ${s.p <= 3 ? 'Rosca fina: levíssimo, mas haja paciência.' : s.p >= 10 ? 'Rosca grossa: sobe rápido, com mais força. E pode querer <b>descer sozinho</b>.' : 'Diminua o passo ou aumente o cabo para poupar força.'} O atrito já está na conta, por estimativa.` };
  });
};
BW.engrena = function (el) {
  cena(el, [{ id: 'a', r: 'dentes da que puxa', a: 8, b: 32, v: 24, st: 2 }, { id: 'b', r: 'dentes da outra', a: 8, b: 32, v: 12, st: 2 }], s => {
    const k = 1.75, ra = s.a * k, rb = s.b * k, a = s.t * .012, xa = 64, xb = xa + ra + rb + 1.5, y = 78, ab = Math.PI + Math.PI / s.b - a * s.a / s.b; const q = s.a / s.b; const b = dente(xa, y, ra, s.a, '#BFD6F4', a) + dente(xb, y, rb, s.b, '#F9D3C4', ab) + T(xa, 156, 'puxa: 1 volta', { fs: 12, c: AZ }) + T(Math.max(xb, 190), 156, 'outra: ' + fmt(Math.round(q * 100) / 100) + (q < 2 ? ' volta' : ' voltas'), { fs: 12, c: LJ });
    return { f: [345, 166, b], n: q == 1 ? 'Iguais: mesma velocidade, mesma força. Só muda o <b>sentido</b>.' : q > 1 ? `A outra gira ${fmt(Math.round(q * 100) / 100)} vezes mais <b>rápido</b> e ${fmt(Math.round(q * 100) / 100)} vezes mais fraca.` : `A outra gira devagar e sai ${fmt(Math.round(100 / q) / 100)} vezes mais <b>forte</b>.` };
  }, true);
};
BW.marcha = function (el) {
  const M = [[24, 32], [32, 24], [36, 18], [48, 12]]; cena(el, [{ id: 'm', r: 'Marcha (coroa × catraca)', op: M.map(m => m.join(' × ')), v: 2 }, { id: 'l', r: 'ladeira (%)', a: 0, b: 15, v: 0 }], s => {
    const [c, k] = M[s.m], q = c / k, d = 2 * q, R_ = 75 * s.l / 100 + 1.2, F = R_ * d / (2 * Math.PI * .17) * 1.05, an = Math.atan(s.l / 100) * 180 / Math.PI * 1.6, ok = F <= 25, le = F < 3.2; const a = s.t * (ok ? .05 : .006);
    const bk = C(-26, -16, 16, 'none', NV, 2.6) + C(26, -16, 16, 'none', NV, 2.6) + Ln(-26, -16, -26 + 15 * Math.cos(a * q), -16 + 15 * Math.sin(a * q), CZ, 1.6) + Ln(26, -16, 26 + 15 * Math.cos(a * q), -16 + 15 * Math.sin(a * q), CZ, 1.6) + Pa('M-26 -16 L-8 -42 H18 L0 -16 H-26 M-8 -42 L0 -16 M18 -42 L26 -16 M14 -48 L18 -42', 'none', AZ, 3) + C(0, -16, 6, LJ, NV, 1.4) + Ln(-7 * Math.cos(a), -16 - 7 * Math.sin(a), 7 * Math.cos(a), -16 + 7 * Math.sin(a), NV, 3) + C(6, -78, 7, '#F0C8A0', NV, 1.6) + Pa('M4 -70 L-8 -46 M4 -66 L16 -50 M-8 -46 L4 -32 L' + (7 * Math.cos(a)).toFixed(1) + ' ' + (-16 + 7 * Math.sin(a)).toFixed(1), 'none', NV, 4);
    const b = G(110, 122, 1, Ln(-140, 0, 140, 0, '#6B7A99', 5) + bk, -an) + T(282, 30, 'por pedalada', { fs: 11, c: CZ }) + T(282, 52, dec(d, 1) + ' m', { fs: 18 }) + T(282, 84, 'força no pedal', { fs: 11, c: CZ }) + T(282, 106, Math.round(F) + ' kgf', { fs: 18, c: ok ? (le ? CZ : VD) : VM });
    return { f: [345, 168, b], n: !ok ? 'A perna <b>trava</b>. Use coroa menor e catraca maior.' : le ? 'Leve demais: você pedala muito e anda pouco. Dá para usar marcha mais pesada.' : s.l > 5 ? '<b>Boa marcha para subir.</b> Anda pouco por pedalada, mas não cansa.' : 'Marcha confortável. (Ciclista e bicicleta: 75 kg; valores aproximados.)' };
  }, true);
};
BW.cadeira = function (el) {
  const K = [['piso liso', 2], ['terra batida', 6], ['morro', 14], ['lama', 18]]; cena(el, [{ id: 'q', r: 'Terreno', op: K.map(k => k[0]), v: 3 }, { id: 'm', r: 'mão até o eixo (cm)', a: 25, b: 75, v: 25, st: 5 }], s => {
    const [n, R_] = K[s.q], F = R_ * 60 / s.m, ok = F <= 18, v = ok ? Math.min(75 / s.m, 16 / F) * 3 : 0, a = ok ? s.t * .01 * v : 0, x = 96, y = 104, th = -.5 + .35 * Math.sin(s.t * .06) * (ok ? 1 : .1); const co = ['#D9DEE8', '#D8B79A', '#CDE8B5', '#8A5A35'][s.q], af = s.q == 3 ? 8 : 0;
    const ax = x + s.m * 1.05 * Math.sin(th + .7), ay = y - s.m * 1.05 * Math.cos(th + .7); const an = s.q == 2 ? -10 : 0; const b = G(x, y + 34, 1, R(-110, 0, 360, 60, co), an) + C(x, y + af, 34, 'none', NV, 4) + N_(6).map(i => Ln(x, y + af, x + 32 * Math.cos(a + i * Math.PI / 3), y + af + 32 * Math.sin(a + i * Math.PI / 3), CZ, 1.6)).join('') + C(x + 58, y + 22 + af - (s.q == 2 ? 10 : 0), 11, 'none', NV, 3) + Pa(`M${x - 26} ${y - 52 + af} L${x - 18} ${y - 14 + af} H${x + 34} L${x + 50} ${y + 14 + af}`, 'none', AZ, 5) + Ln(x, y + af, x + 80 * Math.sin(th + .7), y - 80 * Math.cos(th + .7) + af, MD, 5) + C(ax, ay + af, 7, LJ, NV, 2);
    return { f: [345, 176, b + R(232, 22, 106, 92, '#fff', { r: 8, op: .9 }) + T(285, 44, 'força da mão', { fs: 11, c: CZ }) + T(285, 66, fmt(Math.round(F)) + ' kgf', { fs: 18, c: ok ? VD : VM }) + T(285, 90, 'velocidade', { fs: 11, c: CZ }) + T(285, 108, ok ? dec(v, 1) + ' km/h' : 'parada', { fs: 14 })], n: !ok ? '<b>Atolou.</b> Suba a mão na alavanca para ganhar força.' : s.q == 0 && s.m > 35 ? 'Sobra força. No piso liso, desça a mão e <b>ande mais rápido</b>.' : s.q >= 2 ? '<b>Passou!</b> A cadeira comum ficaria presa aqui.' : 'Andando bem. Compare com outros terrenos. (Valores aproximados.)' };
  }, true);
};
