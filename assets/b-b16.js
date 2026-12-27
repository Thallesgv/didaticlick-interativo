// B16 · Respiração e Excreção: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');

const VE = '#D7263D', AL = '#4A6FC9', RS = '#F4A39A', AR = '#CFE8F7';
const pulmao = (x, y, k, f) => G(x, y, k, Pa('M-6 -30 Q-34 -24 -38 14 Q-40 34 -8 24 Z', f, NV, 2) + Pa('M6 -30 Q34 -24 38 14 Q40 34 8 24 Z', f, NV, 2) + Pa('M0 -54 V-26 L-12 -12 M0 -26 L12 -12', 'none', NV, 4));

BW.gelo = function (el) {
  cena(el, [{ id: 'q', r: 'Dentro do balde', op: ['porquinho-da-índia', 'carvão aceso', 'nada'] }, { id: 'h', r: 'horas', a: 0, b: 10, v: 0 }], s => {
    const m = [.1, .1, .004][s.q] * s.h; let g = R(20, 16, 130, 92, '#DDEBF7', { r: 6, s: NV, w: 2 }); for (let i = 0; i < 22; i++) g += R(26 + (i % 6) * 20, 22 + Math.floor(i / 6) * 21, 17, 17, '#F5FBFF', { r: 3, s: '#9DB8D6', w: 1 }); g += R(50, 38, 70, 48, '#fff', { r: 4, s: NV, w: 1.6 });
    if (s.q == 0) g += El(85, 68, 24, 13, '#C98B52', NV, 1.4) + C(104, 62, 9, '#EBD3B8', NV, 1.3) + C(107, 60, 1.6, NV) + El(98, 53, 4, 3, '#C98B52', NV, 1); if (s.q == 1) for (let i = 0; i < 5; i++) g += R(62 + i * 9, 66 - (i % 2) * 7, 13, 11, i % 2 ? LJ : '#3B3B3B', { r: 3, s: NV, w: 1 });
    g += Ln(85, 108, 85, 116, NV, 4) + R(64, 118, 42, 26, '#fff', { r: 3, s: NV, w: 1.6 }) + R(65, 143 - 22 * lim(m, 0, 1), 40, 22 * lim(m, 0, 1), AZ, { r: 2 }) + T(262, 54, 'gelo derretido', { fs: 11, c: CZ }) + T(262, 86, fmt(Math.round(m * 1000)) + ' g', { fs: 26, c: AZ });
    return { f: [360, 150, g], n: (s.q == 0 ? 'O corpo quente derrete o gelo, hora após hora, e gasta <b>oxigênio</b>.' : s.q == 1 ? 'O carvão faz igual: gasta oxigênio, solta gás carbônico e <b>calor</b>.' : 'Sem nada dentro, quase nada derrete. É a <b>comparação</b>.') + ' (Valores de exemplo.)' };
  });
};
BW.area = function (el) {
  const A = [['minhoca', 'pele úmida', .12, 'Serve para corpo fino e pequeno. Se seca, sufoca.'], ['inseto', 'traqueias', .3, 'Tubinhos levam o ar direto às células. O sangue nem participa.'], ['peixe', 'brânquias', .5, 'Lâminas finas tiram o pouco oxigênio que há na água.'], ['gente', 'alvéolos', .95, 'Uma área enorme dobrada dentro do peito.']];
  cena(el, [{ id: 'q', r: 'Animal', op: A.map(a => a[0]) }], s => {
    const a = A[s.q]; let g = ''; if (s.q == 0) g = Pa('M20 74 Q44 40 70 70 T124 66', 'none', '#D98C86', 16) + Pa('M20 74 Q44 40 70 70 T124 66', 'none', '#B9635C', 1.5);
    if (s.q == 1) { g = El(76, 64, 52, 24, '#9BC58B', NV, 2) + C(132, 58, 13, '#7FAE6E', NV, 2); for (let i = 0; i < 5; i++) g += Pa(`M${40 + i * 18} 86 V68 L${34 + i * 18} 56 M${40 + i * 18} 68 L${46 + i * 18} 56`, 'none', AZ, 2.4); }
    if (s.q == 2) { g = El(74, 64, 54, 26, '#8FB6DE', NV, 2) + Pa('M26 64 L6 44 V84 Z', '#8FB6DE', NV, 2) + C(112, 56, 3, NV); for (let i = 0; i < 5; i++) g += Pa(`M${84 + i * 4} 46 q9 18 0 36`, 'none', VE, 2); }
    if (s.q == 3) g = pulmao(74, 72, 1.15, RS); g += T(262, 38, a[1], { fs: 14 }) + T(262, 66, 'área para trocar', { fs: 11, c: CZ }) + barra(186, 74, 152, 12, a[2], VD); return { f: [360, 122, g], n: a[3] + ' (Escala ilustrativa.)' };
  });
};
BW.foles = function (el) {
  cena(el, [{ id: 'k', r: 'puxe o diafragma', a: 0, b: 10, v: 0 }], s => {
    const k = s.k / 10, y = 84 + k * 26; let g = Pa(`M50 30 Q30 60 30 ${y + 6} M150 30 Q170 60 170 ${y + 6}`, 'none', NV, 3) + pulmao(100, 66 + k * 5, .86 + k * .3, RS) + Pa(`M30 ${y + 6} Q100 ${y - 24 + k * 26} 170 ${y + 6}`, 'none', LJ, 6) + T(100, 140, 'diafragma', { fs: 11, c: LJ });
    g += T(270, 38, 'espaço no peito', { fs: 11, c: CZ }) + barra(198, 44, 144, 12, .45 + k * .5, AZ) + T(270, 84, 'pressão dentro', { fs: 11, c: CZ }) + barra(198, 90, 144, 12, .75 - k * .35, VM);
    return { f: [360, 146, g], n: s.k == 0 ? 'Solto, o diafragma sobe em forma de cúpula. O ar <b>saiu</b>.' : s.k < 7 ? 'Ele desce, o peito cresce e a pressão cai. O ar <b>entra sozinho</b>.' : 'Cheio! O pulmão não tem músculo: quem puxa é o diafragma.' };
  });
};
BW.bolha = function (el) {
  cena(el, [{ id: 'q', r: 'Alvéolos', op: ['com surfactante', 'sem surfactante'] }, { id: 'f', r: 'ar soltado', a: 0, b: 10, v: 0 }], s => {
    const f = s.f / 10, r1 = 30 * (1 - f * (s.q ? .98 : .35)), r2 = 19 * (1 - f * (s.q ? 1.5 : .35)), a = lim(r1, 4, 40), c = lim(r2, 3, 40); let g = Pa('M60 14 V46 M150 14 V46', 'none', NV, 5) + C(60, 46 + a, a, AR, s.q ? VM : VD, 5) + C(150, 46 + c, c, AR, s.q ? VM : VD, 5) + T(105, 126, 'grande e pequeno', { fs: 11, c: CZ });
    const e = s.q ? .3 + f * .7 : .3 + f * .08; g += T(272, 40, 'esforço para', { fs: 11, c: CZ }) + T(272, 55, 'encher de novo', { fs: 11, c: CZ }) + barra(200, 64, 144, 12, e, s.q ? VM : VD); return { f: [360, 134, g], n: s.q ? (s.f > 6 ? 'Fecharam! Cada respiração é como encher uma <b>bexiga nova</b>.' : 'A película de água puxa a parede para dentro.') : 'A espuma natural enfraquece o puxão da água. Eles <b>não fecham</b>.' };
  });
};
BW.co2 = function (el) {
  cena(el, [{ id: 'q', r: 'Mude no ar', op: ['gás carbônico', 'oxigênio'] }, { id: 'v', r: 'mudança', a: 0, b: 6, v: 0 }], s => {
    const v = s.q ? 6 + Math.exp((s.v - 3.4) * .9) * .9 : 6 + s.v * s.v * 1.3, X = i => 34 + i * 27, Y = l => 104 - l * 1.6, P = [], Q = []; for (let i = 0; i <= 6; i += .2) { P.push([X(i), Y(6 + i * i * 1.3)]); Q.push([X(i), Y(6 + Math.exp((i - 3.4) * .9) * .9)]); }
    let g = Ln(34, 104, 206, 104, NV, 2) + Ln(34, 12, 34, 104, NV, 2) + Pt(P, s.q ? '#EBC3C8' : VM, 3) + Pt(Q, s.q ? AZ : '#C5D3F2', 3) + C(X(s.v), Y(v), 6, LJ, NV, 1.5) + T(120, 120, 'mais alterado', { fs: 10, c: CZ }) + T(280, 46, 'litros por minuto', { fs: 11, c: CZ }) + T(280, 80, dec(v, 0), { fs: 30, c: s.q ? AZ : VM });
    return { f: [360, 128, g], n: (s.q ? (s.v < 4 ? 'O oxigênio cai, e o corpo quase <b>não percebe</b>. Perigo!' : 'Só com muito pouco oxigênio a respiração dispara.') : s.v < 1 ? 'Ar comum: respiração calma.' : 'Um pouco mais de gás carbônico, e o fôlego <b>dispara</b>.') + ' (Curvas ilustrativas.)' };
  });
};
BW.prende = function (el) {
  cena(el, [{ id: 'q', r: 'Antes do mergulho', op: ['respirou normal', 'soprou muito'] }, { id: 't1', r: 'segundos sem ar', a: 0, b: 120, st: 5, v: 0 }], s => {
    const c = (s.q ? 18 : 40) + s.t1 * .28, o = 100 - s.t1 * .62, av = c > 50, ap = o < 38; let g = T(90, 26, 'gás carbônico', { fs: 11, c: VM }) + barra(20, 32, 140, 14, c / 80, VM) + Ln(20 + 140 * 50 / 80, 31, 20 + 140 * 50 / 80, 52, NV, 2) + T(108, 66, 'alarme', { fs: 10, c: NV }) + T(90, 92, 'oxigênio', { fs: 11, c: AZ }) + barra(20, 98, 140, 14, o / 100, AZ) + Ln(20 + 140 * .38, 97, 20 + 140 * .38, 118, NV, 2) + T(74, 131, 'desmaio', { fs: 10 });
    g += R(196, 24, 148, 88, ap ? '#F9D3D8' : av ? '#FFF0D6' : '#DDF3E4', { r: 10, s: NV, w: 1.6 }) + T(270, 74, ap ? 'desmaiou' : av ? 'preciso de ar!' : 'tudo calmo', { fs: 16, c: ap ? VM : NV }); return { f: [360, 138, g], n: (ap && !av ? 'Desmaiou <b>sem aviso</b>, debaixo d’água. Nunca sopre muito antes de mergulhar.' : ap ? 'O alarme tocou bem antes: a pessoa já teria subido.' : av ? 'O <b>gás carbônico</b> toca o alarme, não a falta de oxigênio.' : s.q ? 'Soprar joga fora o gás carbônico. O oxigênio quase não aumenta.' : 'Ainda dá para esperar.') + ' (Valores de exemplo.)' };
  });
};
BW.fumo = function (el) {
  cena(el, [{ id: 'c', r: 'cigarros por dia', a: 0, b: 40, st: 5, v: 0 }, { id: 'p', r: 'Parou de fumar?', op: ['não', 'há 10 anos'] }], s => {
    const r = 1 + s.c * .6 * (s.p ? .45 : 1); let g = pulmao(76, 74, 1.1, `rgb(${244 - s.c * 3.6},${163 - s.c * 2.4},${154 - s.c * 2.2})`); for (let i = 0; i < s.c * .7; i++) g += C(44 + acaso(i) * 64, 52 + acaso(i + 50) * 44, 1.8, '#2B2B2B'); g += T(262, 46, 'risco de câncer', { fs: 11, c: CZ }) + T(262, 60, 'de pulmão', { fs: 11, c: CZ }) + T(262, 94, dec(r, 0) + ' vezes', { fs: 25, c: r > 5 ? VM : VD });
    return { f: [360, 128, g], n: (s.c == 0 ? 'Quem não fuma é a base da comparação: 1 vez.' : s.p ? 'Parar <b>baixa</b> o risco, ano após ano. Sempre vale a pena.' : 'Quanto mais cigarros, maior o risco. Foi essa <b>escada</b> que convenceu os médicos.') + ' (Números ilustrativos.)' };
  });
};
BW.enfis = function (el) {
  cena(el, [{ id: 'q', r: 'Pulmão', op: ['saudável', 'asma na crise', 'enfisema', 'pneumonia'] }], s => {
    const N = [['Cachos de bolhas pequenas: muita parede para trocar.', .95, .95], ['Os tubos se <b>apertam</b> e fazem muco. O ar custa a sair, e chia. A bombinha abre.', .4, .95], ['As paredes se rompem, e muitas bolhas viram uma só. <b>Não volta</b>.', .55, .3], ['As bolhas se enchem de líquido e pus. Bactéria se trata com antibiótico.', .85, .45]][s.q]; const tub = s.q == 1 ? 3 : 12; let g = Pa('M20 60 H86', 'none', NV, tub + 4) + Pa('M20 60 H88', 'none', s.q == 1 ? '#F2C24B' : AR, tub);
    if (s.q == 2) g += C(124, 60, 38, AR, NV, 2.4); else for (const [x, y] of [[100, 60], [116, 38], [118, 82], [138, 54], [142, 78], [140, 32]]) g += C(x, y, 13, s.q == 3 ? '#EBDD8A' : AR, NV, 2.2);
    g += T(268, 34, 'passagem do ar', { fs: 11, c: CZ }) + barra(194, 40, 148, 12, N[1], AZ) + T(268, 80, 'área de troca', { fs: 11, c: CZ }) + barra(194, 86, 148, 12, N[2], VD); return { f: [360, 118, g], n: N[0] + ' (Escala ilustrativa.)' };
  });
};
BW.nefron = function (el) {
  const E = [[46, 38, 'O sangue entra num novelo de capilares, com <b>força</b>.'], [62, 50, '<b>Filtra:</b> água, sais, glicose e ureia passam. Célula e proteína, não.'], [112, 36, '<b>Recupera:</b> glicose e quase toda a água voltam ao sangue.'], [152, 118, 'A <b>alça</b> desce por uma região cada vez mais salgada, e a água sai.'], [214, 40, 'Últimos ajustes de sal e de ácido.'], [244, 122, 'O que sobrou é <b>urina</b>. Vai para a bexiga.']];
  cena(el, [{ id: 'k', r: 'etapa', a: 0, b: 5, v: 0 }], s => {
    const e = E[s.k], L = [100, 100, 34, 18, 6, 1]; let g = R(4, 74, 262, 62, '#FCE9D2', { r: 0 }) + Pa('M30 14 Q34 30 40 34 M56 18 Q54 28 50 32', 'none', VM, 4) + Pa('M62 24 Q24 14 26 42 Q30 64 64 56', 'none', NV, 3) + Pa('M40 34 q-8 10 4 12 q12 2 8 -8 q-4 -10 -10 2 q0 12 14 6', 'none', VM, 3) + Pa('M64 42 H84 q8 -20 14 0 t14 0 t14 0 H140 V112 Q152 128 164 112 V42 H186 q8 -18 14 0 t14 0 H244 V130', 'none', '#D9A441', 8) + Pa('M64 42 H84 q8 -20 14 0 t14 0 t14 0 H140 V112 Q152 128 164 112 V42 H186 q8 -18 14 0 t14 0 H244 V130', 'none', '#FFF3C9', 4) + C(e[0], e[1], 8, AZ, AM, 3);
    g += T(312, 46, 'de cada 100', { fs: 10, c: CZ }) + T(312, 60, 'de água, restam', { fs: 10, c: CZ }) + T(312, 92, L[s.k], { fs: 28, c: AZ }); return { f: [360, 140, g], n: e[2] + ' (Valores aproximados.)' };
  });
};
BW.filtro = function (el) {
  const A = [['água', 3, AZ, 1, .99, 'Passa quase toda e quase toda volta.'], ['glicose', 5, '#E0A800', 1, 1, 'Passa e volta inteira. Glicose na urina é sinal de <b>diabetes</b>.'], ['ureia', 4, VD, 1, .5, 'Lixo da proteína. Metade vai embora.'], ['proteína', 11, '#8E4B9E', 0, 0, 'Grande demais. Se aparece na urina, o filtro está <b>furado</b>.'], ['hemácia', 14, VE, 0, 0, 'É uma célula inteira: não passa. Sangue na urina pede médico.']];
  cena(el, [{ id: 'q', r: 'O que chega', op: A.map(a => a[0]) }], s => {
    const a = A[s.q]; let g = R(10, 10, 200, 40, '#FBD9D5', { r: 4 }) + T(40, 24, 'sangue', { fs: 10, c: CZ }); for (let i = 0; i < 9; i++) g += R(10 + i * 23, 52, 15, 8, NV, { r: 2 }); g += R(10, 62, 200, 48, '#FFF3C9', { r: 4 }) + T(40, 104, 'filtrado', { fs: 10, c: CZ }); for (let i = 0; i < 6; i++) { g += C(76 + i * 23, a[3] && i % 2 ? 82 : 34, a[1], a[2], NV, 1); }
    g += T(284, 40, 'passa?', { fs: 11, c: CZ }) + T(284, 62, a[3] ? 'sim' : 'não', { fs: 20, c: a[3] ? VD : VM }) + T(284, 88, 'volta ao sangue', { fs: 11, c: CZ }) + T(284, 110, a[3] ? Math.round(a[4] * 100) + '%' : 'nem saiu', { fs: 18, c: AZ }); return { f: [360, 120, g], n: a[5] + ' (Valores aproximados.)' };
  });
};
BW.sede = function (el) {
  cena(el, [{ id: 'w', r: 'copos de água', a: 0, b: 12, v: 6 }, { id: 'q', r: 'Dia', op: ['fresco', 'quente, com jogo'] }], s => {
    const x = lim((s.w - (s.q ? 7 : 3)) / 7, -.4, 1), h = lim(.7 - x * .75, .04, 1), v = lim(.5 + x * 2.2, .45, 2.8), L = 88 - h * 38; let g = R(34, 16, 54, 96, '#fff', { r: 6, s: NV, w: 2 }) + R(36, 110 - 34 * v, 50, 34 * v, `hsl(46,90%,${L}%)`, { r: 4 }) + T(61, 128, 'urina do dia', { fs: 10, c: CZ }) + T(226, 38, 'hormônio ADH', { fs: 11, c: CZ }) + barra(126, 46, 200, 13, h, LJ) + T(226, 88, 'volume de urina', { fs: 11, c: CZ }) + T(226, 116, dec(v, 1) + ' L', { fs: 23, c: AZ });
    return { f: [360, 134, g], n: (h > .7 ? 'Falta água: muito ADH, urina <b>pouca e escura</b>. Beba!' : h < .3 ? 'Sobra água: pouco ADH, urina <b>muita e clara</b>.' : 'Equilíbrio: urina amarelo-clara.') + ' (Valores de exemplo.)' };
  });
};
BW.rato = function (el) {
  const A = [['castor', .1, .2, 'Vive na água: alça curta, urina fraca.'], ['gente', .24, .42, 'Nem beber água do mar ela aguenta: gasta mais água do que ganha.'], ['rato-canguru', .95, .98, 'A alça comprida poupa cada gota. Ele <b>não precisa beber</b>.']];
  cena(el, [{ id: 'q', r: 'Animal', op: A.map(a => a[0]), v: 1 }], s => {
    const a = A[s.q], y = 30 + a[2] * 88; let g = R(10, 6, 140, 34, '#F9D3C5', { r: 4 }) + R(10, 40, 140, 88, '#FCE9A9', { r: 4 }) + T(40, 24, 'casca', { fs: 10, c: CZ }) + T(56, 120, 'miolo salgado', { fs: 10, c: CZ, a: 'middle' }) + Pa(`M90 18 V${y - 8} Q99 ${y + 6} 108 ${y - 8} V18`, 'none', AZ, 5) + T(260, 46, 'força da urina', { fs: 11, c: CZ }) + barra(180, 54, 160, 14, a[1], LJ) + T(260, 98, a[0], { fs: 17 }); return { f: [360, 134, g], n: a[3] + ' (Escala ilustrativa.)' };
  });
};
BW.dialise = function (el) {
  cena(el, [{ id: 'h', r: 'horas na máquina', a: 0, b: 4, st: .5, v: 0 }, { id: 'q', r: 'Líquido do outro lado', op: ['limpo, sempre trocado', 'parado'] }], s => {
    const u = s.q ? .5 + .5 * Math.exp(-s.h * 1.2) : Math.exp(-s.h * .3), o = s.q ? 1 - u : .06; let g = R(16, 14, 92, 96, '#FBD9D5', { r: 6, s: NV, w: 1.6 }) + R(112, 14, 92, 96, '#DDEBF7', { r: 6, s: NV, w: 1.6 }) + Pa('M110 14 V110', 'none', NV, 3) + Pa('M110 18 V106', 'none', '#fff', 1.4); for (let i = 0; i < 24 * u; i++) g += C(26 + acaso(i) * 72, 34 + acaso(i + 99) * 68, 3.4, VD); for (let i = 0; i < 24 * o; i++) g += C(122 + acaso(i + 40) * 72, 34 + acaso(i + 70) * 68, 3.4, VD); for (let i = 0; i < 3; i++) g += El(36 + i * 26, 60 + (i % 2) * 22, 9, 6, VE, NV, 1);
    g += T(62, 28, 'sangue', { fs: 10, c: CZ }) + T(158, 28, 'líquido', { fs: 10, c: CZ }) + T(284, 50, 'ureia que resta', { fs: 11, c: CZ }) + T(284, 84, Math.round(u * 100) + '%', { fs: 28, c: VD }); return { f: [360, 120, g], n: (s.q ? 'Ficou igual dos dois lados: <b>parou de sair</b>.' : 'A ureia atravessa a membrana. A hemácia, não.') + ' (Valores de exemplo.)' };
  });
};
BW.creat = function (el) {
  cena(el, [{ id: 'f', r: 'rim que ainda funciona', a: 10, b: 100, st: 5, v: 100, u: '%' }], s => {
    const X = f => 214 - f * 1.75, Y = c => 104 - c * 9, P = []; for (let f = 10; f <= 100; f += 2) P.push([X(f), Y(100 / f)]); const c = 100 / s.f; let g = R(X(50), 12, X(10) - X(50), 92, '#FDE8EA') + Ln(34, 104, 210, 104, NV, 2) + Ln(34, 10, 34, 104, NV, 2) + Pt(P, VM, 3) + C(X(s.f), Y(c), 6, LJ, NV, 1.5) + T(70, 120, 'saudável', { fs: 10, c: VD }) + T(178, 120, 'falência', { fs: 10, c: VM }) + T(284, 46, 'creatinina', { fs: 11, c: CZ }) + T(284, 80, dec(c, 1) + ' vezes', { fs: 21, c: c > 2 ? VM : VD });
    return { f: [360, 128, g], n: s.f > 60 ? 'O rim tem <b>folga</b>: dá para doar um e viver bem.' : s.f > 25 ? 'Já perdeu metade, e a pessoa ainda <b>não sente nada</b>. Só o exame mostra.' : 'O lixo se acumula depressa. É hora de diálise ou transplante.' };
  });
};
BW.bolsa = function (el) {
  cena(el, [{ id: 'f', r: 'apertos por minuto', a: 0, b: 40, st: 2, v: 0 }], s => {
    const c = s.f < 4 ? 100 : lim(40 * 16 / s.f, 16, 100), ok = c > 30 && c < 52; let g = El(60, 60, 34, 20, '#8FB6DE', NV, 2) + Pa('M94 60 H150', 'none', NV, 5) + pulmao(180, 74, .8, ok ? RS : c > 52 ? '#A9A9D6' : '#F7C9A8') + Pa('M30 86 q18 -8 24 -8 M90 86 q-18 -8 -24 -8', 'none', '#E2A272', 9) + T(290, 42, 'gás carbônico', { fs: 11, c: CZ }) + barra(236, 50, 108, 13, c / 100, ok ? VD : VM) + T(290, 94, ok ? 'na faixa' : c > 52 ? 'alto' : 'baixo', { fs: 18, c: ok ? VD : VM });
    return { f: [360, 124, g], n: (s.f < 4 ? 'Músculos parados. O gás carbônico sobe sem freio.' : c > 52 ? 'Pouco ar: o sangue fica <b>ácido</b>.' : ok ? 'Bom ritmo! Agora mantenha por horas. Os estudantes se revezavam.' : 'Rápido demais também faz mal.') + ' (Valores de exemplo.)' };
  });
};
