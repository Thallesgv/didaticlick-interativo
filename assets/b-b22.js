/* B22 Vírus: simulações */
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');
const PL = '#F4C7BE', CE = '#CFE0F7', IL = ' (Valores ilustrativos.)';
const hexa = (x, y, r, f, s = NV, w = 2) => Pa('M' + [0, 1, 2, 3, 4, 5].map(i => `${(x + r * Math.sin(i * Math.PI / 3)).toFixed(1)} ${(y - r * Math.cos(i * Math.PI / 3)).toFixed(1)}`).join(' L') + ' Z', f, s, w);
const fago = (x, y, k, r = 0) => G(x, y, k, hexa(0, -26, 12, '#C9B6EA') + R(-3, -14, 6, 16, '#8FA3C7', { s: NV, w: 1.4 }) + Pa('M-3 2 L-12 -5 L-16 10 M3 2 L12 -5 L16 10', 'none', NV, 1.8), r);
const bac = (x, y, a, b, f = '#CFEAD6') => R(x - a, y - b, 2 * a, 2 * b, f, { r: b, s: NV, w: 2.2 });

BW.tamanho = function (el) {
  const O = ['pólio', 'HIV', 'mimivírus', 'bactéria intestinal'], N = [30, 120, 400, 2000];
  cena(el, [{ id: 'q', r: 'O que medir', op: O }, { id: 'm', r: 'Olhar com', op: ['olho', 'microscópio de luz', 'microscópio eletrônico'], v: 2 }], s => {
    const n = N[s.q], ve = s.m == 2 || (s.m == 1 && n >= 300), w = Math.max(3, n * .1); let g = R(20, 8, 200, 80, '#EEF2FA', { r: 8, s: NV, w: 1.6 }); if (ve) g += s.q == 3 ? bac(120, 48, 97, 30) : s.q == 2 ? hexa(120, 48, 20, '#C9B6EA') : C(120, 48, w / 2 + 1, '#C9B6EA', NV, 1.4); else g += T(120, 53, 'não se vê', { fs: 13, c: CZ }); g += Ln(20, 100, 120, 100, NV, 2.4) + T(70, 115, '1 000 nanômetros', { fs: 10.5, c: CZ }) + T(290, 44, `${fmt(n)} nm`, { fs: 20, c: AZ }) + T(290, 62, O[s.q], { fs: 12, c: CZ });
    return { f: [360, 122, g], n: s.q == 2 ? 'Grande como uma bactéria pequena: por isso enganou os cientistas.' : s.q == 3 ? 'Mil nanômetros são 1 milésimo de milímetro. A bactéria já se vê com luz.' : 'A maioria dos vírus é menor que a <b>onda da luz</b>: só o microscópio eletrônico mostra.' };
  });
};
BW.pecas = function (el) {
  const O = ['material genético', 'capsídeo', 'envelope', 'espícula'], D = ['DNA <b>ou</b> RNA: a receita de novos vírus.', 'Casca de <b>proteína</b> que protege a receita.', 'Capa de <b>gordura</b> roubada da célula. Só alguns têm. O sabão a desmancha!', 'A <b>chave</b> que encaixa no receptor da célula.'];
  cena(el, [{ id: 'q', r: 'Peça', op: O }], s => {
    const f = (i, c) => s.q == i ? LJ : c; let g = C(110, 66, 50, '#FFF7E6', f(2, '#F0C55A'), 7); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, c = Math.cos(a), d = Math.sin(a); g += Ln(110 + 53 * c, 66 + 53 * d, 110 + 59 * c, 66 + 59 * d, f(3, VM), 4) + C(110 + 60 * c, 66 + 60 * d, 4, f(3, VM)); } g += hexa(110, 66, 34, f(1, '#C9B6EA')) + hexa(110, 66, 27, '#fff', 'none', 0) + Pa('M92 60 q6 -12 12 0 t12 0 t12 0 M94 76 q6 -12 12 0 t12 0 t8 -2', 'none', f(0, AZ), 4);
    g += T(268, 70, O[s.q], { fs: 15, c: AZ }); return { f: [360, 132, g], n: D[s.q] };
  });
};
BW.ciclo = function (el) {
  cena(el, [{ id: 'q', r: 'Caminho', op: ['lítico', 'lisogênico'] }, { id: 'k', r: 'etapa', a: 0, b: 4, v: 0 }], s => {
    const D = [['Encosta: a cauda acha o receptor.', 'O DNA do vírus <b>entra</b>. A casca fica do lado de fora.', 'A bactéria passa a fabricar <b>peças</b> de vírus.', 'As peças se <b>montam</b> sozinhas.', 'A bactéria <b>estoura</b> e solta uma centena de vírus.'], ['Encosta: a cauda acha o receptor.', 'O DNA do vírus <b>entra</b>.', 'Ele se <b>cola</b> ao DNA da bactéria e fica quieto.', 'A bactéria se divide e <b>copia</b> o vírus junto, sem saber.', 'Vem um susto, como luz ultravioleta: ele <b>acorda</b> e segue o caminho lítico.']]; let g = '';
    const dna = (x, v) => El(x, 84, 26, 13, 'none', AZ, 3) + (v ? Pa(`M${x + 8} 71.5 Q${x + 24} 73 ${x + 26} 84`, 'none', VM, 5) : '');
    if (s.q && s.k == 3) g += bac(100, 84, 60, 28) + dna(100, 1) + bac(256, 84, 60, 28) + dna(256, 1); else { const e = s.k == 4 && !s.q; g += e ? Pa('M90 60 q-18 24 0 48 M270 60 q18 24 0 48 M130 54 h30 M200 54 h26 M140 114 h24 M206 114 h30', 'none', VD, 4) : bac(180, 84, 92, 32) + dna(140, s.q && s.k >= 2); if (s.k <= 1 || (s.k == 2 && !s.q)) g += fago(210, 43, .9); if (s.k == 1) g += Ln(210, 46, 210, 74, VM, 4) + Pa('M210 74 q12 6 0 12 q-12 6 0 12', 'none', VM, 3.4); if (!s.q && s.k == 2) for (let i = 0; i < 4; i++) g += hexa(190 + i * 18, 78, 6, '#C9B6EA', NV, 1.2) + R(188 + i * 18, 92, 4, 10, '#8FA3C7', { s: NV, w: 1 }); if (!s.q && s.k == 3) for (let i = 0; i < 4; i++) g += fago(182 + i * 24, 94, .5); if (e) for (let i = 0; i < 9; i++) g += fago(60 + i * 30, 72 + acaso(i + 2) * 46, .5, acaso(i) * 90 - 45); if (s.q && s.k == 4) g += Pa('M250 8 L236 34 H250 L240 56', 'none', AM, 4); }
    return { f: [360, 128, g], n: D[s.q][s.k] };
  });
};
BW.gota = function (el) {
  cena(el, [{ id: 'u', r: 'Luz ultravioleta', op: ['não', 'um tiquinho'] }, { id: 'k', r: 'divisões', a: 0, b: 4, v: 0 }], s => {
    const n = 2 ** s.k; let g = C(110, 62, 56, '#E3EDFB', NV, 2); for (let i = 0; i < n; i++) { const a = i * 2.4, r = n == 1 ? 0 : 8 + 34 * Math.sqrt(i / n), x = 110 + r * Math.cos(a), y = 62 + r * Math.sin(a); g += s.u ? Pa(`M${x - 6} ${y - 4} l3 3 M${x + 6} ${y + 4} l-3 -3`, 'none', VD, 2) + [0, 1, 2].map(j => C(x + Math.cos(j * 2.1 + i) * 8, y + Math.sin(j * 2.1 + i) * 8, 1.8, VM)).join('') : bac(x, y, 8, 4, '#9FD3AE'); }
    g += T(268, 42, `${n} ${n == 1 ? 'bactéria' : 'bactérias'}`, { fs: 14, c: AZ }) + T(268, 72, s.u ? 'estouram!' : '0 vírus na gota', { fs: 15, c: s.u ? VM : VD }); return { f: [360, 124, g], n: s.u ? 'Quase todas estouram juntas. O vírus estava <b>dormindo</b> dentro delas.' : 'Todas carregam o vírus, e nenhum aparece. A bactéria cresce como se nada houvesse.' };
  });
};
BW.placa = function (el) {
  cena(el, [{ id: 'd', r: 'gotas de caldo filtrado', a: 0, b: 12, v: 3 }, { id: 'h', r: 'horas', a: 0, b: 24, st: 2, v: 12 }], s => {
    const v = s.h / 24; let g = C(100, 66, 58, '#FFF7E6', NV, 2.4) + `<circle cx="100" cy="66" r="55" fill="#B9A06A" opacity="${(.12 + v * .8).toFixed(2)}"/>`; for (let i = 0; i < s.d; i++) { const a = i * 2.4 + 1, r = 44 * Math.sqrt((i + .5) / 12); g += C(100 + r * Math.cos(a), 66 + r * Math.sin(a), Math.max(0, (s.h - 5) * .42), '#FFFDF6'); }
    g += T(266, 58, `${s.d} ${s.d == 1 ? 'vírus no começo' : 'vírus no começo'}`, { fs: 13, c: AZ }) + T(266, 78, s.h >= 8 ? `${s.d} ${s.d == 1 ? 'mancha clara' : 'manchas claras'}` : 'ainda nada', { fs: 13, c: LJ }); return { f: [360, 132, g], n: s.h < 8 ? 'As bactérias começam a turvar a placa.' : 'Cada mancha clara nasceu de <b>um</b> vírus. Contar manchas é contar vírus!' };
  });
};
BW.fagos = function (el) {
  cena(el, [{ id: 'r', r: 'Vírus soltos', op: ['nenhum', 'um tipo', 'mistura'] }, { id: 'h', r: 'horas', a: 0, b: 24, v: 0 }], s => {
    const f = h => { const c = Math.min(1, .1 * Math.exp(h * .42)); if (!s.r || h < 4) return c; const q = Math.min(1, .1 * Math.exp(1.68)) * Math.exp(-(h - 4) * .55), r = s.r == 1 ? Math.min(1, .0012 * Math.exp((h - 4) * .42)) : 0; return Math.min(1, q + r); }, X = h => 36 + h * 9, Y = v => 104 - v * 86, P = []; for (let h = 0; h <= 24; h += .25) P.push([X(h), Y(f(h))]); let g = Ln(36, 10, 36, 104, NV, 2) + Ln(36, 104, 256, 104, NV, 2) + (s.r ? Ln(X(4), 14, X(4), 104, LJ, 2) + T(X(4) + 4, 20, 'vírus', { fs: 10.5, a: 'start', c: LJ }) : '') + Pt(P, VD, 3.4) + C(X(s.h), Y(f(s.h)), 6, VM, NV, 1.5) + T(146, 119, 'horas', { fs: 10, c: CZ }) + T(308, 56, `${dec(f(s.h) * 100, 0)}%`, { fs: 20, c: VD }) + T(308, 72, 'das bactérias', { fs: 10.5, c: CZ });
    return { f: [360, 124, g], n: ['Sem inimigo, enchem o frasco.', 'Quase somem. Mas algumas eram <b>resistentes</b>, e voltam.', 'Com vários tipos, é difícil resistir a <b>todos</b>.'][s.r] + IL };
  });
};
BW.volta = function (el) {
  const N = ['RNA do vírus', 'DNA copiado', 'colado no DNA da célula', 'RNA e proteínas novas'], D = ['O HIV entra com a receita em <b>RNA</b>.', 'A <b>transcriptase reversa</b> copia de trás para a frente: de RNA para DNA.', 'O DNA do vírus entra no da célula. Agora ela o carrega <b>para sempre</b>.', 'A célula lê aquilo como se fosse dela e fabrica vírus.'], R0 = ['', 'remédio trava a cópia', 'remédio trava a colagem', 'remédio trava a montagem'];
  cena(el, [{ id: 'k', r: 'etapa', a: 0, b: 3, v: 0 }, { id: 'q', r: 'Remédio', op: ['sem', 'com'] }], s => {
    const st = s.q ? Math.min(s.k, 0) : s.k; let g = ''; for (let i = 0; i < 4; i++) g += R(10, 6 + i * 28, 214, 22, i <= st ? ['#FBE0DC', '#CFE0F7', '#E3D5F0', '#FBE0B5'][i] : '#F3F5FA', { r: 7, s: i <= st ? NV : '#C9D3E8', w: 1.5 }) + T(117, 21 + i * 28, N[i], { fs: 12, c: i <= st ? NV : '#9FB3D9' }); g += s.q && s.k ? T(292, 46, 'parou!', { fs: 18, c: VD }) + T(292, 66, R0[s.k].slice(0, 13), { fs: 11, c: CZ }) + T(292, 80, R0[s.k].slice(14), { fs: 11, c: CZ }) : T(292, 56, `etapa ${s.k + 1}`, { fs: 15, c: AZ });
    return { f: [360, 122, g], n: s.q && s.k ? 'Os remédios de hoje atacam <b>várias etapas</b> juntas. Quem trata direito e fica com o vírus indetectável <b>não o transmite</b> no sexo.' : D[s.k] };
  });
};
BW.tubos = function (el) {
  const O = ['só vírus', 'vírus + destruidor de RNA', 'sem vírus'];
  cena(el, [{ id: 'q', r: 'Tubo', op: O }, { id: 'm', r: 'minutos', a: 0, b: 60, st: 5, v: 0 }], s => {
    const v = [1, .06, 0][s.q] * (1 - Math.exp(-s.m / 24)); let g = Pa('M60 10 V88 Q60 112 82 112 Q104 112 104 88 V10', '#F3F7FE', NV, 2.4) + R(62, 40, 40, 46, '#DCEBFB') + Pa('M62 86 Q62 110 82 110 Q102 110 102 86 Z', '#DCEBFB', 'none', 0); for (let i = 0; i < Math.round(v * 26); i++) g += Pa(`M${66 + acaso(i) * 26} ${46 + acaso(i + 40) * 52} q4 -5 8 0`, 'none', AZ, 2.4); if (s.q < 2) for (let i = 0; i < 4; i++) g += C(70 + i * 8, 54 + (i % 2) * 28, 3.6, VM, NV, .8);
    g += T(238, 40, 'DNA novo no tubo', { fs: 12, c: CZ }) + barra(154, 48, 168, 14, v, AZ) + T(238, 88, v > .3 ? 'RNA virou DNA!' : s.m > 20 ? 'quase nada' : 'esperando...', { fs: 15, c: v > .3 ? VD : CZ }); return { f: [360, 120, g], n: ['A pista decisiva: do vírus de RNA saiu <b>DNA</b>.', 'Sem o RNA, não há o que copiar. Logo, o <b>molde</b> era ele.', 'O controle: nada acontece sem o vírus.'][s.q] + IL };
  });
};
BW.filtro = function (el) {
  cena(el, [{ id: 'q', r: 'Injetar', op: ['células do tumor', 'só o líquido filtrado', 'líquido fervido'] }, { id: 's', r: 'semanas', a: 0, b: 6, v: 0 }], s => {
    const t = s.q == 2 ? 0 : Math.max(0, s.s - (s.q ? 2 : 1)) * 3.2; let g = El(210, 74, 46, 32, '#F5EBDC', NV, 2.2) + C(254, 40, 16, '#F5EBDC', NV, 2.2) + Pa('M268 38 l14 5 l-14 5 Z', LJ, NV, 1.5) + Pa('M246 26 q4 -12 8 -2 q4 -10 8 2', VM, NV, 1.4) + C(258, 37, 2.2, NV) + Pa('M168 62 L140 44 L150 78 Z', '#E5D6BC', NV, 2) + Ln(200, 106, 200, 122, LJ, 3) + Ln(222, 106, 222, 122, LJ, 3) + (t ? C(226, 80, t, VM, NV, 1.5) : ''); g += R(34, 20, 26, 60, '#EEF2FA', { r: 4, s: NV, w: 1.8 }) + R(36, 44, 22, 34, ['#E9A79B', '#F6D9D2', '#E6EBF5'][s.q]) + Ln(47, 80, 47, 104, NV, 2.4); if (s.q == 0) for (let i = 0; i < 6; i++) g += C(41 + (i % 2) * 11, 51 + Math.floor(i / 2) * 10, 3.6, VM, NV, .8);
    return { f: [360, 128, g], n: (s.q == 0 ? 'Com células, o tumor pega. Isso não prova muito.' : s.q == 1 ? 'Sem <b>nenhuma célula</b>, o tumor aparece! Algo menor que uma bactéria passou pelo filtro.' : 'O calor destruiu o que havia no líquido: nada acontece.') + IL };
  });
};
BW.freio = function (el) {
  cena(el, [{ id: 'q', r: 'Vacina de HPV', op: ['não', 'sim'] }, { id: 'e', r: 'Exame preventivo', op: ['não', 'sim'] }], s => {
    const n = Math.max(1, Math.round(40 * (s.q ? .12 : 1) * (s.e ? .25 : 1))); let g = ''; for (let i = 0; i < 40; i++) { const x = 20 + (i % 10) * 21, y = 18 + Math.floor(i / 10) * 26, m = i < n; g += C(x, y, 6, m ? VM : '#CFEAD6', NV, 1.2) + Pa(`M${x - 7} ${y + 15} q7 -12 14 0 Z`, m ? VM : '#CFEAD6', NV, 1.2); } g += T(294, 50, n, { fs: 30, c: n > 9 ? VM : VD }) + T(294, 68, 'casos', { fs: 12, c: CZ }); return { f: [360, 116, g], n: (s.q && s.e ? 'Os dois juntos: quase <b>some</b>.' : s.q ? 'A vacina impede a infecção que começa tudo.' : s.e ? 'O exame acha a lesão antes de virar câncer.' : 'Sem cuidado, o vírus persistente pode virar câncer, anos depois.') + IL };
  });
};
BW.campanha = function (el) {
  cena(el, [{ id: 'c', r: 'vacinadas', a: 0, b: 100, st: 5, v: 60, u: '%' }], s => {
    const N = 80, col = 16, ok = i => acaso(i * 1.7 + 3) * 100 >= s.c, dq = [], vis = {}, ini = [...Array(N).keys()].filter(ok).sort((a, b) => Math.abs(a - 39) - Math.abs(b - 39))[0]; if (ini !== undefined) { dq.push(ini); vis[ini] = 1; } while (dq.length) { const i = dq.shift(), x = i % col, y = Math.floor(i / col); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = x + a, v = y + b, j = v * col + u; if (u >= 0 && u < col && v >= 0 && v < 5 && !vis[j] && ok(j)) { vis[j] = 1; dq.push(j); } } } const n = Object.keys(vis).length; let g = ''; for (let i = 0; i < N; i++) g += C(14 + (i % col) * 15.5, 14 + Math.floor(i / col) * 22, 6, vis[i] ? VM : ok(i) ? '#fff' : '#9FD3AE', NV, 1.2); g += T(308, 50, n, { fs: 30, c: n > 8 ? VM : VD }) + T(308, 68, 'infectadas', { fs: 11.5, c: CZ });
    return { f: [360, 114, g], n: 'Verde: vacinada. Vermelho: o vírus chegou. Branco: sem vacina, mas <b>protegida</b> pelas vizinhas.' };
  });
};
BW.gotinha = function (el) {
  const O = ['Salk (injeção)', 'Sabin (gotinha)'], K = [['tipo', 'vírus morto', 'vírus enfraquecido'], ['protege o sangue', 'sim', 'sim'], ['protege o intestino', 'menos', 'mais'], ['risco de voltar a ser ativo', 'nenhum', 'muito raro']];
  cena(el, [{ id: 'q', r: 'Vacina', op: O }], s => {
    let g = ''; K.forEach((k, i) => g += R(8, 6 + i * 27, 344, 23, i % 2 ? '#fff' : '#EEF2FA', { r: 6, s: '#C9D3E8', w: 1 }) + T(16, 21.5 + i * 27, k[0], { fs: 11.5, a: 'start', c: CZ }) + T(278, 22 + i * 27, k[1 + s.q], { fs: 13, c: AZ })); return { f: [360, 118, g], n: s.q ? 'Barata e sem agulha, a gotinha venceu a pólio em campanhas enormes.' : 'Com a pólio quase extinta, a injeção é mais segura. O Brasil passou a usar só ela no fim de <b>2024</b>.' };
  });
};
BW.salto = function (el) {
  cena(el, [{ id: 'e', r: 'encaixe na célula humana', a: 0, b: 10, v: 2 }, { id: 'c', r: 'contato com o animal', a: 0, b: 10, v: 3 }], s => {
    const p = s.e / 10 * s.c / 10, a = p > .5, m = p > .15; let g = Pa('M30 56 Q50 28 70 52 Q80 40 90 52 Q110 28 130 56 Q108 52 100 66 Q80 80 60 66 Q52 52 30 56 Z', '#6B5B73', NV, 2) + C(80, 50, 9, '#6B5B73', NV, 1.8) + C(77, 48, 1.6, '#fff') + C(83, 48, 1.6, '#fff') + T(80, 100, 'morcego', { fs: 11.5, c: CZ }); g += C(290, 34, 12, PL, NV, 2) + Pa('M266 84 Q266 52 290 52 Q314 52 314 84 Z', CE, NV, 2) + T(290, 100, 'gente', { fs: 11.5, c: CZ }); const n = Math.round(p * 14); for (let i = 0; i < 14; i++) { const k = i < n; g += C(146 + (k ? 60 + acaso(i) * 40 : acaso(i) * 46), 26 + acaso(i + 9) * 56, 4, k ? VM : '#B8A6D9', NV, .9); }
    return { f: [360, 110, g], n: a ? 'Muito contato e bom encaixe: o vírus <b>salta</b> e pode passar de pessoa a pessoa.' : m ? 'Um ou outro caso. A maioria dos saltos <b>para</b> aí.' : 'Quase nunca dá certo: a chave do vírus não abre a nossa célula.' };
  });
};
BW.surto = function (el) {
  cena(el, [{ id: 'r', r: 'cada doente passa a', a: .5, b: 3, st: .5, v: 2 }, { id: 'g', r: 'rodada', a: 0, b: 6, v: 3 }], s => {
    const v = [...Array(7).keys()].map(i => s.r ** i), M = Math.max(...v), t = v.slice(0, s.g + 1).reduce((a, b) => a + b, 0); let g = Ln(20, 104, 250, 104, NV, 2); v.forEach((n, i) => { const h = n / Math.max(M, 1) * 84; if (i <= s.g) g += R(28 + i * 31, 104 - h, 23, h, i == s.g ? LJ : '#F2B8AE', { r: 2, s: NV, w: 1.2 }); g += T(39.5 + i * 31, 118, i, { fs: 10.5, c: CZ }); }); g += T(306, 46, fmt(Math.round(t)), { fs: 24, c: s.r > 1 ? VM : VD }) + T(306, 64, 'casos somados', { fs: 11, c: CZ }); return { f: [360, 124, g], n: s.r > 1 ? 'Acima de 1, o surto <b>cresce</b>. Isolar e proteger quem cuida faz esse número cair.' : s.r == 1 ? 'Exatamente 1: não cresce nem acaba.' : 'Abaixo de 1, o surto <b>acaba sozinho</b>.' };
  });
};
BW.carteiro = function (el) {
  const D = ['O vírus sabe entrar na célula. E se ele levasse outra carta?', 'Tiram-se os genes que <b>adoecem</b>. Sobra a embalagem.', 'Põe-se o gene <b>certo</b> no lugar.', 'O vírus entrega, e a célula passa a fabricar a proteína que faltava.'];
  cena(el, [{ id: 'k', r: 'etapa', a: 0, b: 3, v: 0 }], s => {
    const x = s.k == 3 ? 186 : 90; let g = R(210, 12, 130, 98, '#FFF3E4', { r: 40, s: NV, w: 2.2 }) + C(290, 66, 22, '#DDE7FA', NV, 1.8); if (s.k == 3) g += Pa('M278 66 q6 -10 12 0 t12 0', 'none', VD, 5) + [0, 1, 2, 3].map(i => C(236 + i * 14, 94 - (i % 2) * 9, 4.4, VD, NV, 1)).join(''); g += hexa(x, 60, 34, '#C9B6EA') + hexa(x, 60, 27, '#fff', 'none', 0); if (s.k == 0) g += Pa(`M${x - 16} 60 q8 -16 16 0 t16 0`, 'none', VM, 5); if (s.k == 2) g += Pa(`M${x - 16} 60 q8 -16 16 0 t16 0`, 'none', VD, 5); g += T(90, 116, ['vírus', 'embalagem vazia', 'com o gene certo', ''][s.k], { fs: 12, c: AZ });
    return { f: [360, 124, g], n: D[s.k] };
  });
};
