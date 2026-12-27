// B20 · Ossos, Músculos e Pele: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');

const OS = '#F5EBDC', PL = '#F4C7BE', MU = '#D9614C', CE = '#CFE0F7', IL = ' (Valores ilustrativos.)';

BW.guindaste = function (el) {
  cena(el, [{ id: 'q', r: 'O que mostrar', op: ['osso', 'guindaste'] }, { id: 'p', r: 'peso', a: 0, b: 10, v: 5 }], s => {
    const w = 1 + s.p * .28, c = s.p > 0; let g = Pa('M150 142 V88 Q148 66 128 56 Q112 62 100 48 Q92 28 112 18 Q132 12 142 30 Q170 34 186 26 Q204 34 196 60 Q190 80 190 142 Z', s.q ? '#EEF2FA' : OS, NV, 2.2);
    for (let i = 0; i < 5; i++) { g += Pa(`M${158 + i * 6} 140 Q${156 + i * 6} ${80 - i * 3} ${108 + i * 5} ${30 + i * 2}`, 'none', AZ, .7 + w * .5) + Pa(`M${188 - i * 1} ${138 - i * 13} Q${182 - i * 4} ${58 - i * 3} ${104 + i * 4} ${44 - i * 3}`, 'none', VM, .5 + w * .35); }
    if (c) g += Ln(114, 0, 114, 12, LJ, 2 + w * 1.3) + Pa('M107 7 L114 15 L121 7', 'none', LJ, 3); g += T(276, 44, 'azul: aperta', { fs: 12, c: AZ }) + T(276, 64, 'vermelho: estica', { fs: 12, c: VM }) + T(276, 92, s.q ? 'viga curva' : 'ponta do fêmur', { fs: 13 }) + T(276, 110, `carga ${s.p}`, { fs: 11, c: CZ });
    return { f: [360, 148, g], n: s.p < 3 ? 'Pouca carga, linhas <b>finas</b>. O osso não gasta material à toa.' : s.q ? 'Culmann traçou, na viga do guindaste, por onde a força passa.' : 'As travezinhas do osso seguem os <b>mesmos caminhos</b> da força!' };
  });
};
BW.esqueleto = function (el) {
  const O = ['crânio', 'costelas', 'coluna', 'fêmur', 'bacia', 'mão'], D = ['Ossos chatos, soldados entre si: um <b>capacete</b> para o cérebro.', '12 pares: a gaiola do coração e dos pulmões, que se abre para respirar.', 'Vértebras empilhadas, com discos que <b>amortecem</b>. Protege a medula.', 'O mais <b>comprido</b> do corpo. Na ponta, medula que fabrica sangue.', 'Passa o peso do tronco para as pernas.', '27 ossos em cada mão: força e <b>delicadeza</b>.'];
  cena(el, [{ id: 'q', r: 'Osso', op: O }], s => {
    const f = i => s.q == i ? LJ : OS; let g = El(90, 20, 13, 15, f(0), NV, 1.8) + R(86, 37, 8, 66, f(2), { r: 3, s: NV, w: 1.5 }); for (let i = 0; i < 5; i++) g += Pa(`M86 ${46 + i * 8} Q${64 - i} ${46 + i * 8} ${68 - i * .5} ${56 + i * 8} M94 ${46 + i * 8} Q${116 + i} ${46 + i * 8} ${112 + i * .5} ${56 + i * 8}`, 'none', s.q == 1 ? LJ : NV, s.q == 1 ? 4 : 2.4); g += Pa('M72 98 Q90 112 108 98 L112 112 Q90 126 68 112 Z', f(4), NV, 1.7);
    for (const k of [-1, 1]) { g += Ln(90 + 22 * k, 44, 90 + 34 * k, 78, NV, 7) + Ln(90 + 22 * k, 44, 90 + 34 * k, 78, OS, 4) + Ln(90 + 34 * k, 82, 90 + 40 * k, 108, NV, 7) + Ln(90 + 34 * k, 82, 90 + 40 * k, 108, OS, 4) + C(90 + 42 * k, 116, 6, f(5), NV, 1.6) + Ln(90 + 13 * k, 116, 90 + 14 * k, 148, NV, 9) + Ln(90 + 13 * k, 116, 90 + 14 * k, 148, f(3), 5.5) + Ln(90 + 14 * k, 153, 90 + 14 * k, 180, NV, 7) + Ln(90 + 14 * k, 153, 90 + 14 * k, 180, OS, 4); } g += T(256, 84, O[s.q], { fs: 21, c: AZ }) + T(256, 106, ['chato', 'chatos', 'irregulares', 'longo', 'irregular', 'curtos e longos'][s.q], { fs: 12, c: CZ }); return { f: [360, 186, g], n: D[s.q] };
  });
};
BW.remodela = function (el) {
  cena(el, [{ id: 'q', r: 'Rotina', op: ['de cama', 'só sentado', 'correr e saltar'], v: 1 }, { id: 'm', r: 'meses', a: 0, b: 24, v: 0 }], s => {
    const d = Math.max(.35, Math.min(1.25, 1 + [-.018, -.004, .008][s.q] * s.m)), n = Math.round(d * 100), e = Math.max(1.4, (d - .3) * 9); let g = R(20, 10, 116, 100, '#FBE3D0', { r: 14, s: NV, w: 2.4 }); for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const x = 28 + i * 25, y = 24 + j * 26; if (i < 4) g += Ln(x, y, x + 25, y, OS === 0 ? NV : '#B98F5C', e) ; if (j < 3) g += Ln(x, y, x, y + 26, '#B98F5C', e); }
    g += T(250, 32, 'constrói (osteoblasto)', { fs: 11, c: CZ }) + barra(170, 38, 160, 12, [.35, .6, .85][s.q], VD) + T(250, 70, 'desmonta (osteoclasto)', { fs: 11, c: CZ }) + barra(170, 76, 160, 12, [.85, .68, .7][s.q], VM) + T(250, 110, `osso: ${n}%`, { fs: 15, c: n < 85 ? VM : VD }); return { f: [360, 118, g], n: ['Sem carga, quem desmonta <b>vence</b>. É o que ocorre também com astronautas.', 'Quase empate, com uma perda lenta.', 'O impacto <b>manda construir</b>. A juventude é a melhor hora de encher esse banco.'][s.q] + IL };
  });
};
BW.fratura = function (el) {
  const N = ['Quebrou: o sangue vaza e <b>coagula</b>.', 'Forma-se um calo <b>mole</b>, de cartilagem.', 'O calo vira <b>osso</b>, ainda grosso e bagunçado.', 'O osso é <b>refeito</b> no molde antigo. Leva meses.'];
  cena(el, [{ id: 'k', r: 'fase', a: 0, b: 3, v: 0 }], s => {
    let g = R(20, 46, 138, 34, OS, { r: 6, s: NV, w: 2 }) + R(182, 46, 138, 34, OS, { r: 6, s: NV, w: 2 }) + R(20, 56, 130, 14, '#E9A79B') + R(190, 56, 130, 14, '#E9A79B'); if (s.k == 0) g += El(170, 63, 26, 27, VM, NV, 1.6) + Pa('M160 44 L172 58 L162 68 L174 82', 'none', NV, 2.5); if (s.k == 1) g += El(170, 63, 44, 33, '#A9D3EE', NV, 2); if (s.k == 2) g += El(170, 63, 40, 28, OS, NV, 2) + [0, 1, 2, 3, 4].map(i => Ln(146 + i * 10, 44, 156 + i * 8, 82, '#B98F5C', 2)).join(''); if (s.k == 3) g += R(150, 46, 42, 34, OS) + Ln(150, 46, 192, 46, NV, 2) + Ln(150, 80, 192, 80, NV, 2) + R(148, 56, 46, 14, '#E9A79B');
    g += T(170, 118, ['primeiras horas', 'até umas 3 semanas', 'até uns 3 meses', 'meses a anos'][s.k], { fs: 14, c: AZ }); return { f: [340, 126, g], n: N[s.k] + ' (Tempos aproximados.)' };
  });
};
BW.junta = function (el) {
  const O = ['joelho', 'ombro', 'pescoço', 'crânio'], D = ['<b>Dobradiça</b>: vai e volta num só plano.', '<b>Bola e encaixe</b>: gira para todo lado. Em troca, sai do lugar com mais facilidade.', '<b>Pivô</b>: um osso roda em volta do outro, e você diz não.', '<b>Fixa</b>: os ossos se encaixam como quebra-cabeça e não se mexem.'];
  cena(el, [{ id: 'q', r: 'Junta', op: O }, { id: 'a', r: 'mover', a: -10, b: 10, v: 0 }], s => {
    let g = ''; const t = s.a / 10; if (s.q == 0) { const a = Math.max(0, t) * 100; g += R(90, 4, 24, 58, OS, { r: 8, s: NV, w: 2 }) + G(102, 68, 1, R(-11, 4, 22, 60, OS, { r: 8, s: NV, w: 2 }), a) + C(102, 66, 13, '#A9D3EE', NV, 2); } if (s.q == 1) g += Pa('M50 26 Q84 30 84 66 Q84 100 50 104 Z', OS, NV, 2) + G(96, 66, 1, R(0, -9, 82, 18, OS, { r: 8, s: NV, w: 2 }) + C(0, 0, 21, '#A9D3EE', NV, 2), t * 60); if (s.q == 2) { g += El(102, 48 + 0, 44, 38, PL, NV, 2) + C(102 + t * 26 - 12, 44, 3.4, NV) + C(102 + t * 26 + 12, 44, 3.4, NV) + Pa(`M${95 + t * 26} 64 H${109 + t * 26}`, 'none', NV, 2.4) + R(88, 86, 28, 34, OS, { r: 5, s: NV, w: 2 }); } if (s.q == 3) g += El(102, 64, 66, 50, OS, NV, 2.2) + Pa('M102 14 l8 10 l-14 10 l14 11 l-14 11 l14 11 l-14 11 l14 11 l-14 11 l6 14', 'none', NV, 2.2);
    g += T(268, 58, ['dobra', 'gira', 'roda', 'não se move'][s.q], { fs: 18, c: s.q == 3 ? VM : AZ }) + T(268, 78, O[s.q], { fs: 12, c: CZ }); return { f: [360, 138, g], n: D[s.q] };
  });
};
BW.estalo = function (el) {
  cena(el, [{ id: 'p', r: 'puxão no dedo', a: 0, b: 10, v: 0 }, { id: 'm', r: 'minutos depois', a: 0, b: 30, st: 5, v: 0 }], s => {
    const e = s.p > 6, d = e ? 13 : s.p * .7, bo = e ? Math.max(0, 1 - s.m / 20) : 0; let g = R(14, 40, 108, 44, OS, { r: 14, s: NV, w: 2 }) + R(110, 42, 16, 40, '#A9D3EE', { r: 7, s: NV, w: 1.6 }) + R(146 + d, 40, 100, 44, OS, { r: 14, s: NV, w: 2 }) + R(142 + d, 42, 16, 40, '#A9D3EE', { r: 7, s: NV, w: 1.6 }) + Pa(`M118 34 Q${136 + d / 2} 22 ${152 + d} 34 M118 90 Q${136 + d / 2} 102 ${152 + d} 90`, 'none', MU, 5) + R(127, 40, 14 + d, 44, '#DCEBFB'); if (bo > 0) g += El(134 + d / 2, 62, 3 + 5 * bo, 4 + 16 * bo, '#fff', NV, 1.6);
    g += T(134, 120, 'líquido da junta', { fs: 11, c: CZ }) + T(308, 56, e ? (s.m == 0 ? 'crec!' : bo > 0 ? 'ainda não' : 'pode de novo') : 'silêncio', { fs: 15, c: e ? (s.m == 0 ? VM : bo > 0 ? LJ : VD) : CZ }); return { f: [360, 128, g], n: !e ? 'O líquido segura os ossos juntos. Puxe mais.' : bo > 0 ? 'A pressão cai de repente, e nasce uma <b>bolha</b> de gás. É o estalo.' : 'O gás se dissolveu de novo: só agora dá para estalar outra vez.' };
  });
};
BW.calcio = function (el) {
  const N = ['O nervo avisa. O músculo está solto, e uma tampa cobre os encaixes.', 'O <b>cálcio</b> sai do depósito e gruda na troponina.', 'A tampa <b>sai da frente</b>.', 'As cabeças puxam: o músculo <b>encurta</b>, gastando ATP.', 'O cálcio é bombeado de volta, e o músculo relaxa.'];
  cena(el, [{ id: 'k', r: 'etapa', a: 0, b: 4, v: 0 }], s => {
    const p = s.k == 3 ? 26 : 0, ab = s.k == 2 || s.k == 3; let g = R(40, 8, 280, 20, '#FBE0A8', { r: 9, s: NV, w: 1.6 }) + T(180, 22, 'depósito de cálcio', { fs: 10.5 }); for (let i = 0; i < 13; i++) g += C(48 + p + i * 20, 66, 9, '#F1A79A', NV, 1.2); g += Pa(`M${40 + p} ${ab ? 50 : 63} H${296 + p}`, 'none', ab ? '#9FB3D9' : AZ, 5); for (let i = 0; i < 4; i++) { const x = 68 + p + i * 66; g += R(x - 7, ab ? 42 : 55, 14, 11, s.k > 0 && s.k < 4 ? AM : '#fff', { r: 4, s: NV, w: 1.4 }); if (s.k == 1 || s.k == 2 || s.k == 3) g += C(x, ab ? 47 : 60, 3.6, LJ, NV, .8); }
    g += R(30, 104, 300, 12, '#8E4B9E', { r: 6, s: NV, w: 1.4 }); for (let i = 0; i < 5; i++) { const x = 70 + i * 56; g += Ln(x, 104, x + (s.k == 3 ? 12 : -6), s.k >= 2 && s.k < 4 ? 80 : 90, '#8E4B9E', 5) + C(x + (s.k == 3 ? 12 : -6), s.k >= 2 && s.k < 4 ? 78 : 89, 6, '#C9A0D6', NV, 1.3); } g += T(180, 134, s.k == 3 ? 'encurtou!' : 'actina em cima, miosina embaixo', { fs: 11, c: s.k == 3 ? VM : CZ }); return { f: [360, 140, g], n: N[s.k] };
  });
};
BW.alavanca = function (el) {
  cena(el, [{ id: 'p', r: 'peso na mão', a: 1, b: 10, v: 3, u: ' kg' }, { id: 'd', r: 'distância', a: 10, b: 35, st: 5, v: 35, u: ' cm' }], s => {
    const F = s.p * 10 * s.d / 5, x = 60 + s.d * 4.2; let g = R(44, 4, 26, 84, PL, { r: 11, s: NV, w: 2 }) + R(48, 82, 176, 22, PL, { r: 10, s: NV, w: 2 }) + C(58, 93, 5, NV) + Pa('M54 14 Q92 40 80 84', 'none', MU, 11) + R(x - 11, 104, 22, 12 + s.p * 1.5, NV, { r: 3 }) + T(x, 116 + s.p * .8, s.p, { fs: 10, c: '#fff' }) + T(100, 40, 'bíceps', { fs: 11, a: 'start' }) + T(24, 97, 'apoio', { fs: 10, c: CZ }); g += T(296, 38, `${Math.round(F)} N`, { fs: 21, c: VM }) + T(296, 56, 'força do bíceps', { fs: 11, c: CZ }) + T(296, 82, `${dec(F / (s.p * 10), 1)} × o peso`, { fs: 12, c: AZ });
    return { f: [360, 136, g], n: 'O bíceps prende a uns <b>5 cm</b> do cotovelo. Quanto mais longe a carga, mais ele sofre: por isso se leva a sacola <b>junto ao corpo</b>.' };
  });
};
BW.fibras = function (el) {
  cena(el, [{ id: 'q', r: 'Fibra', op: ['lenta', 'rápida'] }, { id: 'm', r: 'segundos de esforço', a: 0, b: 120, st: 5, v: 0 }], s => {
    const f = m => s.q ? Math.exp(-((m / 45) ** 1.6)) : .42 * Math.exp(-m / 900), X = m => 40 + m * 1.6, Y = v => 104 - v * 88, P = []; for (let m = 0; m <= 120; m += 2) P.push([X(m), Y(f(m))]); let g = Ln(40, 8, 40, 104, NV, 2) + Ln(40, 104, 236, 104, NV, 2) + Pt(P, s.q ? '#E9A79B' : '#A3261B', 4) + C(X(s.m), Y(f(s.m)), 6, AZ, NV, 1.5) + T(138, 119, 'segundos', { fs: 10, c: CZ }); for (let i = 0; i < 4; i++) { g += C(272 + (i % 2) * 44, 34 + Math.floor(i / 2) * 44, 19, s.q ? '#F3CFC6' : '#A3261B', NV, 1.8); if (!s.q) for (let k = 0; k < 4; k++) g += El(264 + (i % 2) * 44 + (k % 2) * 16, 27 + Math.floor(i / 2) * 44 + Math.floor(k / 2) * 14, 5, 3, LJ, NV, .8); } g += T(294, 114, s.q ? 'clara' : 'vermelha', { fs: 11, c: CZ });
    return { f: [360, 124, g], n: (s.q ? 'Muita força, por pouco <b>tempo</b>: salto, tiro de 100 m.' : 'Menos força, por <b>horas</b>: cheia de mitocôndrias e de mioglobina, que guarda oxigênio.') + ' (Curvas ilustrativas.)' };
  });
};
BW.divida = function (el) {
  cena(el, [{ id: 'q', r: 'Esforço', op: ['leve', 'forte'], v: 1 }, { id: 'm', r: 'minuto', a: 0, b: 12, st: .5, v: 0 }], s => {
    const D = s.q ? 1 : .4, f = m => m < 5 ? .12 + (D * .82) * (1 - Math.exp(-m / 1.1)) : .12 + D * .78 * Math.exp(-(m - 5) / 1.9), X = m => 36 + m * 17, Y = v => 104 - v * 86, P = []; for (let m = 0; m <= 12; m += .1) P.push([X(m), Y(f(m))]); let g = Pa('M' + P.filter((p, i) => i >= 50).map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L') + ` L${X(12)} ${Y(.12)} L${X(5)} ${Y(.12)} Z`, '#FBD9B5', 'none', 0) + Ln(X(0), Y(.12), X(0), Y(D), LJ, 2) + Ln(X(0), Y(D), X(5), Y(D), LJ, 2.4) + Ln(X(5), Y(D), X(5), Y(.12), LJ, 2.4) + Ln(36, 104, 240, 104, NV, 2) + Pt(P, AZ, 3.2) + C(X(s.m), Y(f(s.m)), 6, VM, NV, 1.5) + T(138, 119, 'minutos', { fs: 10, c: CZ }); g += T(300, 34, 'laranja: energia', { fs: 11, c: LJ }) + T(300, 48, 'gasta', { fs: 11, c: LJ }) + T(300, 72, 'azul: oxigênio', { fs: 11, c: AZ }) + T(300, 86, 'usado', { fs: 11, c: AZ });
    return { f: [360, 124, g], n: (s.m < 1.5 ? 'No começo, o oxigênio não chega a tempo: o músculo faz <b>fiado</b>.' : s.m <= 5 ? (s.q ? 'O corpo respira forte e quase alcança o gasto.' : 'Logo empata: dá para conversar correndo.') : 'Parou, e você ainda ofega: está <b>pagando</b> o que ficou devendo.') + ' (Curvas ilustrativas.)' };
  });
};
BW.cor = function (el) {
  cena(el, [{ id: 'u', r: 'sol do lugar', a: 0, b: 10, v: 8 }, { id: 'm', r: 'melanina', a: 0, b: 10, v: 2 }], s => {
    const e = s.u / 10 * (1 - s.m * .085), fo = Math.max(.05, 1 - Math.max(0, e - .28) * 1.7), vd = Math.min(1, e * 3.6), ok = fo > .7 && vd > .6, k = s.m / 10, cor = `rgb(${Math.round(250 - k * 165)},${Math.round(212 - k * 158)},${Math.round(186 - k * 148)})`; let g = C(34, 26, 8 + s.u * 1.1, AM, LJ, 2) + R(20, 78, 140, 40, cor, { r: 8, s: NV, w: 2 }); for (let i = 0; i < s.u; i++) g += Ln(52 + i * 11, 30, 44 + i * 11, 76, AM, 2); for (let i = 0; i < s.m; i++) g += C(30 + i * 13.4, 88, 4, '#4B2E2A', NV, .6); g += T(264, 24, 'folato protegido', { fs: 11, c: CZ }) + barra(186, 30, 156, 13, fo, fo > .7 ? VD : VM) + T(264, 66, 'vitamina D', { fs: 11, c: CZ }) + barra(186, 72, 156, 13, Math.max(.03, vd), vd > .6 ? VD : VM) + T(264, 110, ok ? 'equilíbrio!' : 'desequilíbrio', { fs: 14, c: ok ? VD : VM });
    return { f: [360, 126, g], n: (ok ? 'A pele deixa passar sol bastante para a vitamina D, e não a ponto de destruir o folato.' : fo <= .7 ? 'Sol demais entrando: o <b>folato</b>, essencial na gravidez, se perde.' : 'Pouco sol entrando: falta <b>vitamina D</b> para o osso.') + IL };
  });
};
BW.fps = function (el) {
  cena(el, [{ id: 'q', r: 'Protetor', op: ['nenhum', 'FPS 15', 'FPS 30', 'FPS 50'] }, { id: 'c', r: 'Quantidade', op: ['certa', 'pouca'] }], s => {
    const F = [1, 15, 30, 50][s.q], f = s.c && s.q ? Math.sqrt(F) : F, p = 100 / f; let g = R(20, 88, 200, 26, PL, { r: 6, s: NV, w: 2 }) + (s.q ? R(20, 80, 200, s.c ? 4 : 9, '#fff', { r: 3, s: NV, w: 1.3 }) : ''); for (let i = 0; i < 20; i++) { const x = 28 + i * 9.7, on = ((i * 7) % 20) < Math.round(p / 5) || (i == 10 && p > 0); g += Ln(x, 8, x, on ? 98 : 78, on ? VM : AM, 2.4); } g += T(290, 46, `${dec(p, p < 10 ? 1 : 0)}%`, { fs: 24, c: p > 12 ? VM : VD }) + T(290, 66, 'da radiação que', { fs: 10.5, c: CZ }) + T(290, 79, 'queima passa', { fs: 10.5, c: CZ });
    return { f: [360, 122, g], n: !s.q ? 'Tudo chega à pele. A queimadura de hoje conta para a <b>vida inteira</b>.' : s.c ? 'Camada fina protege <b>muito menos</b> do que o rótulo diz. Passe bastante e repita a cada 2 horas.' : 'FPS 30 deixa passar 1 parte em 30. Do 30 para o 50, muda pouco: <b>quantidade</b> importa mais.' };
  });
};
BW.camadas = function (el) {
  const O = ['epiderme', 'derme', 'hipoderme', 'pelo', 'glândula de suor'], D = ['Sem sangue. As células nascem embaixo, sobem, morrem e <b>descamam</b>. Aqui fica a melanina.', '<b>Colágeno</b>, vasos, nervos. É onde a tatuagem fica e onde a cicatriz se forma.', '<b>Gordura</b>: guarda energia, isola do frio e amortece.', 'Nasce na derme. O musculinho dele faz o <b>arrepio</b>.', 'O suor <b>evapora</b> e leva o calor embora.'];
  cena(el, [{ id: 'q', r: 'Parte', op: O }], s => {
    const f = (i, c) => s.q == i ? LJ : c; let g = R(20, 26, 210, 24, f(0, '#E8B58E'), { s: NV, w: 1.8 }) + R(20, 50, 210, 56, f(1, PL), { s: NV, w: 1.8 }) + R(20, 106, 210, 34, f(2, '#FBE6A8'), { s: NV, w: 1.8 }); for (let i = 0; i < 7; i++) g += C(38 + i * 29, 124, 10, 'none', '#D9A93C', 1.5); g += Pa('M80 96 L100 2', 'none', s.q == 3 ? LJ : '#4B2E2A', 5) + El(79, 97, 8, 7, s.q == 3 ? LJ : '#4B2E2A', NV, 1.4) + Pa('M170 26 V74 q-14 4 -8 13 q7 9 14 0 q7 -10 -2 -13', 'none', s.q == 4 ? LJ : AZ, 4.5) + Pa('M20 100 Q70 84 124 98 T230 94', 'none', VM, 2.6); g += T(294, 66, O[s.q], { fs: s.q == 4 ? 12 : 16, c: AZ });
    if (s.q == 1 || s.q == 2 || s.q == 0) g += T(294, 84, ['de fora', 'do meio', 'do fundo'][s.q], { fs: 11, c: CZ }); return { f: [360, 146, g], n: D[s.q] };
  });
};
BW.cultivo = function (el) {
  cena(el, [{ id: 'd', r: 'dias', a: 0, b: 20, v: 0 }], s => {
    const a = 4 * 2 ** (s.d / 2), l = Math.sqrt(a), n = Math.min(30, Math.floor(a / 60)); let g = ''; for (let i = 0; i < 30; i++) g += R(16 + (i % 10) * 21, 14 + Math.floor(i / 10) * 32, 18, 28, i < n ? PL : '#EEF2FA', { r: 3, s: NV, w: 1.2 }); if (!n) g += R(18, 18, Math.min(14, l * 1.6), Math.min(20, l * 2), PL, { r: 1, s: NV, w: .8 }); g += T(292, 44, `${fmt(Math.round(a))} cm²`, { fs: 19, c: AZ }) + T(292, 62, 'de pele', { fs: 11, c: CZ }) + T(292, 92, `${n} ${n == 1 ? 'folha' : 'folhas'}`, { fs: 13 });
    return { f: [360, 116, g], n: (s.d < 8 ? 'Um pedacinho de 4 cm² dá as primeiras células. Elas <b>dobram</b>.' : s.d < 17 ? 'De folha em folha, o frasco vira uma fábrica.' : 'O tamanho de um selo virou uma toalha, com células da <b>própria pessoa</b>: não há rejeição.') + ' (Ritmo de exercício: dobra a cada 2 dias.)' };
  });
};
BW.alonga = function (el) {
  cena(el, [{ id: 'v', r: 'por dia', a: 0, b: 3, st: .5, v: 1, u: ' mm' }, { id: 'd', r: 'dias', a: 0, b: 60, v: 0 }], s => {
    const L = s.v * s.d, w = Math.min(150, L * 1), q = s.v == 0 ? 0 : s.v < 1 ? 1 : s.v <= 1.5 ? 2 : 3; let g = R(12, 50, 86, 34, OS, { r: 6, s: NV, w: 2 }) + R(104 + w, 50, 70, 34, OS, { r: 6, s: NV, w: 2 }) + Ln(30, 26, 156 + w, 26, '#7F8CA8', 4) + Ln(30, 108, 156 + w, 108, '#7F8CA8', 4); for (const x of [30, 76, 120 + w, 156 + w]) g += R(x - 4, 20, 8, 94, '#AEB9CF', { r: 3, s: NV, w: 1.3 }); g += R(98, 50, 6 + w, 34, q == 1 || q == 0 ? '#E9D8BD' : q == 2 ? '#F7E3C4' : '#FBE3E0'); if (q > 0) for (let i = 0; i < w / 5; i++) if (q < 3 || i % 5 == 0) g += Ln(101 + i * 5, 54, 101 + i * 5, 80, '#B98F5C', 1.8);
    g += T(180, 134, `${dec(L, 0)} mm a mais`, { fs: 14, c: AZ }); return { f: [360, 142, g], n: (['Parado: o corte <b>solda</b>, e nada cresce.', 'Devagar demais: o osso pode <b>soldar</b> antes da hora.', 'No ritmo certo, o osso novo <b>preenche</b> o vão.', 'Depressa demais: o osso não acompanha, e nervos e músculos <b>sofrem</b>.'][q]) + IL };
  });
};
