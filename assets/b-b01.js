// B01 · O que é Vida: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const vaso = (x, y, h, c = '#4E8F33', n = 3) => { let g = Pa(`M${x - 18} ${y} l5 24 h26 l5 -24z`, '#C9743A', NV, 1.3) + (h > 2 ? Pa(`M${x} ${y} C${x - 3} ${y - h * .4} ${x + 3} ${y - h * .7} ${x} ${y - h}`, 'none', c, 3) : ''); for (let i = 0; i < n && h > 12; i++) { const k = y - h * (i + 1) / n; g += El(x + (i % 2 ? 8 : -8), k, 8, 3.8, c, NV, .7); } return g; };
const curvaG = (F, x0, y0, w, h, X, Y0, Y1, c, d = '') => { let p = ''; for (let i = 0; i <= 60; i++) { const v = X * i / 60; p += (i ? 'L' : 'M') + (x0 + w * i / 60).toFixed(1) + ' ' + (y0 + h - h * (lim(F(v), Y0, Y1) - Y0) / (Y1 - Y0)).toFixed(1); } return `<path d="${p}" fill="none" stroke="${c}" stroke-width="2.6"${d ? ` stroke-dasharray="${d}"` : ''}/>`; };

BW.criterios = function (el) {
  const Q = ['tem células', 'tem metabolismo', 'mantém o equilíbrio', 'responde ao ambiente', 'cresce e se reproduz, com hereditariedade', 'a linhagem evolui'];
  const N = [['chama', [0, 1, 0, 1, 0, 0], 'Gasta energia e se espalha, mas <b>sem células</b> e sem instruções para passar adiante.', 'Parece viva em duas perguntas.'], ['cristal de sal', [0, 0, 0, 0, 0, 0], 'Cresce por fora, camada sobre camada. Não transforma nada dentro de si.'], ['bactéria', [1, 1, 1, 1, 1, 1], 'Uma célula só, e passa em <b>tudo</b>.'], ['mula', [1, 1, 1, 1, 2, 2], 'É <b>viva</b>. O indivíduo quase nunca tem filhotes, mas as células dele se dividem e guardam DNA.'], ['semente seca', [1, 2, 2, 2, 1, 1], 'Viva, <b>em pausa</b>: com água, volta a responder.'], ['vírus', [0, 0, 0, 0, 2, 1], 'Tem genes e evolui, mas só se copia <b>dentro de uma célula</b>. Fica na fronteira.']];
  cena(el, [{ id: 'q', r: 'Candidato', op: N.map(n => n[0]) }], s => {
    const n = N[s.q]; let g = ''; Q.forEach((t, i) => { const v = n[1][i], y = 16 + i * 25; g += C(20, y, 9.5, v == 1 ? VD : v ? AM : '#fff', v ? 'none' : VM, 2) + (v == 1 ? Pa(`M15 ${y} l4 4 l7 -8`, 'none', '#fff', 2.6) : v ? T(20, y + 5, '?', { fs: 13 }) : Pa(`M16.5 ${y - 3.5} l7 7 m0 -7 l-7 7`, 'none', VM, 2.2)) + T(40, y + 4.5, t, { fs: 13, a: 'start', c: v ? NV : CZ }); });
    g += C(20, 170, 5, VD) + T(30, 174, 'sim', { fs: 11, a: 'start', c: CZ }) + C(76, 170, 5, AM) + T(86, 174, 'depende', { fs: 11, a: 'start', c: CZ }) + C(160, 170, 5, '#fff', VM, 1.6) + T(170, 174, 'não', { fs: 11, a: 'start', c: CZ }); return { f: [360, 182, g], n: `<b>${n[0][0].toUpperCase() + n[0].slice(1)}</b>: ${n[2]}` };
  });
};
BW.escala = function (el) {
  const N = [['átomo', '0,0000001 mm', 'Carbono, oxigênio, hidrogênio… Não está vivo.'], ['molécula', '0,000001 mm', 'Átomos ligados: água, açúcar, DNA. Ainda não está viva.'], ['célula', '0,02 mm', '<b>Aqui começa a vida.</b> A primeira que passa nas seis perguntas.'], ['tecido', 'milímetros', 'Células parecidas que trabalham juntas.'], ['órgão', 'centímetros', 'Vários tecidos, uma tarefa: o coração bombeia.'], ['sistema', 'o corpo todo', 'Órgãos ligados: coração, vasos e sangue.'], ['organismo', '1,7 m', 'Um indivíduo inteiro.'], ['população', 'um bairro', 'Todos da <b>mesma espécie</b> no lugar.'], ['comunidade', 'um bairro', '<b>Todas</b> as espécies do lugar.'], ['ecossistema', 'um bairro ou uma floresta', 'A comunidade mais a água, o solo, a luz e o ar.'], ['biosfera', 'o planeta', 'Todos os ecossistemas juntos.']];
  const ps = (x, y, k, c = '#D98BA8') => G(x, y, k, C(0, -24, 7, '#E9C7A5', NV, 1.1) + Pa('M-8 -15 h16 l2 18 h-5 l-1 16 h-3 l-1 -14 l-1 14 h-3 l-1 -16 h-5z', c, NV, 1.1));
  const cor = (x, y, k) => G(x, y, k, Pa('M0 22 C-30 2 -26 -24 -8 -20 Q0 -18 0 -8 Q2 -20 14 -18 C30 -12 22 8 0 22z', '#D9485B') + Pa('M-4 -18 q-2 -12 6 -14 M6 -18 q2 -10 10 -12', 'none', '#2457D6', 5));
  const cel = (x, y, r) => C(x, y, r, '#FBE3E8', '#C2607A', 1.8) + C(x + r * .1, y, r * .35, '#B0486A');
  cena(el, [{ id: 'n', r: 'nível', a: 1, b: 11, v: 1 }], s => {
    const n = s.n - 1; let g = R(4, 4, 352, 132, n == 10 ? '#0E1B3D' : n > 6 ? '#EAF3DF' : '#F5F8FF', { r: 10, s: NV });
    if (n == 0) g += [54, 36].map((r, i) => `<ellipse cx="180" cy="70" rx="${r + 26}" ry="${r * .55}" fill="none" stroke="${AZ}" stroke-width="1.6" transform="rotate(${i ? 60 : -20} 180 70)"/>`).join('') + C(180, 70, 11, LJ, NV, 1.4) + C(256, 44, 5, AZ) + C(150, 22, 5, AZ) + C(112, 98, 5, AZ);
    else if (n == 1) g += C(180, 62, 28, '#D7263D', NV, 1.6) + C(148, 90, 17, '#fff', NV, 1.6) + C(212, 90, 17, '#fff', NV, 1.6) + T(180, 68, 'O', { fs: 16, c: '#fff' }) + T(148, 95, 'H') + T(212, 95, 'H');
    else if (n == 2) g += cel(180, 70, 52);
    else if (n == 3) for (let i = 0; i < 18; i++) g += cel(64 + (i % 6) * 46 + (Math.floor(i / 6) % 2) * 10, 32 + Math.floor(i / 6) * 38, 19);
    else if (n == 4) g += cor(180, 74, 2.1);
    else if (n == 5) g += ps(180, 78, 2.3, '#F5D9E2') + Pa('M180 70 C160 50 172 34 180 28 M184 72 C206 84 186 104 188 118', 'none', VM, 2.4) + cor(183, 62, .42);
    else if (n == 6) g += ps(180, 80, 2.4);
    else if (n < 10) { if (n == 9) g += R(5, 5, 350, 44, '#CFE3F7', { r: 9 }) + C(322, 26, 13, AM) + Pa('M5 116 Q90 100 180 116 T355 112 L355 128 Q355 135 346 135 L14 135 Q5 135 5 128z', '#8CB8E8', 'none'); [[60, 0], [108, 1], [170, 2], [226, 3], [288, 4]].forEach(p => g += ps(p[0], 74 + (p[1] % 2) * 12, 1.15, ['#D98BA8', '#8CB8E8', '#E9C46A', '#6FA35B', '#C9B6E8'][p[1]])); if (n > 7) for (let i = 0; i < 4; i++) g += G(30 + i * 96, 96, .95, R(-3, -16, 6, 17, MR, { s: NV }) + C(0, -28, 15, '#6FA35B', NV, 1.3)) + G(80 + i * 72, 116, 1, El(0, 0, 8, 4, '#E9C46A', NV, 1) + Pa('M8 0 l5 -3 M-2 -3 l-4 -5', 'none', NV, 1.4)); }
    else g += C(180, 70, 52, '#3F7FD0', '#8CB8E8', 3) + Pa('M150 36 q22 -12 34 2 q-4 16 -16 18 q10 14 4 30 q-12 8 -16 -8 q-14 -14 -6 -42z M196 52 q20 -4 28 14 q-4 22 -18 28 q-12 -14 -10 -42z', '#6FA35B', 'none');
    return { f: [360, 176, g + T(180, 156, `${s.n}. ${N[n][0]}`, { fs: 16 }) + T(180, 172, 'tamanho: ' + N[n][1], { fs: 11.5, c: CZ })], n: N[n][2] };
  });
};
BW.rede = function (el) {
  // desenho ilustrativo: a massa cobre tudo, acha a comida e fica só com os tubos úteis (Tero et al., 2010)
  const P = [[180, 82], [70, 40], [120, 22], [196, 26], [262, 34], [316, 62], [304, 118], [246, 140], [176, 146], [108, 136], [48, 102], [122, 78], [244, 86], [150, 112], [218, 58]], ok = { '0-11': 1, '0-14': 1, '0-13': 1, '0-12': 1, '1-11': 1, '1-2': 1, '3-14': 1, '4-14': 1, '4-5': 1, '5-12': 1, '6-12': 1, '6-7': 1, '8-13': 1, '9-13': 1, '10-11': 1, '9-10': 1 };
  const L = []; P.forEach((p, i) => P.forEach((q, j) => { if (j > i) { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < 98) L.push([i, j, d, ok[i + '-' + j]]); } }));
  cena(el, [{ id: 'h', r: 'horas', a: 0, b: 26, v: 0 }], s => {
    const r = lim(s.h / 9, 0, 1) * 160, f = lim((s.h - 9) / 15, 0, 1); let g = R(4, 4, 352, 156, '#2B3350', { r: 10 }), t = 0, m = 0;
    if (s.h > 0 && f < .7) g += `<clipPath id="cp"><rect x="5" y="5" width="350" height="154" rx="9"/></clipPath><g clip-path="url(#cp)"><ellipse cx="180" cy="82" rx="${r * 1.15}" ry="${r * .62}" fill="#E8D24A" opacity="${.42 * (1 - f / .7)}"/></g>`;
    L.forEach(([i, j, d, o]) => { t += d; if (o) m += d; const a = Math.max(Math.hypot((P[i][0] - 180) / 1.15, (P[i][1] - 82) / .62), Math.hypot((P[j][0] - 180) / 1.15, (P[j][1] - 82) / .62)); if (a > r + 1 && s.h < 9) return; const w = o ? 1.6 + 3.4 * f : 1.6 * (1 - f); if (w > .12 && s.h > 0) { const c = acaso(i * 31 + j) * 10 - 5; g += `<path d="M${P[i][0]} ${P[i][1]} Q${(P[i][0] + P[j][0]) / 2 + c} ${(P[i][1] + P[j][1]) / 2 - c} ${P[j][0]} ${P[j][1]}" fill="none" stroke="#F2DD55" stroke-width="${w.toFixed(2)}"/>`; } });
    P.forEach((p, i) => g += C(p[0], p[1], i ? 4.6 : 8, i ? '#fff' : LJ, NV, 1.2)); const u = s.h < 9 ? 100 : Math.round(100 * (m + (t - m) * (1 - f)) / t);
    return { f: [360, 166, g], n: !s.h ? 'Pontos brancos: aveia nas “cidades”. No laranja, a célula. Solte o tempo.' : s.h < 9 ? 'Ela se <b>espalha</b> por tudo e procura comida.' : s.h < 24 ? `Os tubos inúteis afinam. Restam cerca de <b>${u}%</b> dos caminhos (desenho ilustrativo).` : 'Sobraram os tubos que mais trabalham, e alguns de reserva. Sem cérebro e sem mapa.' };
  });
};
BW.balanca = function (el) {
  // números ilustrativos: refeição, saída visível e perda invisível
  const M = [['pão e água', 600], ['prato feito e suco', 1100], ['churrasco e refrigerante', 1700]];
  cena(el, [{ id: 'm', r: 'Refeição', op: M.map(m => m[0]) , v: 1 }, { id: 'h', r: 'horas', a: 0, b: 24, v: 0 }, { id: 'c', r: 'Dia', op: ['fresco', 'quente'] }], s => {
    const e = M[s.m][1], ix = Math.min(e, Math.round(e * (.2 + .25 * s.c) * s.h / 12)), v = Math.round((e - Math.round(e * (.4 + .5 * s.c) * .5 * 2)) * Math.floor(s.h / 6) / 4), fica = e - ix - v, B = (x, h, c, t, n) => R(x, 128 - h, 62, h, c, { r: 3, s: NV }) + T(x + 31, 122 - h, fmt(n) + ' g', { fs: 12 }) + T(x + 31, 144, t, { fs: 10.5, c: CZ }), k = 92 / 1700;
    const g = Ln(10, 128, 350, 128) + B(16, e * k, '#E9C46A', 'comeu e bebeu', e) + B(104, fica * k, '#8CB8E8', 'ainda no corpo', fica) + B(192, v * k, '#A98560', 'urina e fezes', v) + B(280, ix * k, '#D7E3F5', 'ninguém viu', ix);
    return { f: [360, 150, g], n: !s.h ? 'Santorio acabou de comer. Avance as horas.' : `Do que entrou, <b>${Math.round(100 * ix / e)}%</b> já saiu sem ser visto: vapor pela pele e pela boca, e gás.` + (s.c ? ' No calor, sai mais.' : '') + ' (Números ilustrativos.)' };
  });
};
BW.saldo = function (el) {
  cena(el, [{ id: 'e', r: 'come', a: 1200, b: 4000, v: 2200, st: 100, u: ' kcal' }, { id: 'b', r: 'corpo parado', a: 1200, b: 2000, v: 1500, st: 100, u: ' kcal' }, { id: 'm', r: 'movimento', a: 200, b: 2000, v: 600, st: 100, u: ' kcal' }], s => {
    const g0 = s.b + s.m, d = s.e - g0, k = 250 / 4000, W = v => v * k; let g = T(8, 30, 'entra', { fs: 12.5, a: 'start' }) + R(62, 14, W(s.e), 26, '#E9C46A', { r: 4, s: NV }) + T(68 + W(s.e), 32, fmt(s.e), { fs: 12, a: 'start' }) + T(8, 72, 'gasta', { fs: 12.5, a: 'start' }) + R(62, 56, W(s.b), 26, '#8CB8E8', { s: NV }) + R(62 + W(s.b), 56, W(s.m), 26, '#D98BA8', { s: NV }) + T(68 + W(g0), 74, fmt(g0), { fs: 12, a: 'start' });
    g += R(62, 98, 12, 12, '#8CB8E8', { s: NV }) + T(80, 108, 'manter o corpo', { fs: 11, a: 'start', c: CZ }) + R(190, 98, 12, 12, '#D98BA8', { s: NV }) + T(208, 108, 'mexer-se', { fs: 11, a: 'start', c: CZ }) + T(180, 142, d == 0 ? 'saldo zero' : (d > 0 ? 'guarda ' : 'tira da reserva ') + fmt(Math.abs(d)) + ' kcal', { fs: 16, c: d > 0 ? VD : d < 0 ? VM : NV });
    return { f: [360, 152, g], n: Math.abs(d) < 150 ? 'Entrada e saída quase iguais: o corpo troca as peças, mas mantém o tamanho.' : d > 0 ? 'Sobra energia: o corpo <b>monta</b> moléculas de reserva ou tecido novo. <b>Anabolismo</b> na frente.' : 'Falta energia: o corpo <b>desmonta</b> reservas. <b>Catabolismo</b> na frente. Quem ainda cresce não deve ficar assim.' };
  });
};
BW.termo = function (el) {
  // modelo simples e ilustrativo: temperatura do corpo ao longo de 3 horas
  cena(el, [{ id: 'a', r: 'ambiente', a: 0, b: 45, v: 20, u: ' °C' }, { id: 'r', r: 'Respostas do corpo', op: ['ligadas', 'desligadas'] }], s => {
    const F = h => { const d = (s.a - 27) * (s.r ? .075 : .012); return 36.6 + d * (1 - Math.exp(-h * (s.r ? .9 : 2.2))) * (s.r ? 3.2 : 1); }, t = F(3), X = h => 34 + h * 62, Y = v => 128 - (v - 32) * 11; let g = R(34, Y(37.5), 186, Y(36) - Y(37.5), '#DCFCE7') + [32, 34, 36, 38, 40, 42].map(v => Ln(34, Y(v), 220, Y(v), '#E1E7F2', 1) + T(29, Y(v) + 4, v, { fs: 10.5, a: 'end', c: CZ })).join('') + Ln(34, 14, 34, 128) + Ln(34, 128, 220, 128) + [0, 1, 2, 3].map(h => T(X(h), 143, h + ' h', { fs: 10.5, c: CZ })).join('') + curvaG(F, 34, 18, 186, 110, 3, 32, 42, s.r ? VM : AZ);
    const q = s.a > 29, f = s.a < 22, on = !s.r; const pele = on && q ? '#F09A8A' : on && f ? '#D9E2F2' : '#E9C7A5'; g += C(290, 44, 22, pele, NV, 1.6) + C(282, 41, 2, NV) + C(298, 41, 2, NV) + Pa(on ? 'M282 53 q8 5 16 0' : 'M282 55 q8 -5 16 0', 'none', NV, 1.6) + Pa('M264 128 q0 -56 26 -56 q26 0 26 56z', pele, NV, 1.6); if (on && q) g += [[262, 34], [320, 40], [258, 92], [324, 88]].map(p => Pa(`M${p[0]} ${p[1]} q-5 8 0 11 q5 -3 0 -11z`, '#8CB8E8', AZ, 1)).join(''); if (on && f) g += [[254, 88], [326, 88]].map(p => Pa(`M${p[0]} ${p[1]} q4 5 0 10 q-4 5 0 10`, 'none', AZ, 2)).join('');
    g += T(290, 146, on ? q ? 'sua e fica vermelho' : f ? 'treme e fica pálido' : 'em repouso' : 'sem defesa', { fs: 11.5 });
    return { f: [360, 152, g], n: `Depois de 3 horas: <b>${dec(t)} °C</b>. ` + (on ? 'As respostas seguram a temperatura na faixa verde.' : t > 40 ? 'Acima de 40 °C há risco de vida.' : t < 35 ? 'Abaixo de 35 °C já é hipotermia.' : 'Neste ambiente quase não faz falta.') + ' (Modelo ilustrativo, pessoa sem agasalho.)' };
  });
};
BW.glicose = function (el) {
  const A = [['salada e ovo', 18, .9], ['arroz, feijão e carne', 48, .75], ['refrigerante e doce', 88, .4]];
  cena(el, [{ id: 'm', r: 'Refeição', op: A.map(a => a[0]), v: 1 }, { id: 'i', r: 'Insulina', op: ['normal', 'pouca'] }, { id: 'h', r: 'tempo', a: 0, b: 5, st: .5, v: 1, fmt: v => dec(v) + ' h' }], s => {
    const [, p, tp] = A[s.m], b0 = s.i ? 140 : 86, tt = s.i ? tp * 1.9 : tp, F = h => b0 + p * (s.i ? 1.5 : 1) * (h / tt) * Math.exp(1 - h / tt), X = h => 42 + h * 60, Y = v => 128 - (v - 50) * .46; let g = R(42, Y(100), 300, Y(70) - Y(100), '#DCFCE7') + [70, 100, 150, 200, 250].map(v => Ln(42, Y(v), 342, Y(v), '#E1E7F2', 1) + T(37, Y(v) + 4, v, { fs: 10.5, a: 'end', c: CZ })).join('') + Ln(42, 14, 42, 128) + Ln(42, 128, 342, 128) + [0, 1, 2, 3, 4, 5].map(h => T(X(h), 143, h + ' h', { fs: 10.5, c: CZ })).join('') + curvaG(F, 42, Y(290), 300, 128 - Y(290), 5, 50, 290, s.i ? VM : AZ) + C(X(s.h), Y(F(s.h)), 6, LJ, '#fff', 2) + T(46, 11, 'mg/dL', { fs: 10, a: 'start', c: CZ });
    return { f: [360, 150, g], n: `Agora: <b>${Math.round(F(s.h))} mg/dL</b>. ` + (s.i ? 'Com pouca insulina, as células não recolhem o açúcar, e ele fica no sangue.' : s.m == 2 ? 'Açúcar puro entra depressa: sobe muito, e a insulina corre atrás.' : 'Sobe, a insulina age, e a curva volta à faixa verde.') + ' (Curvas ilustrativas.)' };
  });
};
BW.canteiro = function (el) {
  const K = ['#6FA35B', '#E9C46A', '#D98BA8', '#8CB8E8', '#C9B6E8'], planta = s => { s.L = Array.from({ length: 40 }, () => s.t ? rnd(0, 4) : 0); s.m = null; };
  cena(el, [{ id: 't', r: 'Canteiro', op: ['cópias (clones)', 'misturas'], on: planta }, { id: 'd', bt: 'Soltar uma doença', on: s => { if (s.m) planta(s); const a = rnd(0, 4), b = (a + rnd(1, 4)) % 5; s.m = [a, b]; s.n = (s.n || [[], []]); s.n[s.t].push(s.L.filter(v => !s.m.includes(v)).length); } }, { id: 'z', bt: 'Plantar de novo', c: 'alt', on: planta }], s => {
    if (!s.L) planta(s); let g = R(6, 4, 348, 138, '#F1E8DA', { r: 10, s: '#D9C9A8' }); s.L.forEach((v, i) => { const x = 26 + (i % 10) * 34, y = 24 + Math.floor(i / 10) * 32, m = s.m && s.m.includes(v); g += m ? Pa(`M${x} ${y + 9} q2 -10 -8 -13`, 'none', '#9A8F80', 2.4) + El(x - 9, y - 3, 5, 2.4, '#B9AE9E') : Ln(x, y + 9, x, y - 4, '#4E8F33', 2.4) + C(x, y - 7, 8, K[v], NV, 1); });
    const vv = s.L.filter(v => !s.m || !s.m.includes(v)).length, md = l => l && l.length ? Math.round(l.reduce((a, b) => a + b) / l.length) : null, a = md(s.n && s.n[0]), b = md(s.n && s.n[1]); g += T(8, 162, `vivas: ${vv} de 40`, { fs: 14, a: 'start' }) + T(352, 162, `média: cópias ${a ?? '–'} · misturas ${b ?? '–'}`, { fs: 11.5, a: 'end', c: CZ });
    return { f: [360, 170, g], n: !s.m ? (s.t ? 'Cinco tipos misturados, cada um com suas defesas. Cada doença ataca dois tipos.' : 'Quarenta cópias da mesma planta. Cada doença ataca dois dos cinco tipos que existem.') : s.t ? 'Morrem os tipos sensíveis, e <b>os outros continuam</b> o canteiro.' : vv ? 'Sorte: esta doença não ataca este tipo. Solte outra.' : '<b>Todas</b> tinham a mesma fraqueza. Não sobrou nenhuma.' };
  });
};
BW.dobra = function (el) {
  cena(el, [{ id: 'd', r: 'dobra a cada', a: 20, b: 120, st: 10, v: 20, u: ' min' }, { id: 'h', r: 'horas', a: 0, b: 12, v: 2 }], s => {
    const n = Math.floor(s.h * 60 / s.d), N = 2 ** n, m = Math.min(N, 500); let g = C(92, 80, 74, '#FFF6D8', NV, 2.4) + C(92, 80, 69, 'none', '#D9C9A8', 1); if (N > 500) g += C(92, 80, 67, '#6FA35B', 'none') ; else for (let i = 0; i < m; i++) { const r = Math.sqrt((i + .5) / Math.max(m, 40)) * 62, a = i * 2.39996; g += El((92 + r * Math.cos(a)).toFixed(1), (80 + r * Math.sin(a)).toFixed(1), 3.4, 2, '#4E8F33'); }
    g += T(266, 34, 'divisões', { fs: 12, c: CZ }) + T(266, 62, n, { fs: 26 }) + T(266, 96, 'células', { fs: 12, c: CZ }) + T(266, 122, N < 1e9 ? fmt(N) : dec(N / 1e9, 1) + ' bilhões', { fs: N < 1e7 ? 23 : 17, c: LJ });
    return { f: [360, 160, g], n: !n ? 'Ainda é uma célula só.' : N > 1e7 ? 'No papel, a conta explode. No prato, a <b>comida acaba</b> e o lixo se acumula muito antes disso.' : `2 multiplicado por si mesmo ${n} ${n > 1 ? 'vezes' : 'vez'}: <b>2<sup>${n}</sup> = ${fmt(N)}</b>.` };
  });
};
BW.hans = function (el) {
  // Pfungst (1907), números: 98% com quem sabia a resposta, 8% com quem não sabia; sem ver a pessoa, 6% na primeira série
  const zera = s => { s.a = 0; s.n = 0; s.u = null; };
  cena(el, [{ id: 's', r: 'Quem pergunta', op: ['sabe a resposta', 'não sabe'], on: zera }, { id: 'v', r: 'O cavalo', op: ['vê a pessoa', 'usa viseira'], on: zera }, { id: 'p', bt: 'Perguntar 1 vez', on: s => perg(s, 1) }, { id: 'q', bt: 'Perguntar 50 vezes', c: 'alt', on: s => perg(s, 50) }], s => {
    s.n = s.n || 0; const c = '#A9744A'; let g = Pa('M30 120 L30 76 Q34 58 62 58 L118 58 Q134 40 140 22 L150 12 L154 24 L176 44 L170 54 L152 50 Q144 72 136 84 L136 120 M46 120 L48 92 M120 120 L118 92', c, NV, 1.8) + Pa('M30 66 Q14 76 18 104', 'none', '#5A3A22', 6) + C(157, 35, 2.4, NV) + (s.v ? R(150, 26, 15, 17, NV, { r: 3 }) : '');
    g += C(232, 40, 13, '#E9C7A5', NV, 1.5) + Pa('M214 120 L216 62 Q232 50 248 62 L250 120z', '#2F4C8F', NV, 1.5) + (!s.s ? Pa('M250 24 q8 -6 14 2 M252 16 q12 -8 20 2', 'none', LJ, 2) : T(258, 28, '?', { fs: 18, c: CZ })); const f = s.n ? s.a / s.n : 0;
    g += T(312, 40, 'acertos', { fs: 12, c: CZ }) + T(312, 72, s.n ? Math.round(100 * f) + '%' : '–', { fs: 26, c: f > .5 ? VD : VM }) + T(312, 94, s.n ? `${s.a} de ${s.n}` : '', { fs: 12, c: CZ }) + Ln(8, 121, 352, 121, '#A98560', 3);
    return { f: [360, 128, g], n: !s.n ? 'Escolha as condições e pergunte.' : (s.n < 50 ? `Desta vez ele ${s.u ? '<b>acertou</b>' : '<b>errou</b>'}. Uma pergunta só não prova nada: faça 50.` : s.s || s.v ? 'Sem a pista, ele quase só erra. <b>Hans não sabia calcular.</b>' : 'Impressionante! Agora mude <b>uma</b> condição e compare.') };
  });
  function perg(s, k) { const p = s.v ? .06 : s.s ? .08 : .98; for (let i = 0; i < k; i++) { s.u = Math.random() < p; s.n = (s.n || 0) + 1; s.a = (s.a || 0) + (s.u ? 1 : 0); } }
};
BW.controle = function (el) {
  cena(el, [{ id: 'l', r: 'Luz', op: ['sol nos dois', 'vaso 2 no armário'] }, { id: 'w', r: 'Água', op: ['nos dois', 'só no vaso 1', 'em nenhum'] }, { id: 'a', r: 'Adubo', op: ['em nenhum', 'só no vaso 2'] }], s => {
    const l = i => i == 2 && s.l, w = i => s.w == 0 || (s.w == 1 && i == 1), a = i => i == 2 && s.a, H = i => !w(i) ? 0 : (l(i) ? 62 : 42) + (a(i) ? (l(i) ? 2 : 12) : 0), D = [s.l && 'a luz', s.w == 1 && 'a água', s.a && 'o adubo'].filter(Boolean); let g = ''; [1, 2].forEach(i => { const x = i == 1 ? 90 : 270; g += R(x - 80, 4, 160, 116, l(i) ? '#59627A' : '#FFF6D8', { r: 10, s: NV }) + (l(i) ? '' : C(x + 60, 24, 9, AM)) + vaso(x, 90, H(i), l(i) ? '#D9D27A' : '#4E8F33') + (a(i) ? T(x - 74, 22, 'com adubo', { fs: 11, a: 'start', c: l(i) ? '#fff' : NV }) : '') + (w(i) ? '' : T(x - 74, 38, 'sem água', { fs: 11, a: 'start', c: l(i) ? '#fff' : NV })) + T(x, 138, `vaso ${i}: ${Math.round(H(i) / 4)} cm`, { fs: 13 }); });
    return { f: [360, 146, g], n: s.w == 2 ? 'Sem água, nada germinou: o teste não mostra coisa alguma.' : !D.length ? 'Os dois vasos são iguais: não há o que comparar. Mude <b>uma</b> condição.' : D.length == 1 ? `Só mudou <b>${D[0]}</b>. A diferença entre os vasos vem dela. ` + (s.l ? 'No escuro, o caule estica, fino e amarelado, em busca de luz.' : 'Agora repita com vários vasos.') : `Mudaram <b>${D.length} coisas</b> ao mesmo tempo: ${D.join(' e ').replace(/ e (?=.* e )/, ', ')}. Não dá para saber qual causou a diferença.` };
  });
};
BW.pausa = function (el) {
  cena(el, [{ id: 'w', r: 'água no corpo', a: 0, b: 85, v: 85, st: 5, u: '%' }, { id: 'a', r: 'Espera', op: ['1 dia', '1 ano', '10 anos'] }], s => {
    const k = s.w / 85, m = Math.round(100 * Math.pow(k, 1.6)), l = 40 + 44 * k; let g = R(4, 4, 226, 126, '#EAF1FB', { r: 10, s: NV }) + (k > .35 ? [-.6, -.2, .2, .6].map(q => Pa(`M${117 + q * l} ${76 + 16 * k} q${q * 10 - 2} 12 ${q * 12} ${16 * k + 4}`, 'none', '#B98B5E', 9 * k + 2)).join('') : '') + El(117, 68, l, 20 + 13 * k, '#D9B98A', NV, 1.8); for (let i = -2; i <= 2; i++) g += Pa(`M${117 + i * l * .33} ${49 - 11 * k + Math.abs(i) * 4 * k + Math.abs(i) * 1.5} q${5} ${19 + 13 * k} 0 ${2 * (19 + 13 * k) - Math.abs(i) * 8}`, 'none', '#A98560', k < .4 ? 2.4 : 1.2);
    g += k > .35 ? C(117 + l * .8, 62, 2.6, NV) : ''; g += T(296, 34, 'metabolismo', { fs: 12, c: CZ }) + R(284, 44, 24, 80, '#fff', { r: 4, s: NV }) + R(284, 44 + 80 * (1 - m / 100), 24, 80 * m / 100, m > 40 ? VD : m > 5 ? AM : VM, { r: 3 }) + T(296, 142, m < 2 ? 'quase 0%' : m + '%', { fs: 14 });
    return { f: [360, 150, g], n: k > .7 ? 'Ativo: anda, come e põe ovos.' : k > .1 ? 'Perdendo água, ele encolhe as patas e gasta cada vez menos.' : `Seco, virou um <b>barrilete</b>. ${['Um dia assim não é nada.', 'Um ano assim, e a organização continua guardada.', 'Dez anos: alguns ainda acordam.'][s.a]} Devolva a água para ver se acorda.` };
  });
};
BW.minima = function (el) {
  const Q = [['ler os genes', 195, '#8CB8E8', 'Sem ler as instruções, não se fabrica nenhuma proteína. A célula <b>para</b>.'], ['membrana', 84, '#E9C46A', 'Sem cuidar da membrana, nada entra na hora certa e tudo vaza.'], ['metabolismo', 81, '#6FA35B', 'Sem metabolismo, faltam energia e peças.'], ['função sem grupo', 79, '#D98BA8', 'Ninguém sabia dizer para que serviam vários deles, mas, <b>sem eles, a célula não vai bem</b>.'], ['guardar o DNA', 34, '#C9B6E8', 'Sem copiar e guardar o DNA, não há filhas.']];
  cena(el, [{ id: 'q', r: 'Tirar os genes de…', op: ['nenhum'].concat(Q.map(q => q[0])) }], s => {
    let g = '', a = -Math.PI / 2; Q.forEach((q, i) => { const b = a + 2 * Math.PI * q[1] / 473, X = r => t => `${(96 + r * Math.cos(t)).toFixed(1)} ${(82 + r * Math.sin(t)).toFixed(1)}`, o = X(72), n = X(40), L = b - a > Math.PI ? 1 : 0, z = s.q == i + 1; g += Pa(`M${o(a)} A72 72 0 ${L} 1 ${o(b)} L${n(b)} A40 40 0 ${L} 0 ${n(a)}z`, z ? '#F1F3F8' : q[2], z ? '#C3CAD6' : NV, 1.3); a = b; g += R(196, 16 + i * 27, 14, 14, z ? '#F1F3F8' : q[2], { s: z ? '#C3CAD6' : NV }) + T(218, 28 + i * 27, `${q[0]}: ${q[1]}`, { fs: 12.5, a: 'start', c: z ? '#A5AFC2' : NV }); });
    g += T(96, 80, 473 - (s.q ? Q[s.q - 1][1] : 0), { fs: 22 }) + T(96, 97, 'genes', { fs: 11, c: CZ }) + T(274, 162, s.q ? 'a célula não vive' : 'a célula vive', { fs: 14, c: s.q ? VM : VD }); return { f: [360, 170, g], n: s.q ? Q[s.q - 1][3] : 'A syn3.0 completa: divide-se a cada três horas, mais ou menos. Tire um grupo.' };
  });
};
BW.sonda = function (el) {
  const novo = s => { s.v = rnd(0, 1); s.k = s.v ? rnd(60, 95) : rnd(50, 95); s.c = s.v ? rnd(2, 9) : s.k - rnd(0, 6); s.f = [0, 0, 0]; s.m = s.v ? rnd(90, 99) : rnd(48, 52); s.r = ''; }, dar = v => s => { if (s.r) return; s.tt = (s.tt || 0) + 1; const c = v == s.v; if (c) s.ac = (s.ac || 0) + 1; s.r = (c ? '<b>Certo!</b> ' : '<b>Não era.</b> ') + (s.v ? 'O gás quase some depois da fervura, e uma das formas do aminoácido domina.' : 'O solo fervido solta quase o mesmo gás: é <b>química</b>.') + (!s.f[1] ? ' Você decidiu <b>sem o controle</b>: foi palpite.' : ''); };
  cena(el, [{ id: 'g', bt: 'Dar açúcar', on: s => s.f[0] = 1 }, { id: 'f', bt: 'Ferver antes', on: s => s.f[1] = 1 }, { id: 'a', bt: 'Ver aminoácidos', on: s => s.f[2] = 1 }, { id: 's', bt: 'Há vida', c: 'alt', on: dar(1) }, { id: 'n', bt: 'Não há', c: 'alt', on: dar(0) }, { id: 'o', bt: 'Outra amostra', c: 'alt', on: novo }], s => {
    if (!s.f) novo(s); const B = (y, t, v, c, u) => T(8, y + 14, t, { fs: 12, a: 'start' }) + R(150, y, 150, 19, '#EEF1F8', { r: 4 }) + (v === null ? T(225, y + 14, 'ainda não testado', { fs: 11, c: CZ }) : R(150, y, v * 1.5, 19, c, { r: 4, s: NV }) + T(306, y + 14, v + u, { fs: 12, a: 'start' }));
    const g = B(10, 'gás com açúcar', s.f[0] ? s.k : null, '#E9C46A', ' mL') + B(42, 'gás, solo fervido', s.f[1] ? s.c : null, '#D98BA8', ' mL') + B(74, 'aminoácido “canhoto”', s.f[2] ? s.m : null, '#8CB8E8', '%') + T(180, 122, `acertos: ${s.ac || 0} de ${s.tt || 0}`, { fs: 13, c: CZ }); return { f: [360, 130, g], n: s.r || (s.f[0] && !s.f[1] ? 'Soltou gás! Mas pode ser só química. Qual teste separa as duas coisas?' : s.f[0] && s.f[1] ? 'Compare as duas primeiras barras e decida.' : 'Amostras inventadas. Faça os testes na ordem que quiser.') };
  });
};
