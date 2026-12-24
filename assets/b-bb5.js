// BB5 · Hereditariedade: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', RX = '#9B5FC0', AM = '#F5D547';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const lim = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;
const cor = (a, b, k) => 'rgb(' + [1, 3, 5].map(i => Math.round(mix(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), k))).join(',') + ')';
const Bb = (x, y, c, k = 1, r = '#E5E9F2') => G(x, y, k, C(0, -9, 8, c, NV, 1.4) + R(-9, 1, 18, 20, r, { r: 7, s: NV, w: 1.4 }));
const Carta = (x, y, l, c, k = 1) => G(x, y, k, R(-9, -13, 18, 26, c, { r: 4, s: NV, w: 1.3 }) + T(0, 5, l, { fs: 14, c: '#fff', w: 700 }));
const cc = l => l == l.toUpperCase() ? AZ : '#C98A12';
const Par = (x, y, g, k = 1) => Carta(x - 10 * k, y, g[0], cc(g[0]), k) + Carta(x + 10 * k, y, g[1], cc(g[1]), k);
const Flor = (x, y, r, c) => [0, 1, 2, 3, 4].map(i => El(x + r * .55 * Math.sin(i * 1.2566), y - r * .55 * Math.cos(i * 1.2566), r * .42, r * .42, c, NV, 1.3)).join('') + C(x, y, r * .28, '#F5B700', NV, 1.2);
const ord = (a, b) => a.toUpperCase() == a ? a + b : b + a;

BW.tinta = function (el) {
  cena(el, [{ id: 'q', r: 'A herança é como', op: ['tinta', 'carta'] }, { id: 'g', r: 'geração', a: 0, b: 8, v: 0 }], s => {
    let f = ''; const o = [...Array(24).keys()].sort((a, b) => acaso(a + 31 * s.g) - acaso(b + 31 * s.g)), n = s.g == 1 ? 0 : 6;
    for (let i = 0; i < 24; i++) { const lado = i % 12 < 6 ? 0 : 1; let k; if (s.g == 0) k = lado; else if (s.q) k = o.indexOf(i) < n ? 1 : 0; else k = .5 + (acaso(i * 3 + 5) - .5) * Math.pow(.5, s.g - 1) * (s.g == 1 ? 0 : .9); f += Bb(24 + (i % 12) * 28.4, 34 + Math.floor(i / 12) * 62, cor('#2457D6', '#F5D547', k), 1.15); }
    return { f: [360, 130, f], n: s.g == 0 ? 'Começo: 12 azuis e 12 amarelos. Avance as gerações.' : s.q ? (s.g == 1 ? 'Todos azuis: o amarelo está <b>escondido</b>.' : 'O amarelo <b>voltou</b>, inteiro, em cerca de 1 a cada 4, e fica assim.') : 'Tudo vira a <b>mesma cor</b>, e nunca mais volta. Não é o que se vê nas famílias.' };
  });
};
BW.mendel = function (el) {
  // contagens publicadas por Mendel em 1866
  const K = [['flor', 'roxa', 'branca', 705, 224, RX, '#FFFFFF'], ['cor da semente', 'amarela', 'verde', 6022, 2001, AM, '#7FB069'], ['forma da semente', 'lisa', 'rugosa', 5474, 1850, AM, AM], ['altura', 'alta', 'baixa', 787, 277, '#7FB069', '#7FB069']];
  const D = (q, r, x, y, k) => q == 0 ? Flor(x, y, 13 * k, r ? '#fff' : RX) : q == 3 ? Pa(`M${x} ${y + 13 * k} V${y + (r ? 2 : -13) * k}`, 'none', '#3F7D2B', 2.6) + [0, 1, 2].slice(0, r ? 1 : 3).map(i => El(x + (i % 2 ? 5 : -5) * k, y + (6 - i * 8) * k, 5 * k, 3 * k, '#7FB069', '#3F7D2B', 1)).join('') : q == 2 && r ? Pa(`M${x - 11 * k} ${y} q${2 * k} ${-12 * k} ${8 * k} ${-8 * k} q${5 * k} ${-6 * k} ${10 * k} 0 q${6 * k} ${4 * k} ${2 * k} ${9 * k} q${-4 * k} ${10 * k} ${-10 * k} ${7 * k} q${-9 * k} ${3 * k} ${-10 * k} ${-8 * k}z M${x - 4 * k} ${y - 3 * k} q${4 * k} ${3 * k} ${7 * k} ${-1 * k}`, AM, NV, 1.3) : C(x, y, 10 * k, r ? K[q][6] : K[q][5], NV, 1.3);
  cena(el, [{ id: 'q', r: 'Característica', op: K.map(x => x[0]) }, { id: 'g', r: 'geração', a: 0, b: 2, v: 0, fmt: v => ['pais', 'filhos', 'netos'][v] }, { id: 'n', r: 'netos contados', a: 1, b: 40, v: 3, fmt: v => fmt(v * 8) }], s => {
    const [, d, r, a, b] = K[s.q]; let f = '', n;
    f += T(60, 16, 'pais', { fs: 12, c: CZ }) + D(s.q, 0, 34, 42, 1.2) + T(60, 47, '×') + D(s.q, 1, 88, 42, 1.2);
    if (s.g > 0) f += T(60, 84, 'filhos', { fs: 12, c: CZ }) + [0, 1, 2, 3].map(i => D(s.q, 0, 18 + i * 28, 106, .9)).join('');
    if (s.g < 2) n = s.g ? `Todos com a forma <b>${d}</b>. A ${r} sumiu? Deixe-os cruzar entre si.` : `Puros: ${d} com ${r}.`;
    else { const t = s.n * 8; let z = 0; const sai = i => { let h = Math.imul(i + 1 + (s.q + 1) * 299939, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296 < .25; }; for (let i = 0; i < t; i++) if (sai(i)) z++; for (let i = 0; i < 24; i++) f += i >= t ? '' : D(s.q, sai(i), 152 + (i % 8) * 26, 22 + Math.floor(i / 8) * 34, .85); f += T(243, 124, `${t - z} ${d} · ${z} ${r}`, { fs: 13 }); n = `Aqui: <b>${z ? dec((t - z) / z, 2) : '–'} para 1</b>. Mendel contou ${fmt(a)} e ${fmt(b)}: <b>${dec(a / b, 2)} para 1</b>.` + (s.n < 8 ? ' Conte mais netos.' : ''); }
    return { f: [360, 134, f], n };
  });
};
BW.pincel = function (el) {
  const P = ['Abrir o botão', 'Cortar os estames', 'Passar o pólen', 'Cobrir', 'Colher'], O = [3, 1, 4, 0, 2], F = ['O botão está fechado. O que vem primeiro?', 'Aberto <b>antes da hora</b>: os estames ainda não soltaram pólen. E agora?', 'Sem estames, ela não se poliniza sozinha. De onde virá o pólen?', 'O pincel trouxe pólen da branca. Falta proteger.', 'Coberta. Nenhuma abelha entra. Espere a vagem.', '<b>Pronto!</b> Ervilhas com um fator de cada pai. Todas darão flor roxa.'];
  let k = 0, er = '';
  cena(el, O.map(i => ({ id: 'p' + i, bt: P[i], c: 'alt', on: () => { if (k > 4) return; if (i == k) { k++; er = ''; } else er = i < k ? 'Isso já foi feito. ' : i == 4 ? 'Ainda não há semente. ' : i == 2 && k == 1 ? 'Assim ela mesma já teria se polinizado. ' : 'Falta um passo antes. '; } })).concat([{ id: 'z', bt: 'Recomeçar', on: () => { k = 0; er = ''; } }]), () => {
    let f = Pa('M110 168 V104', 'none', '#3F7D2B', 5) + El(92, 142, 18, 8, '#7FB069', '#3F7D2B', 1.4);
    if (k == 5) f += Pa('M46 88 Q110 34 174 88 Q110 128 46 88z', '#A9D18E', '#3F7D2B', 2.4) + [0, 1, 2, 3, 4].map(i => C(72 + i * 19, 84, 9, AM, NV, 1.3)).join('');
    else if (!k) f += Pa('M110 106 Q78 84 98 46 Q110 28 122 46 Q142 84 110 106z', RX, NV, 2) + Pa('M110 104 Q100 76 110 44');
    else { f += Pa('M110 106 Q50 100 58 40 Q88 48 110 82 Q132 48 162 40 Q170 100 110 106z', RX, NV, 2) + Pa('M110 100 V52', 'none', '#7FB069', 5) + C(110, 50, 5.5, k > 2 ? '#F5B700' : '#CDE7B0', NV, 1.2); if (k == 1) [-22, -12, 12, 22].forEach(d => f += Pa(`M110 98 Q${110 + d} 86 ${110 + d} 64`, 'none', '#D9C08A', 2.4) + El(110 + d, 60, 4, 6, '#F5B700', NV, 1)); if (k == 4) f += Pa('M46 116 V26 Q110 6 174 26 V116z', 'rgba(255,255,255,.65)', CZ, 2) + Pa('M60 116 H160', 'none', LJ, 3); }
    if (k == 2 || k == 3) f += Flor(300, 60, 30, '#fff') + Pa(k == 2 ? 'M284 52 L236 28' : 'M118 46 L190 18', 'none', '#B07A3C', 5) + El(k == 2 ? 288 : 116, k == 2 ? 54 : 47, 6, 4, '#F5B700', NV, 1) + T(300, 108, 'flor branca (pai)', { fs: 12, c: CZ });
    f += T(268, 154, `passo ${Math.min(k + 1, 5)} de 5`, { fs: 13 }); return { f: [360, 172, f], n: (er ? `<b>${er}</b>` : '') + F[k] };
  });
};
BW.familia = function (el) {
  const O = ['AA', 'Aa', 'aa'], PE = '#F3C9B0', BL = '#8FAFD9'; let u = null, c = [0, 0, 0]; const z = () => { u = null; c = [0, 0, 0]; };
  const nasce = s => { const g = ord(pick([...O[s.m]]), pick([...O[s.p]])); u = g; c[O.indexOf(g)]++; };
  cena(el, [{ id: 'm', r: 'Mãe', op: O, v: 1, on: z }, { id: 'p', r: 'Pai', op: O, v: 1, on: z }, { id: 'n', bt: 'Nasce um', on: nasce }, { id: 'v', bt: 'Mais 20', c: 'alt', on: s => { for (let i = 0; i < 20; i++) nasce(s); } }], s => {
    const f = (g) => g == 'aa' ? BL : PE, t = c[0] + c[1] + c[2]; let g = '';
    g += T(40, 14, 'mãe', { fs: 12, c: CZ }) + Bb(40, 40, f(O[s.m]), 1.2) + Par(40, 86, O[s.m]) + T(112, 14, 'pai', { fs: 12, c: CZ }) + Bb(112, 40, f(O[s.p]), 1.2) + Par(112, 86, O[s.p]);
    if (u) g += Bb(76, 118, f(u), 1.1) + Par(124, 126, u, .9);
    O.forEach((o, i) => { const y = 24 + i * 40; g += Par(190, y + 6, o, .8) + R(216, y - 6, 100, 22, '#EEF1F6', { r: 5 }) + R(216, y - 6, t ? 100 * c[i] / t : 0, 22, f(o), { r: 5, s: t && c[i] ? NV : 'none' }) + T(338, y + 10, c[i], { fs: 14 }); });
    return { f: [360, 148, g], n: !t ? 'Azul é o recessivo (<b>aa</b>). Faça nascer alguém.' : `${t} ${t > 1 ? 'filhos' : 'filho'}: <b>${Math.round(100 * c[2] / t)}% azuis</b>.` + (s.m == 1 && s.p == 1 ? ' O esperado é 25%.' : s.m == 0 || s.p == 0 ? ' Com um pai AA, nenhum filho é azul.' : s.m == 2 && s.p == 2 ? ' Dois aa só têm <b>a</b> para dar.' : ' O esperado é 50%.') };
  });
};
BW.receita = function (el) {
  // modelo: porcentagem de hemoglobina escura; valores aproximados
  cena(el, [{ id: 'q', r: 'Receitas da enzima', op: ['duas boas (AA)', 'uma boa (Aa)', 'nenhuma (aa)'] }, { id: 'm', r: 'azul de metileno', a: 0, b: 4, v: 0, fmt: v => ['nenhum', 'começou', 'agindo', 'agindo', 'fez efeito'][v] }], s => {
    const E = [100, 50, 2][s.q], h = s.q < 2 ? 1 : [25, 18, 10, 5, 2][s.m], k = lim(h / 25, 0, 1), pe = cor('#F3C9B0', '#7C9CCB', k), sg = cor('#D7263D', '#5B2A2A', k); let g = '';
    g += R(28, 114, 84, 50, '#7FB069', { r: 20, s: NV, w: 2 }) + C(70, 72, 46, pe, NV, 2) + Pa('M26 64 Q30 18 70 20 Q110 18 114 64 Q96 40 70 42 Q44 40 26 64z', '#5A3A22', NV, 1.6) + C(54, 72, 4, NV) + C(86, 72, 4, NV) + Pa('M56 94 q14 10 28 0', 'none', cor('#C2504A', '#4E5F9E', k), 4);
    g += T(178, 20, 'sangue', { fs: 12, c: CZ }) + R(160, 28, 36, 112, '#fff', { r: 12, s: NV, w: 2 }) + R(163, 56, 30, 81, sg, { r: 10 });
    g += T(284, 28, 'enzima', { fs: 12, c: CZ }) + R(224, 36, 120, 18, '#EEF1F6', { r: 5 }) + R(224, 36, 1.2 * E, 18, VD, { r: 5 }) + T(284, 72, E + '%', { fs: 13 }) + T(284, 100, 'hemoglobina escura', { fs: 12, c: CZ }) + R(224, 108, 120, 18, '#EEF1F6', { r: 5 }) + R(224, 108, 4 * h, 18, '#5B2A2A', { r: 5 }) + T(284, 144, h + '%', { fs: 13 });
    return { f: [360, 168, g], n: s.q == 0 ? 'Enzima de sobra. Pele rosada.' : s.q == 1 ? 'Metade da enzima, e <b>sobra</b> do mesmo jeito. O portador não mostra nada.' : s.m == 0 ? 'Quase sem enzima, o sangue escurece e a pele parece <b>azul</b>.' : s.m < 4 ? 'O corante faz o serviço da enzima. A cor vai mudando.' : 'Rosada! Mas o <b>gene continua igual</b>: sem tomar, o azul volta.' };
  });
};
const Gato = (x, y, dob, k = 1, c = '#F4F4F4') => G(x, y, k, (dob ? '' : Pa('M-15 -4 L-13 -21 L-3 -13z', c) + Pa('M15 -4 L13 -21 L3 -13z', c)) + C(0, 0, 16, c, NV, 1.6) + (dob ? Pa('M-15 -6 q-1 -9 9 -8 l-1 7z', '#D9DCE3') + Pa('M15 -6 q1 -9 -9 -8 l1 7z', '#D9DCE3') : '') + C(-6, -1, 2.4, NV) + C(6, -1, 2.4, NV) + Pa('M-2 5 h4 l-2 2.4z M0 7 q-3 4 -6 2 M0 7 q3 4 6 2', '#E79AA8', NV, 1));
BW.gatos = function (el) {
  const O = ['Dd', 'dd'], N = ['dobrada (Dd)', 'reta (dd)'];
  cena(el, [{ id: 'm', r: 'Mãe', op: N }, { id: 'p', r: 'Pai', op: N, v: 1 }], s => {
    const a = O[s.m], b = O[s.p]; let g = '', n = { DD: 0, Dd: 0, dd: 0 };
    g += Gato(44, 40, s.m == 0, 1.3) + T(44, 80, 'mãe ' + a, { fs: 12 }) + Gato(44, 118, s.p == 0, 1.3, '#E8D3B8') + T(44, 158, 'pai ' + b, { fs: 12 });
    [0, 1].forEach(i => { g += Carta(180 + i * 82, 15, a[i], cc(a[i]), .9) + Carta(124, 62 + i * 68, b[i], cc(b[i]), .9); });
    [0, 1].forEach(j => [0, 1].forEach(i => { const t = ord(a[i], b[j]), x = 139 + i * 82, y = 30 + j * 68; n[t]++; g += R(x, y, 82, 68, t == 'DD' ? '#F9C9C4' : t == 'Dd' ? '#FCE9B5' : '#EEF1F6', { s: NV, w: 1.4 }) + Gato(x + 27, y + 38, t != 'dd', 1.05) + T(x + 63, y + 42, t, { fs: 15 }); }));
    const d = n.DD + n.Dd; return { f: [360, 170, g], n: !d ? 'Todos de orelha reta. Nenhum pai tem o <b>D</b>.' : `<b>${d * 25}%</b> de orelha dobrada. ` + (n.DD ? 'O DD, em vermelho, tem a doença <b>grave</b> das juntas. E o Dd também sofre.' : 'Foi o caso de Susie: metade e metade.') };
  });
};
BW.ninhada = function (el) {
  let h = [], u = [], tot = 0; const z = () => { h = []; u = []; tot = 0; }, faz = s => { const p = s.q ? .25 : .5; u = [...Array(s.n)].map(() => Math.random() < p); const k = u.filter(x => x).length; h[k] = (h[k] || 0) + 1; tot++; };
  cena(el, [{ id: 'q', r: 'Quem conta', op: ['dobrada, de Dd × dd', 'recessivo, de Aa × Aa'], on: z }, { id: 'n', r: 'filhotes por ninhada', a: 1, b: 8, v: 4, on: z }, { id: 'u', bt: 'Nova ninhada', on: faz }, { id: 'v', bt: 'Mais 100', c: 'alt', on: s => { for (let i = 0; i < 100; i++) faz(s); } }], s => {
    const p = s.q ? .25 : .5, n = s.n, L = 320 / (n + 1); let g = '', bin = k => { let c = 1; for (let i = 0; i < k; i++) c = c * (n - i) / (i + 1); return c * p ** k * (1 - p) ** (n - k); };
    if (u.length) u.forEach((d, i) => g += s.q ? C(180 + (i - (n - 1) / 2) * 38, 24, 13, d ? '#8FAFD9' : '#F3C9B0', NV, 1.6) : Gato(180 + (i - (n - 1) / 2) * 40, 28, d, .95));
    for (let k = 0; k <= n; k++) { const x = 20 + k * L, v = tot ? (h[k] || 0) / tot : 0; g += R(x + 4, 140 - 112 * v, L - 8, 112 * v, '#8CB8E8', { r: 3 }) + Ln(x + 4, 140 - 112 * bin(k), x + L - 4, 140 - 112 * bin(k), LJ, 3) + T(x + L / 2, 156, k, { fs: 13 }); } g += Ln(18, 140, 342, 140);
    return { f: [360, 162, g], n: !tot ? `Em laranja, o que a conta prevê: quantos dos ${n} serão ${s.q ? 'recessivos' : 'de orelha dobrada'}.` : `${fmt(tot)} ${tot > 1 ? 'ninhadas' : 'ninhada'}. ` + (tot < 60 ? 'As barras ainda pulam. Faça mais.' : 'As barras azuis chegam perto da conta. <b>Cada ninhada</b>, porém, é uma surpresa.') };
  });
};
const Pes = (x, y, h, af, sel, r = 12) => (sel ? C(x, y, r + 8, '#FFE3C7') : '') + (h ? R(x - r, y - r, 2 * r, 2 * r, af ? NV : '#fff', { s: sel ? LJ : NV, w: sel ? 3 : 1.8 }) : C(x, y, r, af ? NV : '#fff', sel ? LJ : NV, sel ? 3 : 1.8));
BW.arvore = function (el) {
  const P = [[120, 24, 1, 0, 'Aa', 'Teve um filho aa (o 4) e não tem albinismo.'], [190, 24, 0, 0, 'Aa', 'Teve um filho aa (o 4) e não tem albinismo.'], [70, 88, 0, 0, 'A?', 'Pais Aa: ela pode ser AA (1 em 3) ou Aa (<b>2 em 3</b>).'], [155, 88, 1, 1, 'aa', 'Tem albinismo: recebeu um <b>a</b> de cada um.'], [240, 88, 0, 0, 'Aa', 'A filha 7 é aa: a mãe tem um a.'], [310, 88, 1, 0, 'Aa', 'Veio de outra família, mas a filha 7 o entregou: ele tem um a.'], [240, 152, 0, 1, 'aa', 'Tem albinismo, com pais sem albinismo: a característica é <b>recessiva</b>.'], [310, 152, 1, 0, 'A?', 'Pais Aa: pode ser AA (1 em 3) ou Aa (<b>2 em 3</b>).']];
  cena(el, [{ id: 'q', r: 'Pessoa', op: P.map((x, i) => i + 1), v: 3 }], s => {
    let g = Ln(120, 24, 190, 24) + Ln(155, 24, 155, 56) + Ln(70, 56, 240, 56) + [70, 155, 240].map(x => Ln(x, 56, x, 78)).join('') + Ln(240, 88, 310, 88) + Ln(275, 88, 275, 120) + Ln(240, 120, 310, 120) + Ln(240, 120, 240, 142) + Ln(310, 120, 310, 142);
    P.forEach((p, i) => g += Pes(p[0], p[1], p[2], p[3], i == s.q) + T(p[0] - 23, p[1] + 17, i + 1, { fs: 11, c: CZ })); const p = P[s.q]; g += R(14, 118, 128, 46, '#FFF1E4', { r: 10, s: LJ, w: 1.6 }) + T(78, 150, p[4], { fs: 24 });
    return { f: [360, 172, g], n: `<b>Pessoa ${s.q + 1}.</b> ${p[5]}` };
  });
};
BW.palpite = function (el) {
  cena(el, [{ id: 'k', r: 'filhos sem albinismo', a: 0, b: 8, v: 0 }, { id: 'd', r: 'Nasceu algum com albinismo?', op: ['não', 'sim'] }], s => {
    const a = 2 * Math.pow(.5, s.k), p = s.d ? 1 : a / (a + 1), n = s.k + s.d; let g = '';
    g += Pes(150, 24, 0, 0, 1) + Pes(220, 24, 1, 1, 0) + Ln(170, 24, 208, 24) + T(108, 29, 'ela: ?', { fs: 13 }) + T(258, 29, 'aa', { fs: 13 });
    if (n) { const L = 34, x0 = 185 - (n - 1) * L / 2; g += Ln(185, 24, 185, 52) + Ln(x0, 52, x0 + (n - 1) * L, 52); for (let i = 0; i < n; i++) g += Ln(x0 + i * L, 52, x0 + i * L, 62) + Pes(x0 + i * L, 72, i % 2, s.d && i == n - 1, 0, 10); }
    g += T(180, 112, 'chance de ela ser portadora', { fs: 12, c: CZ }) + R(40, 120, 280, 22, '#EEF1F6', { r: 6 }) + R(40, 120, 280 * p, 22, p == 1 ? VM : LJ, { r: 6 }) + T(180, 160, dec(100 * p, p == 1 || !s.k ? 0 : 1) + '%', { fs: 15 });
    return { f: [360, 166, g], n: s.d ? 'Um filho aa <b>prova</b>: ela tem um a. Os outros não mudam isso.' : !s.k ? 'Ela tem um irmão com albinismo e pais sem: <b>2 em 3</b>. O marido tem albinismo.' : s.k < 5 ? 'Se fosse portadora, metade dos filhos teria albinismo. Cada filho sem ele <b>baixa</b> o palpite.' : 'Quase certo que não é. <b>Quase</b>: zero, nunca chega.' };
  });
};
const Xis = (x, y, c, k = 1) => c == 'Y' ? G(x, y, k, Pa('M-5 -3 L0 4 L5 -3 M0 4 V12', 'none', CZ, 5)) : G(x, y, k, Pa('M-6 -12 L6 12 M6 -12 L-6 12', 'none', c == 'd' ? LJ : AZ, 6));
BW.xis = function (el) {
  const M = ['DD', 'Dd', 'dd'], F = ['DY', 'dY'];
  cena(el, [{ id: 'm', r: 'Mãe', op: ['enxerga bem', 'portadora', 'daltônica'], v: 1 }, { id: 'p', r: 'Pai', op: ['enxerga bem', 'daltônico'] }], s => {
    const m = M[s.m], p = F[s.p]; let g = T(130, 14, 'mãe', { fs: 12, c: CZ }) + Xis(120, 34, m[0]) + Xis(141, 34, m[1]) + T(232, 14, 'pai', { fs: 12, c: CZ }) + Xis(222, 34, p[0]) + Xis(243, 34, 'Y') + Ln(158, 34, 206, 34) + Ln(182, 34, 182, 62) + Ln(48, 62, 312, 62), fa = 0, fo = 0, po = 0;
    [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([i, j], q) => { const x = 48 + q * 88, a = m[i], b = p[j], dal = a == 'd' && b != 'D', port = !j && !dal && (a == 'd' || b == 'd'); if (dal) j ? fo++ : fa++; if (port) po++; g += Ln(x, 62, x, 72) + R(x - 40, 72, 80, 86, dal ? '#FFE3C7' : '#F3F7FF', { r: 8, s: dal ? LJ : CZ, w: 1.4 }) + Xis(x - 11, 94, a, .95) + Xis(x + 11, 94, b, .95) + T(x, 128, j ? 'filho' : 'filha', { fs: 12.5 }) + T(x, 146, dal ? (j ? 'daltônico' : 'daltônica') : port ? 'portadora' : 'vê todas', { fs: 11.5, c: dal ? '#B45309' : CZ }); });
    return { f: [360, 164, g], n: `Filhos: <b>${fo * 50}%</b> daltônicos. Filhas: <b>${fa * 50}%</b> daltônicas` + (po ? `, ${po * 50}% portadoras. ` : '. ') + (s.p && s.m == 0 ? 'O pai só passa o X às filhas.' : s.m == 2 ? 'Todo filho recebe um X laranja dela.' : '') };
  });
};
BW.visao = function (el) {
  // aproximação linear da visão sem o sensor de verde (deuteranopia)
  const v = (c, q) => { if (!q) return c; const [r, g, b] = [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)); return 'rgb(' + [.625 * r + .375 * g, .7 * r + .3 * g, .3 * g + .7 * b].map(Math.round).join(',') + ')'; };
  cena(el, [{ id: 'c', r: 'Cena', op: ['linhas do metrô', 'tomates', 'gráfico'] }, { id: 'q', r: 'Visão', op: ['comum', 'sem o verde'] }, { id: 'a', r: 'Ajuda', op: ['só cor', 'cor e outra pista'] }], s => {
    const K = c => v(c, s.q); let g = R(0, 0, 360, 164, '#FFFFFF');
    if (s.c == 0) { [['#C8452F', 'M20 36 H150 L210 96 H340', 'A', 60, 36], ['#6E8B2A', 'M20 130 H120 L190 60 H340', 'B', 60, 130], ['#A0702B', 'M20 84 H340', 'C', 60, 84]].forEach(([c, d, l, x, y]) => g += Pa(d, 'none', K(c), 9) + (s.a ? C(x, y, 13, '#fff', K(c), 4) + T(x, y + 5, l, { fs: 14 }) : '')); }
    else if (s.c == 1) { g += R(0, 0, 360, 164, K('#A9D18E')); for (let i = 0; i < 20; i++) g += El(12 + (i * 71) % 350, 14 + (i * 47) % 140, 26, 13, K('#5F8F35'), K('#47702A'), 1.4); [[60, 50, 1], [130, 104, 0], [200, 46, 1], [268, 110, 1], [320, 52, 0], [50, 128, 0]].forEach(([x, y, m]) => g += C(x, y, 19, K(m ? '#D23B2A' : '#7DA33C'), K('#3F5F22'), 1.6) + (s.a && m ? Pa(`M${x - 9} ${y} l6 7 l12 -13`, 'none', '#fff', 4) : '')); }
    else { [['#C8452F', 90], ['#7F8F2A', 62], ['#A9742E', 110], ['#4E8A3C', 78]].forEach(([c, h], i) => { const x = 40 + i * 76; g += R(x, 138 - h, 52, h, K(c), { r: 4 }); if (s.a) { for (let y = 8; y < h - 4 && i; y += 12) g += i == 1 ? Ln(x + 5, 138 - h + y, x + 47, 138 - h + y, '#fff', 3) : i == 2 ? C(x + 14, 138 - h + y, 3, '#fff') + C(x + 38, 138 - h + y, 3, '#fff') : Ln(x + 8, 142 - h + y, x + 44, 136 - h + y, '#fff', 3); g += T(x + 26, 156, ['arroz', 'feijão', 'milho', 'soja'][i], { fs: 12 }); } }); g += Ln(26, 138, 336, 138); }
    return { f: [360, 164, g], n: !s.q ? 'Visão comum. Agora troque a visão.' : s.a ? 'Com letra, marca ou listra, <b>todo mundo</b> entende.' : ['Que linha é qual? As cores <b>se parecem</b>.', 'Quais estão maduros? Difícil dizer <b>só pela cor</b>.', 'Que barra é o quê? Sem nome, não há como saber.'][s.c] + ' É uma aproximação.' };
  });
};
BW.sangue = function (el) {
  const O = ['A', 'B', 'AB', 'O'], GN = { A: ['AA', 'Ai'], B: ['BB', 'Bi'], AB: ['AB'], O: ['ii'] }, tp = (a, b) => { const t = [a, b].filter(x => x != 'i').sort().join(''); return t == '' ? 'O' : t[0] == t[1] ? t[0] : t; };
  const Hm = (x, y, t, k, on = 1) => G(x, y, k, [...Array(8).keys()].map(i => { const q = t == 'O' ? '' : t == 'AB' ? 'AB'[i % 2] : t; return !q ? '' : G(0, 0, 1, q == 'A' ? Pa('M-5 -22 h10 l-5 -8z', AZ, NV, 1) : C(0, -26, 4.4, '#F5B700', NV, 1), i * 45); }).join('') + C(0, 0, 21, on ? '#E4574F' : '#D7DCE5', NV, 1.6) + C(0, 0, 9, on ? '#C93F38' : '#B8C2D6'));
  cena(el, [{ id: 'm', r: 'Mãe', op: O }, { id: 'p', r: 'Pai', op: O, v: 3 }], s => {
    const m = O[s.m], p = O[s.p], S = {}; GN[m].forEach(a => GN[p].forEach(b => [...a].forEach(x => [...b].forEach(y => S[tp(x, y)] = 1)))); let g = Hm(120, 38, m, .95) + T(76, 43, 'mãe', { fs: 12, c: CZ }) + Hm(240, 38, p, .95) + T(284, 43, 'pai', { fs: 12, c: CZ }) + T(180, 44, '×', { fs: 18 }) + T(180, 88, 'filhos possíveis', { fs: 12, c: CZ });
    O.forEach((o, i) => { const x = 51 + i * 86; g += `<g opacity="${S[o] ? 1 : .35}">` + Hm(x, 122, o, .8, S[o]) + T(x, 164, o, { fs: 14 }) + '</g>' + (S[o] ? '' : Ln(x - 18, 140, x + 18, 104, VM, 4)); });
    const l = O.filter(o => S[o]), no = O.filter(o => !S[o]); return { f: [360, 170, g], n: `Podem nascer: <b>${l.join(', ')}</b>.` + (no.length ? ` ${no.join(' e ')}, não.` : ' Todos os quatro.') + (m == 'A' && p == 'O' ? ' Era o caso de Chaplin: a filha <b>B</b> não podia ser dele.' : '') };
  });
};
BW.altura = function (el) {
  cena(el, [{ id: 'n', r: 'genes', a: 1, b: 10, v: 1 }, { id: 'c', r: 'Infância', op: ['com fome', 'bem alimentada'], v: 1 }], s => {
    const N = 2 * s.n, L = Math.min(270 / (N + 1), 60), W = L * (N + 1), x0 = 200 - W / 2 - (s.c ? 0 : 36); let g = '', b = 1, B = []; for (let k = 0; k <= N; k++) { B.push(b); b = b * (N - k) / (k + 1); } const mx = Math.max(...B);
    B.forEach((v, k) => { const h = 108 * v / mx; g += R(x0 + k * L + 1, 134 - h, L - 2, Math.max(h, 1.5), cor('#BFD8F2', '#2457D6', k / N), { r: Math.min(4, L / 5), s: NV, w: .8 }); if (N <= 8) g += T(x0 + (k + .5) * L, 128 - h, v, { fs: 12 }); });
    g += Ln(20, 134, 344, 134) + T(24, 152, 'mais baixos', { a: 'start', fs: 12, c: CZ }) + T(340, 152, 'mais altos', { a: 'end', fs: 12, c: CZ }) + (s.c ? '' : Ln(200, 14, 200, 134, LJ, 2, '5 5') + T(208, 22, 'meio, com boa comida', { a: 'start', fs: 11.5, c: '#B45309' }));
    return { f: [360, 158, g], n: `<b>${N + 1} degraus</b>. ` + (s.n == 1 ? 'Um gene só dá três caixas.' : s.n < 5 ? 'O meio cresce: há mais jeitos de chegar lá.' : 'Virou <b>curva</b>. Na altura de verdade, contam milhares de trechos do DNA.') + (s.c ? '' : ' Com fome na infância, a curva <b>inteira</b> desce, com os mesmos genes.') };
  });
};
BW.trigo = function (el) {
  const E = (x, y, h, r) => G(x, y, 1, Pa(`M0 0 V${-h}`, 'none', '#7A9A3A', 2.4) + [0, 1, 2, 3].map(i => El(-3.4, -h - i * 6, 3, 5, '#D9A521', '#8A6410', .9) + El(3.4, -h - i * 6 - 3, 3, 5, '#D9A521', '#8A6410', .9)).join(''), r);
  cena(el, [{ id: 'q', r: 'Gerações por ano', op: ['uma', 'duas, como Borlaug', 'seis, na estufa'] }, { id: 'a', r: 'anos', a: 0, b: 8, v: 0, st: .5, fmt: v => dec(v, v % 1 ? 1 : 0) }], s => {
    const g0 = Math.floor(s.a * [1, 2, 6][s.q]), h = Math.pow(.5, g0), pu = 1 - h; let g = R(0, 118, 360, 8, '#B98A5E');
    for (let i = 0; i < 16; i++) { const a = acaso(i * 7 + 3), ok = a < pu, alto = !ok && acaso(i + g0 * 5) > .4; g += E(20 + i * 21.4, 118, alto ? 62 : 30, alto && i % 3 == 0 ? 24 : 0); }
    g += T(100, 146, `${g0} ${g0 == 1 ? 'geração' : 'gerações'}`, { fs: 14 }) + R(180, 134, 160, 16, '#EEF1F6', { r: 5 }) + R(180, 134, 160 * pu, 16, VD, { r: 5 }) + T(260, 164, `${dec(100 * pu, g0 > 6 ? 1 : 0)}% já puras`, { fs: 12.5 });
    return { f: [360, 170, g], n: !g0 ? 'Acabou de cruzar: altos e anões ainda saem <b>misturados</b>.' : pu < .97 ? 'Escolhendo os anões e replantando, o campo vai ficando igual.' : `Semente pronta em <b>${dec(5 / [1, 2, 6][s.q], 1)} ${5 / [1, 2, 6][s.q] < 2 ? 'ano' : 'anos'}</b>, umas 5 gerações. Depois vêm os testes no campo.` };
  });
};
