// B13 · Tecidos: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');

const PELE = '#FBD3AE', ROSA = '#F4A6A0', bloco = (x, y, w, h, f = PELE, n = 1) => R(x, y, w, h, f, { r: Math.min(w, h) * .25, s: NV, w: 1.2 }) + (n ? El(x + w / 2, y + h * (h > w ? .7 : .5), Math.min(w * .28, 7), Math.min(h * .3, 5), '#7A5FB0') : '');
const fibra = (x1, x2, y, a, c, w = 3) => Pa(`M${x1} ${y} q${(x2 - x1) / 4} ${-a} ${(x2 - x1) / 2} 0 t${(x2 - x1) / 2} 0`, 'none', c, w);

BW.epit = function (el) {
  cena(el, [{ id: 'q', r: 'Forma', op: ['achatado', 'cúbico', 'alto', 'em camadas'] }], s => {
    let g = R(20, 100, 210, 5, LJ, { r: 2 }) + T(20, 122, 'lâmina basal', { fs: 11, a: 'start', c: LJ });
    if (s.q == 0) for (let i = 0; i < 5; i++) g += bloco(20 + i * 42, 88, 41, 12);
    if (s.q == 1) for (let i = 0; i < 7; i++) g += bloco(20 + i * 30, 70, 29, 30);
    if (s.q == 2) for (let i = 0; i < 9; i++) g += bloco(20 + i * 23.3, 36, 22.3, 64) + [3, 8, 13, 18].map(k => Ln(20 + i * 23.3 + k, 36, 20 + i * 23.3 + k, 29, NV, 1.4)).join('');
    if (s.q == 3) { for (let i = 0; i < 9; i++) g += bloco(20 + i * 23.3, 78, 22.3, 22); for (let i = 0; i < 7; i++) g += bloco(20 + i * 30, 60, 29, 17); for (let i = 0; i < 5; i++) g += bloco(20 + i * 42, 48, 41, 11) + bloco(20 + i * 42, 38, 41, 9, '#EBC9A0', 0) + bloco(20 + i * 42, 29, 41, 8, '#DDB88C', 0); }
    g += T(296, 44, 'bom para', { fs: 11, c: CZ }) + T(296, 66, ['passar', 'fabricar', 'absorver', 'proteger'][s.q], { fs: 17, c: LJ }) + T(296, 94, ['pulmão', 'rim', 'intestino', 'pele'][s.q], { fs: 13 });
    return { f: [360, 132, g], n: ['Fininho como papel: o oxigênio <b>atravessa</b> num instante.', 'Cubinhos com espaço para trabalhar: forram os canais do rim e as glândulas.', 'Células altas, com dedinhos em cima (<b>microvilosidades</b>), que aumentam a área.', 'Muitas camadas: as de cima se gastam, e as de baixo <b>repõem</b>.'][s.q] };
  });
};
BW.renova = function (el) {
  cena(el, [{ id: 'd', r: 'dia', a: 0, b: 5, v: 0 }], s => {
    const P = []; for (let i = 0; i < 12; i++) P.push(i < 4 ? [70 + 0 * i, 116 - i * 11] : i < 10 ? [84, 72 - (i - 4) * 10] : [98 + (i - 10) * 12, 14]);
    let g = Pa('M58 126 V70 H74 V22 Q74 4 100 4 Q126 4 126 22 V70 H142 V126', '#FCE6E2', NV, 1.6);
    const m = s.d * 2.4, u = i => { const v = lim(i, 0, 11), a = Math.floor(v), f = v - a, p = P[a], q = P[Math.min(11, a + 1)]; return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]; };
    for (let i = 0; i < 12; i++) { const p = P[i]; g += C(p[0], p[1], 5, i < 2 ? '#8CCB9B' : PELE, NV, 1); }
    if (m < 11.5) { const p = u(m); g += C(p[0], p[1], 6.5, VM, NV, 1.4); } else g += C(154, 20, 6.5, VM, NV, 1.4) + T(166, 24, 'cai', { fs: 11, a: 'start', c: VM });
    g += T(160, 112, 'fábrica', { fs: 11, a: 'start', c: VD }) + T(290, 44, 'dia', { fs: 12, c: CZ }) + T(290, 84, s.d, { fs: 34, c: LJ });
    return { f: [360, 132, g], n: ['Uma célula nasce no fundo e recebe a tinta vermelha.', 'As que nascem depois a empurram para cima.', 'Ela sobe a parede.', 'Já trabalha, absorvendo comida.', 'Chegou perto do topo.', '<b>Caiu</b> e foi embora com as fezes. Outra já ocupa o lugar.'][s.d] + ' (Ritmo aproximado.)' };
  });
};
BW.colageno = function (el) {
  cena(el, [{ id: 'c', r: 'Vitamina C', op: ['com', 'sem'] }, { id: 'm', r: 'meses', a: 0, b: 4, v: 0 }], s => {
    const f = s.c ? 1 - s.m * .2 : 1; let g = R(20, 22, 200, 92, '#FCE6E2', { r: 8, s: NV, w: 1.4 });
    for (let i = 0; i < 7; i++) { if (i / 7 < f) g += fibra(24, 216, 34 + i * 11.5, 7, i % 2 ? '#C98B6B' : '#E0A583', 5); else g += [30, 86, 150].map(x => fibra(x, x + 28, 34 + i * 11.5, 4, '#E7C7B5', 2)).join(''); }
    if (s.c && s.m > 2) g += Pa('M120 22 l-8 22 l12 18 l-10 24 l6 28', 'none', VM, 4);
    g += T(292, 40, 'força', { fs: 12, c: CZ }) + barra(240, 50, 104, 12, f, f > .5 ? VD : VM) + T(292, 92, ['normal', 'normal', 'caindo', 'fraca', 'fraca'][s.c ? s.m : 0], { fs: 15, c: f > .5 ? VD : VM });
    return { f: [360, 128, g], n: s.c ? ['Ainda há estoque de vitamina.', 'O colágeno novo sai mal amarrado.', 'Gengiva sangra e a pele machuca à toa.', 'Uma <b>cicatriz antiga</b> começa a abrir.', 'Sem reposição, o tecido se desfaz. Vitamina C resolve.'][s.m] : 'Todo mês parte do colágeno é trocada, e a vitamina C ajuda a <b>amarrar</b> o novo.', };
  });
};
BW.pele = function (el) {
  cena(el, [{ id: 'q', r: 'Camada', op: ['epiderme', 'derme', 'hipoderme'] }], s => {
    const o = k => s.q == k ? LJ : NV, w = k => s.q == k ? 3 : 1; let g = R(16, 12, 200, 24, PELE, { r: 0, s: o(0), w: w(0) }) + R(16, 38, 200, 48, ROSA, { r: 0, s: o(1), w: w(1) }) + R(16, 88, 200, 40, '#FCE9A9', { r: 0, s: o(2), w: w(2) });
    for (let i = 0; i < 16; i++) g += C(23 + i * 12.4, 30, 3.6, '#C98B6B', NV, .6); for (let i = 0; i < 4; i++) g += fibra(20, 212, 48 + i * 10, 5, '#D9776E', 1.6); for (let i = 0; i < 8; i++) g += C(30 + i * 24.5, 108, 11, '#FFF7DC', '#C9A227', 1.2);
    g += Pa('M60 80 V16 M60 4 V16', 'none', MR, 3) + Pa('M130 84 q10 -14 0 -22 q-10 -10 0 -24 V12', 'none', AZ, 2.4) + Pa('M170 84 q12 -16 24 0', 'none', VM, 3);
    g += T(288, 50, 'tecido', { fs: 11, c: CZ }) + T(288, 74, ['epitelial', 'conjuntivo', 'adiposo'][s.q], { fs: 18, c: LJ });
    return { f: [360, 136, g], n: ['Casca viva. <b>Sem vasos</b>: um arranhão raso nem sangra.', 'Colágeno, vasos, nervos, raiz do pelo e glândula de suor. Aqui o corte <b>sangra</b>.', 'Gordura: reserva, almofada e cobertor. Muita gente a conta à parte da pele.'][s.q] };
  });
};
BW.gordura = function (el) {
  cena(el, [{ id: 'q', r: 'Tipo', op: ['branca', 'marrom'] }, { id: 'e', r: 'energia guardada', a: 0, b: 10, v: 5 }], s => {
    const t = s.e / 10; let g = ''; if (!s.q) { const r = 20 + 32 * t; g += C(100, 66, r, '#FFF7DC', NV, 1.6) + C(100, 66, r - 4, '#F9D65C') + El(100 + r - 4, 66, 4, 9, '#7A5FB0'); } else { g += C(100, 66, 44, '#D9A679', NV, 1.6) + C(100, 66, 9, '#7A5FB0'); for (let i = 0; i < 12; i++) { const a = i * .5236, d = i % 2 ? 32 : 21; g += i % 3 ? C(100 + d * Math.cos(a), 66 + d * Math.sin(a), 2 + 5 * t, '#F9D65C', NV, .6) : El(100 + d * Math.cos(a), 66 + d * Math.sin(a), 8, 4, '#8A3B2E'); } }
    g += T(270, 40, s.q ? 'calor' : 'reserva', { fs: 13, c: CZ }) + barra(200, 52, 140, 14, s.q ? .8 * t + .1 : t, s.q ? VM : AM) + T(270, 98, s.q ? 'várias gotas' : 'uma gota só', { fs: 14 });
    return { f: [360, 132, g], n: s.q ? 'Cheia de <b>mitocôndrias</b> (em vermelho), que queimam gordura só para aquecer. Bebês têm bastante.' : t < .3 ? 'Quase vazia. A célula <b>não some</b>: murcha.' : 'Uma gota enorme empurra o núcleo para o canto. Engordar enche as células; emagrecer as esvazia.' };
  });
};
BW.parab = function (el) {
  const rato = (x, y, k, c) => G(x, y, k, Pa('M30 10 q26 10 34 -8', 'none', NV, 2.4) + El(0, 4, 32, 20, c, NV, 2) + C(-32, -2, 12, c, NV, 2) + C(-30, -14, 6, c, NV, 1.6) + C(-37, -4, 1.8, NV));
  cena(el, [{ id: 'q', r: 'Rato 1', op: ['magro', 'sem hormônio', 'sem antena'] }, { id: 'p', r: 'Rato 2', op: ['magro', 'sem hormônio', 'sem antena'], v: 1 }, { id: 'j', bt: 'Ligar ou separar o sangue', c: 'alt', on: s => { s.j = s.j ? 0 : 1; } }], s => {
    const X = [s.q, s.p], nivel = i => [1, 0, 3][X[i]], sg = Math.max(nivel(0), nivel(1)), R1 = X.map((v, i) => { const h = s.j ? sg : nivel(i); return v == 2 ? 0 : h == 0 ? 0 : h > 1 ? 2 : 1; }); let g = '';
    X.forEach((v, i) => { const x = 95 + i * 170, k = [1.35, 1, .68][R1[i]]; g += rato(x, 62, k, ['#D8C7B0', '#F3C98B', '#B9C6DE'][v]) + T(x, 116, ['come sem parar', 'come normal', 'para de comer'][R1[i]], { fs: 12.5, c: [LJ, VD, VM][R1[i]] }); });
    if (s.j) g += Pa('M126 78 Q180 104 234 78', 'none', VM, 4);
    return { f: [360, 126, g], n: s.j ? (R1.includes(2) ? 'Quem não tem antena fabrica hormônio <b>demais</b>. O sangue leva o recado ao vizinho, que perde a fome.' : sg == 0 ? 'Nenhum dos dois fabrica: nada muda.' : X.includes(1) ? 'O vizinho empresta o hormônio, e a fome <b>se acalma</b>.' : 'Nada muda.') : 'Escolha os dois ratos e ligue a circulação.' };
  });
};
BW.osso = function (el) {
  cena(el, [{ id: 'q', r: 'Tirar do osso', op: ['nada', 'os minerais', 'o colágeno'] }, { id: 'f', r: 'força', a: 0, b: 10, v: 0, u: '' }], s => {
    const t = s.f / 10, q = s.q == 2 && t > .3, d = s.q == 1 ? 38 * t : 3 * t, c = ['#F3E9D2', '#F0C9A8', '#FFFFFF'][s.q]; let g = R(24, 96, 16, 28, CZ, { r: 2 }) + R(220, 96, 16, 28, CZ, { r: 2 });
    const o = (a, b, x, y, r) => G(x, y, 1, R(a, -8, b - a, 16, c, { r: 4, s: NV, w: 1.6 }), r);
    if (q) g += o(-104, 0, 128, 100, 10) + o(0, 104, 132, 100, -10) + Pa('M126 70 l6 10 l-8 8', 'none', VM, 2.5); else g += Pa(`M26 88 Q130 ${88 + 2 * d} 234 88`, 'none', NV, 19) + Pa(`M26 88 Q130 ${88 + 2 * d} 234 88`, 'none', c, 15.5);
    if (s.f && !q) { const y = 46 + d * .7; g += Ln(130, 20, 130, y, VM, 4) + `<polygon points="130,${y + 9} 122,${y - 2} 138,${y - 2}" fill="${VM}"/>`; }; g += T(300, 60, q ? 'quebrou' : s.q == 1 && t > .3 ? 'dobrou' : 'firme', { fs: 18, c: q ? VM : s.q == 1 && t > .3 ? LJ : VD });
    return { f: [360, 140, g], n: ['Mineral dá <b>dureza</b>; colágeno dá <b>elasticidade</b>. Juntos aguentam.', 'Sem cálcio, sobra o colágeno: vira <b>borracha</b>. É o osso no vinagre.', 'Sem colágeno, sobra o mineral: vira <b>giz</b>. Racha à toa.'][s.q] };
  });
};
BW.fratura = function (el) {
  const E = [['horas', 'Sangra e forma um coágulo. As defesas chegam.'], ['1ª e 2ª semanas', 'Um calo mole de <b>cartilagem</b> e colágeno une as pontas.'], ['por volta de 1 mês', 'O calo vira <b>osso</b>, meio desarrumado e mais grosso.'], ['meses a anos', 'O osso é <b>remodelado</b>: o excesso sai, e a forma volta. Sem cicatriz!']];
  cena(el, [{ id: 'k', r: 'etapa', a: 0, b: 3, v: 0 }], s => {
    const o = (x, w) => R(x, 50, w, 32, '#F3E9D2', { r: 3, s: NV, w: 1.6 }) + R(x, 60, w, 12, '#F4A6A0', { r: 0 }); let g = o(20, 128) + o(158, 128);
    g += [El(153, 66, 16, 26, '#B4232F'), El(153, 66, 26, 32, '#9FC6E8', NV, 1.6), El(153, 66, 28, 28, '#E8D7B0', NV, 1.6) + [-14, 0, 14].map(d => Pa(`M${153 + d} 48 l6 12 l-8 14 l6 10`, 'none', MR, 1.4)).join(''), R(140, 50, 26, 32, '#F3E9D2', { r: 0 }) + Ln(138, 50, 168, 50, NV, 1.6) + Ln(138, 82, 168, 82, NV, 1.6) + R(138, 60, 30, 12, '#F4A6A0', { r: 0 })][s.k];
    g += T(153, 120, E[s.k][0], { fs: 14, c: LJ }); return { f: [320, 130, g], n: E[s.k][1] + ' (Tempos aproximados.)' };
  });
};
BW.baco = function (el) {
  cena(el, [{ id: 'd', r: 'células injetadas (mil)', a: 0, b: 100, st: 10, v: 20 }], s => {
    const n = s.d / 10; let g = Pa('M30 74 Q34 24 110 26 Q196 22 202 66 Q196 112 110 104 Q36 116 30 74 Z', '#9E2F3C', NV, 2); for (let i = 0; i < n; i++) g += C(62 + (i % 5) * 28, 52 + Math.floor(i / 5) * 32 + (i % 2) * 5, 8, '#F2A7A0', NV, 1.2);
    g += T(282, 44, 'caroços', { fs: 12, c: CZ }) + T(282, 84, n, { fs: 34, c: LJ }); return { f: [360, 128, g], n: n ? 'O <b>dobro</b> de células dá o dobro de caroços. Cada caroço veio de <b>uma</b> célula só! (Uma em 10 mil, número redondo.)' : 'Sem medula nova, o baço fica liso, e o camundongo morre em dias.' };
  });
};
BW.centri = function (el) {
  cena(el, [{ id: 'q', r: 'Amostra', op: ['comum', 'com anemia', 'desidratada'] }, { id: 'g', r: 'giro', a: 0, b: 10, v: 0 }], s => {
    const h = [.45, .28, .6][s.q], t = s.g / 10, H = 104, y0 = 14; let g = R(70, y0, 44, H, '#fff', { r: 6 }), yv = y0 + H * (1 - h);
    if (t < 1) { g += R(70, y0, 44, H, '#C0392B', { r: 6 }); g += `<rect x="70" y="${y0}" width="44" height="${H * (1 - h) * t}" rx="6" fill="#F6E3A1"/>`; } else g += R(70, y0, 44, H * (1 - h), '#F6E3A1', { r: 5 }) + R(70, yv, 44, H * h, '#B4232F', { r: 5 }) + R(70, yv - 3, 44, 4, '#fff', { s: CZ, w: .6 });
    g += R(70, y0, 44, H, 'none', { r: 6, s: NV, w: 2.4 }); if (t == 1) g += T(126, y0 + 26, 'plasma', { fs: 13, a: 'start', c: '#9A7300' }) + T(126, yv + 2, 'brancas e plaquetas', { fs: 11, a: 'start', c: CZ }) + T(126, 112, 'hemácias', { fs: 13, a: 'start', c: VM }) + T(300, 60, Math.round(h * 100) + '%', { fs: 26, c: VM }) + T(300, 80, 'hemácias', { fs: 11, c: CZ }); else g += T(126, 66, s.g ? 'separando…' : 'gire o tubo', { fs: 13, a: 'start' });
    return { f: [360, 128, g], n: t < 1 ? 'A parte mais pesada desce primeiro.' : ['Pouco mais da metade é líquido. O número se chama <b>hematócrito</b>.', 'Poucas hemácias: falta quem leve oxigênio.', 'Não sobrou hemácia: <b>faltou água</b>.'][s.q] + ' (Valores de exemplo.)' };
  });
};
BW.sarco = function (el) {
  cena(el, [{ id: 'c', r: 'contração', a: 0, b: 10, v: 0 }, { id: 'v', bt: 'Mostrar ou esconder as faixas', c: 'alt', on: s => { s.v = s.v ? 0 : 1; } }], s => {
    const L = 230 - 70 * s.c / 10, cx = 180, a = cx - L / 2, z = cx + L / 2, M = 118, F = 78; let g = '';
    for (let i = 0; i < 4; i++) { const y = 26 + i * 22; g += Ln(a, y, a + F, y, AZ, 4) + Ln(z - F, y, z, y, AZ, 4); if (i < 3) { g += R(cx - M / 2, y + 7, M, 8, '#D9574F', { r: 4 }); for (let k = 0; k < 5; k++) g += C(cx - M / 2 + 6 + k * 9, y + 6, 2.6, '#D9574F') + C(cx + M / 2 - 6 - k * 9, y + 6, 2.6, '#D9574F'); } }
    g += Ln(a, 16, a, 102, NV, 5) + Ln(z, 16, z, 102, NV, 5); if (s.v) g += R(cx - M / 2, 106, M, 9, '#8A5A33', { r: 0 }) + T(cx, 128, 'faixa escura: igual', { fs: 11, c: MR }) + Ln(a, 110, cx - M / 2, 110, AM, 8) + Ln(cx + M / 2, 110, z, 110, AM, 8);
    g += T(38, 34, 'actina', { fs: 11, c: AZ }) + T(32, 60, 'miosina', { fs: 11, c: VM });
    return { f: [360, 134, g], n: s.c == 0 ? 'Repouso: azuis e vermelhos se sobrepõem pouco.' : s.c < 10 ? 'As cabecinhas da miosina puxam a actina para o meio.' : 'Encurtou! Nenhum fio diminuiu: eles <b>deslizaram</b>. Só a faixa clara encolheu.' };
  });
};
BW.tres = function (el) {
  cena(el, [{ id: 'q', r: 'Músculo', op: ['esquelético', 'cardíaco', 'liso'] }], s => {
    let g = ''; const li = (x1, x2, y, h) => { let r = ''; for (let x = x1; x < x2; x += 9) r += Ln(x, y + 2, x, y + h - 2, '#A8443C', 2.4); return r; }, nu = (x, y) => El(x, y, 7, 3.6, '#7A5FB0', NV, .8);
    if (s.q == 0) for (let i = 0; i < 3; i++) g += R(14, 14 + i * 34, 214, 28, '#F08C80', { r: 6, s: NV, w: 1.4 }) + li(20, 224, 14 + i * 34, 28) + [40, 110, 180].map(x => nu(x + i * 8, 18 + i * 34)).join('');
    if (s.q == 1) { for (let i = 0; i < 3; i++) g += [[14, 84], [84, 156], [156, 228]].map(([a, z], k) => { const d = i % 2 ? 18 : 0; a = Math.max(14, a + d); z = Math.min(228, z + d); return R(a, 14 + i * 34, z - a, 28, '#F08C80', { r: 0 }) + li(a + 6, z - 2, 14 + i * 34, 28) + Ln(z, 13 + i * 34, z, 43 + i * 34, NV, 4) + nu((a + z) / 2, 28 + i * 34); }).join(''); g += [[50, 42], [120, 42], [190, 76], [90, 76]].map(p => R(p[0], p[1] - 1, 26, 8, '#F08C80', { r: 0 })).join(''); }
    if (s.q == 2) for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) { const x = 14 + k * 72 + (i % 2) * 22, y = 26 + i * 24; if (x + 68 < 236) g += Pa(`M${x} ${y} Q${x + 34} ${y - 20} ${x + 68} ${y} Q${x + 34} ${y + 20} ${x} ${y} Z`, '#F5B0A6', NV, 1.3) + nu(x + 34, y); }
    g += T(296, 36, ['com listras', 'com listras', 'sem listras'][s.q], { fs: 13 }) + T(296, 66, ['você manda', 'automático', 'automático'][s.q], { fs: 13, c: s.q ? AZ : LJ }) + T(296, 96, ['rápido, cansa', 'não para', 'lento, resiste'][s.q], { fs: 13 });
    return { f: [360, 122, g], n: ['Fibras longas com <b>muitos núcleos</b>. Movem os ossos.', 'Células ramificadas e coladas por <b>discos</b>: batem juntas.', 'Fusos com um núcleo. Empurram a comida e apertam os vasos.'][s.q] };
  });
};
BW.mielina = function (el) {
  cena(el, [{ id: 'd', r: 'distância até o pé', a: 1, b: 2, st: .1, v: 1, u: ' m' }], s => {
    const A = s.d / 100 * 1000, B = s.d / 1 * 1000; let g = T(16, 22, 'com mielina: 100 m/s', { fs: 12, a: 'start', c: VD }); g += Ln(16, 42, 230, 42, AM, 4) + [0, 1, 2, 3, 4].map(i => R(20 + i * 43, 33, 34, 18, '#E3EAF8', { r: 8, s: NV, w: 1.4 })).join('') + T(296, 48, fmt(Math.round(A)) + ' ms', { fs: 18, c: VD });
    g += T(16, 82, 'sem mielina: 1 m/s', { fs: 12, a: 'start', c: VM }) + Ln(16, 102, 230, 102, AM, 4) + T(296, 108, fmt(Math.round(B)) + ' ms', { fs: 18, c: VM });
    return { f: [360, 122, g], n: 'A mielina é feita pelas células da <b>glia</b>. O sinal pula de vão em vão e chega 100 vezes antes. (Velocidades redondas; ms = milésimo de segundo.)' };
  });
};
BW.glia = function (el) {
  cena(el, [{ id: 'q', r: 'Célula', op: ['neurônio', 'astrócito', 'oligodendrócito', 'micróglia'] }], s => {
    const o = k => s.q == k ? 1 : .28, gr = (k, h) => `<g opacity="${o(k)}">${h}</g>`; let g = gr(0, [[-16, -20], [-22, 2], [-12, 20], [10, -24]].map(p => Ln(70, 62, 70 + p[0] * 1.5, 62 + p[1] * 1.5, AM, 4)).join('') + Ln(70, 62, 250, 62, AM, 5) + C(70, 62, 15, '#FBE08A', NV, 1.8) + C(70, 62, 5, '#7A5FB0') + Ln(250, 62, 264, 50, AM, 4) + Ln(250, 62, 264, 74, AM, 4));
    g += gr(2, [118, 162, 206].map(x => R(x - 18, 53, 36, 18, '#CFE0FB', { r: 8, s: NV, w: 1.4 }) + Ln(162, 102, x, 71, AZ, 2.4)).join('') + C(162, 106, 11, '#9DBDF3', NV, 1.6));
    g += gr(1, R(20, 118, 100, 10, '#E9938B', { r: 5 }) + [[-20, -14], [-22, 8], [0, -22], [16, -18], [-4, 20], [14, 18]].map(p => Ln(62, 102, 62 + p[0], 102 + p[1], VD, 3)).join('') + C(62, 102, 9, '#A6D8B2', NV, 1.6));
    g += gr(3, [[-16, -12], [-18, 6], [0, -18], [16, -12], [18, 8], [2, 18]].map(p => Ln(300, 96, 300 + p[0], 96 + p[1], MR, 2.6)).join('') + C(300, 96, 9, '#E0B48A', NV, 1.6) + C(322, 116, 4, VM));
    return { f: [360, 136, g], n: ['Leva o sinal. É a estrela, mas não trabalha sozinho.', 'Tem forma de estrela. Alimenta o neurônio e abraça o vaso.', 'Enrola a <b>mielina</b> em vários neurônios ao mesmo tempo.', 'A faxineira e guarda: come restos e micróbios.'][s.q] };
  });
};
BW.cura = function (el) {
  const E = [['minutos', 'As plaquetas fecham o vazamento: é o <b>coágulo</b>.'], ['1 a 3 dias', 'Fica vermelho e quente. As brancas <b>limpam</b> a área.'], ['1 semana', 'Vasos e colágeno novos preenchem; a epiderme desliza por cima.'], ['meses', 'O colágeno é rearrumado. Se o corte foi fundo, fica <b>cicatriz</b>.']];
  cena(el, [{ id: 'k', r: 'etapa', a: 0, b: 3, v: 0 }], s => {
    const k = s.k; let g = R(20, 24, 230, 18, PELE, { r: 0, s: NV, w: 1 }) + R(20, 42, 230, 66, ROSA, { r: 0, s: NV, w: 1 }) + [56, 72, 88].map(y => fibra(22, 248, y, 5, '#D9776E', 1.6)).join('');
    if (k == 1) g += El(135, 66, 62, 40, 'rgba(215,38,61,.28)'); if (k < 3) g += Pa('M108 24 L135 96 L162 24 Z', ['#8E1B26', '#A8323C', '#F2A7A0'][k], NV, 1.4); else g += Pa('M124 42 L135 92 L146 42 Z', '#F8D3CC', 'none') + [50, 60, 70].map(y => Ln(128 + (y - 50) / 5, y, 142 - (y - 50) / 5, y, '#C98B6B', 2)).join('');
    if (k == 1) g += [[128, 44], [140, 52], [134, 66], [106, 76], [164, 74]].map(p => C(p[0], p[1], 5, '#fff', '#7A5FB0', 2)).join(''); if (k == 2) g += [44, 54, 64, 74].map(y => Ln(135 - (92 - y) * .3, y, 135 + (92 - y) * .3, y, '#C98B6B', 2)).join('') + R(104, 24, 20, 8, PELE, { r: 3, s: NV, w: 1 }) + R(146, 24, 20, 8, PELE, { r: 3, s: NV, w: 1 });
    g += T(304, 70, E[k][0], { fs: 15, c: LJ }); return { f: [360, 118, g], n: E[k][1] + ' (Tempos aproximados.)' };
  });
};
