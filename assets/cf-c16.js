// C16 · Fontes de Energia e Usinas: simulações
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
const MAR = '#8FC1EA', TER = '#D9B77E', CEU = '#EAF3FD', FOG = '#F2622E';
const rad = Math.PI / 180;
const TB = (x, y, r, a = 0) => C(x, y, r, '#D9DEE8', NV, 1.6) + N_(6).map(i => { const t = a + i * Math.PI / 3; return Ln(x, y, x + Math.cos(t) * r, y + Math.sin(t) * r, NV, 1.5); }).join('') + C(x, y, 2.6, NV);
const SOL = (x, y, r = 11, f = '#F2C54B') => C(x, y, r, f, NV, 1.4) + N_(8).map(i => { const t = i * Math.PI / 4; return Ln(x + Math.cos(t) * (r + 3), y + Math.sin(t) * (r + 3), x + Math.cos(t) * (r + 7), y + Math.sin(t) * (r + 7), '#E0A81E', 1.8); }).join('');
const FG = (x, y, k = 1) => G(x, y, k, Pa('M-9 0 q-8 -14 2 -27 q3 10 8 3 q10 12 3 24z', '#F7A13A', LJ, 1.3) + Pa('M-4 0 q-3 -7 2 -12 q6 5 3 12z', '#FBE08A', 'none', 0));
const HE = (x, y, h, r, a = 0) => Pa(`M${x - 2.4} ${y} L${x - 1.2} ${y - h} H${x + 1.2} L${x + 2.4} ${y}z`, '#fff', NV, 1.3) + N_(3).map(i => G(x, y - h, 1, Pa(`M0 0 q4 ${-r * .3} 0 ${-r} q-3 ${r * .5} 0 ${r}z`, '#fff', NV, 1.1), a + i * 120)).join('') + C(x, y - h, 2.6, LJ, NV, 1);
const TO = (x, y, k = 1) => G(x, y, k, Pa('M-9 0 L-3 -44 H3 L9 0 M-7 -14 H7 M-5 -28 H5 M-7 -14 L5 -28 M7 -14 L-5 -28 M-13 -38 H13', 'none', NV, 1.5));
const lado = (y, r, v, c = NV, fs = 17) => T(276, y, r, { fs: 11.5, c: CZ }) + T(276, y + 20, v, { fs, c });
BW.cadeia = function (el) {
  const U = [['banho elétrico', ['água quente', 'eletricidade no fio', 'turbina girando', 'água caindo', 'chuva e rio', 'SOL'], 'Hidrelétrica: foi o Sol que <b>subiu</b> a água.'], ['ônibus a diesel', ['roda girando', 'explosão no motor', 'diesel', 'petróleo', 'algas de milhões de anos', 'SOL'], 'Petróleo é sol <b>antigo</b>, que não volta.'], ['corrida a pé', ['perna em movimento', 'músculo', 'arroz e feijão', 'planta', 'fotossíntese', 'SOL'], 'Você também anda a <b>sol</b>.'], ['luz de Angra', ['lâmpada acesa', 'eletricidade no fio', 'turbina girando', 'vapor', 'núcleo que se parte', 'URÂNIO'], 'Esta <b>não</b> vem do Sol: o urânio é mais velho que a Terra.']];
  cena(el, [{ id: 'u', r: 'Uso', op: U.map(u => u[0]) }, { id: 'p', r: 'passos para trás', a: 0, b: 5, v: 0 }], s => {
    const u = U[s.u]; let b = R(0, 0, 345, 150, CEU); u[1].forEach((t, i) => { const c = i % 2, x = c ? 178 : 8, y = 8 + (i >> 1) * 47, on = i <= s.p, F = i == 5; b += R(x, y, 158, 34, on ? (F ? '#F9E08B' : '#fff') : '#DCE3EF', { r: 8, s: on ? (F ? LJ : NV) : '#C3CCDD', w: on ? 1.8 : 1 }) + T(x + 79, y + 22, on ? t : '?', { fs: 12.5, c: on ? NV : CZ }); });
    return { f: [345, 150, b], n: s.p < 5 ? (s.p ? 'De onde veio isso? Dê <b>mais um passo</b>.' : 'Este é o fim do caminho. Ande para trás.') : u[2] };
  });
};
BW.termica = function (el) {
  const Q = [['carvão', 950, 40], ['diesel', 750, 38], ['gás simples', 550, 36], ['gás, 2 ciclos', 370, 55], ['bagaço', 0, 28]];
  cena(el, [{ id: 'q', r: 'Combustível', op: Q.map(q => q[0]) }, { id: 'p', r: 'potência (MW)', a: 0, b: 500, v: 200, st: 50 }], s => {
    const q = Q[s.q], a = s.t / 60 * s.p / 90, k = s.p / 500; let b = R(0, 0, 345, 156, CEU) + Pa('M20 128 V24 h18 v104z', '#C9B08E', NV, 1.5) + N_(Math.round(k * 5)).map(i => C(29 + i * 9, 18 - i * 2, 6 + i, s.q == 4 ? '#E3EBDD' : '#8D93A0')).join('') + R(46, 60, 60, 68, '#fff', { s: NV, w: 1.6 }) + R(52, 66, 48, 22, '#8FC1EA', { s: NV, w: 1.2 }) + (k ? FG(64, 126, .5 + k * .7) + FG(88, 126, .5 + k * .7) : '') + Pa('M106 76 H132', 'none', CZ, 5) + TB(148, 78, 15, a) + Pa('M163 78 H176', 'none', NV, 3) + R(176, 66, 32, 24, k ? '#F9E08B' : '#fff', { s: NV, w: 1.5 }) + T(192, 82, 'luz', { fs: 11 }) + T(148, 112, 'turbina', { fs: 11 }) + R(0, 128, 230, 6, '#7DB36A') + T(76, 148, q[0], { fs: 12 });
    b += lado(20, 'do calor, vira luz', q[2] + '%', VD) + lado(64, 'CO2 por hora', s.q == 4 ? 'quase zero*' : fmt(Math.round(s.p * q[1] / 1000)) + ' t', s.q == 4 ? VD : VM) + lado(108, 'casas atendidas', fmt(Math.round(s.p * 4.2 / 10) * 10 * 1) + ' mil', AZ);
    return { f: [345, 156, b], n: !s.p ? 'Fogo apagado: nada gira.' : s.q == 4 ? '*A cana tirou do ar esse CO2 quando cresceu. Mas só há bagaço na <b>safra</b>.' : s.q == 3 ? 'O calor que sobra faz mais vapor: <b>dois ciclos</b>, menos gás por luz.' : `De cada 100 de calor, <b>${100 - q[2]}</b> vão para o ar e a água. (Valores médios.)` };
  }, true);
};
BW.estoque = function (el) {
  cena(el, [{ id: 'g', r: 'consumo muda por ano (%)', a: -4, b: 5, v: 0, fmt: v => sin(v) }, { id: 'a', r: 'anos à frente', a: 0, b: 150, v: 0, st: 5 }], s => {
    const S = n => { let q = 100, c = 1, y = 0; while (y < n && q > 0) { q -= c; c *= 1 + s.g / 100; y++; } return [Math.max(0, q), y]; }, [q, y] = S(s.a), f = S(400), X = v => 30 + v * 1.25, Y = v => 122 - v; let b = R(0, 0, 345, 150, CEU) + Ln(30, 122, 222, 122, NV, 1.6) + Ln(30, 122, 30, 14, NV, 1.6) + Pa('M' + N_(151).map(i => `${X(i).toFixed(1)} ${Y(S(i)[0]).toFixed(1)}`).join('L'), 'none', LJ, 2.6) + Ln(X(s.a), 18, X(s.a), 122, AZ, 1.6, '4 3') + C(X(s.a), Y(q), 5, AZ, '#fff', 1.5) + T(30, 138, 'hoje', { fs: 11 }) + T(X(100), 138, '100 anos', { fs: 11 }) + T(36, 12, 'reserva', { fs: 11, a: 'start' });
    b += lado(22, 'ainda resta', Math.round(q) + '%', q > 30 ? AZ : VM, 22) + lado(80, 'acaba em', f[0] > 0 ? 'não acaba' : f[1] + ' anos', LJ);
    return { f: [345, 150, b], n: s.g == 0 ? 'Mesmo gasto todo ano: dura <b>100 anos</b> certinhos.' : s.g > 0 ? `Crescendo ${s.g}% por ano, a curva <b>despenca</b>: não dura 100, dura ${f[1]}.` : f[0] > 0 ? 'Outra fonte entra no lugar e <b>sobra</b> reserva no chão.' : `Gastando menos a cada ano, estica até ${f[1]} anos.` };
  });
};
BW.queda = function (el) {
  cena(el, [{ id: 'h', r: 'altura da queda (m)', a: 5, b: 120, v: 40, st: 5 }, { id: 'v', r: 'vazão (m³ por segundo)', a: 0, b: 1000, v: 300, st: 50 }], s => {
    const p = 9 * s.h * s.v / 1000, H = 12 + s.h * .72, y = 128 - H, a = s.t / 60 * Math.sqrt(s.h) * (s.v ? .5 : 0); let b = R(0, 0, 345, 156, CEU) + R(0, y, 96, H, '#8FC1EA', { s: NV, w: 1 }) + Pa(`M94 ${y - 8} h12 l${8 + H * .22} ${H + 8} h${-20 - H * .22}z`, '#D9DEE8', NV, 1.7) + (s.v ? Pa(`M96 ${128 - H * .25} L142 122`, 'none', '#5B9BD5', 3 + s.v / 110) + R(158, 122, 72, 6, '#8FC1EA') : '') + TB(152, 118, 13, a) + R(0, 128, 230, 7, '#A98A6D') + Pa(`M14 ${y + 3} V126 M10 ${y + 9} l4 -7 l4 7 M10 120 l4 7 l4 -7`, 'none', NV, 1.4) + T(48, y + H / 2 + 4, s.h + ' m', { fs: 14 }) + T(152, 98, 'turbina', { fs: 11 });
    b += lado(26, 'potência', fmt(Math.round(p)) + ' MW', AZ, 20) + lado(82, 'casas atendidas', fmt(Math.round(p * .55 * 4.2)) + ' mil', VD);
    return { f: [345, 156, b], n: !s.v ? 'Rio seco: a turbina para, por mais alta que seja a barragem.' : s.h <= 10 && s.v >= 500 ? 'Muita água, pouca queda: ainda assim gera. É a usina de <b>rio cheio</b>.' : s.h >= 90 && s.v <= 200 ? 'Pouca água, muita queda: é a usina de <b>serra</b>.' : 'Dobre só a altura; depois, só a vazão. A potência <b>dobra</b> nos dois casos.' };
  }, true);
};
BW.lago = function (el) {
  const M = 'JFMAMJJASOND'.split(''), C0 = [16, 15, 14, 10, 6, 4, 3, 2, 3, 6, 10, 14];
  cena(el, [{ id: 'c', r: 'chuva do ano (%)', a: 40, b: 130, v: 100, st: 10 }, { id: 'g', r: 'água que gera (por mês)', a: 0, b: 16, v: 9 }, { id: 'e', r: 'Sol e vento', op: ['sem', 'ajudam na seca'] }], s => {
    let v = 50, z = 0, o = 0; const L = C0.map((c, i) => { const sec = i >= 4 && i <= 9, u = s.e && sec ? s.g * .6 : s.g; v += c * s.c / 100 - u; if (v > 100) { o = 1; v = 100; } if (v < 10) { z++; v = Math.max(v, 4); } return v; }); let b = R(0, 0, 345, 156, CEU) + R(30, 22, 200, 100, '#fff', { s: NV, w: 1.4 }) + L.map((q, i) => R(34 + i * 16.2, 122 - q, 13, q, q < 10 ? VM : q < 25 ? LJ : '#5B9BD5') + T(40.5 + i * 16.2, 137, M[i], { fs: 11 })).join('') + Ln(30, 112, 230, 112, VM, 1.4, '4 3') + T(34, 16, 'lago cheio', { fs: 11, a: 'start' }) + T(130, 152, 'meses do ano', { fs: 11, c: CZ });
    b += lado(30, 'fim do ano', Math.round(L[11]) + '%', L[11] < 25 ? VM : AZ, 20) + lado(86, 'no vermelho', String(z), z ? VM : VD, 20);
    return { f: [345, 156, b], n: z ? `Faltou água em ${z} ${z > 1 ? 'meses' : 'mês'}: liga-se <b>termelétrica</b>. Gere menos ou chame sol e vento.` : o ? 'Encheu demais: a água <b>verteu</b> sem gerar. Dá para gerar mais.' : L[11] < 45 ? 'Passou, mas começa o próximo ano com <b>menos</b> lago.' : 'Boa! O lago atravessou a seca e se <b>refez</b>.' };
  });
};
BW.vento = function (el) {
  cena(el, [{ id: 'v', r: 'vento (m/s)', a: 0, b: 30, v: 6 }, { id: 'r', r: 'tamanho da pá (m)', a: 20, b: 80, v: 40, st: 5 }], s => {
    const mx = .4 * s.r * s.r * 1.0, p = s.v < 3 || s.v > 25 ? 0 : Math.min(.00085 * s.r * s.r * s.v ** 3, .00085 * s.r * s.r * 1728), a = p ? s.t / 60 * 60 * Math.min(s.v, 12) / 6 * 40 / s.r : 15; let b = R(0, 0, 345, 156, CEU) + R(0, 138, 345, 18, '#7DB36A') + N_(5).map(i => { const w = s.v * 1.3; return w ? Pa(`M${6 + (i % 2) * 8} ${24 + i * 20} q${w / 2} -5 ${w} 0 t${w} 0`, 'none', '#8FB7DC', 2) : ''; }).join('') + HE(136, 140, 84, 14 + s.r * .52, a) + casinha(206, 140, .5) + T(206, 154, 'casa', { fs: 10 });
    b += lado(26, 'potência', fmt(Math.round(p / 10) * 10) + ' kW', p ? AZ : VM, 19) + lado(82, 'casas atendidas', fmt(Math.round(p * 4.2 / 100) * 100), VD);
    return { f: [345, 156, b], n: !p ? (s.v < 3 ? 'Vento fraco demais: parado.' : '<b>Tempestade</b>: ele vira as pás e freia.') : s.v > 12 ? 'Acima de 12 m/s, o gerador já está no <b>máximo</b>.' : 'Dobre o vento: a potência fica <b>8 vezes</b> maior. Dobre a pá: 4 vezes.' };
  }, true);
};
BW.parque = function (el) {
  cena(el, [{ id: 'n', r: 'torres', a: 1, b: 12, v: 4 }, { id: 'd', r: 'distância das casas (m)', a: 100, b: 2000, v: 300, st: 100, fmt: v => fmt(v) }], s => {
    const e = 9 / s.n, pe = s.n < 2 ? 0 : lim((3 - e) * .2 + .03, .02, .55), G_ = s.n * 5 * .45 * (1 - pe), db = Math.round(105 - 20 * Math.log10(s.d) - 8 + 10 * Math.log10(Math.min(s.n, 4)) - s.d * .003), x0 = 300 - s.d * .07; let b = R(0, 0, 345, 116, CEU) + R(0, 98, 345, 18, '#7DB36A') + N_(s.n).map(i => HE(14 + (s.n > 1 ? i * (x0 - 24) / (s.n - 1) : (x0 - 24)), 100, 46, 21, s.t / 60 * 60 + i * 37)).join('') + casinha(322, 102, .8) + T(322, 114, 'casas', { fs: 11 });
    b += T(62, 134, 'gera (média)', { fs: 11.5, c: CZ }) + T(62, 152, dec(G_, 1) + ' MW', { fs: 16, c: AZ }) + T(174, 134, 'perda por vizinhas', { fs: 11.5, c: CZ }) + T(174, 152, Math.round(pe * 100) + '%', { fs: 16, c: pe > .25 ? VM : NV }) + T(290, 134, 'ruído nas casas', { fs: 11.5, c: CZ }) + T(290, 152, db + ' dB', { fs: 16, c: db > 40 ? VM : VD });
    return { f: [345, 160, b], n: db > 40 ? 'Acima de 40 decibéis, o vizinho <b>dorme mal</b>. Afaste.' : pe > .25 ? 'Juntas demais: uma <b>rouba</b> o vento da outra.' : 'Bom arranjo: vizinho em paz e vento para todas. (Modelo simplificado.)' };
  }, true);
};
BW.calha = function (el) {
  cena(el, [{ id: 'h', r: 'hora', a: 6, b: 18, v: 9 }, { id: 'm', r: 'mira da calha (hora)', a: 6, b: 18, v: 12 }, { id: 'w', r: 'largura (m)', a: 1, b: 6, v: 4 }], s => {
    const an = h => (h - 12) * 15 * rad, d = Math.abs(s.h - s.m) * 15, al = Math.sin((s.h - 6) / 12 * Math.PI), k = d <= 0 ? 1 : d <= 15 ? .35 : .05, te = Math.round(25 + 50 * s.w * al * k), sx = 115 + Math.sin(an(s.h)) * 98, sy = 104 - Math.cos(an(s.h)) * 86, W = 14 + s.w * 7; let b = R(0, 0, 230, 156, CEU) + R(0, 142, 230, 14, TER) + SOL(sx, sy, 9) + N_(3).map(i => Ln(sx, sy, 115 + (i - 1) * W * .7 * Math.cos(an(s.m)), 112 + (i - 1) * W * .7 * Math.sin(an(s.m)), '#E0A81E', 1.4, '4 3')).join('') + Ln(115, 142, 115, 124, NV, 4) + G(115, 112, 1, Pa(`M${-W} -14 Q0 26 ${W} -14`, 'none', NV, 4) + C(0, -8, 5, te >= 100 ? VM : '#8FC1EA', NV, 1.5), (s.m - 12) * 15) + (te >= 100 ? T(115, 26, 'vapor!', { fs: 14, c: VM }) : '');
    b += lado(30, 'água no cano', te + ' °C', te >= 100 ? VM : AZ, 21) + lado(88, 'motor', te >= 100 ? 'puxa o Nilo' : 'parado', te >= 100 ? VD : CZ, 15);
    return { f: [345, 156, b], n: al < .1 ? 'Sol no horizonte: quase sem força.' : d > 0 ? 'A luz <b>escapa</b> do cano. Ponha a mira na hora do Sol.' : te >= 100 ? 'De frente para o Sol, <b>ferve</b>! Mude a hora e siga-o.' : 'Mira certa, mas a calha é estreita ou o Sol está baixo.' };
  });
};
BW.telhado = function (el) {
  const L = [['norte', 1], ['leste ou oeste', .85], ['sul', .7]];
  cena(el, [{ id: 'n', r: 'painéis', a: 0, b: 10, v: 2 }, { id: 'g', r: 'gasto (kWh por mês)', a: 80, b: 400, v: 180, st: 20 }, { id: 'l', r: 'Lado do telhado', op: L.map(l => l[0]) }], s => {
    const e = Math.round(60 * s.n * L[s.l][1]), f = s.g - e; let b = R(0, 0, 345, 156, CEU) + SOL(24, 24, 10) + R(46, 92, 140, 46, '#fff', { s: NV, w: 1.6 }) + Pa('M30 94 L56 30 H206 L196 94z', '#E9A06A', NV, 1.7) + N_(s.n).map(i => { const c = i % 5, r = i >> 2 >> 9 || Math.floor(i / 5), x = 62 + c * 27 - r * 9, y = 36 + r * 28; return Pa(`M${x} ${y + 23} l8 -23 h20 l-6 23z`, '#2C4F9E', NV, 1.2) + Ln(x + 4, y + 11.500, x + 25, y + 11.500, '#A9C2EE', 1); }).join('') + R(104, 108, 18, 30, LJ, { s: NV, w: 1.3 }) + R(60, 104, 22, 16, '#F9E08B', { s: NV, w: 1.3 }) + R(146, 104, 22, 16, '#F9E08B', { s: NV, w: 1.3 }) + R(0, 138, 230, 6, '#7DB36A');
    b += lado(24, 'gera por mês', e + ' kWh', VD) + lado(68, f >= 0 ? 'vem da rede' : 'vira crédito', Math.abs(f) + ' kWh', f > 0 ? VM : AZ) + lado(112, 'poupa por mês', 'R$ ' + Math.round(Math.min(e, s.g) * .9), LJ);
    return { f: [345, 156, b], n: !s.n ? 'Telhado vazio: tudo vem da rede.' : f < 0 ? 'Sobrou! O excesso vira <b>crédito</b> para os meses nublados.' : s.l == 2 ? 'Aqui no Brasil, o lado <b>sul</b> recebe menos sol. Vire para o norte.' : f == 0 ? 'Empatou! Gera o que gasta.' : 'Ainda falta. Ponha painéis ou <b>gaste menos</b>. (Contas com 90 centavos por kWh.)' };
  });
};
BW.reator = function (el) {
  cena(el, [{ id: 'b', r: 'barras para dentro (%)', a: 0, b: 100, v: 100, st: 10 }, { id: 'a', r: 'água que circula (%)', a: 0, b: 100, v: 100, st: 10 }], s => {
    const p = 100 - s.b, q = Math.max(p, 7), te = Math.round(Math.min(2800, 280 + q * .4 + Math.max(0, q - s.a) * 26)), pe = te > 1200, al = te > 360, n = Math.round(p / 9); let b = R(0, 0, 230, 156, '#F2F5FA') + R(18, 22, 96, 120, pe ? '#F7C9A9' : '#CFE6FA', { r: 12, s: NV, w: 2.4 }) + N_(4).map(i => R(28 + i * 22, 62, 9, 70, pe ? '#F2622E' : '#7DB36A', { s: NV, w: 1.2 })).join('') + N_(3).map(i => R(40 + i * 22, 62 - 60 + s.b * .66, 6, 64, CZ, { s: NV, w: 1 })).join('') + N_(n).map(i => C(24 + (i * 37 + s.t / 60 * 60) % 84, 66 + (i * 23) % 62, 2.4, VM)).join('') + Pa('M114 48 H150 M150 118 H114', 'none', s.a ? '#5B9BD5' : '#C3CCDD', 5) + TB(166, 52, 16, s.t / 60 * (al ? 0 : p) / 14) + T(166, 88, 'turbina', { fs: 11 }) + T(166, 104, 'pontos: nêutrons', { fs: 10, c: VM }) + T(66, 153, 'reator', { fs: 11 });
    b += lado(26, 'potência', p + '%', AZ, 21) + lado(82, 'temperatura', fmt(te) + ' °C', al ? VM : VD, 19);
    return { f: [345, 158, b], n: pe ? '<b>Combustível derretendo!</b> Ponha água, já.' : al ? 'Falta água para tanto calor. Mais água ou mais barras.' : !p ? (s.a < 100 ? 'Parado, ainda solta uns 7% do calor: por isso a água <b>não pode faltar</b>.' : 'Barras dentro: engolem os nêutrons. Suba-as devagar.') : 'Cadeia <b>sob controle</b>: vapor, turbina, luz. (Modelo simplificado.)' };
  }, true);
};
BW.fundo = function (el) {
  const P = [['meio da placa (Brasil)', 25], ['chão afinado (Toscana)', 110], ['perto de vulcão (Islândia)', 180]];
  cena(el, [{ id: 'l', r: 'Lugar', op: P.map(p => p[0]) }, { id: 'f', r: 'fundura do poço (km)', a: 0, b: 6, v: 0, st: .5, fmt: v => dec(v, 1) }], s => {
    const te = Math.round(Math.min(900, 20 + P[s.l][1] * s.f)), y = 34 + s.f * 18, cm = i => mescla('#D9B77E', '#F2622E', P[s.l][1] * i / 700); let b = R(0, 0, 230, 34, CEU) + N_(12).map(i => R(0, 34 + i * 9.4, 230, 9.8, cm(i / 2))).join('') + R(112, 34, 6, Math.max(0, y - 34), '#5B9BD5', { s: NV, w: 1 }) + Pa('M100 34 L115 6 L130 34 M105 24 H125', 'none', NV, 1.8) + N_(3).map(i => T(8, 32 + (i + 1) * 36, (i + 1) * 2 + ' km', { fs: 11, a: 'start' }) + Ln(0, 34 + (i + 1) * 36 - 9, 230, 34 + (i + 1) * 36 - 9, '#fff', .0)).join('') + (te >= 150 ? N_(3).map(i => Pa(`M${144 + i * 12} 28 q-5 -6 0 -12 t0 -12`, 'none', CZ, 2)).join('') : '');
    b += lado(30, 'no fundo', te + ' °C', te >= 150 ? VM : AZ, 21) + lado(88, 'serve para', te < 40 ? 'nada ainda' : te < 90 ? 'banho, piscina' : te < 150 ? 'aquecer casas' : 'girar turbina', NV, 13.5);
    return { f: [345, 150, b], n: !s.f ? 'Desça a broca.' : te >= 150 ? `Com ${dec(s.f, 1)} km já há <b>vapor forte</b>. ${s.l ? 'Aqui compensa furar.' : 'Mas furar tanto custa caríssimo.'}` : s.l ? 'Quase! Desça mais.' : 'No meio da placa, esquenta <b>devagar</b>. Compare os lugares.' };
  });
};
BW.linha = function (el) {
  const V = [13.8, 69, 138, 230, 500, 800];
  cena(el, [{ id: 'v', r: 'Tensão (mil volts)', op: V.map(v => dec(v, 1).replace(',0', '')) }, { id: 'd', r: 'distância (km)', a: 10, b: 1000, v: 100, st: 10, fmt: v => fmt(v) }], s => {
    const P = 100, i = P / V[s.v] * 1000 / 1.732, r = .05 * s.d, pe = lim(3 * i * i * r / 1e6, 0, 1e9), k = pe >= 50 ? 1 : pe / 100, ch = pe >= 50 ? 0 : 100 - pe, c = mescla('#6B7A99', '#D7263D', k * 3); let b = R(0, 0, 345, 112, CEU) + R(0, 98, 345, 14, '#7DB36A') + TB(24, 80, 14) + N_(4).map(j => TO(78 + j * 62, 100, 1.25)).join('') + Pa('M38 74 Q50 54 62 53 M' + N_(3).map(j => `${94 + j * 62} 53 q15 12 30 0`).join('M') + ' M280 53 Q294 60 306 76', 'none', c, 2.8) + casinha(322, 100, 1, 0, ch ? '#F9E08B' : '#C3CCDD') + T(168, 18, 'saem 100 MW da usina', { fs: 12.5 }) + T(66, 130, 'corrente', { fs: 11.5, c: CZ }) + T(66, 149, fmt(Math.round(i)) + ' A', { fs: 16 }) + T(180, 130, 'perde no caminho', { fs: 11.5, c: CZ }) + T(180, 149, pe >= 50 ? 'demais' : dec(pe, 1) + '%', { fs: 16, c: pe > 10 ? VM : NV }) + T(290, 130, 'chegam', { fs: 11.5, c: CZ }) + T(290, 149, ch ? dec(ch, 1) + ' MW' : 'não dá', { fs: 16, c: ch ? VD : VM });
    return { f: [345, 156, b], n: !ch ? 'O fio vira <b>resistência de chuveiro</b>. Suba a tensão.' : pe > 10 ? 'Ainda esquenta muito. Um degrau acima ajuda.' : pe < 2 ? 'Tensão alta, corrente pequena, fio <b>frio</b>. É por isso que há torres.' : 'Perda aceitável. Aumente a distância e veja.' };
  });
};
BW.dia = function (el) {
  const D = [52, 48, 46, 45, 46, 50, 58, 66, 74, 78, 82, 84, 82, 84, 86, 85, 84, 86, 96, 100, 94, 84, 70, 58];
  cena(el, [{ id: 'h', r: 'hora', a: 0, b: 23, v: 12, fmt: v => v + ' h' }, { id: 's', r: 'painéis solares', a: 0, b: 60, v: 30, st: 10 }, { id: 'w', r: 'cata-ventos', a: 0, b: 60, v: 20, st: 10 }, { id: 'a', r: 'água da represa', a: 0, b: 70, v: 30, st: 5 }, { id: 't', r: 'termelétrica', a: 0, b: 40, v: 0, st: 5 }], s => {
    const so = Math.round(s.s * Math.max(0, Math.sin((s.h - 6) / 12 * Math.PI))), ve = Math.round(s.w * (.55 + .3 * Math.cos((s.h - 1) / 12 * Math.PI))), g = so + ve + s.a + s.t, d = D[s.h], f = g - d, ok = Math.abs(f) <= 4, no = s.h < 6 || s.h > 18, cs = [[so, '#F2C54B', 'sol'], [ve, '#8FC1EA', 'vento'], [s.a, '#2457D6', 'água'], [s.t, '#8D93A0', 'gás']]; let x = 14, b = R(0, 0, 345, 64, no ? '#1B2E5E' : CEU) + (no ? C(300, 18, 9, '#F4EFD8') : SOL(300, 22, 8)) + N_(9).map(i => { const h = 18 + (i * 17) % 28; return R(16 + i * 28, 64 - h, 22, h, no ? '#33477C' : '#fff', { s: NV, w: 1.2 }) + N_(3).map(j => N_(2).map(m => 64 - h + 5 + j * 9 < 58 ? R(20 + i * 28 + m * 8, 64 - h + 4 + j * 9, 5, 5, f >= -4 ? '#F9E08B' : '#0E1A36') : '').join('')).join(''); }).join('');
    b += T(14, 82, `a cidade pede ${d}`, { fs: 12.5, a: 'start' }) + R(14, 87, d * 2.3, 13, NV) + T(14, 116, `as usinas dão ${g}`, { fs: 12.5, a: 'start' }); cs.forEach(c => { const w = Math.min(c[0] * 2.3, 331 - (x - 14) - 14); if (w > 0) { b += R(x, 121, w, 13, c[1]); x += w; } }); cs.forEach((c, i) => b += R(14 + i * 82, 141, 10, 10, c[1]) + T(28 + i * 82, 150, `${c[2]} ${c[0]}`, { fs: 11.5, a: 'start' }));
    return { f: [345, 156, b], n: f < -4 ? `<b>Apagão!</b> Faltam ${-f}. ${s.h >= 18 ? 'O sol já foi: chame a água.' : 'Ligue mais uma fonte.'}` : ok ? `Equilíbrio às ${s.h} h${s.t ? ', com gás' : ', sem queimar nada'}. Agora mude a <b>hora</b>.` : `Sobram ${f}: guarde água <b>no lago</b> ou desligue o gás.` };
  });
};
BW.mistura = function (el) {
  const F = [['água', '#2457D6', 24, 170, 60, 1], ['vento', '#8FC1EA', 11, 160, 20, .35], ['sol', '#F2C54B', 43, 170, 40, .15], ['cana', '#7DB36A', 45, 260, 60, .7], ['gás', '#8D93A0', 450, 420, 5, 1], ['nuclear', '#7A4BB5', 12, 600, 3, 1]];
  cena(el, F.map((f, i) => ({ id: 'abcdef'[i], r: f[0], a: 0, b: 10, v: [4, 2, 1, 1, 2, 0][i] })), s => {
    const P = F.map((f, i) => s['abcdef'[i]]), S = P.reduce((a, b) => a + b, 0), m = j => S ? P.reduce((a, p, i) => a + p * F[i][j], 0) / S : 0, co = m(2), cu = m(3), fi = m(5), mx = S ? Math.max(...P) / S : 0; let x = 12, b = R(0, 0, 345, 140, CEU); P.forEach((p, i) => { const w = S ? p / S * 321 : 0; if (w) { b += R(x, 12, w, 24, F[i][1], { s: '#fff', w: 1 }) + (w > 26 ? T(x + w / 2, 29, Math.round(p / S * 100) + '%', { fs: 11.5, c: i == 1 || i == 2 ? NV : '#fff' }) : ''); x += w; } });
    b += barra(12, 64, 150, co / 450, co > 100 ? VM : VD, `CO2: ${Math.round(co)} g por kWh`) + barra(183, 64, 150, cu / 600, cu > 300 ? VM : VD, `custo: R$ ${Math.round(cu)} por MWh`) + barra(12, 104, 150, fi, fi < .6 ? VM : VD, `gera quando se pede: ${Math.round(fi * 100)}%`) + barra(183, 104, 150, 1 - mx, mx > .6 ? VM : VD, `variedade: ${Math.round((1 - mx) * 100)}%`) + T(172, 134, 'verde: bom · vermelho: cuidado', { fs: 11, c: CZ });
    return { f: [345, 142, b], n: !S ? 'Escolha as fontes.' : fi < .6 ? 'De noite e sem vento, <b>falta</b>. Some água, cana ou nuclear.' : co > 100 ? 'Garantida, mas <b>suja</b>. Troque um pouco de gás.' : cu > 300 ? 'Limpa e firme, porém <b>cara</b>.' : mx > .6 ? 'Quase tudo numa fonte só: e se ela <b>falhar</b>?' : 'Boa mistura! Todos os sinais verdes. (Valores aproximados, para comparar.)' };
  });
};
BW.coop = function (el) {
  cena(el, [{ id: 'p', r: 'painéis', a: 10, b: 200, v: 60, st: 10 }, { id: 'f', r: 'famílias', a: 5, b: 80, v: 35, st: 5 }], s => {
    const e = s.p * 60, c = e / s.f, u = Math.min(c, 170), r = u * .9 * s.f, cu = s.p * 2000, a = cu / (r * .8) / 12; let b = R(0, 0, 345, 156, CEU) + R(10, 58, 200, 36, '#fff', { s: NV, w: 1.5 }) + N_(s.p / 10).map(i => R(14 + (i % 10) * 19.4, 32 + Math.floor(i / 10) * 13, 17, 11, '#2C4F9E', { s: NV, w: 1 })).join('') + T(110, 80, 'telhado comum', { fs: 11.5 }) + N_(s.f / 5).map(i => casinha(20 + (i % 8) * 25.5, 118 + Math.floor(i / 8) * 26, .75, 0, c >= 60 ? '#F9E08B' : '#fff')).join('') + T(110, 159, 'cada casa vale 5 famílias', { fs: 10.5, c: CZ }) + SOL(20, 14, 6);
    b += lado(20, 'crédito por família', Math.round(c) + ' kWh', AZ) + lado(66, 'cada uma poupa', 'R$ ' + Math.round(u * .9), VD) + lado(112, 'usina paga em', dec(a, 1) + ' anos', LJ);
    return { f: [345, 164, b], n: c > 170 ? 'Crédito demais: cabe <b>mais gente</b>. Chame vizinhos.' : c < 40 ? 'Muita família para pouco painel: a ajuda fica <b>pequena</b>.' : 'Bom reparte! De cada R$ 10 poupados, R$ 2 cuidam da usina e o resto a paga. (Valores de exemplo.)' };
  });
};
