const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', RX = '#7A4BB5';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const lim = (v, a, b) => Math.max(a, Math.min(b, v)), N_ = n => Array.from({ length: n }, (_, i) => i);
const sin = v => (v > 0 ? '+' : v < 0 ? '−' : '') + fmt(Math.abs(v));
// C06 · Forma e Movimentos da Terra
const RAD = Math.PI / 180, SL_ = '#F7B52A', MR = '#8FC3EE', VT = '#7DB86A', CE = '#EAF4FC';
const poly = (p, f, s = NV, w = 1.4) => `<polygon points="${p.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const solS = (x, y, r) => N_(8).map(i => Ln(x + (r + 3) * Math.cos(i * .785), y + (r + 3) * Math.sin(i * .785), x + (r + 9) * Math.cos(i * .785), y + (r + 9) * Math.sin(i * .785), SL_, 2.4)).join('') + C(x, y, r, SL_, '#C98A00', 1.5);
const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'], dec_ = (m, e = 23.44) => Math.asin(Math.sin(e * RAD) * Math.sin((m - 2.7) * 30 * RAD)) / RAD; // m = 0 no início de janeiro; meio do mês = k + .7
const DM = [-20.9, -13, -2.4, 9.4, 18.8, 23.1, 21.5, 14.1, 3.1, -8.5, -18.4, -23]; // declinação do Sol no dia 15 de cada mês
const NS = v => v == 0 ? 'Equador' : fmt(Math.abs(v)) + '° ' + (v < 0 ? 'S' : 'N');

BW.navio = function (el) {
  cena(el, [{ id: 'q', r: 'O mar é', op: ['curvo', 'plano'] }, { id: 'd', r: 'distância (km)', a: 2, b: 40, v: 4 }], s => {
    const h = 2, H = 30, casco = 6, dh = 3.57 * Math.sqrt(h), esc = s.q ? 0 : s.d > dh ? Math.pow((s.d - dh) / 3.57, 2) : 0, k = Math.min(3.4, 9 / s.d + .55), y = 120, m = 52 * k / H, off = esc * m; // luneta: escala vertical exagerada
    let b = '<clipPath id="lu"><circle cx="110" cy="92" r="82"/></clipPath><clipPath id="ac"><rect x="0" y="0" width="230" height="120"/></clipPath><g clip-path="url(#lu)">' + R(20, 0, 190, 200, '#D6ECFB');
    const nav = G(110, y + off, 1, poly([[-26 * k, -casco * m], [26 * k, -casco * m], [18 * k, 0], [-18 * k, 0]], '#8A5A35') + Ln(0, -casco * m, 0, -H * m, NV, 2.4) + poly([[3, -(H - 1) * m], [20 * k, -10 * m], [3, -8 * m]], '#fff') + poly([[-3, -(H - 3) * m], [-15 * k, -10 * m], [-3, -8 * m]], '#fff'));
    b += '<g clip-path="url(#ac)">' + nav + '</g>' + R(20, y, 190, 90, '#5FA3DC') + '</g>' + C(110, 92, 82, 'none', NV, 6) + T(278, 40, 'na luneta', { fs: 12, c: CZ }) + T(278, 72, 'casco: ' + (esc >= casco ? 'sumiu' : esc > 0 ? 'sumindo' : 'inteiro'), { fs: 13, c: esc >= casco ? VM : esc > 0 ? LJ : VD }) + T(278, 98, 'vela: ' + (esc >= H ? 'sumiu' : esc > casco ? 'sumindo' : 'inteira'), { fs: 13, c: esc >= H ? VM : esc > casco ? LJ : VD }) + T(278, 128, s.q ? 'escondido: 0 m' : 'escondidos: ' + dec(Math.min(esc, 99), 0) + ' m', { fs: 12 });
    return { f: [345, 184, b], n: s.q ? 'Num mar plano, o barco só <b>diminui</b>. O casco nunca some antes da vela. Não é o que se vê.' : esc == 0 ? 'Ainda antes do horizonte: o barco aparece inteiro.' : esc < casco ? 'O casco começa a <b>afundar no horizonte</b>, mas o barco não afundou!' : esc < H ? 'Casco escondido, vela à vista. <b>A água faz barriga</b> entre você e ele.' : 'Sumiu tudo. De um mirante, você o veria de novo.' };
  });
};
BW.formas = function (el) {
  const K = [['disco', 'Só de frente. De lado, vira uma linha.'], ['lata', 'De frente é redonda; de lado, um retângulo.'], ['ovo', 'Em uma posição é redonda; nas outras, alongada.'], ['bola', '<b>Sempre redonda</b>, em qualquer posição. É assim que a sombra da Terra aparece em todos os eclipses da Lua.']];
  cena(el, [{ id: 'q', r: 'Forma', op: K.map(k => k[0]) }, { id: 'a', r: 'girar', a: 0, b: 90, v: 0, st: 5, u: '°' }], s => {
    const c = Math.cos(s.a * RAD), n = Math.sin(s.a * RAD), r = 34; const sh = (x, f, st) => s.q == 0 ? El(x, 80, Math.max(1.6, r * c), r, f, st, 1.6) : s.q == 1 ? (R(x - 28 * n, 80 - r, 56 * n, 2 * r, f, {}) + El(x - 28 * n, 80, Math.max(.5, r * c), r, f, st, 1.6) + El(x + 28 * n, 80, Math.max(.5, r * c), r, f, st, 1.6) + (st != 'none' ? Ln(x - 28 * n, 80 - r, x + 28 * n, 80 - r, st, 1.6) + Ln(x - 28 * n, 80 + r, x + 28 * n, 80 + r, st, 1.6) : '')) : s.q == 2 ? El(x, 80, Math.sqrt(r * r * c * c + 2500 * n * n), r, f, st, 1.6) : C(x, 80, r, f, st, 1.6);
    const red = s.q == 3 || s.a == 0; let b = solS(28, 80, 12) + [50, 80, 110].map(y => Ln(48, y, 78, y, SL_, 2, '5 4')).join('') + sh(140, s.q == 3 ? MR : '#F3C48A', NV) + R(226, 12, 108, 136, '#F4F1E8', { s: NV, w: 2, r: 6 }) + sh(280, '#3B4256', 'none') + T(140, 164, 'objeto', { fs: 11, c: CZ }) + T(280, 164, 'sombra', { fs: 11, c: CZ });
    return { f: [345, 172, b], n: (s.q == 3 ? '' : red ? 'Agora a sombra é redonda. Gire! ' : 'A sombra <b>deixou de ser redonda</b>. ') + K[s.q][1] };
  });
};
BW.eratos = function (el) {
  cena(el, [{ id: 'd', r: 'distância (km)', a: 200, b: 5000, v: 800, st: 100 }], s => {
    const a = s.d / 40000 * 360, cx = 122, cy = 178, r = 118, p = (t, q) => [cx + q * Math.sin(t * RAD), cy - q * Math.cos(t * RAD)]; let b = '<clipPath id="er"><rect x="0" y="0" width="250" height="186"/></clipPath><g clip-path="url(#er)">' + C(cx, cy, r, '#EADBBB', NV, 2);
    const A = p(-a, r), Q = p(-a, r + 26), F = a * Math.PI / 180 * 26 * 1; b += N_(7).map(i => Ln(14 + i * 34, 0, 14 + i * 34, 22, SL_, 2)).join('') + Ln(...p(0, r), cx, cy, AZ, 1.8, '5 4') + Ln(...A, cx, cy, AZ, 1.8, '5 4') + poly([p(0, 34), ...N_(9).map(i => p(-a * i / 8, 34)), [cx, cy]], '#FCD9B6', LJ, 1.4);
    b += Ln(...p(0, r), ...p(0, r + 26), '#8A5A35', 5) + Ln(...A, ...Q, '#8A5A35', 5); const sh = Math.min(40, 26 * Math.tan(a * RAD)), e = [A[0] - sh * Math.cos(a * RAD), A[1] + sh * Math.sin(a * RAD)]; b += Ln(...A, ...e, NV, 5) + '</g>' + T(cx + 14, 44, 'Siena', { fs: 11, a: 'start' }) + T(Math.max(36, A[0] - 34), Math.max(40, A[1] - 34), 'norte', { fs: 11 });
    b += T(298, 40, 'ângulo', { fs: 11, c: CZ }) + T(298, 62, dec(a, 1) + '°', { fs: 20, c: LJ }) + T(298, 92, 'fatias na volta', { fs: 11, c: CZ }) + T(298, 114, dec(360 / a, 1), { fs: 20 }) + T(298, 144, 'volta', { fs: 11, c: CZ }) + T(298, 166, '40 000 km', { fs: 15, c: VD });
    return { f: [345, 186, b], n: `360 ÷ ${dec(a, 1)} = ${dec(360 / a, 1)} fatias. Vezes ${fmt(s.d)} km: <b>cerca de 40 000 km</b>. ${s.d == 800 ? 'Foi a medida de Eratóstenes!' : 'Qualquer distância dá a mesma volta.'}` };
  });
};
BW.tres = function (el) {
  // bola: ângulo = d/111,1; plano: Sol a 6 333 km, para acertar a cidade de 800 km (7,2°)
  const HS = 800 / Math.tan(7.2 * RAD); cena(el, [{ id: 'd', r: 'terceira cidade a (km)', a: 800, b: 6000, v: 800, st: 200 }], s => {
    const b1 = s.d / 40000 * 360, b2 = Math.atan(s.d / HS) / RAD, dif = Math.abs(b1 - b2); let b = '';
    [[0, 'Terra bola, Sol longe'], [172, 'Terra plana, Sol perto']].forEach(([o, t], k) => { b += R(o + 2, 2, 168, 150, k ? '#FFF7EA' : CE, { r: 10, s: '#C9D3E6' }) + T(o + 86, 20, t, { fs: 11.5 }); if (!k) { const cx = o + 128, cy = 200, r = 108, p = (a, q) => [cx - q * Math.sin(a * RAD), cy - q * Math.cos(a * RAD)]; b += '<clipPath id="t1"><rect x="3" y="26" width="166" height="124"/></clipPath><g clip-path="url(#t1)">' + C(cx, cy, r, '#EADBBB', NV, 2) + N_(5).map(i => Ln(18 + i * 34, 28, 18 + i * 34, 48, SL_, 2)).join('') + [0, 7.2, b1].map((a, i) => Ln(...p(a, r), ...p(a, r + 20), i == 2 ? LJ : '#8A5A35', 5)).join('') + '</g>'; } else { b += Ln(o + 8, 128, o + 164, 128, NV, 2) + solS(o + 146, 48, 9); [0, 800, s.d].forEach((d, i) => { const x = o + 146 - d / 6000 * 128; b += Ln(x, 128, x, 110, i == 2 ? LJ : '#8A5A35', 5) + Ln(o + 146, 58, x, 110, SL_, 1.4, '4 4'); }); } b += T(o + 86, 144, `ângulo: ${dec(k ? b2 : b1, 1)}°`, { fs: 13 }); });
    b += T(172, 176, `medido de verdade: ${dec(b1, 1)}°`, { fs: 14, c: VD }); return { f: [345, 186, b], n: s.d == 800 ? 'Com 800 km, os <b>dois modelos acertam</b>. Afaste a terceira cidade.' : dif < 1 ? 'A diferença ainda é pequena. Vá mais longe.' : `O modelo plano erra por <b>${dec(dif, 1)}°</b>. O da bola acerta sempre.` };
  });
};
BW.horizonte = function (el) {
  const H = [1.7, 10, 30, 100, 300, 828, 3000, 8849, 11000, 39000, 400000], N = ['em pé na praia', 'no 3º andar', 'num farol', 'numa torre alta', 'num morro', 'no topo do prédio mais alto do mundo', 'numa serra alta', 'no topo do Everest', 'num avião', 'num balão da estratosfera', 'na Estação Espacial'];
  cena(el, [{ id: 'k', r: 'subir', a: 0, b: 10, v: 0, fmt: v => H[v] < 1000 ? fmt(H[v]) + ' m' : fmt(Math.round(H[v] / 100) / 10) + ' km' }], s => {
    const h = H[s.k], d = Math.sqrt(2 * 6371 * h / 1000 + (h / 1000) ** 2), ang = Math.acos(6371 / (6371 + h / 1000)) / RAD, k = s.k / 10; const y = 84 + ang * 2.2, sag = s.k >= 8 ? [2, 8, 26][s.k - 8] : 0; let b = '<clipPath id="hz"><rect x="4" y="4" width="337" height="136" rx="10"/></clipPath><g clip-path="url(#hz)">' + R(4, 4, 337, 136, ['#BFE0F8', '#6FA8DD', '#12204A'][s.k < 8 ? 0 : s.k < 9 ? 1 : 2]) + Pa(`M-20 ${y + sag} Q172 ${y - sag} 365 ${y + sag} V160 H-20z`, s.k > 8 ? '#3F7FBF' : '#5FA3DC', NV, 1.4);
    if (s.k > 6) b += Pa(`M60 ${y + 26} q30 -12 60 0 q20 12 -10 22 q-60 6 -50 -22z M210 ${y + 22} q40 -10 70 6 q-20 20 -60 12z`, VT, '#3F7D2B', 1); else b += Pa(`M230 ${y - 1} h${34 - s.k * 4} l-4 ${7 - s.k * .7} h-${24 - s.k * 3}z`, '#8A5A35', NV, 1); b += Ln(4, 84, 341, 84, LJ, 1.6, '6 5') + '</g>' + T(172, 164, `horizonte a ${d < 100 ? dec(d, 1) : fmt(Math.round(d))} km`, { fs: 17, c: AZ });
    return { f: [345, 174, b], n: `Você está <b>${N[s.k]}</b>. O horizonte fica ${dec(ang, 2)}° abaixo da linha reta dos olhos (laranja). ${s.k == 0 ? 'Suba!' : s.k < 8 ? 'Quanto mais alto, mais longe e mais “caído”.' : s.k == 8 ? 'A curva quase não se nota ainda.' : 'Agora a <b>curva</b> salta aos olhos.'}` };
  });
};
BW.exagero = function (el) {
  cena(el, [{ id: 'x', r: 'exagero', a: 1, b: 100, v: 1, fmt: v => v + '×' }], s => {
    const r = 74, cx = 110, cy = 90, f = 21.4 / 6371 * s.x, a = r * (1 + f / 3), c = r * (1 - 2 * f / 3), alt = r * 5 / 6371 * s.x; const P = N_(120).map(i => { const t = i * 3 * RAD, m = (Math.sin(i * 1.7) + Math.sin(i * .53 + 1) + Math.sin(i * 3.1)) / 3, q = 1 + m * alt / r; return [cx + a * q * Math.cos(t), cy + c * q * Math.sin(t)]; });
    const b = R(4, 2, 212, 176, '#0E2354', { r: 10 }) + poly(P, MR, '#fff', 1.4) + C(cx, cy, r, 'none', LJ, 1.4) + Ln(cx, cy - c - 12, cx, cy + c + 12, '#fff', 1.6, '4 4') + T(282, 44, 'no desenho', { fs: 11, c: CZ }) + T(282, 66, 'achatamento', { fs: 12 }) + T(282, 86, dec((a - c) * .26, 2) + ' mm', { fs: 16, c: LJ }) + T(282, 116, 'montanha mais alta', { fs: 11 }) + T(282, 136, dec(r * 8.8 / 6371 * s.x * .26, 2) + ' mm', { fs: 16, c: LJ });
    return { f: [345, 180, b], n: s.x == 1 ? '<b>Terra verdadeira.</b> Nada se vê: ela é praticamente um círculo (laranja).' : s.x < 25 ? 'Começa a aparecer alguma ruga…' : `Exagerada ${s.x} vezes. É por isso que as imagens da “Terra em forma de batata” enganam: elas <b>exageram</b> milhares de vezes.` };
  });
};
BW.gira = function (el) {
  const P = [['Recife', -35, -3], ['Londres', 0, 0], ['Tóquio', 140, 9], ['Los Angeles', -118, -8]];
  cena(el, [{ id: 'h', r: 'hora em Londres', a: 0, b: 24, v: 12, u: 'h' }], s => {
    // vista de cima do polo norte: gira no sentido anti-horário; Sol à esquerda (ângulo 180° = meio-dia)
    const cx = 150, cy = 92, r = 66, an = lo => 180 + (s.h - 12) * 15 + lo; let b = solS(22, 92, 13) + [62, 92, 122].map(y => Ln(44, y, 70, y, SL_, 2, '5 4')).join('') + C(cx, cy, r, MR, NV, 2) + `<path d="M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r}z" fill="${NV}" opacity=".85"/>` + G(cx, cy, 1, [[-100, 34, 20, 12], [20, 40, 16, 10], [100, 30, 26, 14], [-60, 54, 9, 7]].map(q => { const t = an(q[0]) * RAD; return G(q[1] * Math.cos(t), -q[1] * Math.sin(t), 1, El(0, 0, q[2], q[3], VT, '#3F7D2B', 1), -an(q[0])); }).join('')) + C(cx, cy, 3, '#fff', NV, 1.4);
    b += P.map((q, i) => { const t = an(q[1]) * RAD, x = cx + r * Math.cos(t), y = cy - r * Math.sin(t); return C(x, y, 8, [LJ, VM, RX, VD][i], '#fff', 1.6) + T(x, y + 4, i + 1, { fs: 10, c: '#fff' }); }).join(''); b += P.map((q, i) => { const h = ((s.h + q[2]) % 24 + 24) % 24, c = Math.cos((an(q[1]) - 180) * RAD); return C(236, 30 + i * 38, 8, [LJ, VM, RX, VD][i]) + T(236, 34 + i * 38, i + 1, { fs: 10, c: '#fff' }) + T(250, 28 + i * 38, q[0], { fs: 11, a: 'start' }) + T(250, 43 + i * 38, `${h} h, ${c > .2 ? 'dia' : c < -.2 ? 'noite' : 'Sol baixo'}`, { fs: 11.5, a: 'start', c: c > .2 ? LJ : CZ }); }).join('');
    return { f: [345, 184, b], n: 'Vista de cima do <b>Polo Norte</b>, num dia de equinócio. A Terra gira para leste: cada cidade entra na luz, passa pelo meio-dia e mergulha na sombra.' };
  });
};
BW.veloc = function (el) {
  const CI = [[0, 'Macapá'], [8, 'Recife'], [16, 'Brasília'], [23, 'São Paulo'], [30, 'Porto Alegre'], [55, 'Ushuaia, Argentina'], [62, 'Base Comandante Ferraz, Antártida'], [90, 'Polo Sul']];
  cena(el, [{ id: 'l', r: 'latitude sul', a: 0, b: 90, v: 0, u: '°' }], s => {
    const c = Math.cos(s.l * RAD), v = Math.round(1670 * c / 10) * 10, r = 72, cx = 96, cy = 92, y = cy + r * Math.sin(s.l * RAD), a = s.t * .02, X = Math.sin(a) * r * c, fr = Math.cos(a) > 0; let b = C(cx, cy, r, MR, NV, 2) + Ln(cx, 6, cx, 178, LJ, 2.4) + (c > .01 ? El(cx, y, r * c, Math.max(.6, r * c * .16), 'none', '#fff', 2) : '') + C(cx + X, y + Math.cos(a) * r * c * .16, fr ? 6 : 4, fr ? VM : '#E9A1AB', '#fff', 1.4);
    b += T(262, 46, fmt(v) + ' km/h', { fs: 21, c: LJ }) + T(262, 72, 'círculo de', { fs: 11, c: CZ }) + T(262, 90, fmt(Math.round(40075 * c / 100) * 100) + ' km', { fs: 14 }) + R(192, 108, 140, 12, '#E8EDF6', { r: 6 }) + R(192, 108, 140 * c, 12, LJ, { r: 6 }) + T(262, 142, v > 1230 ? 'mais rápido que o som' : v > 900 ? 'mais rápido que um avião' : v > 300 ? 'mais rápido que a Fórmula 1' : v > 0 ? 'velocidade de carro' : 'só gira no lugar', { fs: 11 });
    const q = CI.reduce((m, k) => Math.abs(k[0] - s.l) < Math.abs(m[0] - s.l) ? k : m); return { f: [345, 184, b], n: Math.abs(q[0] - s.l) <= 2 ? `Aqui fica <b>${q[1]}</b>. ${s.l == 0 ? 'É onde se anda mais depressa.' : s.l == 90 ? 'Uma volta em 24 h, sem sair do ponto.' : 'O círculo é menor, e a volta dura as mesmas 24 h.'}` : 'Todos dão a volta em 24 h. Quem tem o círculo maior corre mais.' };
  }, true);
};
const CID = [['Macapá', 0], ['Brasília', -15.8], ['Porto Alegre', -30], ['Lisboa', 38.7]];
const somb = (la, d, h) => { const H = (h - 12) * 15 * RAD, f = la * RAD, e = d * RAD, z = Math.sin(f) * Math.sin(e) + Math.cos(f) * Math.cos(e) * Math.cos(H), E = -Math.cos(e) * Math.sin(H), N = Math.sin(e) * Math.cos(f) - Math.cos(e) * Math.sin(f) * Math.cos(H); return { z, a: Math.asin(lim(z, -1, 1)) / RAD, x: -E / z, y: -N / z }; };
BW.gnomon = function (el) {
  cena(el, [{ id: 'c', r: 'Cidade', op: CID.map(c => c[0]), v: 2 }, { id: 'e', r: 'Dia', op: ['21 de junho', 'equinócio', '21 de dezembro'], v: 1 }, { id: 'h', r: 'hora do Sol', a: 6.5, b: 17.5, v: 8, st: .25, fmt: v => `${Math.floor(v)} h ${String(Math.round(v % 1 * 60)).padStart(2, '0')}` }], s => {
    const la = CID[s.c][1], d = [23.4, 0, -23.4][s.e], cx = 92, cy = 92, u = 22, q = somb(la, d, s.h); const at = p => { const m = Math.hypot(p.x, p.y), k = m > 3.5 ? 3.5 / m : 1; return [cx + p.x * k * u, cy - p.y * k * u]; };
    let b = C(cx, cy, 82, '#E9E1C8', NV, 2) + [['N', 0, -1], ['S', 0, 1], ['L', 1, 0], ['O', -1, 0]].map(([t, x, y]) => T(cx + x * 71, cy + y * 71 + 5, t, { fs: 13, c: AZ })).join(''); const tr = N_(45).map(i => somb(la, d, 6.5 + i * .25)).filter(p => p.z > .1 && Math.hypot(p.x, p.y) < 3.5).map(at); if (tr.length > 1) b += Pt(tr, '#C2A25A', 2);
    const ok = q.z > .02, L = Math.hypot(q.x, q.y); if (ok) { const p = at(q); b += Ln(cx, cy, ...p, NV, 6); const n = Math.hypot(q.x, q.y) || 1; b += solS(cx - q.x / n * (L < .03 ? 0 : 1) * 56 * Math.cos(q.a * RAD), cy + q.y / n * (L < .03 ? 0 : 1) * 56 * Math.cos(q.a * RAD), 6); } b += C(cx, cy, 5, '#8A5A35', NV, 1.4);
    b += T(262, 34, 'visto de cima', { fs: 11, c: CZ }) + T(262, 62, ok ? 'Sol a ' + dec(q.a, 0) + '°' : 'Sol escondido', { fs: 17, c: LJ }) + T(262, 86, 'de altura', { fs: 11, c: CZ }) + T(262, 116, 'vara de 1 m', { fs: 11, c: CZ }) + T(262, 138, ok ? 'sombra: ' + (L < 10 ? dec(L, 2) + ' m' : 'enorme') : 'sem sombra', { fs: 14 });
    return { f: [345, 184, b], n: !ok ? 'O Sol ainda não nasceu, ou já se pôs, neste dia.' : L < .06 ? '<b>Sol a pino!</b> A sombra some.' : Math.abs(s.h - 12) < .1 ? `<b>Meio-dia solar:</b> sombra mínima, apontando para o <b>${q.y > 0 ? 'norte' : 'sul'}</b>.` : s.h < 12 ? 'Manhã: o Sol está a leste, a sombra vai para <b>oeste</b>.' : 'Tarde: o Sol está a oeste, a sombra vai para <b>leste</b>.' };
  });
};
BW.norte = function (el) {
  const la = -23.5, d = -8, H = N_(41).map(i => 7 + i * .25), P = H.map(h => somb(la, d, h)), u = 40, cx = 120, cy = 96, R0 = 1.35; const X = p => [cx + p.x * u, cy - p.y * u];
  const M = [['Finque a vara e trace um círculo em volta dela.', 0], ['De manhã, a sombra é longa e vai encolhendo. Marque quando a ponta <b>toca o círculo</b>.', 1], ['À tarde, ela cresce para o outro lado. Marque quando <b>toca de novo</b>.', 2], ['Ligue as duas marcas: é a linha <b>oeste e leste</b>.', 3], ['Da vara ao meio da linha, passa a linha <b>norte e sul</b>. Pronto, sem bússola!', 4]];
  const tA = (() => { for (let h = 6.5; h < 12; h += .01) { const p = somb(la, d, h); if (Math.hypot(p.x, p.y) < R0) return h; } })();
  cena(el, [{ id: 'k', r: 'passo', a: 0, b: 4, v: 0, fmt: v => (v + 1) + ' de 5' }], s => {
    const A = X(somb(la, d, tA)), B = X(somb(la, d, 24 - tA)); let b = R(4, 2, 232, 184, '#E9E1C8', { r: 10, s: NV, w: 1.6 }) + C(cx, cy, R0 * u, 'none', '#8A7A4E', 2); const h = s.k == 0 ? 7.3 : s.k == 1 ? 7.3 + (tA - 7.3) * lim(((s.t % 200) / 120), 0, 1) : s.k == 2 ? 12 + (12 - tA) * lim((s.t % 200) / 120, 0, 1) : 12, p = X(somb(la, d, h));
    b += '<clipPath id="nn"><rect x="5" y="3" width="230" height="182"/></clipPath><g clip-path="url(#nn)">' + Ln(cx, cy, ...p, NV, 6) + '</g>' + C(cx, cy, 5, '#8A5A35', NV, 1.4); if (s.k >= 2 || (s.k == 1 && s.t % 200 > 118)) b += C(...A, 6, VM, '#fff', 1.4); if (s.k >= 3 || (s.k == 2 && s.t % 200 > 118)) b += C(...B, 6, VM, '#fff', 1.4); if (s.k >= 3) b += Ln(A[0] - 22, A[1], B[0] + 22, B[1], AZ, 3) + T(A[0] - 34, A[1] + 5, 'O', { fs: 15, c: AZ }) + T(B[0] + 34, B[1] + 5, 'L', { fs: 15, c: AZ }); if (s.k >= 4) b += Ln(cx, 24, cx, 166, VD, 3) + T(cx, 19, 'N', { fs: 15, c: VD }) + T(cx, 181, 'S', { fs: 15, c: VD });
    b += solS(290, s.k == 0 ? 90 : s.k == 1 ? 80 : s.k == 2 ? 80 : 60, 13) + T(290, 130, s.k < 2 ? 'manhã' : s.k == 2 ? 'tarde' : 'fim', { fs: 14 }); return { f: [345, 188, b], n: M[s.k][0] };
  }, true);
};
BW.orbita = function (el) {
  const Z = ['Gêmeos', 'Leão', 'Virgem', 'Libra', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes', 'Áries', 'Touro', 'Órion']; const NT = ['Gêmeos e Órion', 'Leão e Gêmeos', 'Leão', 'Virgem e Cruzeiro do Sul', 'Libra', 'Escorpião', 'Sagitário e Escorpião', 'Capricórnio', 'Aquário e Peixes', 'Peixes e Áries', 'Touro', 'Órion e Touro'];
  const DS = [147.1, 147.9, 149.1, 150.4, 151.4, 152, 152, 151.4, 150.3, 149.1, 147.9, 147.2];
  cena(el, [{ id: 'm', r: 'mês', a: 0, b: 11, v: 0, fmt: v => MES[v] }], s => {
    const cx = 116, cy = 94, r = 62, t = (s.m * 30) * RAD, x = cx + r * Math.cos(t), y = cy - r * Math.sin(t); let b = R(2, 2, 228, 184, '#0E2354', { r: 10 }) + N_(40).map(i => C(8 + Math.abs(Math.sin(i * 12.98) * 43758.5) % 1 * 216, 8 + Math.abs(Math.sin(i * 78.2) * 43758.5) % 1 * 172, .9, '#fff')).join('') + C(cx, cy, r, 'none', '#6F86B8', 1.4) + solS(cx, cy, 13);
    b += poly([[x, y], [x + 60 * Math.cos(t - .3), y - 60 * Math.sin(t - .3)], [x + 60 * Math.cos(t + .3), y - 60 * Math.sin(t + .3)]], 'rgba(255,255,255,.16)', 'none') + C(x, y, 9, MR, '#fff', 1.4) + G(x, y, 1, Pa('M0 -9 A9 9 0 0 1 0 9z', '#0A1533', 'none', 0), -s.m * 30) + N_(12).map(i => T(cx + 84 * Math.cos(i * 30 * RAD), cy - 81 * Math.sin(i * 30 * RAD) + 4, MES[i], { fs: 9.5, c: i == s.m ? LJ : '#8FA6CC' })).join('');
    b += T(288, 40, 'distância ao Sol', { fs: 11, c: CZ }) + T(288, 60, dec(DS[s.m], 1) + ' milhões', { fs: 13, c: LJ }) + T(288, 76, 'de km', { fs: 11, c: LJ }) + T(288, 110, 'noite olha para', { fs: 11, c: CZ }) + NT[s.m].split(' e ').map((w, i) => T(288, 130 + i * 18, (i ? 'e ' : '') + w, { fs: w.length > 12 ? 11 : 13 })).join('');
    return { f: [345, 188, b], n: s.m == 0 ? 'Janeiro: a Terra está <b>mais perto</b> do Sol, e é verão só no Sul.' : s.m == 6 ? 'Julho: a Terra está <b>mais longe</b>, e é verão no Norte. A distância não manda nas estações.' : 'O lado da noite aponta sempre para <b>longe do Sol</b>. Por isso as constelações mudam. (Vista de cima do Polo Norte, fora de escala.)' };
  });
};
BW.chuva = function (el) {
  cena(el, [{ id: 'v', r: 'você corre (km/h)', a: -40, b: 40, v: 0, st: 5, fmt: v => v == 0 ? 'parado' : Math.abs(v) + (v > 0 ? ' →' : ' ←') }], s => {
    const vc = 30, a = Math.atan(s.v / vc), dx = Math.tan(a); let b = R(2, 2, 341, 176, '#E3ECF7', { r: 10 }) + '<clipPath id="cv"><rect x="3" y="3" width="339" height="150"/></clipPath><g clip-path="url(#cv)">' + N_(46).map(i => { const y = (i * 53 + s.t * 2.4) % 170 - 10, x0 = (i * 83.7 % 520) - 90, x = x0 - dx * y * 1; return Ln(((x % 420) + 420) % 420 - 40, y, ((x % 420) + 420) % 420 - 40 - dx * 12, y + 12, AZ, 2); }).join('') + '</g>' + R(2, 152, 341, 26, '#B9C2D0', { r: 0 }) + N_(9).map(i => Ln((((i * 45 - s.t * s.v * .06) % 400) + 400) % 400 - 20, 165, (((i * 45 - s.t * s.v * .06) % 400) + 400) % 400, 165, '#fff', 3)).join('');
    const g = a / RAD; b += G(172, 152, 1, Ln(0, -44, 0, -16, NV, 5) + Ln(0, -16, -8 + 5 * Math.sin(s.t * .02 * s.v * .2), 0, NV, 5) + Ln(0, -16, 8 - 5 * Math.sin(s.t * .02 * s.v * .2), 0, NV, 5) + C(0, -52, 9, '#F9D3B4', NV, 1.6) + G(0, -36, 1, Ln(0, 0, 0, -52, '#8A5A35', 3) + Pa('M-34 -48 A34 30 0 0 1 34 -48z', LJ, NV, 1.6), g)) + T(60, 24, `inclinação: ${fmt(Math.round(Math.abs(g)))}°`, { fs: 13 });
    return { f: [345, 182, b], n: s.v == 0 ? 'Parado, a chuva cai reta. Agora corra.' : `A chuva não mudou, mas <b>parece vir da frente</b>. Você inclina o guarda-chuva. ${Math.abs(s.v) >= 30 ? 'Bradley fez o mesmo com o telescópio: a luz é a chuva, e quem corre é a Terra. Só que o ângulo dela é de 6 milésimos de grau.' : 'Mude o sentido da corrida: o lado troca também.'}` };
  }, true);
};
BW.inclina = function (el) {
  const L = [['Macapá', 0], ['São Paulo', -23.5], ['Porto Alegre', -30], ['Londres', 51.5]], du = (la, d) => { const c = -Math.tan(la * RAD) * Math.tan(d * RAD); return c <= -1 ? 24 : c >= 1 ? 0 : 24 / Math.PI * Math.acos(c); };
  cena(el, [{ id: 'e', r: 'inclinação', a: 0, b: 90, v: 23, u: '°' }, { id: 'm', r: 'mês', a: 0, b: 11, v: 11, fmt: v => MES[v] }], s => {
    const D = Math.asin(Math.sin(s.e * RAD) * Math.sin(DM[s.m] < 0 ? -Math.asin(Math.min(1, Math.sin(-DM[s.m] * RAD) / Math.sin(23.44 * RAD))) : Math.asin(Math.min(1, Math.sin(DM[s.m] * RAD) / Math.sin(23.44 * RAD))))) / RAD; const cx = 118, cy = 92, r = 62; // Sol à esquerda; o polo norte pende para ele quando D > 0
    let b = [40, 66, 92, 118, 144].map(y => Ln(6, y, 40, y, SL_, 2.4)).join('') + C(cx, cy, r, MR, NV, 2) + G(cx, cy, 1, N_(3).map(i => { const la = [0, 30, -30][i] * RAD; return Ln(-r * Math.cos(la), -r * Math.sin(la), r * Math.cos(la), -r * Math.sin(la), i ? '#fff' : LJ, i ? 1 : 2, i ? '4 4' : ''); }).join('') + Ln(0, -r - 14, 0, r + 14, VM, 2.6) + T(0, -r - 17, 'N', { fs: 12, c: VM }) + T(0, r + 27, 'S', { fs: 12, c: VM }), -D) + `<path d="M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r}z" fill="${NV}" opacity=".7"/>`;
    b += T(270, 24, 'horas de claridade', { fs: 11, c: CZ }) + L.map((q, i) => { const h = du(q[1], D), y = 40 + i * 36; return T(204, y + 8, q[0], { fs: 11.5, a: 'start' }) + R(204, y + 13, 96, 10, '#33416B', { r: 4 }) + R(204, y + 13, 4 * h, 10, SL_, { r: 4 }) + T(306, y + 22, dec(h, 1), { fs: 12, a: 'start' }); }).join('');
    return { f: [345, 190, b], n: s.e == 0 ? 'Eixo reto: <b>12 horas</b> de dia em toda parte, o ano todo. Adeus, estações.' : s.e >= 21 && s.e <= 25 ? `A nossa Terra em ${MES[s.m]}. O Sol está a pino perto de <b>${NS(Math.round(D))}</b>.` : s.e > 60 ? 'Quase deitada, como <b>Urano</b>: há cidades com dias de 24 horas e outras sem dia nenhum.' : 'Mais inclinação, mais diferença entre verão e inverno.' };
  });
};
BW.meiodia = function (el) {
  cena(el, [{ id: 'c', r: 'Cidade', op: CID.map(c => c[0]), v: 2 }, { id: 'm', r: 'mês', a: 0, b: 11, v: 5, fmt: v => MES[v] }], s => {
    const la = CID[s.c][1], z = m => la - DM[m], c = z(s.m), L = Math.tan(c * RAD); /* c > 0: Sol ao sul, sombra ao norte */ const x0 = 120, y0 = 132, H = 64; let b = R(2, 2, 226, 184, CE, { r: 10 }) + Ln(8, y0, 222, y0, '#3F7D2B', 4) + T(18, y0 + 18, 'N', { fs: 13, c: AZ }) + T(212, y0 + 18, 'S', { fs: 13, c: AZ });
    const xs = x0 - L * H; b += Ln(x0, y0, lim(xs, 8, 222), y0, NV, 7) + Ln(x0, y0, x0, y0 - H, '#8A5A35', 6); const q = c * RAD; b += Ln(lim(xs, 8, 222), y0, x0 + 58 * Math.sin(q), y0 - H - 58 * Math.cos(q) + 6, SL_, 1.6, '5 4') + solS(x0 + 58 * Math.sin(q), Math.max(18, y0 - H - 50 * Math.cos(q)), 9);
    b += T(288, 22, 'sombra no ano', { fs: 11, c: CZ }) + N_(12).map(i => { const l = Math.abs(Math.tan(z(i) * RAD)) * 60; return R(238 + i * 8.4, 130 - Math.min(96, l), 6.4, Math.max(1, Math.min(96, l)), i == s.m ? LJ : '#9FB6DA', { r: 1 }); }).join('') + Ln(236, 130, 340, 130, NV, 1.4) + T(242, 144, 'jan', { fs: 9, c: CZ }) + T(334, 144, 'dez', { fs: 9, c: CZ }) + T(288, 170, dec(Math.abs(L), 2) + ' m', { fs: 15, c: LJ });
    const p = Math.abs(c) < 2.5; return { f: [345, 188, b], n: `${CID[s.c][0]}, meio-dia solar de 15 de ${MES[s.m]}, vara de 1 m. ` + (p ? '<b>Quase a pino</b>: a sombra praticamente some.' : `O Sol está ao <b>${c < 0 ? 'norte' : 'sul'}</b>, e a sombra aponta para o <b>${c < 0 ? 'sul' : 'norte'}</b>.`) + (s.c == 0 || s.c == 1 ? ' Entre os trópicos, a sombra <b>troca de lado</b> durante o ano.' : '') };
  });
};
BW.satelite = function (el) {
  const A = [400, 1000, 2000, 5000, 10000, 20200, 30000, 35786, 42000, 60000]; cena(el, [{ id: 'k', r: 'altitude (km)', a: 0, b: 9, v: 0, fmt: v => fmt(A[v]) }], s => {
    const h = A[s.k], a = 6371 + h, P = 2 * Math.PI * Math.sqrt(a ** 3 / 398600) / 3600, cx = 110, cy = 94, r = 18, q = r + 8 + s.k * 6.6; const tt = s.t * .012, te = tt * 1, ts = tt * 23.934 / P, pt = (x, R0) => [cx + R0 * Math.cos(x), cy - R0 * Math.sin(x)], ts2 = s.k == 7 ? te : ts; let b = R(2, 2, 216, 184, '#0E2354', { r: 10 }) + C(cx, cy, q, 'none', '#6F86B8', 1.4) + C(cx, cy, r, MR, '#fff', 1.4) + G(cx, cy, 1, El(8, -4, 6, 8, VT) + El(-7, 5, 6, 4, VT), -te / RAD);
    const c = pt(te, r), z = pt(ts2, q); b += (s.k == 7 ? Ln(...c, ...z, '#7DF0B2', 1.6, '4 4') : '') + C(...c, 4, LJ, '#fff', 1) + G(...z, 1, R(-4, -4, 8, 8, '#E8EDF6') + R(-13, -3, 8, 6, AZ) + R(5, -3, 8, 6, AZ), -ts2 / RAD); const d = 23.934 / P;
    b += T(282, 44, 'uma volta em', { fs: 11, c: CZ }) + T(282, 70, P < 2.5 ? fmt(Math.round(P * 60)) + ' min' : dec(P, 1) + ' h', { fs: 20, c: LJ }) + T(282, 104, 'voltas por dia', { fs: 11, c: CZ }) + T(282, 128, dec(d, 1), { fs: 18 });
    return { f: [345, 188, b], n: s.k == 7 ? '<b>Parou no céu!</b> Ele gira junto com a sua cidade (ponto laranja). É a órbita dos satélites de TV e do tempo.' : s.k == 0 ? 'Altura da <b>Estação Espacial</b>. Ela cruza o seu céu em poucos minutos.' : s.k == 5 ? 'Altura dos satélites do <b>GPS</b>: duas voltas por dia.' : s.k < 7 ? 'Ele ainda <b>corre mais</b> do que o chão. Suba.' : 'Alto demais: agora ele <b>fica para trás</b> do chão. (Vista de cima do Polo Norte, fora de escala.)' };
  }, true);
};
