// B34 · Origem da Vida
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');
const IL = ' (Valores ilustrativos.)', VE = '#8FCFA0', VF = '#2F7A4A', TE = '#A67B45', OR = '#F7821F';
const flx = (x1, x2, y, c = OR) => Ln(x1, y, x2, y, c, 2.6) + Pa(`M${x2 - 6} ${y - 5} l6 5 l-6 5`, 'none', c, 2.6);
const mol = (x, y, c, r = 6) => C(x, y, r, c, NV, 1);
// 1
BW.frascos = function (el) {
  cena(el, [{ id: 'q', r: 'Frasco com carne', op: ['aberto', 'coberto com pano', 'fechado'] }, { id: 'd', r: 'dias', a: 0, b: 12, v: 6, st: 1 }], s => {
    const ab = s.q == 0, m = ab ? Math.min(10, Math.max(0, s.d - 1) * 2) : 0; let g = Pa('M66 26 V84 Q66 100 84 100 H138 Q156 100 156 84 V26', '#EEF5FF', NV, 2) + Pa('M80 96 Q78 72 104 74 Q142 66 144 96 Z', s.d > 3 ? '#9C6B5E' : '#D9705F', NV, 1.6); if (s.q == 1) g += Pa('M58 26 Q111 14 164 26 L160 36 Q111 26 62 36 Z', '#F2E3C2', NV, 1.6); if (s.q == 2) g += R(60, 16, 102, 13, '#A67B45', { s: NV, w: 1.6, r: 4 }); for (let i = 0; i < m; i++) g += Pa(`M${88 + (i * 23) % 50} ${80 + (i * 7) % 14} q4 -4 8 0`, 'none', '#FFF4DC', 3.6); const mo = s.d > 0 && s.q < 2 ? 3 : 0; for (let i = 0; i < mo; i++) { const x = ab ? 92 + i * 20 : 82 + i * 28, y = ab ? 50 + (i % 2) * 10 : 14 - (i % 2) * 4; g += El(x, y, 5, 3.4, NV) + El(x - 3, y - 4, 4, 2, '#CFE0F7', NV, .8) + El(x + 3, y - 4, 4, 2, '#CFE0F7', NV, .8); } g += T(280, 48, m ? m + ' larvas' : 'nenhuma larva', { fs: 17, c: m ? VM : VD }) + T(280, 68, s.d + ' dias', { fs: 12, c: CZ }); return { f: [360, 108, g], n: ab ? 'A mosca entra e põe <b>ovos</b>. Dos ovos saem as larvas.' : s.q == 1 ? 'Entra ar, mas não a mosca. A carne apodrece <b>sem</b> larvas.' : 'Sem mosca, sem larva. Mas alguém diria: “faltou <b>ar</b>”.' };
  });
};
BW.receita = function (el) {
  const Q = [['a ideia', 'Vida surge de matéria morta, todo dia.'], ['a previsão', 'Se for verdade, haverá larvas <b>também</b> no frasco coberto.'], ['o teste', 'Frascos iguais. Só muda <b>uma</b> coisa: a mosca entra ou não.'], ['o resultado', 'Larvas só no aberto. A ideia <b>caiu</b>, ao menos para as moscas.']];
  cena(el, [{ id: 'k', r: 'passo', a: 1, b: 4, v: 1, st: 1 }], s => {
    let g = ''; Q.forEach((q, i) => { const on = i < s.k, x = 48 + i * 88; g += (i ? flx(x - 58, x - 32, 44, on ? OR : '#D5D9E3') : '') + C(x, 44, 26, on ? ['#CFE0F7', '#FFE9A8', '#F9CFCB', '#D5EEDC'][i] : '#F1F2F6', on ? NV : '#C9CDD8', 1.8) + T(x, 52, ['?', '→', '⚖', '✓'][i], { fs: 21, c: on ? NV : '#C9CDD8' }) + T(x, 90, q[0], { fs: 11, c: i == s.k - 1 ? OR : CZ }); }); return { f: [360, 100, g], n: Q[s.k - 1][1] };
  });
};
// 2
BW.cisne = function (el) {
  cena(el, [{ id: 'q', r: 'Pescoço do frasco', op: ['curvo', 'quebrado'] }, { id: 'd', r: 'dias', a: 0, b: 30, v: 10, st: 1 }], s => {
    const t = s.q ? lim(s.d / 6, 0, 1) : 0, c = `rgb(${Math.round(250 - 70 * t)},${Math.round(226 - 60 * t)},${Math.round(160 - 60 * t)})`; let g = C(70, 72, 34, '#EEF5FF', NV, 2) + Pa('M38 74 A32 32 0 0 0 102 74 Z', c, NV, 1) + (s.q ? Pa('M60 40 V22 M80 40 V26', 'none', NV, 2.2) + Pa('M58 40 h24', 'none', '#EEF5FF', 4) : Pa('M60 40 V20 Q60 8 78 8 Q118 8 130 34 Q142 62 158 44 M80 40 V26 Q88 20 104 26 Q118 32 124 50 Q144 80 168 52', 'none', NV, 2.2)); for (let i = 0; i < 7; i++) { const x = s.q ? 56 + i * 5 : 130 + (i * 7) % 24, y = s.q ? 8 + (i % 3) * 7 : 56 + (i % 2) * 4; g += C(x, y, 2, '#8A5A33'); } for (let i = 0; i < t * 22; i++) g += El(46 + (i * 17) % 50, 80 + (i * 5) % 18, 3.4, 1.8, '#2F7A4A'); g += T(278, 50, t ? 'turvo' : 'límpido', { fs: 19, c: t ? VM : VD }) + T(278, 70, s.d + ' dias', { fs: 12, c: CZ }); return { f: [360, 112, g], n: s.q ? 'A poeira cai direto, com <b>micróbios</b>. O caldo estraga.' : 'O ar entra à vontade, mas a poeira fica presa na <b>curva</b>. Nada cresce.' };
  });
};
BW.fervura = function (el) {
  cena(el, [{ id: 'm', r: 'minutos de fervura', a: 0, b: 60, v: 5, st: 5 }, { id: 'q', r: 'Depois, o frasco fica', op: ['mal tampado', 'bem fechado'], v: 1 }], s => {
    const a = Math.max(0, 1 - s.m / 40), v = a > 0 || !s.q; const n = Math.round(a * 14); let g = R(52, 30, 94, 66, '#FBE2A0', { s: NV, w: 2, r: 8 }) + R(s.q ? 46 : 60, s.q ? 20 : 14, 106, 12, '#A67B45', { s: NV, w: 1.6, r: 4 }); for (let i = 0; i < n; i++) g += El(64 + (i * 29) % 72, 44 + (i * 17) % 44, 4.2, 2.4, '#2F7A4A', NV, .7); for (let i = 0; i < Math.min(6, s.m / 6); i++) g += Pa(`M${66 + i * 13} 112 q-4 -5 0 -10 q4 5 0 10`, OR, 'none', 0); g += T(276, 46, n + ' sobreviventes', { fs: 14, c: n ? VM : VD }) + T(276, 70, v ? 'vai estragar' : 'dura muito', { fs: 16, c: v ? VM : VD }); return { f: [360, 116, g], n: (a > 0 ? 'Ferver <b>pouco</b> deixa formas resistentes vivas. Foi o que enganou muita gente.' : v ? 'O calor matou tudo, mas o ar trouxe <b>novos</b>.' : 'Morto e isolado: é a receita da <b>lata</b> de conserva.') + IL };
  });
};
// 3
BW.faisca = function (el) {
  cena(el, [{ id: 'q', r: 'Faísca', op: ['desligada', 'ligada'], v: 1 }, { id: 'd', r: 'dias', a: 0, b: 7, v: 3, st: 1 }], s => {
    const f = s.q ? s.d / 7 : 0, c = `rgb(${Math.round(205 - 40 * f)},${Math.round(226 - 130 * f)},${Math.round(247 - 180 * f)})`; let g = C(150, 34, 27, '#F3F7FF', NV, 2) + C(46, 84, 22, '#EEF5FF', NV, 2) + Pa('M25 88 A22 22 0 0 0 67 88 Z', c, NV, 1) + Pa('M46 62 V20 H124', 'none', NV, 3) + Pa('M150 61 V104 H64', 'none', NV, 3) + R(138, 70, 24, 22, '#CFE0F7', { s: NV, w: 1.5, r: 3 }) + T(180, 85, 'frio', { fs: 9.5, a: 'start', c: AZ }) + Pa('M40 113 q-4 -5 0 -9 q4 4 0 9 M54 113 q-4 -5 0 -9 q4 4 0 9', OR, OR, 1); if (s.q) g += Pa('M136 24 L150 34 L144 38 L164 46', 'none', '#F5B700', 3.2); const n = Math.round(f * 5); g += T(284, 36, n + ' tipos', { fs: 20, c: n ? VD : CZ }) + T(284, 54, 'de aminoácido vistos', { fs: 10.5, c: CZ }) + T(284, 82, s.d + ' dia' + (s.d == 1 ? '' : 's'), { fs: 12, c: OR }); return { f: [360, 118, g], n: s.q ? (s.d ? 'A água vai ficando <b>amarelo-marrom</b>. Surgem peças da vida, sem nenhum ser vivo.' : 'Gases, vapor e raio. Agora, espere.') + IL : 'Sem energia, os gases só <b>circulam</b>. Nada de novo aparece.' };
  });
};
BW.gases = function (el) {
  cena(el, [{ id: 'g', r: 'Ar do frasco', op: ['metano, amônia e hidrogênio', 'gás carbônico e nitrogênio', 'com muito oxigênio'] }], s => {
    const v = [1, .3, .02][s.g], K = [['#2F7A4A', '#4A6FC9', '#fff'], ['#6B7A99', '#4A6FC9', '#6B7A99'], ['#D7263D', '#D7263D', '#4A6FC9']][s.g]; let g = C(104, 57, 48, '#F3F7FF', NV, 2); for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 8 + (i * 13) % 34; g += mol(104 + r * Math.cos(a), 57 + r * Math.sin(a), K[i % 3], 4.6); } g += T(284, 42, 'peças da vida', { fs: 11 }) + barra(222, 50, 124, 13, v, VD) + T(284, 88, ['muitas', 'poucas', 'quase nada'][s.g], { fs: 15, c: v > .5 ? VD : v > .1 ? OR : VM }); return { f: [360, 114, g], n: ['O ar que Miller escolheu. Rende <b>muito</b>.', 'Talvez mais parecido com o ar daquele tempo. Rende menos, e outros lugares podem ter <b>ajudado</b>.', 'O oxigênio <b>queima</b> as peças antes de elas se juntarem. Hoje, a vida não começaria assim.'][s.g] + IL };
  });
};
// 4
BW.meteoro = function (el) {
  cena(el, [{ id: 'k', r: 'Tipo de pedra', op: ['ferro', 'rochosa comum', 'rica em carbono'], v: 2 }, { id: 'm', r: 'massa recolhida, em kg', a: 1, b: 100, v: 20, st: 1 }], s => {
    const c = [0, 2, 20][s.k], n = c * s.m, r = 14 + 24 * Math.cbrt(s.m / 100); let g = Pa(`M${104 - r} 58 Q${104 - r} ${58 - r} ${104} ${58 - r * .9} Q${104 + r} ${58 - r * .8} ${104 + r * 1.05} 60 Q${104 + r * .7} ${58 + r} 100 ${58 + r * .95} Q${104 - r} ${58 + r * .8} ${104 - r} 58 Z`, ['#8C93A3', '#A08A6E', '#3B3F4C'][s.k], NV, 2); if (s.k) for (let i = 0; i < 9; i++) g += C(104 - r * .6 + (i * 17) % (r * 1.2), 58 - r * .55 + (i * 11) % (r * 1.1), 2.6, s.k == 2 ? '#F5B700' : '#D9C9AE'); g += T(282, 48, n ? fmt(n) + ' mg' : 'nada', { fs: 19, c: n ? VD : CZ }) + T(282, 66, 'de aminoácidos', { fs: 11, c: CZ }); return { f: [360, 112, g], n: (s.k == 2 ? 'Pedras escuras, com carbono, trazem <b>aminoácidos</b> feitos no espaço.' : s.k ? 'As comuns trazem bem pouco.' : 'Ferro e níquel. Bonito, mas sem peças da vida.') + IL };
  });
};
BW.maos = function (el) {
  cena(el, [{ id: 'q', r: 'Amostra', op: ['ser vivo', 'frasco de Miller', 'pedra contaminada'] }], s => {
    const e = [100, 50, 85][s.q]; let g = ''; for (let i = 0; i < 20; i++) { const L = i < e / 5, x = 20 + (i % 10) * 20, y = 34 + Math.floor(i / 10) * 44; g += Pa(L ? `M${x} ${y + 12} V${y - 6} q0 -6 5 -6 q5 0 5 6 V${y + 12} Z M${x} ${y} q-6 0 -6 -6` : `M${x} ${y + 12} V${y - 6} q0 -6 5 -6 q5 0 5 6 V${y + 12} Z M${x + 10} ${y} q6 0 6 -6`, L ? '#4A6FC9' : '#F7821F', NV, 1.4); } g += T(288, 44, e + '%', { fs: 21, c: AZ }) + T(288, 62, 'canhotos', { fs: 11.5, c: CZ }); return { f: [360, 104, g], n: ['A vida quase só usa aminoácidos <b>canhotos</b>.', 'Sem vida, sai meio a meio, como <b>cara ou coroa</b>.', 'Canhotos demais: alguém pôs a <b>mão</b> na pedra, ou uma bactéria entrou.'][s.q] + IL };
  });
};
// 5
BW.recorta = function (el) {
  cena(el, [{ id: 'k', r: 'Passo', op: ['fita inteira', 'dobra', 'recorta'] }, { id: 'p', r: 'Há proteína no tubo?', op: ['não', 'sim'] }], s => {
    const V = '#2457D6'; let g = ''; if (s.k == 0) g += Ln(16, 56, 80, 56, V, 8) + Ln(80, 56, 140, 56, OR, 8) + Ln(140, 56, 200, 56, V, 8); if (s.k == 1) g += Ln(16, 84, 96, 84, V, 8) + Pa('M96 84 V52 Q84 24 108 22 Q134 24 120 52 V84', 'none', OR, 8) + Ln(120, 84, 200, 84, V, 8) + [58, 66, 74].map(y => Ln(100, y, 116, y, NV, 1.6)).join(''); if (s.k == 2) g += Ln(28, 84, 188, 84, V, 8) + Ln(108, 78, 108, 90, '#fff', 1.6) + Pa('M96 54 Q80 22 108 20 Q138 22 120 54', 'none', OR, 8); g += T(284, 48, ['RNA', 'dobrado', 'cortou!'][s.k], { fs: 18, c: s.k == 2 ? VD : AZ }) + T(284, 68, s.p ? 'com proteína' : 'só RNA e sais', { fs: 11.5, c: CZ }); return { f: [360, 104, g], n: s.k == 2 ? (s.p ? 'Com proteína por perto, você não saberia <b>quem</b> cortou.' : 'Sem nenhuma proteína! O RNA se cortou e se emendou <b>sozinho</b>.') : s.k ? 'A fita se dobra sobre si mesma. A <b>forma</b> é que trabalha.' : 'Azul: o que fica. Laranja: o que precisa sair.' };
  });
};
BW.mundo = function (el) {
  const N = ['DNA', 'proteína', 'RNA'], G_ = [1, .05, .85], F = [.05, 1, .5];
  cena(el, [{ id: 'k', r: 'Molécula', op: N, v: 2 }], s => {
    const k = s.k; let g = ''; if (k == 0) for (let i = 0; i < 9; i++) { const x = 28 + i * 19, a = Math.sin(i * .9) * 26; g += Ln(x, 57 - a, x, 57 + a, '#C9D2E6', 3) + C(x, 57 - a, 6, '#2457D6', NV, 1) + C(x, 57 + a, 6, '#D7263D', NV, 1); } if (k == 1) for (let i = 0; i < 16; i++) g += C(104 + 34 * Math.cos(i * 1.9) * (.5 + (i % 3) * .3), 57 + 34 * Math.sin(i * 1.9) * (.5 + (i % 3) * .3), 10, ['#F5B700', '#8E4B9E', '#8FCFA0'][i % 3], NV, 1.2); if (k == 2) g += Pa('M24 92 H70 V44 Q56 14 86 12 Q116 14 102 44 V92 H134 V56 Q124 34 146 32 Q170 34 158 56 V92 H190', 'none', OR, 6) + [54, 66, 78].map(y => Ln(73, y, 99, y, NV, 1.6)).join('') + [64, 78].map(y => Ln(137, y, 155, y, NV, 1.6)).join(''); g += T(284, 26, 'guarda receita', { fs: 11 }) + barra(222, 33, 124, 12, G_[k], '#2457D6') + T(284, 72, 'faz reações', { fs: 11 }) + barra(222, 79, 124, 12, F[k], VD); return { f: [360, 114, g], n: ['Guarda muito bem, mas <b>não trabalha</b>. Precisa de proteínas.', 'Trabalha muito bem, mas <b>não copia</b> a si mesma.', 'Faz <b>as duas</b> coisas, mais ou menos. Pode ter vindo primeiro.'][k] + IL };
  });
};
// 6
BW.poca = function (el) {
  cena(el, [{ id: 'c', r: 'secas e cheias', a: 0, b: 12, v: 3, st: 1 }], s => {
    const sec = s.c % 2, n = Math.min(24, 2 + s.c * 2); let g = Pa('M6 50 Q26 50 34 78 Q104 108 174 78 Q184 50 210 50 V108 H6 Z', '#A67B45', NV, 1.8) + (sec ? Pa('M50 86 Q104 98 158 86', 'none', '#E7D6B8', 5) : Pa('M28 62 Q104 58 182 62 L174 78 Q104 106 34 78 Z', '#BFD8F5', NV, 1)); for (let i = 0; i < n; i++) g += C(48 + (i * 37) % 112, (sec ? 86 : 68) + (i % 3) * (sec ? 3 : 7), 3, OR, NV, .7); g += T(284, 46, n + ' peças', { fs: 18, c: OR }) + T(284, 64, 'na maior corrente', { fs: 11, c: CZ }) + T(284, 90, sec ? 'seca' : 'cheia', { fs: 13, c: sec ? '#8A5A33' : AZ }); return { f: [360, 114, g], n: (sec ? 'Ao secar, as moléculas se apertam e <b>se unem</b>.' : 'Ao encher, elas se soltam, misturam-se e entram em <b>bolhinhas</b>.') + IL };
  });
};
BW.bolha = function (el) {
  cena(el, [{ id: 'g', r: 'gordura disponível', a: 0, b: 10, v: 3, st: 1 }], s => {
    const d = s.g > 7, r = 18 + s.g * 2.6; const b = (x, y, r) => C(x, y, r, '#EAF2FF', '#F5B700', 5) + C(x, y, r + 2.6, 'none', NV, 1) + Pa(`M${x - r * .4} ${y} q${r * .2} ${-r * .4} ${r * .4} 0 q${r * .2} ${r * .4} ${r * .4} 0`, 'none', OR, 3); let g = d ? b(60, 56, 24) + b(148, 56, 24) + flx(90, 118, 56, CZ) : s.g > 4 ? El(104, 56, 30 + s.g * 8, 22, '#EAF2FF', NV, 7) + El(104, 56, 30 + s.g * 8, 22, 'none', '#F5B700', 5) + Pa('M80 56 q8 -10 16 0 q8 10 16 0 q8 -10 16 0', 'none', OR, 3) : b(104, 56, r); for (let i = 0; i < 10 - s.g; i++) g += C(16 + (i * 41) % 180, i % 2 ? 100 : 10, 3, '#F5B700', NV, .7); g += T(284, 50, d ? 'duas bolhas' : 'uma bolha', { fs: 17, c: AZ }) + T(284, 70, d ? 'cada uma com RNA' : s.g > 4 ? 'comprida' : 'crescendo', { fs: 11.5, c: CZ }); return { f: [360, 112, g], n: (d ? 'Comprida demais, basta um <b>balanço</b> da água para ela se partir. O RNA vai junto.' : s.g > 4 ? 'A parede cresce mais depressa que o recheio: a bolha vira um <b>fio</b>.' : 'A gordura solta <b>entra</b> na parede, e a bolha cresce.') + IL };
  });
};
// 7
BW.relogio = function (el) {
  const E = [[4500, 'Terra formada', 'Rocha derretida e choques de asteroides.'], [3500, 'primeiros vestígios fortes', 'Tapetes de micróbios viram pedra: os <b>estromatólitos</b>.'], [2400, 'oxigênio no ar', 'Trabalho das cianobactérias.'], [520, 'muitos animais', 'Entre eles, os primeiros de esqueleto duro.'], [0.3, 'nossa espécie', 'Chegamos no fim da festa.']];
  cena(el, [{ id: 'k', r: 'Momento', op: ['Terra', 'micróbios', 'oxigênio', 'animais', 'nós'] }], s => {
    const e = E[s.k], f = 1 - e[0] / 4500, h = f * 24, H = Math.floor(h), M = Math.floor((h - H) * 60), a = f * 2 * Math.PI - Math.PI / 2; let g = C(104, 57, 48, '#fff', NV, 2.2); for (let i = 0; i < 24; i++) g += Ln(104 + 42 * Math.cos(i * .2618), 57 + 42 * Math.sin(i * .2618), 104 + 46 * Math.cos(i * .2618), 57 + 46 * Math.sin(i * .2618), NV, 1.3); if (f > 0) g += Pa(`M104 57 L104 17 A40 40 0 ${f > .5 ? 1 : 0} 1 ${104 + 40 * Math.cos(a)} ${57 + 40 * Math.sin(a)} Z`, '#CFE0F7', 'none', 0); g += Ln(104, 57, 104 + 38 * Math.cos(a), 57 + 38 * Math.sin(a), VM, 3) + C(104, 57, 4, NV) + T(284, 44, String(H).padStart(2, '0') + ' h ' + String(M).padStart(2, '0'), { fs: 20, c: VM }) + T(284, 64, e[1], { fs: 11, c: CZ }) + T(284, 88, e[0] < 1 ? 'há 300 mil anos' : 'há ' + fmt(e[0]) + ' milhões de anos', { fs: 11, c: AZ }); return { f: [360, 112, g], n: e[2] + ' (Relógio de 24 horas, valores arredondados.)' };
  });
};
BW.tapete = function (el) {
  cena(el, [{ id: 'n', r: 'camadas', a: 1, b: 12, v: 5, st: 1 }, { id: 'q', r: 'O que há no lugar', op: ['micróbios', 'só areia'] }], s => {
    let g = Ln(6, 104, 208, 104, TE, 4); for (let i = 0; i < s.n; i++) { const w = 66 - i * 1.4, y = 100 - i * 5, h = s.q ? 0 : 6 + i * 1.6; g += Pa(`M${106 - w} ${y} Q106 ${y - h * 1.5} ${106 + w} ${y}`, 'none', i % 2 ? '#C9A25E' : s.q ? '#E2CFA6' : '#5B8C5A', 4.4); } if (!s.q) for (let i = 0; i < 9; i++) g += C(70 + i * 9, 92 - s.n * 5 - (4.5 - Math.abs(4 - i)) * (1.6 + s.n * .35), 2.4, '#2F7A4A'); g += T(284, 48, s.q ? 'camadas planas' : 'forma de domo', { fs: 15.5, c: s.q ? CZ : VD }) + T(284, 68, s.n + ' camadas', { fs: 12, c: CZ }); return { f: [360, 112, g], n: s.q ? 'Areia sozinha assenta <b>reta</b>. Falta a mão da vida.' : 'Os micróbios sobem em busca de luz e <b>prendem</b> grãos. Camada sobre camada, nasce o domo.' };
  });
};
// 8
BW.pista = function (el) {
  cena(el, [{ id: 'a', r: 'Achou carbono?', op: ['não', 'sim'], v: 1 }, { id: 'b', r: 'Havia água?', op: ['não', 'sim'], v: 1 }, { id: 'c', r: 'Dá para explicar sem vida?', op: ['sim', 'não'] }], s => {
    const n = s.a + s.b + (s.a && s.b ? s.c * 2 : 0); let g = Pa('M20 88 Q24 40 70 30 Q140 14 180 48 Q204 78 186 96 Q100 108 20 88 Z', '#C9725A', NV, 2); if (s.b) g += Pa('M34 74 Q100 60 184 72', 'none', '#fff', 3); if (s.a) for (const [x, y] of [[70, 50], [100, 44], [130, 56], [86, 84], [150, 84]]) g += C(x, y, 7, '#F2D3B5', NV, 1.6) + C(x, y, 3, '#F9E8D5'); g += T(284, 30, 'força da pista', { fs: 11 }) + [0, 1, 2, 3].map(i => R(228 + i * 29, 38, 25, 14, i < n ? [OR, OR, '#8FCFA0', VD][i] : '#E6EBF5', { r: 3, s: NV, w: 1 })).join('') + T(284, 84, ['nada', 'fraca', 'boa candidata', '', 'prova forte'][n], { fs: 15, c: n > 3 ? VD : n == 2 ? OR : CZ }); return { f: [360, 112, g], n: n == 4 ? 'Só quando <b>nenhuma</b> outra explicação serve se fala em vida. Ainda não chegamos lá.' : n == 2 ? 'É mais ou menos o caso da rocha de Marte: <b>animador</b>, mas falta excluir a química sem vida.' : 'Falta ingrediente. Continue procurando.' };
  });
};
