// C22 Clima e Previsão do Tempo: simulações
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
const mil = v => fmt(Math.round(v)), PI2 = 2 * Math.PI, rad = g => g * Math.PI / 180;
const corta = (id, w, h, b) => `<clipPath id="${id}"><rect width="${w}" height="${h}" rx="6"/></clipPath><g clip-path="url(#${id})">${b}</g>`;
const solF = (x, y, r) => N_(12).map(i => Ln(x + (r + 3) * Math.cos(i * .5236), y + (r + 3) * Math.sin(i * .5236), x + (r + 8) * Math.cos(i * .5236), y + (r + 8) * Math.sin(i * .5236), LJ, 2)).join('') + C(x, y, r, '#F2C54B', LJ, 1.6);
const nuv = (x, y, k = 1, f = '#fff') => G(x, y, k, Pa('M-22 8 a9 9 0 0 1 2 -17 a13 13 0 0 1 24 -4 a10 10 0 0 1 16 11 a7 7 0 0 1 -2 10z', f, NV, 1.4));
const chuv = (x, y, w, h, n, t) => N_(n).map(i => { const X = x + (i * 37 % 100) / 100 * w, Y = y + ((i * 53 + t * 3) % 100) / 100 * h; return Ln(X, Y, X - 2, Y + 7, AZ, 1.6); }).join('');
const arv = (x, y, k = 1, c = '#4E9A3B') => G(x, y, k, R(-2.5, -14, 5, 14, '#8A5A2B') + C(0, -23, 12, c, NV, 1.2));
const set = (x1, y1, x2, y2, c = NV, w = 2) => { const a = Math.atan2(y2 - y1, x2 - x1), p = q => `${(x2 - 7 * Math.cos(a + q)).toFixed(1)} ${(y2 - 7 * Math.sin(a + q)).toFixed(1)}`; return Pa(`M${x1} ${y1} L${x2} ${y2} M${p(.5)} L${x2} ${y2} L${p(-.5)}`, 'none', c, w); };
BW.latitude = function (el) {
  cena(el, [{ id: 'l', r: 'latitude (graus)', a: 0, b: 90, v: 0 }, { id: 'c', r: 'Chão', op: ['mata', 'areia', 'gelo'] }], s => {
    const S = Math.max(.02, Math.cos(rad(s.l))), I = 175 + 245 * Math.pow(S, 1.6), al = [.15, .35, .7][s.c], a = rad(s.l), cx = 170, cy = 84, r = 58, X = cx - r * Math.cos(a), Y = cy - r * Math.sin(a), h = 13; let b = R(0, 0, 230, 160, '#EAF3FD', { r: 6 }) + C(cx, cy, r, '#7DB3EC', NV, 1.6) + Ln(cx - r, cy, cx + r, cy, '#fff', 1.2, '4 3') + `<path d="M0 ${Y - h / 2} H${X + 4} V${Y + h / 2} H0z" fill="#FBDF93" stroke="${LJ}"/>` + set(8, Y, 40, Y, LJ);
    const da = Math.min(.55, .11 / S), a1 = a - da, a2 = Math.min(a + da, Math.PI / 2 + .2); b += Pa(`M${cx - r * Math.cos(a1)} ${cy - r * Math.sin(a1)} A${r} ${r} 0 0 1 ${cx - r * Math.cos(a2)} ${cy - r * Math.sin(a2)}`, 'none', VM, 6) + T(cx, cy + 20, 'Equador', { fs: 11, c: '#fff' });
    b += lado(36, 'chega, por m²', mil(I) + ' W', LJ, 17) + lado(92, 'o chão guarda', mil(I * (1 - al)) + ' W', VM, 17);
    return { f: [345, 160, corta('cla', 345, 160, b)], n: (s.l < 25 ? 'Luz <b>de frente</b>: chão quente o ano todo.' : s.l < 60 ? 'Luz inclinada: as estações pesam.' : 'Luz <b>de raspão</b>: pouca energia.') + (s.c == 2 ? ' E o gelo devolve quase tudo.' : '') + ' (Médias do ano, aproximadas.)' };
  });
};
BW.cinza = function (el) {
  cena(el, [{ id: 'f', r: 'força da erupção', a: 0, b: 8, v: 7 }, { id: 'm', r: 'meses depois', a: 0, b: 48, v: 12, p: 3 }], s => {
    const q = lim((s.f - 4) / 3, 0, 1.4), k = q * (s.m < 6 ? s.m / 6 : Math.exp(-(s.m - 6) / 16)), dt = -.6 * k; let b = R(0, 0, 230, 160, mescla('#BFE0FA', '#B9A998', k * .8), { r: 6 }) + solF(40, 34, 14) + (s.m < 4 && s.f ? C(180, 52 - s.f, 8 + s.f * 2, '#8C8178') + C(168, 64 - s.f, 6 + s.f * 1.4, '#9D9187') : '') + `<rect x="0" y="58" width="230" height="13" fill="#7A6E64" opacity="${(k * .75).toFixed(2)}"/>` + Pa('M130 134 L168 78 H192 L230 134z', '#8C6B4F', NV, 1.6) + (s.f ? Pa('M168 78 q12 10 24 0', VM, VM, 2) : '') + R(0, 134, 230, 26, k > .5 ? '#B9BF93' : '#8CCB5E', { r: 0 });
    b += N_(6).map(i => Pa(`M${14 + i * 18} 134 v${-(18 - 13 * lim(k, 0, 1))} m0 4 l-4 -4 m4 4 l4 -4`, 'none', k > .6 ? '#8A6A2F' : '#C98A12', 2.4)).join('') + lado(36, 'mundo', (dt < -.04 ? '−' + dec(-dt, 1) : '0') + ' °C', AZ, 19) + lado(92, 'trigo', k > .6 ? 'perdido' : k > .3 ? 'fraco' : 'bom', k > .6 ? VM : VD, 17);
    return { f: [345, 160, corta('cci', 345, 160, b)], n: s.f < 5 ? 'Erupção pequena: a cinza cai em dias, e o clima nem nota.' : k > .6 ? 'O véu dá a volta ao mundo. Foi assim em <b>1816</b>.' : s.m > 30 ? 'O pó desce aos poucos, e o Sol volta. (Modelo simples.)' : 'O pó alto leva meses para se espalhar.' };
  });
};
BW.celulas = function (el) {
  cena(el, [{ id: 'l', r: 'latitude sul (graus)', a: 0, b: 90, v: 0, p: 5 }], s => {
    const Z = [[12, 'sobe', 'muita chuva', 'floresta', '#3F8F3A'], [20, 'muda', 'verão chuvoso', 'savana', '#B9BF62'], [35, 'desce', 'pouca chuva', 'deserto ou campo', '#EBCB7A'], [48, 'muda', 'chuva no ano', 'campo e mata', '#8CCB5E'], [66, 'sobe', 'chuva e vento', 'mata fria', '#5E9A6E'], [91, 'desce', 'quase nada', 'gelo', '#EDF3FA']], z = Z.find(a => s.l <= a[0]), X = l => 12 + l * 2.28, x = X(s.l); let p = 0, b = R(0, 0, 230, 160, '#EAF3FD', { r: 6 }) + Z.map(a => { const w = Math.min(90, a[0]) - p, o = R(X(p), 122, w * 2.28, 14, a[4]); p = Math.min(90, a[0]); return o; }).join('');
    const roda = (a, c, h, d) => { const A = X(a) + 5, B = X(c) - 5; return R(A, 122 - h, B - A, h - 8, 'none', { s: d > 0 ? LJ : AZ, w: 2, r: 12 }) + (d > 0 ? set(A, 104, A, 122 - h + 16, LJ) + set(B, 122 - h + 16, B, 104, AZ) : set(B, 104, B, 122 - h + 16, LJ) + set(A, 122 - h + 16, A, 104, AZ)); };
    b += roda(0, 30, 92, 1) + roda(30, 60, 72, -1) + roda(60, 90, 54, 1) + [0, 30, 60, 90].map(v => T(X(v), 150, v + '°', { fs: 10.5 })).join('') + pess(lim(x, 14, 214), 122, VM, .8) + lado(30, 'o ar', z[1], z[1] == 'sobe' ? LJ : z[1] == 'desce' ? AZ : NV, 17) + lado(80, z[2], z[3], NV, z[3].length > 12 ? 12 : 16);
    return { f: [345, 160, b], n: z[1] == 'sobe' ? 'O ar <b>sobe</b>, esfria e solta a água.' : z[1] == 'desce' ? 'O ar <b>desce</b> seco. Mas o mar e as serras podem mudar isso: o Sul do Brasil é úmido.' : 'Zona de passagem: a roda anda para cá e para lá com as estações.' };
  });
};
BW.balao = function (el) {
  cena(el, [{ id: 'a', r: 'altura (km)', a: 0, b: 14, v: 9 }, { id: 'h', r: 'horas', a: 0, b: 96, v: 40, p: 4 }], s => {
    const v = [10, 18, 30, 45, 60, 80, 100, 125, 150, 165, 170, 160, 130, 95, 70][lim(Math.round(s.a), 0, 14)], d = v * s.h, k = lim(d / 8000, 0, 1), x = 34 + 162 * k, y = 118 - s.a * 7; let b = R(0, 0, 230, 160, '#CFE6FA', { r: 6 }) + `<rect x="0" y="44" width="230" height="18" fill="#fff" opacity=".6"/>` + [0, 1, 2].map(i => set(30 + i * 64, 53, 62 + i * 64, 53, '#8FA9DC', 1.6)).join('') + R(0, 126, 230, 34, '#4D8FD9', { r: 0 }) + Pa('M0 126 q22 -10 32 0 v14 h-32z', '#8CCB5E', NV, 1.2) + Pa('M230 126 q-20 -12 -32 0 v14 h32z', '#8CCB5E', NV, 1.2) + T(18, 154, 'Japão', { fs: 10, c: '#fff' }) + T(202, 154, 'América', { fs: 10, c: '#fff' });
    b += Ln(x - 6, y + 6, x, y + 18, NV, 1) + Ln(x + 6, y + 6, x, y + 18, NV, 1) + C(x, y, 9, '#fff', NV, 1.4) + R(x - 3, y + 17, 6, 5, '#C98F5A', { s: NV, w: 1 }) + lado(36, 'vento lá', v + ' km/h', NV, 17) + lado(92, 'andou', mil(Math.min(d, 8000)) + ' km', k == 1 ? VM : LJ, 16);
    return { f: [345, 160, b], n: k == 1 ? 'Cruzou o <b>Pacífico</b> sem motor, só de carona.' : s.a < 5 ? 'Aqui embaixo, o vento é fraco. Ele cairia no mar.' : s.a > 12 ? 'Alto demais: passou do jato.' : 'Está no <b>jato</b>. Dê mais horas. (Velocidades de exemplo, no inverno.)' };
  });
};
BW.correio = function (el) {
  cena(el, [{ id: 'c', r: 'corrente (km/h)', a: 0, b: 8, v: 5 }, { id: 'r', r: 'Rota', op: ['reta, na corrente', 'por fora, mais longa'] }, { id: 'd', r: 'dias de viagem', a: 0, b: 60, v: 20 }], s => {
    const L = s.r ? 6300 : 5500, ve = 9, den = s.r ? 0 : s.c * .75, v = ve - den, T_ = L / v / 24, k = lim(s.d / T_, 0, 1), P = s.r ? u => [206 - 176 * u, 62 + 66 * Math.sin(Math.PI * u)] : u => [206 - 176 * u, 62 + 14 * Math.sin(Math.PI * u)], [x, y] = P(k), linha = f => 'M' + N_(21).map(i => f(i / 20).map(q => q.toFixed(1)).join(' ')).join(' L'); let b = R(0, 0, 230, 160, '#A9D0F2', { r: 6 }) + Pa('M0 24 h22 q10 30 -2 60 q-10 26 -20 34z', '#CFE3B4', NV, 1.3) + Pa('M230 30 h-18 q-10 20 0 44 l18 30z', '#E9DDB2', NV, 1.3) + `<path d="${linha(u => [206 - 176 * u, 62 + 14 * Math.sin(Math.PI * u)])}" fill="none" stroke="#E4572E" stroke-width="${4 + s.c * 2.2}" opacity=".45" stroke-linecap="round"/>` + set(80, 74, 112, 76, VM, 2) + `<path d="${linha(P)}" fill="none" stroke="${NV}" stroke-width="1.4" stroke-dasharray="4 4"/>`;
    b += G(x, y, 1, Pa('M-10 0 h20 l-4 7 h-12z', '#8A5A2B', NV, 1.2) + Pa('M0 0 V-16 L-9 -3z', '#fff', NV, 1.2)) + lado(36, 'viagem inteira', mil(T_) + ' dias', T_ > 35 ? VM : VD, 17) + lado(92, 'falta', k == 1 ? 'chegou!' : mil((1 - k) * L) + ' km', NV, 15);
    return { f: [345, 160, corta('cco', 345, 160, b)], n: s.r ? 'O caminho é mais comprido e <b>chega antes</b> quando a corrente é forte. Era o conselho de Folger.' : s.c > 2 ? 'Contra o rio do mar, o navio anda, e a água o <b>leva de volta</b>.' : 'Com corrente fraca, a reta ganha.' + ' (Valores de exemplo.)' };
  });
};
BW.costa = function (el) {
  cena(el, [{ id: 't', r: 'água do mar (°C)', a: 12, b: 28, v: 14 }, { id: 'v', r: 'Vento', op: ['do mar', 'da terra'] }], s => {
    const u = lim((s.t - 13) / 13, 0, 1), k = s.v ? u * .15 : u, mm = 5 + 1500 * k * k, verde = k > .5; let b = R(0, 0, 230, 160, '#DCEBFB', { r: 6 }) + R(0, 112, 110, 48, mescla('#2F6FDE', '#E4572E', u), { r: 0 }) + Pa('M110 160 V112 q30 -8 60 -14 q30 -12 60 -34 v96z', mescla('#EBCB7A', '#7DB35E', k * 1.4), NV, 1.4) + (s.v ? set(200, 40, 140, 40, AZ) : set(30, 84, 92, 84, AZ));
    b += (k > .25 ? nuv(170, 34, .8 + k * .5, k > .6 ? '#C9D3E4' : '#fff') : '') + (k > .45 ? chuv(146, 48, 50, 40, Math.round(k * 22), s.t * 7) : '') + (!s.v && u < .3 ? `<rect x="60" y="96" width="70" height="14" rx="7" fill="#fff" opacity=".85"/>` + T(95, 107, 'neblina', { fs: 10 }) : '') + (verde ? arv(140, 106, .8) + arv(166, 100, .9) + arv(196, 88, .8) : Pa('M150 102 v-16 m0 8 h-6 v-6 m6 10 h6 v-7', 'none', '#4E9A3B', 4)) + lado(36, 'chuva no ano', mil(mm) + ' mm', verde ? VD : LJ, 16) + lado(92, 'vira', mm > 900 ? 'mata' : mm > 300 ? 'campo seco' : 'deserto', verde ? VD : VM, 16);
    return { f: [345, 160, corta('ccs', 345, 160, b)], n: s.v ? 'Vento da terra não traz a água do mar.' : u < .3 ? 'Mar frio: pouco vapor, só neblina rasteira. É o <b>Atacama</b>.' : verde ? 'Mar quente: muito vapor, muita <b>chuva</b>. É o litoral do Rio.' : 'No meio do caminho. (Modelo simples.)' };
  });
};
BW.relevo = function (el) {
  cena(el, [{ id: 'h', r: 'altura da serra (m)', a: 0, b: 3000, v: 1000, p: 100 }, { id: 'u', r: 'umidade do vento (%)', a: 30, b: 95, v: 80, p: 5 }], s => {
    const base = (100 - s.u) * 23, sobe = Math.max(0, s.h - base), ch = sobe * 1.1, t0 = 28, topo = t0 - Math.min(s.h, base) * .0098 - sobe * .006, t2 = topo + s.h * .0098, H = s.h / 3000 * 84, yb = 124; let b = R(0, 0, 230, 160, '#DCEBFB', { r: 6 }) + Pa(`M40 ${yb} L112 ${yb - H} L190 ${yb} z`, '#C9A46A', NV, 1.6) + (ch > 60 ? Pa(`M40 ${yb} L112 ${yb - H} L104 ${yb - H * .4} L76 ${yb}z`, '#6FB04E', 'none', 0) : '') + R(0, yb, 230, 36, '#D9C08A', { r: 0 }) + R(0, yb, 40, 36, '#4D8FD9', { r: 0 }) + set(8, 100, 36, 100, AZ) + set(140, Math.max(14, yb - H - 6), 184, Math.max(60, yb - H * .6), LJ);
    b += (ch > 60 ? nuv(84, Math.max(20, yb - H - 6), .9, '#C9D3E4') + chuv(64, Math.max(30, yb - H + 6), 36, 34, Math.round(lim(ch / 120, 3, 18)), s.h / 10) : '') + T(66, 148, dec(t0, 0) + ' °C', { fs: 12 }) + T(198, 148, dec(t2, 0) + ' °C', { fs: 12, c: VM }) + lado(36, 'chuva da serra', ch > 60 ? (ch > 1200 ? 'muita' : 'alguma') : 'nenhuma', ch > 60 ? AZ : LJ, 16) + lado(92, 'do outro lado', t2 - t0 > 1 ? '+' + dec(t2 - t0, 0) + ' °C' : 'igual', VM, 17);
    return { f: [345, 160, b], n: ch > 60 ? 'O ar subiu, esfriou e largou a água. Desce <b>seco e mais quente</b>: a sombra de chuva.' : 'A serra é baixa ou o ar é seco demais: passa sem chover. (Modelo simples.)' };
  });
};
BW.redes = function (el) {
  cena(el, [{ id: 'n', r: 'redes', a: 0, b: 100, v: 40, p: 2 }, { id: 'k', r: 'Neblina', op: ['fraca', 'comum', 'forte'], v: 1 }, { id: 'p', r: 'moradores', a: 100, b: 900, v: 300, p: 50 }], s => {
    const l = s.n * 40 * [1.5, 4, 7][s.k], c = l / s.p; let b = R(0, 0, 230, 160, '#DCEBFB', { r: 6 }) + Pa('M0 160 V120 L60 84 L176 84 L230 150 V160z', '#D9B27A', NV, 1.4) + N_(Math.ceil(s.n / 10)).map(i => { const x = 62 + i * 11.5; return Ln(x, 84, x, 60, NV, 1.6) + R(x, 60, 9, 15, 'rgba(36,87,214,.25)', { s: AZ, w: 1 }); }).join('') + N_(5).map(i => `<ellipse cx="${(i * 52 + s.t * .5) % 270 - 20}" cy="${66 + (i % 3) * 8}" rx="30" ry="9" fill="#fff" opacity="${[.35, .6, .9][s.k]}"/>`).join('') + Pa('M172 84 L206 130', 'none', AZ, 3) + casinha(212, 152, .8) + casinha(188, 156, .7);
    b += lado(36, 'por dia', mil(l) + ' L', AZ, 17) + lado(92, 'cada um', dec(c, 0) + ' L', c < 20 ? VM : c < 50 ? LJ : VD, 20);
    return { f: [345, 160, corta('crd', 345, 160, b)], n: c < 20 ? 'Só para beber e cozinhar. O <b>caminhão</b> continua.' : c < 50 ? 'Dá para viver com economia.' : 'Sobra até para a <b>horta</b>. Quem vai consertar as redes?' };
  }, true);
};
BW.gangorra = function (el) {
  cena(el, [{ id: 'v', r: 'força dos alísios', a: 0, b: 10, v: 6 }], s => {
    const u = (s.v - 6) / 5, e = s.v < 4 ? 'El Niño' : s.v > 8 ? 'La Niña' : 'neutro', X = 146 - lim((s.v - 1) / 8, 0, 1) * 124, dt = s.v < 6 ? (6 - s.v) * .5 : (6 - s.v) * .45; let b = R(0, 0, 230, 160, '#EAF3FD', { r: 6 }) + R(16, 84, 198, 60, '#4D8FD9', { r: 0 }) + Pa(`M16 84 H214 V${84 + 6 + (6 - s.v) * 1 + 14 * lim((6 - s.v) / 6, 0, 1)} L16 ${108 + s.v * 2}z`, '#F2A07B', 'none', 0) + R(X, 84, 62, 10, '#E4572E', { r: 5 }) + R(0, 74, 16, 86, '#CFE3B4', { s: NV, w: 1.2 }) + R(214, 74, 16, 86, '#CFE3B4', { s: NV, w: 1.2 });
    b += nuv(X + 31, 30, 1.05, '#C9D3E4') + chuv(X + 12, 42, 40, 32, 12, s.v * 9) + (s.v > 0 ? set(176, 74, 176 - s.v * 9, 74, AZ, 1 + s.v * .25) : '') + T(4, 156, 'Austrália', { fs: 10.5, a: 'start' }) + T(226, 156, 'Peru', { fs: 10.5, a: 'end' }) + lado(36, 'agora é', e, e == 'El Niño' ? VM : e == 'La Niña' ? AZ : VD, 17) + lado(92, 'água no Peru', sin(Math.round(dt * 10) / 10) + ' °C', dt > 0 ? VM : AZ, 17);
    return { f: [345, 160, b], n: e == 'El Niño' ? 'Vento fraco: a água quente e a chuva vão para <b>leste</b>. No Brasil, chuva no Sul e seca no Norte.' : e == 'La Niña' ? 'Vento forte: água fria sobe no Peru. No Brasil, costuma <b>secar o Sul</b>.' : 'Ano comum: chuva perto da Austrália, costa seca no Peru. (Modelo simples.)' };
  });
};
BW.plantao = function (el) {
  const P = [1012, 1011, 1009, 1006, 1003, 999, 996, 994, 993, 995, 998, 1002, 1006];
  cena(el, [{ id: 'h', r: 'horas de plantão', a: 0, b: 48, v: 12, p: 4 }], s => {
    const i = lim(Math.round(s.h / 4), 0, 12), p = P[i], d = i ? p - P[i - 1] : 0, a = rad(135 + (p - 985) / 35 * 270), cx = 60, cy = 62; let b = R(0, 0, 230, 160, p < 1000 ? '#8E9BB5' : '#CFE6FA', { r: 6 }) + C(cx, cy, 46, '#fff', NV, 2.4) + N_(8).map(k => { const q = rad(135 + k * 270 / 7); return Ln(cx + 38 * Math.cos(q), cy + 38 * Math.sin(q), cx + 44 * Math.cos(q), cy + 44 * Math.sin(q), NV, 1.6); }).join('') + T(cx - 14, cy + 18, 'chuva', { fs: 8.5, c: AZ }) + T(cx + 16, cy + 18, 'firme', { fs: 8.5, c: LJ }) + Ln(cx, cy, cx + 34 * Math.cos(a), cy + 34 * Math.sin(a), VM, 3) + C(cx, cy, 4, NV);
    b += (p < 1002 ? nuv(168, 34, 1.4, '#5B6B8C') + chuv(142, 50, 60, 50, 20, s.h * 5) : solF(170, 40, 14)) + Pa('M12 148 ' + P.slice(0, i + 1).map((v, k) => `${k ? 'L' : 'M'}${12 + k * 17} ${152 - (v - 990) * 1.1}`).join(' '), 'none', NV, 2) + C(12 + i * 17, 152 - (p - 990) * 1.1, 4, VM) + lado(36, 'pressão', mil(p) + ' hPa', NV, 15) + lado(92, 'está', d < 0 ? 'caindo' : d > 0 ? 'subindo' : 'parada', d < 0 ? VM : VD, 18);
    return { f: [345, 160, b], n: i < 2 ? 'Tudo calmo. Continue lendo.' : d <= -3 ? 'Queda <b>rápida</b>: tempestade a caminho. Telefone já!' : p < 996 && d < 0 ? 'Fundo do poço: o temporal está em cima.' : d > 0 ? 'Subindo: o tempo vai <b>abrir</b>. A frota pode sair amanhã.' : 'Caindo devagar: fique de olho. (Leituras de exemplo.)' };
  });
};
BW.beaufort = function (el) {
  const B = [['calmaria', 0, 'A fumaça sobe reta.'], ['aragem', 3, 'A fumaça entorta.'], ['brisa leve', 9, 'Você sente no rosto.'], ['brisa fraca', 16, 'As folhas não param.'], ['brisa moderada', 24, 'Papel voa, galho fino mexe.'], ['brisa forte', 34, 'Arvorezinhas balançam.'], ['vento fresco', 44, 'O guarda-chuva dá trabalho.'], ['vento forte', 56, 'É difícil andar contra ele.'], ['ventania', 68, 'Quebra galhos finos.'], ['ventania forte', 82, 'Telhas voam.'], ['tempestade', 96, 'Arranca árvores.'], ['temp. violenta', 110, 'Estragos por toda parte.'], ['furacão', 120, 'Destruição. Abrigue-se.']];
  cena(el, [{ id: 'f', r: 'força do vento', a: 0, b: 12, v: 3 }], s => {
    const f = lim(Math.round(s.f), 0, 12), q = f * 3.1 + Math.sin(s.t / (14 - f)) * f * .8, cai = f >= 10 ? 28 : 0; let b = R(0, 0, 230, 160, mescla('#CFE6FA', '#7F8BA3', f / 12), { r: 6 }) + R(0, 130, 230, 30, '#8CCB5E', { r: 0 }) + G(70, 132, 1, Pa(`M0 0 Q${q * .3} -30 ${q} -56`, 'none', '#8A5A2B', 7) + El(q + f, -68, 26 + f, 22 - f * .7, '#4E9A3B', NV, 1.4), cai) + casinha(176, 130, 1.6) + (f > 8 ? N_(3).map(i => R(150 - ((s.t * 3 + i * 40) % 60) + 60, 70 + i * 9, 9, 4, LJ, { s: NV, w: .8 })).join('') : '');
    b += Pa(`M176 90 q${f * 2} ${-14 + f} ${8 + f * 4} ${-18 + f * 1.3}`, 'none', '#6B7A99', 3) + N_(Math.min(7, f)).map(i => { const x = (s.t * (1 + f * .6) + i * 43) % 260 - 30; return Ln(x, 18 + i * 14, x + 10 + f * 2, 18 + i * 14, '#fff', 1.8); }).join('') + lado(36, 'uns', B[f][1] + ' km/h', f > 8 ? VM : NV, 18) + lado(92, 'nome', B[f][0], LJ, 13);
    return { f: [345, 160, corta('cbf', 345, 160, b)], n: `Força <b>${f}</b>. ${B[f][2]}` };
  }, true);
};
BW.covas = function (el) {
  cena(el, [{ id: 'c', r: 'chuva do ano (mm)', a: 100, b: 800, v: 400, p: 50 }, { id: 'v', r: 'Covas', op: ['nenhuma', 'rasas', 'maiores'] }, { id: 'e', r: 'Esterco', op: ['não', 'sim'] }], s => {
    const inf = [.2, .5, .75][s.v], ag = s.c * inf, kg = Math.max(0, ag - 70) * 2.2 * (s.e ? (s.v ? 1.9 : 1.2) : 1), g = Math.min(1, kg / 1100); let b = R(0, 0, 230, 160, '#DCEBFB', { r: 6 }) + nuv(60, 22, 1) + nuv(160, 20, 1) + chuv(20, 34, 190, 44, Math.round(s.c / 28), s.c) + R(0, 100, 230, 60, '#C98F5A', { r: 0 }) + `<rect x="0" y="100" width="230" height="${(ag / 600 * 46).toFixed(1)}" fill="#2457D6" opacity=".35"/>`;
    b += N_(6).map(i => { const x = 24 + i * 37, d = [0, 8, 14][s.v]; return (d ? Pa(`M${x - d} 100 q2 ${d} ${d} ${d} t${d} ${-d}z`, s.e ? '#5B3A1E' : '#DCEBFB', NV, 1.2) : '') + (g > .05 ? Pa(`M${x} ${100 + d * .6} v${-(10 + 40 * g)} m0 ${12 * g + 6} q-9 -2 -10 -9 q9 0 10 9 m0 -4 q9 -2 10 -9 q-9 0 -10 9`, 'none', '#3F8F3A', 2.4) + (g > .3 ? El(x, 100 + d * .6 - 14 - 40 * g, 4, 7, '#C98A12', NV, 1) : '') : ''); }).join('') + (s.v == 0 ? set(150, 94, 210, 94, AZ) : '') + lado(36, 'entrou no chão', Math.round(inf * 100) + '%', AZ, 18) + lado(92, 'sorgo', kg < 1 ? 'nada' : mil(kg / 10) * 10 + ' kg', kg > 500 ? VD : VM, 17);
    return { f: [345, 160, corta('ccv', 345, 160, b)], n: s.v == 0 ? 'Chão duro: a água <b>foge</b>, mesmo quando chove.' : s.e ? 'A cova guarda a água, e o cupim afofa o fundo. É o <b>zaï</b> de Yacouba.' : 'A água entrou. Falta alimento para a planta: ponha esterco. (Por hectare; valores de exemplo.)' };
  });
};
BW.bairro = function (el) {
  cena(el, [{ id: 'a', r: 'ruas com árvores (%)', a: 0, b: 60, v: 5, p: 5 }, { id: 't', r: 'Telhados', op: ['escuros', 'brancos', 'verdes'] }, { id: 'c', r: 'Chão', op: ['asfalto', 'que infiltra'] }], s => {
    const t = 38 - s.a * .07 - [0, 1, 1.4][s.t] - (s.c ? .8 : 0), en = 90 - s.a * .5 - (s.c ? 35 : 0) - (s.t == 2 ? 12 : 0), n = Math.round(s.a / 10); let b = R(0, 0, 230, 160, mescla('#CFE6FA', '#F7C9A0', (t - 32) / 6), { r: 6 }) + solF(204, 24, 11) + R(0, 126, 230, 34, s.c ? '#A9C98F' : '#5B6373', { r: 0 }) + [22, 78, 134, 190].map((x, i) => R(x - 17, 126 - [58, 40, 66, 48][i], 34, [58, 40, 66, 48][i], '#F4F1EA', { s: NV, w: 1.3 }) + R(x - 19, 120 - [58, 40, 66, 48][i], 38, 7, ['#4A4F5C', '#fff', '#6FB04E'][s.t], { s: NV, w: 1.2 })).join('') + N_(n).map(i => arv(50 + (i % 4) * 56 - (i > 3 ? 14 : 0), 134 + (i > 3 ? 12 : 0), .8)).join('');
    b += lado(36, 'na rua', dec(t, 1) + ' °C', t > 36 ? VM : VD, 18) + lado(92, 'chuva que corre', Math.max(5, Math.round(en)) + '%', en > 70 ? VM : AZ, 18);
    return { f: [345, 160, corta('cba', 345, 160, b)], n: t > 37 ? 'Asfalto e telhado escuro: uma <b>ilha de calor</b>, e a água sem ter onde entrar.' : t > 34.5 ? 'Melhorou. Junte as três coisas.' : 'Vários graus a menos e bem menos <b>enchente</b>. (Valores de exemplo.)' };
  });
};
BW.conjunto = function (el) {
  cena(el, [{ id: 'd', r: 'dias para a frente', a: 1, b: 14, v: 3 }, { id: 'm', r: 'Medidas no mar', op: ['poucas', 'muitas'], v: 1 }], s => {
    const g = s.m ? .3 : .42, amp = s.m ? .5 : 1.3, f = (k, d) => 24 + 3 * Math.sin(d * .9) + amp * (Math.exp(g * d) - 1) * .32 * Math.sin(k * 2.4 + d * .25 + 1), D = N_(9).map(k => f(k, s.d)), sp = Math.min(20, Math.max(...D) - Math.min(...D)), X = d => 14 + d * 15, Y = t => lim(80 - (t - 24) * 6, 6, 134); let b = R(0, 0, 230, 160, '#F7F9FD', { r: 6 }) + Ln(14, 138, 226, 138, NV, 1.4) + [1, 5, 10, 14].map(d => T(X(d), 152, d, { fs: 10.5 })).join('') + N_(9).map(k => Pa('M' + N_(s.d * 4 + 1).map(i => `${X(i / 4).toFixed(1)} ${Y(f(k, i / 4)).toFixed(1)}`).join(' L'), 'none', ['#2457D6', '#8FA9DC', '#F7821F', '#15803D', '#7A4BB5', '#D7263D', '#6B7A99', '#C98A12', '#0E2354'][k], 1.5)).join('');
    b += T(20, 18, 'temperatura', { fs: 10.5, a: 'start', c: CZ }) + lado(36, 'discordam em', dec(sp, 1) + ' °C', sp > 6 ? VM : sp > 2.5 ? LJ : VD, 17) + lado(92, 'confiança', sp > 6 ? 'baixa' : sp > 2.5 ? 'média' : 'alta', sp > 6 ? VM : sp > 2.5 ? LJ : VD, 18);
    return { f: [345, 160, b], n: sp <= 2.5 ? 'Todas <b>concordam</b>: pode marcar o passeio.' : sp <= 6 ? 'Começam a se separar: dê uma chance, não uma certeza.' : 'Cada uma diz uma coisa. O honesto é dizer <b>não sei</b>.' + (s.m ? '' : ' Com poucas medidas, isso chega cedo, como em 1987.') };
  });
};
BW.decide = function (el) {
  cena(el, [{ id: 'p', r: 'chance de chuva (%)', a: 0, b: 100, v: 30, p: 5 }, { id: 'e', r: 'estrago se molhar', a: 1, b: 10, v: 3 }, { id: 'c', r: 'chatice de levar', a: 1, b: 5, v: 1 }], s => {
    const m = s.p / 100 * s.e, lev = m > s.c, ig = Math.abs(m - s.c) < .001; let b = R(0, 0, 230, 160, '#F7F9FD', { r: 6 }) + barra(14, 34, 200, m / 10, VM, 'estrago médio, sem levar: ' + dec(m, 1)) + barra(14, 78, 200, s.c / 10, AZ, 'chatice certa, levando: ' + s.c) + (lev ? G(116, 132, 1, Pa('M-26 0 q26 -30 52 0z', LJ, NV, 1.5) + Pa('M0 -1 v18 q0 6 6 4', 'none', NV, 2)) : pess(116, 154, '#2457D6', 1.2));
    b += lado(44, 'melhor', ig ? 'tanto faz' : lev ? 'levar' : 'deixar', lev ? LJ : VD, 18) + lado(100, 'vale a partir de', s.c / s.e > 1 ? 'nunca' : Math.ceil(s.c / s.e * 100) + '%', NV, 16);
    return { f: [345, 160, b], n: s.e > 7 && lev ? 'Estrago grande: até uma chance <b>pequena</b> manda se prevenir. Por isso há alertas.' : lev ? 'O estrago médio passa da chatice: <b>leve</b>.' : 'Pouco risco, pouca perda: pode deixar em casa. E se fosse uma encosta?' };
  });
};
