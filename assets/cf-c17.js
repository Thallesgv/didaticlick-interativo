// C17 · Circuitos e Consumo de Energia: simulações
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
const CEU = '#EAF3FD';
const LP = (x, y, k = 1, b = 1) => G(x, y, k, (b > .05 ? C(0, -12, 14 + b * 9, `rgba(247,200,60,${Math.min(.55, b * .5)})`) : '') + C(0, -12, 11, b > .05 ? '#F9E08B' : '#fff', NV, 1.6) + Pa('M-4 -9 l3 -6 l2 6 l3 -6', 'none', b > .05 ? LJ : CZ, 1.4) + R(-5, -2, 10, 9, '#D9DEE8', { s: NV, w: 1.4, r: 1 }));
const PL = (x, y, k = 1, inv = 0) => G(x, y, k, R(-24, -9, 44, 18, LJ, { s: NV, w: 1.7, r: 3 }) + R(-24, -9, 14, 18, NV, { r: 3 }) + R(20, -4, 5, 8, '#D9DEE8', { s: NV, w: 1.3 }), inv ? 180 : 0) + T(x + (inv ? -9 : 9) * k, y + 5 * k, '+', { fs: 15 * k, c: NV }) + T(x + (inv ? 17 : -17) * k, y + 5 * k, '−', { fs: 15 * k, c: '#fff' });
const FI = (d, w = 2.6, c = '#C8743A') => Pa(d, 'none', c, w);
const lado = (y, r, v, c = NV, fs = 17) => T(276, y, r, { fs: 11.5, c: CZ }) + T(276, y + 20, v, { fs, c });
const rs = v => 'R$ ' + fmt(Math.round(v * 100) / 100).replace(/,(\d)$/, ',$10');
const rad = Math.PI / 180;
BW.montar = function (el) {
  cena(el, [{ id: 'a', r: 'Fio laranja, do + da pilha até', op: ['nada', 'fundo da lâmpada', 'rosca', 'o − da pilha'] }, { id: 'b', r: 'Fio azul, do − da pilha até', op: ['nada', 'fundo da lâmpada', 'rosca'] }], s => {
    const cu = s.a == 3, ok = !cu && s.a && s.b && s.a != s.b, p = [[0, 0], [246, 104], [234, 78], [0, 0]]; let b = R(0, 0, 345, 156, CEU) + G(258, 62, 1.7, (ok ? C(0, -12, 21, 'rgba(247,200,60,.5)') : '') + C(0, -12, 13, ok ? '#F9E08B' : '#fff', NV, 1.3) + Pa('M-5 -8 l3 -6 l4 6 l3 -6', 'none', ok ? LJ : CZ, 1.3) + R(-8, 1, 16, 17, '#D9DEE8', { s: NV, w: 1.2 }) + Ln(-8, 6, 8, 8, NV, .9) + Ln(-8, 11, 8, 13, NV, .9) + R(-3, 18, 6, 4, NV)) + T(300, 80, 'rosca', { fs: 11, a: 'start' }) + T(272, 108, 'fundo', { fs: 11, a: 'start' }) + Pa('M298 76 H274', 'none', CZ, 1) + PL(80, 90, 1.5);
    b += s.a == 3 ? FI('M118 90 H138 V130 H30 V90 H44', 3, VM) + G(84, 130, .8, Pa('M-9 0 q-8 -14 2 -27 q3 10 8 3 q10 12 3 24z', '#F7A13A', LJ, 1.3)) : s.a ? FI(s.a == 1 ? 'M118 90 H150 V124 H258 V103' : 'M118 90 H180 V76 H244', 3, LJ) : FI('M118 90 H140', 3, LJ);
    if (!cu) b += s.b ? FI(s.b == 1 ? 'M44 90 H24 V142 H258 V103' : 'M44 90 H24 V34 H214 V84 H244', 3, AZ) : FI('M44 90 H24', 3, AZ);
    return { f: [345, 156, b], n: cu ? '<b>Curto-circuito!</b> Nada segura a corrente: fio e pilha fervem. Solte.' : ok ? '<b>Acendeu!</b> A corrente entra por um contato e sai pelo outro.' : s.a && s.b ? 'Os dois fios no mesmo contato: a corrente não passa <b>por dentro</b> da lâmpada.' : s.a || s.b ? 'Falta a <b>volta</b>. Ligue o outro fio.' : 'Ligue os dois fios para fechar o caminho.' };
  });
};
BW.pilhas = function (el) {
  cena(el, [{ id: 'n', r: 'pilhas em fila', a: 1, b: 5, v: 2 }, { id: 'k', r: 'quantas invertidas', a: 0, b: 2, v: 0 }], s => {
    const k = Math.min(s.k, s.n), v = Math.abs(1.5 * (s.n - 2 * k)), q = v > 4.6; let b = R(0, 0, 230, 150, CEU) + FI('M20 104 V48 H106 M118 48 H214 V104') + FI('M14 104 H216', 2) + N_(s.n).map(i => PL(116 + (i - (s.n - 1) / 2) * 39, 104, .84, i >= s.n - k)).join('') + LP(112, 44, 1.2, q ? 0 : v / 4) + (q ? T(112, 78, 'queimou', { fs: 12, c: VM }) : '');
    b += lado(34, 'tensão', dec(v, 1) + ' volts', q ? VM : AZ, 19) + lado(90, 'a lâmpada', q ? 'queimou' : v > 3.9 ? 'ofusca' : v > 2 ? 'boa luz' : v > .5 ? 'fraquinha' : 'apagada', NV, 14);
    return { f: [345, 150, b], n: q ? 'Volts demais para esta lâmpada (até 4,5).' : k ? `Cada invertida <b>anula</b> uma certa. ${v < .1 ? 'Empate: zero!' : `Sobram ${dec(v, 1)} volts.`}` : 'Em fila, os volts <b>somam</b>: 1,5 de cada.' };
  });
};
BW.ohm = function (el) {
  cena(el, [{ id: 'v', r: 'tensão (volts)', a: 1, b: 12, v: 6 }, { id: 'l', r: 'comprimento do fio', a: 1, b: 10, v: 4 }, { id: 'g', r: 'grossura do fio', a: 1, b: 5, v: 2 }], s => {
    const r = 4 * s.l / s.g, i = s.v / r, n = Math.round(lim(i * 3, 1, 14)), w = 20 + s.l * 18, h = 8 + s.g * 6, x0 = 115 - w / 2, t = s.t * lim(i, .1, 5) * .5; let b = R(0, 0, 230, 150, CEU) + R(x0, 62 - h / 2, w, h, mescla('#F4D3BC', '#F2622E', i * i * r / 40), { s: '#C8743A', w: 2, r: 4 }) + N_(n).map(j => C(x0 + 4 + (j * 37 + t) % (w - 8), 62 + ((j * 13) % 9 - 4) / 4 * (h / 2 - 4), 2.8, AZ)).join('') + FI(`M${x0} 62 H8 V122 H92 M${x0 + w} 62 H222 V122 H134`) + PL(112, 122, 1) + T(115, 22, 'fio aumentado', { fs: 11.5, c: CZ });
    b += lado(26, 'resistência', dec(r, 1) + ' ohms', NV, 17) + lado(82, 'corrente', dec(i, 2) + ' A', AZ, 19);
    return { f: [345, 150, b], n: i * i * r > 25 ? 'O fio está em <b>brasa</b>: corrente demais. É assim na torradeira.' : s.g >= 4 ? 'Fio grosso: caminho largo, <b>pouca</b> resistência.' : s.l >= 8 ? 'Fio comprido: mais trombadas, corrente <b>menor</b>.' : `${s.v} ÷ ${dec(r, 1)} = <b>${dec(i, 2)}</b>. Dobre os volts e veja a corrente dobrar.` };
  }, true);
};
BW.serie = function (el) {
  cena(el, [{ id: 'm', r: 'Ligação', op: ['em série', 'em série com desvio', 'em paralelo'] }, { id: 'q', r: 'Lâmpada retirada', op: ['nenhuma', '1ª', '2ª', '3ª'] }], s => {
    const f = s.q - 1, br = [0, 1, 2].map(i => i == f ? 0 : s.m == 2 ? .9 : s.m == 1 ? (f >= 0 ? .55 : .4) : f >= 0 ? 0 : .4), on = br.some(v => v), X = [92, 172, 252]; let b = R(0, 0, 345, 156, CEU);
    if (s.m < 2) b += FI('M148 134 H26 V54 H318 V134 H196', 2.8, on ? '#C8743A' : '#B9C1D0') + X.map((x, i) => i == f ? R(x - 9, 48, 18, 12, CEU) + C(x - 9, 54, 2.6, NV) + C(x + 9, 54, 2.6, NV) : '').join('') + (s.m == 1 ? X.map((x, i) => FI(`M${x - 24} 54 V84 H${x + 24} V54`, i == f ? 2.8 : 1.2, i == f ? LJ : '#B9C1D0')).join('') : '') + X.map((x, i) => i == f ? '' : LP(x, 51, 1.25, br[i])).join('');
    else b += FI('M148 134 H26 V96 H252 M196 134 H322 V22 H92', 2.8) + X.map((x, i) => FI(`M${x} 22 V${i == f ? 34 : 40} M${x} ${i == f ? 84 : 72} V96`, 2.8, i == f ? '#B9C1D0' : '#C8743A') + (i == f ? '' : LP(x, 64, 1.15, .9))).join('');
    b += PL(172, 134, 1); return { f: [345, 156, b], n: s.m == 0 ? (f < 0 ? 'Uma volta só, repartida por três: brilho <b>fraco</b>.' : 'O caminho <b>abriu</b>: as três apagam.') : s.m == 1 ? (f < 0 ? 'Os desvios esperam, sem uso. Tire uma lâmpada.' : 'A corrente pegou o <b>desvio de Brush</b>: as outras seguem, até mais fortes.') : f < 0 ? 'Cada uma com a sua volta e a tensão <b>inteira</b>: brilho forte.' : 'As outras duas <b>nem percebem</b>. É assim na sua casa.' };
  });
};
BW.ramos = function (el) {
  cena(el, [{ id: 'm', r: 'Ligação', op: ['em série', 'em paralelo'] }, { id: 'n', r: 'lâmpadas de 60 ohms', a: 1, b: 6, v: 1 }], s => {
    const c = s.m ? .2 : .2 / s.n, tot = s.m ? .2 * s.n : c, L = N_(s.n), dx = 190 / Math.max(s.n, 1); let b = R(0, 0, 230, 150, CEU);
    if (!s.m) b += FI('M88 126 H14 V48 H216 V126 H138', 1.2 + tot * 12) + L.map(i => LP(20 + dx * (i + .5), 45, .95, c * 4.6)).join('');
    else b += FI('M88 126 H14 V92 H' + (20 + dx * (s.n - .5)) + ' M138 126 H216 V18 H' + (20 + dx * .5), 1.2 + tot * 5) + L.map(i => FI(`M${20 + dx * (i + .5)} 18 V34 M${20 + dx * (i + .5)} 64 V92`, 2.2) + LP(20 + dx * (i + .5), 57, .95, .92)).join('');
    b += PL(112, 126, 1) + T(112, 147, '12 volts', { fs: 11 }) + lado(26, 'sai da fonte', dec(tot, 2) + ' A', AZ, 19) + lado(82, 'cada lâmpada', dec(c, 2) + ' A', LJ, 17);
    return { f: [345, 150, b], n: s.n == 1 ? 'Com uma só, tanto faz: 12 ÷ 60 = 0,2.' : s.m ? `As correntes <b>somam</b>: ${s.n} vezes 0,2. Por isso tomada tem limite.` : `Os freios somam: 12 ÷ ${s.n * 60}. Todas <b>enfraquecem</b>.` };
  });
};
BW.disjuntor = function (el) {
  const A = [['LED', 9], ['TV', 100], ['geladeira', 150], ['micro-ondas', 1400], ['ferro', 1200], ['secador', 1500]];
  cena(el, [{ id: 'l', r: 'Disjuntor do circuito', op: ['10 A', '16 A', '20 A'], v: 1 }, { id: 'n', r: 'Rede', op: ['127 V', '220 V'] }, ...A.map((a, i) => ({ id: 'a' + i, r: a[0], a: 0, b: 1, v: i < 3 ? 1 : 0, fmt: v => v ? 'ligado' : 'não' }))], s => {
    const V = [127, 220][s.n], L = [10, 16, 20][s.l], W = A.reduce((t, a, i) => t + a[1] * s['a' + i], 0), I = W / V, ca = I > L, X = 20, w = 200; let b = R(0, 0, 345, 118, CEU) + R(X, 34, w, 20, '#fff', { s: NV, w: 1.4, r: 4 }) + R(X, 34, w * lim(I / 30, 0, 1), 20, ca ? VM : I > L * .8 ? LJ : VD, { r: 4 }) + Ln(X + w * L / 30, 26, X + w * L / 30, 60, NV, 2.4) + T(X + w * L / 30, 20, 'limite ' + L, { fs: 11.5 }) + T(X, 76, `corrente: ${dec(I, 1)} ampères`, { fs: 13, a: 'start', c: ca ? VM : NV }) + T(X, 98, `potência: ${fmt(W)} watts`, { fs: 12, a: 'start', c: CZ }) + R(262, 18, 46, 78, '#EDF1F8', { s: NV, w: 1.8, r: 4 }) + R(275, ca ? 58 : 28, 20, 28, ca ? VM : VD, { s: NV, w: 1.4, r: 2 }) + T(285, 111, ca ? 'desarmou' : 'ligado', { fs: 12, c: ca ? VM : VD });
    return { f: [345, 118, b], n: ca ? `<b>Desarmou!</b> ${dec(I, 1)} passa de ${L}. O fio agradece. Não troque por um maior: desligue algo.` : I > L * .8 ? 'No limite: o fio já está <b>morno</b>.' : s.n ? 'Em 220, a mesma potência puxa <b>menos</b> corrente.' : 'Folgado. Ligue os que <b>esquentam</b>.' };
  });
};
BW.reparte = function (el) {
  const A = [['lâmpada antiga', 60, 5, 'luz', 'calor'], ['LED', 9, 33, 'luz', 'calor'], ['ventilador', 80, 60, 'movimento', 'calor e ruído'], ['caixa de som', 40, 3, 'som', 'calor'], ['chuveiro', 5500, 97, 'água quente', 'fio morno'], ['TV', 100, 20, 'luz e som', 'calor']];
  cena(el, [{ id: 'a', r: 'Aparelho', op: A.map(a => a[0]) }, { id: 'h', r: 'horas ligado', a: 1, b: 24, v: 5 }], s => {
    const a = A[s.a], u = a[1] * a[2] / 100, k = 84, hu = Math.max(3, k * a[2] / 100), hp = Math.max(3, k - hu), E = a[1] * s.h / 1000; let b = R(0, 0, 345, 156, CEU) + R(0, 34, 84, k, '#F2C54B') + Pa(`M84 34 C140 34 150 14 206 14 V${14 + hu} C150 ${14 + hu} 140 ${34 + hu} 84 ${34 + hu}z`, VD, 'none', 0) + Pa(`M84 ${34 + hu} C140 ${34 + hu} 150 ${132 - hp} 206 ${132 - hp} V132 C150 132 140 118 84 118z`, '#E58A7F', 'none', 0) + T(42, 72, fmt(a[1]) + ' W', { fs: 14 }) + T(42, 90, 'entram', { fs: 11 }) + T(212, 24, a[3], { fs: 13, a: 'start', c: VD }) + T(212, 42, `${a[2]}%: ${fmt(Math.round(u * 10) / 10)} W`, { fs: 12.5, a: 'start' }) + T(212, 116, a[4], { fs: 13, a: 'start', c: VM }) + T(212, 134, `${100 - a[2]}%: ${fmt(Math.round((a[1] - u) * 10) / 10)} W`, { fs: 12.5, a: 'start' }) + T(10, 150, `em ${s.h} h: ${dec(E, 2)} kWh`, { fs: 12, a: 'start' });
    return { f: [345, 156, b], n: s.a == 0 ? 'É um <b>aquecedor</b> que também ilumina. Compare com o LED.' : s.a == 1 ? 'Mesma luz da antiga, com 9 watts em vez de 60.' : s.a == 4 ? 'Eficiente, sim. Mas <b>5 500 watts</b> é muita pressa.' : s.a == 3 ? 'O som pede pouquíssima energia. O resto aquece a caixa.' : 'Verde: o que você queria. Vermelho: a <b>perda</b>. (Valores médios.)' };
  });
};
BW.mes = function (el) {
  const A = [['chuveiro', 5500, 120, 40], ['ferro', 1200, 180, 20], ['ar (motor)', 1000, 720, 300], ['geladeira (motor)', 120, 1440, 600], ['TV', 100, 1440, 240], ['LED', 9, 1440, 300]];
  cena(el, [{ id: 'a', r: 'Aparelho', op: A.map(a => a[0]) }, { id: 'm', r: 'minutos por dia', a: 10, b: 720, v: 40, st: 10 }, { id: 'd', r: 'dias no mês', a: 1, b: 30, v: 30 }], s => {
    const a = A[s.a], h = s.m / 60 * s.d, E = a[1] / 1000 * h; let b = R(0, 0, 345, 150, CEU) + T(62, 22, 'potência', { fs: 11.5, c: CZ }) + T(62, 44, dec(a[1] / 1000, a[1] < 100 ? 3 : 2) + ' kW', { fs: 16 }) + T(122, 42, '×', { fs: 18, c: LJ }) + T(180, 22, 'horas no mês', { fs: 11.5, c: CZ }) + T(180, 44, dec(h, 1) + ' h', { fs: 16 }) + T(234, 42, '=', { fs: 18, c: LJ }) + T(290, 22, 'energia', { fs: 11.5, c: CZ }) + T(290, 44, dec(E, 1) + ' kWh', { fs: 17, c: AZ }) + barra(14, 82, 317, E / 175, E > 60 ? VM : E > 25 ? LJ : VD, `parte de uma casa de 175 kWh: ${Math.round(E / 1.75)}%`) + T(172, 130, `na conta: ${rs(E * .9)}`, { fs: 18, c: LJ });
    return { f: [345, 150, b], n: s.a == 0 ? 'Pressa enorme, minutos contados. <b>Cada minuto</b> pesa.' : s.a == 3 ? 'O motor da geladeira roda uns <b>600 minutos</b> por dia. Ponha isso no controle.' : s.a == 5 ? 'Mesmo 12 horas por dia, o LED quase some da conta.' : 'Mude os minutos: dobrou o tempo, <b>dobrou</b> a energia. (kWh a R$ 0,90.)' };
  });
};
BW.conta = function (el) {
  cena(el, [{ id: 'p', r: 'pessoas', a: 1, b: 6, v: 4 }, { id: 'b', r: 'banho (minutos)', a: 3, b: 25, v: 10 }, { id: 'a', r: 'ar: horas por noite', a: 0, b: 10, v: 0 }, { id: 'g', r: 'geladeira (kWh/mês)', a: 20, b: 80, v: 36, st: 2 }, { id: 'l', r: 'lâmpadas antigas', a: 0, b: 8, v: 0 }], s => {
    const L = [['banho', 5.5 * s.p * s.b / 60 * 30, LJ], ['ar', s.a * .6 * 30, '#5B9BD5'], ['geladeira', s.g, '#7DB36A'], ['luz', s.l * .06 * 150 + (8 - s.l) * .009 * 150, '#F2C54B'], ['TV e resto', 25 + s.p * 5, '#A9A3CC']], S = L.reduce((t, l) => t + l[1], 0), m = Math.max(...L.map(l => l[1])), top = L.find(l => l[1] == m); let b = R(0, 0, 345, 156, CEU) + L.map((l, i) => T(74, 24 + i * 24, l[0], { fs: 12, a: 'end' }) + R(80, 12 + i * 24, Math.max(2, l[1] / Math.max(m, 120) * 92), 16, l[2], { r: 3 }) + T(84 + l[1] / Math.max(m, 120) * 92, 24 + i * 24, Math.round(l[1]), { fs: 11.5, a: 'start' })).join('') + T(110, 148, 'kWh por mês', { fs: 11, c: CZ });
    b += lado(34, 'total', Math.round(S) + ' kWh', AZ, 19) + lado(90, 'conta', 'R$ ' + Math.round(S * .9), LJ, 20); return { f: [345, 156, b], n: `Pesa mais: <b>${top[0]}</b>, com ${Math.round(m / S * 100)}%. ${top[0] == 'banho' ? 'Tire 3 minutos de cada um.' : top[0] == 'ar' ? 'Uma hora a menos já aparece.' : 'Comece sempre pela barra maior.'}` };
  });
};
BW.geladeira = function (el) {
  cena(el, [{ id: 'x', r: 'preço da A, a mais (R$)', a: 0, b: 1500, v: 500, st: 50, fmt: v => fmt(v) }, { id: 'a', r: 'A gasta (kWh/mês)', a: 15, b: 45, v: 23 }, { id: 'b', r: 'B gasta (kWh/mês)', a: 25, b: 80, v: 48 }], s => {
    const P = 2300, ca = P + s.x, X = v => 34 + v * 19, F = n => [ca + s.a * .9 * 12 * n, P + s.b * .9 * 12 * n], mx = Math.max(...F(15)) * 1.03, Y = v => 126 - v / mx * 108, d = (s.b - s.a) * 10.8, pg = d > 0 ? s.x / d : 99, [A, B] = F(15); let b = R(0, 0, 230, 156, CEU) + R(X(0), Y(ca), 7, 126 - Y(ca), 'none') + Ln(34, 14, 34, 126, NV, 1.6) + Ln(34, 126, 322 - 96, 126, NV, 1.6) + Pa(`M${X(0)} ${Y(ca)} L${X(10)} ${Y(F(10)[0])}`, 'none', VD, 3) + Pa(`M${X(0)} ${Y(P)} L${X(10)} ${Y(F(10)[1])}`, 'none', VM, 3) + (pg <= 10 ? C(X(pg), Y(F(pg)[0]), 5, LJ, '#fff', 1.5) : '') + T(X(10) - 4, Y(F(10)[0]) + (A < B ? 17 : -8), 'A', { fs: 14, c: VD }) + T(X(10) - 4, Y(F(10)[1]) + (A < B ? -8 : 17), 'B', { fs: 14, c: VM }) + N_(3).map(i => T(X(i * 5), 141, i * 5, { fs: 11 })).join('') + T(X(5), 154, 'anos', { fs: 11, c: CZ }) + T(40, 12, 'gasto somado', { fs: 11, a: 'start', c: CZ });
    b += lado(26, 'empatam em', pg > 30 ? 'nunca' : dec(pg, 1) + ' anos', LJ, 17) + lado(78, 'em 15 anos, A', (A < B ? 'poupa ' : 'perde ') , NV, 13) + T(276, 116, 'R$ ' + fmt(Math.round(Math.abs(B - A))), { fs: 17, c: A < B ? VD : VM });
    return { f: [345, 158, b], n: pg > 30 ? 'A gasta tanto quanto B: não vale pagar mais.' : pg > 15 ? 'O preço extra não volta antes de a geladeira acabar.' : `Depois de ${dec(pg, 1)} anos, a mais cara na loja vira a mais <b>barata</b>.` };
  });
};
BW.lampadas = function (el) {
  const L = [['antiga', 60, 4, 1000], ['fluorescente', 15, 12, 6000], ['LED', 9, 8, 25000]];
  cena(el, [{ id: 'n', r: 'lâmpadas', a: 1, b: 100, v: 10 }, { id: 'h', r: 'horas por dia', a: 1, b: 12, v: 5 }, { id: 'y', r: 'anos', a: 1, b: 10, v: 3 }], s => {
    const H = s.h * 365 * s.y, V = L.map(l => { const e = s.n * l[1] / 1000 * H * .9, t = Math.ceil(H / l[3]) * s.n; return [e, t * l[2], t]; }), m = Math.max(...V.map(v => v[0] + v[1])); let b = R(0, 0, 345, 146, CEU) + V.map((v, i) => T(12, 22 + i * 42, `${L[i][0]} (${L[i][1]} W)`, { fs: 12, a: 'start' }) + R(12, 28 + i * 42, v[0] / m * 215, 15, '#5B9BD5') + R(12 + v[0] / m * 215, 28 + i * 42, Math.max(1.5, v[1] / m * 215), 15, LJ) + T(335, 40 + i * 42, 'R$ ' + fmt(Math.round(v[0] + v[1])), { fs: 14, a: 'end', c: i == 2 ? VD : NV }) + T(335, 22 + i * 42, fmt(v[2]) + (v[2] > 1 ? ' compradas' : ' comprada'), { fs: 11, a: 'end', c: CZ })).join('') + R(12, 132, 10, 10, '#5B9BD5') + T(26, 141, 'energia', { fs: 11, a: 'start' }) + R(90, 132, 10, 10, LJ) + T(104, 141, 'lâmpadas', { fs: 11, a: 'start' });
    return { f: [345, 148, b], n: `Mesma luz. O LED poupa <b>R$ ${fmt(Math.round(V[0][0] + V[0][1] - V[2][0] - V[2][1]))}</b> contra a antiga. O caro nunca foi a lâmpada: foi a <b>luz</b>.` };
  });
};
BW.escola = function (el) {
  const A = [['desligar ar vazio', 300, 0], ['ar em 23 °C', 200, 0], ['abrir cortinas', 100, 0], ['trocar por LED', 375, 2400], ['limpar filtros', 75, 100], ['pintar telhado', 225, 4000]];
  cena(el, A.map((a, i) => ({ id: 'a' + i, r: a[0], a: 0, b: 1, v: 0, fmt: v => v ? 'sim' : 'não' })), s => {
    const on = A.filter((a, i) => s['a' + i]), k = on.reduce((t, a) => t + a[1], 0) * (on.length > 3 ? .9 : 1), c = on.reduce((t, a) => t + a[2], 0), p = k / 30, r = k * .9; let b = R(0, 0, 345, 146, CEU) + barra(14, 26, 317, 1 - k / 3000, p >= 20 ? VD : '#5B9BD5', `gasta ${fmt(Math.round(3000 - k))} kWh por mês`) + Ln(14 + 317 * .8, 20, 14 + 317 * .8, 46, VM, 2) + T(14 + 317 * .8, 58, 'meta: 20% a menos', { fs: 11, c: VM }) + T(62, 88, 'cortou', { fs: 11.5, c: CZ }) + T(62, 110, Math.round(p) + '%', { fs: 20, c: p >= 20 ? VD : NV }) + T(172, 88, 'poupa por mês', { fs: 11.5, c: CZ }) + T(172, 110, 'R$ ' + fmt(Math.round(r)), { fs: 18, c: LJ }) + T(284, 88, 'custo', { fs: 11.5, c: CZ }) + T(284, 110, c ? 'R$ ' + fmt(c) : 'zero', { fs: 18 }) + T(172, 137, c && r ? `volta em ${dec(c / r, 1)} meses` : r ? 'de graça!' : 'escolha as ações', { fs: 13 });
    return { f: [345, 146, b], n: !r ? 'A escola gasta 3 000 kWh. Ligue as ações.' : p >= 20 ? '<b>Meta batida!</b> Dá para bater gastando menos dinheiro? (Valores de exemplo.)' : c ? 'Ainda falta. Some as que são de <b>graça</b>.' : 'Só com hábitos já aparece. Falta um pouco para a meta.' };
  });
};
BW.pico = function (el) {
  const A = [['banhos', 5.5, 1, LJ, 19], ['máquina de lavar', 1, 1, '#5B9BD5', 19], ['ferro', 1.2, 1, '#A9A3CC', 20], ['carro elétrico', 3.5, 4, '#7DB36A', 18]], B = h => .3 + (h >= 18 && h <= 22 ? .5 : 0);
  cena(el, A.map((a, i) => ({ id: 'a' + i, r: a[0], a: 0, b: 23, v: a[4], fmt: v => v + ' h' })), s => {
    const X = h => 14 + h * 13.3, Y = v => 122 - v * 9; let tot = 0, pk = 0, mx = 0, b = R(0, 0, 345, 142, CEU) + R(X(18), 8, 13.3 * 3, 114, 'rgba(215,38,61,.13)') + T(X(19.5), 18, 'pico', { fs: 11, c: VM }); N_(24).forEach(h => { let y = 0; const add = (v, c) => { b += R(X(h) + 1, Y(y + v), 11.3, v * 9, c); y += v; }; add(B(h), '#C3CCDD'); A.forEach((a, i) => { if ((h - s['a' + i] + 24) % 24 < a[2]) add(a[1], a[3]); }); tot += y; mx = Math.max(mx, y); if (h >= 18 && h < 21) pk += y; }); b += Ln(14, 122, 333, 122, NV, 1.5) + [0, 6, 12, 18, 23].map(h => T(X(h) + 6, 136, h, { fs: 11 })).join('') + T(16, 18, `no pico: ${dec(pk, 1)} kWh`, { fs: 12, a: 'start' }) + T(16, 34, `maior barra: ${dec(mx, 1)} kW`, { fs: 12, a: 'start' });
    return { f: [345, 142, b], n: pk > 10 ? 'Tudo junto às 19 h: a rede <b>sua</b>. Leve o que puder para outra hora.' : pk > 5 ? 'Melhorou. O carro pode carregar de <b>madrugada</b>.' : `Espalhou bem! O gasto do dia é o mesmo, ${dec(tot, 0)} kWh, mas o pico <b>sumiu</b>.` };
  });
};
