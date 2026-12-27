// B02 · Moléculas da Vida: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const cB = '#3B4252';
const hx = (x, y, r, c, w = 1.3) => `<polygon points="${[0, 1, 2, 3, 4, 5].map(k => (x + r * Math.cos(Math.PI * k / 3)).toFixed(1) + ',' + (y + r * Math.sin(Math.PI * k / 3)).toFixed(1)).join(' ')}" fill="${c}" stroke="${NV}" stroke-width="${w}"/>`;
const agua = (x, y, k = 1, r = 0) => G(x, y, k, C(-8, 7, 5, '#fff', NV, 1) + C(8, 7, 5, '#fff', NV, 1) + C(0, 0, 8, VM, NV, 1), r);

const Px = (x, y, k, c) => G(x, y, k, Pa('M-20 0 Q-4 -13 16 0 Q-4 13 -20 0z M-17 0 L-29 -9 L-29 9z', c, NV, 1) + C(8, -2, 1.7, NV));

BW.cadeia = function (el) {
  const nm = ['', 'metano', 'etano', 'propano', 'butano', 'pentano', 'hexano', 'heptano', 'octano'];
  cena(el, [{ id: 'f', r: 'Forma', op: ['em fila', 'em anel'] }, { id: 'n', r: 'carbonos', a: 1, b: 8, v: 3 }], s => {
    const a = s.f && s.n > 2, n = s.n, H = a ? 2 * n : 2 * n + 2; let g = '', L = [], P = []; if (a) { const r = 22 + n * 3; for (let i = 0; i < n; i++) { const t = -Math.PI / 2 + 2 * Math.PI * i / n; P.push([180 + r * Math.cos(t), 80 + r * Math.sin(t), t]); } P.forEach((p, i) => { const q = P[(i + 1) % n]; g += Ln(p[0], p[1], q[0], q[1], NV, 2.4); [-.32, .32].forEach(d => { const e = [180 + (r + 26) * Math.cos(p[2] + d * 3 / Math.sqrt(n + 1)), 80 + (r + 26) * Math.sin(p[2] + d * 3 / Math.sqrt(n + 1))]; g += Ln(p[0], p[1], e[0], e[1], CZ, 1.6); L.push(e); }); }); }
    else { const d = Math.min(42, 270 / n), x0 = 180 - d * (n - 1) / 2; for (let i = 0; i < n; i++) { const x = x0 + i * d; P.push([x, 80]); if (i) g += Ln(x - d, 80, x, 80, NV, 2.4); [44, 116].forEach(y => { g += Ln(x, 80, x, y, CZ, 1.6); L.push([x, y]); }); } [[x0 - 32, 80], [x0 + d * (n - 1) + 32, 80]].forEach(e => { g += Ln(e[0], 80, e[0] < 180 ? x0 : x0 + d * (n - 1), 80, CZ, 1.6); L.push(e); }); }
    L.forEach(e => g += C(e[0], e[1], 7.5, '#fff', NV, 1.2) + T(e[0], e[1] + 3.6, 'H', { fs: 9 })); P.forEach(p => g += C(p[0], p[1], 11, cB, NV, 1.2) + T(p[0], p[1] + 4, 'C', { fs: 11, c: '#fff' })); g += T(180, 166, `${n} C e ${H} H`, { fs: 16 });
    return { f: [360, 174, g], n: s.f && n < 3 ? 'Com menos de 3 carbonos não dá para fechar um anel.' : a ? `Fechado o anel, as pontas dão as mãos e <b>dispensam 2 hidrogênios</b>: ${H} em vez de ${H + 2}.` : `É o <b>${nm[n]}</b>. Conta: ${n} × 4 = ${4 * n} ligações, menos ${2 * (n - 1)} gastas entre carbonos, dá ${H}.` };
  });
};
BW.colar = function (el) {
  cena(el, [{ id: 'm', r: 'O que fazer', op: ['juntar (desidratação)', 'separar (hidrólise)'] }, { id: 'n', r: 'peças', a: 2, b: 10, v: 3 }], s => {
    const n = s.n, r = 14, d = 33, x0 = 180 - d * (n - 1) / 2; let g = ''; if (!s.m) g += Ln(x0, 40, x0 + d * (n - 1), 40, NV, 3); for (let i = 0; i < n; i++) g += hx(x0 + i * d, 40, r, '#E9C46A'); for (let i = 0; i < n - 1; i++) g += agua(x0 + d * (i + .5), 86, .9) + (s.m ? Ln(x0 + d * (i + .5), 76, x0 + d * (i + .5), 58, LJ, 2) + Pa(`M${x0 + d * (i + .5) - 4} 63 l4 -6 l4 6`, 'none', LJ, 2) : Ln(x0 + d * (i + .5), 46, x0 + d * (i + .5), 72, LJ, 2) + Pa(`M${x0 + d * (i + .5) - 4} 67 l4 6 l4 -6`, 'none', LJ, 2));
    g += T(180, 124, `${n} peças · ${n - 1} ${n > 2 ? 'águas' : 'água'}`, { fs: 16 }); return { f: [360, 134, g], n: s.m ? `Para soltar as ${n} peças, <b>entram ${n - 1}</b> águas, uma por ligação. É a digestão.` : `Cada junção solta uma água. Com glicoses de 180 u: ${n} × 180 − ${n - 1} × 18 = <b>${fmt(n * 180 - 18 * (n - 1))} u</b>.` };
  });
};
BW.dissolve = function (el) {
  cena(el, [{ id: 'q', r: 'Jogue na água', op: ['sal', 'açúcar', 'óleo', 'detergente e óleo'] }, { id: 'g', r: 'agitação', a: 0, b: 10, v: 0 }], s => {
    const k = s.g / 10; let g = Pa('M40 16 L48 148 H232 L240 16', '#E4EFFB', NV, 2.2) + R(47, 40, 186, 105, '#CFE3F7'); for (let i = 0; i < 26; i++) { const x = 60 + acaso(i) * 160, y = 56 + acaso(i + 50) * 80; g += agua(x, y, .5, acaso(i + 9) * 360); }
    if (s.q < 2) for (let i = 0; i < 24; i++) { const x0 = 112 + (i % 8) * 9, y0 = 138 - Math.floor(i / 8) * 9, x1 = 58 + acaso(i + 100) * 164, y1 = 52 + acaso(i + 150) * 86, x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k; g += s.q ? hx(x, y, 6, '#fff', 1.1) : C(x, y, i % 2 ? 6 : 4.5, i % 2 ? '#8CC79A' : '#C9B6E8', NV, 1); }
    else if (s.q == 2) { const m = lim(k * 1.2, 0, 1); if (m < .3) g += R(44, 30, 192, 20, '#F2C94C', { r: 4, s: '#B8860B' }); else for (let i = 0; i < 9; i++) g += C(62 + i * 20, 46 + acaso(i) * 14 + (1 - m) * -4, 9, '#F2C94C', '#B8860B'); }
    else { for (let i = 0; i < 12; i++) { const x = 64 + (i % 6) * 32, y = 38 + (k * (20 + acaso(i) * 80)); g += C(x, y, 9 - 3 * k, '#F2C94C', '#B8860B'); if (k > .3) for (let j = 0; j < 8; j++) { const a = j * Math.PI / 4; g += C(x + 11 * Math.cos(a), y + 11 * Math.sin(a), 2, AZ); } } }
    g += T(300, 50, ['íons', 'polar', 'apolar', 'apolar, com'][s.q], { fs: 13 }) + T(300, 68, s.q == 3 ? 'um ajudante' : '', { fs: 12 }) + T(300, 104, s.q < 2 ? 'mistura' : s.q == 2 ? 'não mistura' : 'fica suspenso', { fs: 13, c: s.q == 2 ? VM : VD });
    return { f: [360, 156, g], n: ['As águas cercam cada íon e o <b>arrancam</b> do cristal.', 'O açúcar tem partes positivas e negativas: a água o abraça.', k < .3 ? 'O óleo é apolar e menos denso: fica em cima.' : 'Você agita, ele se parte em gotas, mas logo <b>se junta de novo</b> em cima.', 'Cada molécula do detergente tem uma ponta para o óleo e outra para a água: as gotas ficam <b>separadas</b> e vão embora com a água.'][s.q] };
  });
};
BW.congela = function (el) {
  cena(el, [{ id: 'p', r: 'Peixe', op: ['de água morna', 'antártico, com proteína'] }, { id: 'c', r: 'mar', a: -30, b: 100, v: 40, fmt: v => dec(v / 10) + ' °C' }], s => {
    const t = s.c / 10, mar = t <= -1.9, lim2 = s.p ? -2.5 : -.8, cong = t <= lim2; let g = R(4, 4, 226, 136, t < 0 ? '#BFD8EE' : '#CFE3F7', { r: 10, s: NV }); const cr = (x, y, r) => [0, 1, 2].map(i => Ln(x - r * Math.cos(i * Math.PI / 3), y - r * Math.sin(i * Math.PI / 3), x + r * Math.cos(i * Math.PI / 3), y + r * Math.sin(i * Math.PI / 3), '#fff', 2)).join('');
    if (t < 0) for (let i = 0; i < 12; i++) g += cr(18 + acaso(i) * 200, 16 + acaso(i + 40) * 112, mar ? 9 : 5); g += Px(120, 74, 2.6, cong ? '#9AB4CC' : s.p ? '#C98A5A' : '#E9A23B'); if (cong) for (let i = 0; i < 6; i++) g += cr(92 + i * 11, 68 + (i % 2) * 12, 6);
    if (s.p && t < -.8 && !cong) for (let i = 0; i < 4; i++) g += cr(96 + i * 15, 70 + (i % 2) * 9, 2.6) + C(96 + i * 15, 70 + (i % 2) * 9, 5, 'none', LJ, 1.8);
    const Y = v => 126 - (v + 3) * 8.4; g += R(242, 18, 14, 108, '#fff', { r: 7, s: NV }) + R(244, Y(t), 10, 126 - Y(t), VM, { r: 4 }) + [[0, 'água doce', 2], [-.8, 'sangue comum', 7], [-1.9, 'mar', 9]].map(q => Ln(258, Y(q[0]), 266, Y(q[0]), NV, 1.4) + T(270, Y(q[0]) + q[2] - 3, q[1], { fs: 10, a: 'start', c: CZ })).join('') + T(262, 148, 'congela em…', { fs: 10, c: CZ });
    return { f: [360, 154, g], n: cong ? (s.p ? 'Mais frio que o mar jamais fica: aí nem a proteína segura.' : 'O sangue virou cristal, e o cristal <b>rasga as células</b>.') : t >= 0 ? 'Tudo líquido.' : s.p ? 'Cristais entram no peixe, mas as proteínas (laranja) grudam neles e <b>não os deixam crescer</b>.' : 'A água doce já endureceria. O sangue, com sais, ainda não.' };
  });
};
BW.sodio = function (el) {
  const F = [['macarrão instantâneo', 1600, 'a'], ['salgadinho', 450, 'b'], ['pão francês', 320, 'd'], ['arroz e feijão com pouco sal', 500, 'e']];
  cena(el, F.map((f, i) => ({ id: 'q' + i, r: f[0], a: 0, b: i == 2 ? 4 : 2, v: i == 3 ? 2 : i == 2 ? 1 : 0 })), s => {
    let t = 0, x = 20, g = ''; const c = ['#D98BA8', '#E9C46A', '#A98560', '#8CC79A']; F.forEach((f, i) => { const v = f[1] * s['q' + i]; t += v; const w = v * .055; g += R(x, 34, w, 34, c[i], { s: NV }); x += w; }); const X = 20 + 2000 * .055; g += Ln(20, 68, 350, 68) + Ln(X, 22, X, 78, VM, 2.4, '5 3') + T(X, 16, 'limite: 5 g de sal', { fs: 11, c: VM }) + T(180, 112, dec(t / 400) + ' g de sal', { fs: 22, c: t > 2000 ? VM : VD }) + T(180, 132, fmt(t) + ' mg de sódio', { fs: 12, c: CZ });
    return { f: [360, 140, g], n: t > 2000 ? `Passou do limite em <b>${dec(t / 400 - 5)} g</b>. Troque um item de pacote.` : 'Dentro do limite da OMS. (Valores de sódio de exemplo: confira no rótulo.)' };
  });
};
BW.enzima = function (el) {
  cena(el, [{ id: 'c', r: 'Cadeia', op: ['amido', 'celulose'] }, { id: 'e', r: 'Enzima', op: ['da nossa saliva', 'de micróbios da vaca'] }, { id: 'h', r: 'tempo', a: 0, b: 11, v: 0 }], s => {
    const ok = s.c == s.e, n = 12, k = ok ? s.h : 0; let g = ''; for (let i = 0; i < n; i++) { const solto = i >= n - 1 - k && k > 0 && i > 0 || (ok && k >= n - 1), x = solto ? 34 + (i % 6) * 54 + 6 : 30 + i * 26, y = solto ? 100 + Math.floor(i / 6) * 30 : 44; if (!solto && i < n - 1 && !(i + 1 >= n - 1 - k && k > 0)) g += Ln(x, y, x + 26, y, NV, 3); g += hx(x, y, 11, s.c ? '#8CC79A' : '#E9C46A') + C(x, y + (s.c && i % 2 ? -8 : 8), 3, LJ, NV, .8); }
    const ex = ok ? 30 + Math.max(0, n - 1 - k) * 26 : 320; g += Pa(`M${ex + 10} 22 a13 13 0 1 0 0 1 l-13 0z`, s.e ? '#C9B6E8' : '#D98BA8', NV, 1.4); return { f: [360, 146, g], n: !s.h ? 'Repare nas bolinhas: no amido, todas para o mesmo lado; na celulose, alternadas.' : ok ? (s.h > 10 ? 'Tudo virou <b>glicose</b>, pronta para ser absorvida.' : 'A enzima encaixa e solta as peças, uma água por ligação.') : '<b>Não encaixa.</b> O tempo passa e a cadeia continua inteira.' + (s.c ? ' Para nós, celulose é fibra.' : '') };
  });
};
BW.reserva = function (el) {
  cena(el, [{ id: 'a', r: 'Entre as refeições', op: ['repouso', 'corrida às 16 h'] }, { id: 'j', r: 'Café da manhã', op: ['toma às 7 h', 'pula'] }, { id: 'h', r: 'hora', a: 0, b: 24, v: 6, u: ' h' }], s => {
    const f = H => { let r = 70; for (let t = 0; t < H; t++) { const come = (t == 7 && !s.j) || t == 12 || t == 19; r += come ? 34 : (t == 8 && !s.j) || t == 13 || t == 20 ? 18 : -6; if (s.a && t == 16) r -= 26; r = lim(r, 4, 100); } return r; }, X = h => 40 + h * 9.2, Y = v => 126 - v * 1.05; let p = ''; for (let i = 0; i <= 24; i++) p += (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(f(i)).toFixed(1); const v = f(s.h);
    let g = [0, 50, 100].map(q => Ln(40, Y(q), 262, Y(q), '#E1E7F2', 1) + T(35, Y(q) + 4, q + '%', { fs: 10, a: 'end', c: CZ })).join('') + Pa(p, 'none', '#D99A1C', 2.8) + [0, 6, 12, 18, 24].map(h => T(X(h), 142, h + ' h', { fs: 10, c: CZ })).join('') + C(X(s.h), Y(v), 6, LJ, '#fff', 2) + Pa('M284 60 Q296 36 330 44 Q356 50 352 72 Q340 96 306 92 Q284 88 284 60z', '#B5533C', NV, 1.6); for (let i = 0; i < Math.round(v / 5); i++) g += C(296 + (i % 6) * 9, 56 + Math.floor(i / 6) * 9, 3, '#F5D48A'); g += T(318, 116, 'fígado', { fs: 11, c: CZ });
    return { f: [360, 150, g], n: (v < 25 ? 'Reserva <b>baixa</b>: o corpo passa a usar mais gordura e a fabricar glicose com pedaços de proteína.' : v > 85 ? 'Cofre cheio: o que sobrar vira <b>gordura</b>.' : 'O fígado solta glicose aos poucos e mantém o sangue abastecido.') + ' (Curva ilustrativa.)' };
  });
};
BW.camada = function (el) {
  cena(el, [{ id: 'q', r: 'fosfolipídios', a: 8, b: 32, v: 32, st: 8 }, { id: 'k', r: 'tempo', a: 0, b: 10, v: 0 }], s => {
    const e = lim(s.k / 9, 0, 1), k = e * e * (3 - 2 * e), n = s.q; let g = R(4, 4, 352, 146, '#DCEBFA', { r: 10, s: '#8CB8E8' }); for (let i = 0; i < n; i++) { let x1, y1, a1; if (n < 17) { const a = 2 * Math.PI * i / n; const r = n < 9 ? 34 : 40; x1 = 180 + r * Math.cos(a); y1 = 77 + r * Math.sin(a); a1 = a * 180 / Math.PI + 90; } else { const h = n / 2, c = i % h; x1 = 180 - (h - 1) * 9 + c * 18; y1 = i < h ? 48 : 106; a1 = i < h ? 0 : 180; } const x0 = 24 + acaso(i) * 312, y0 = 24 + acaso(i + 60) * 106, a0 = a1 + (acaso(i + 90) - .5) * 700; g += G((x0 + (x1 - x0) * k).toFixed(1), (y0 + (y1 - y0) * k).toFixed(1), 1, Pa('M-3 5 l2 6 l-3 6 l2 6 M3 5 l-1 6 l3 6 l-2 6', 'none', LJ, 2) + C(0, 0, 6.4, '#8CB8E8', NV, 1.1), (a0 + (a1 - a0) * k).toFixed(0)); }
    return { f: [360, 156, g], n: s.k < 3 ? 'Soltos na água, com as caudas expostas. Avance o tempo.' : s.k < 9 ? 'Ninguém manda: as águas se atraem e <b>empurram as caudas</b> umas para as outras.' : n < 17 ? 'Poucos: formam uma <b>bolinha</b>, com as caudas no centro.' : 'Muitos: formam a <b>camada dupla</b>, a base de toda membrana.' };
  });
};
BW.derrete = function (el) {
  const A = [['esteárica (saturada)', 69, 0], ['oleica (uma dobra)', 13, 1], ['linoleica (duas dobras)', -5, 2]];
  cena(el, [{ id: 'q', r: 'Cadeia', op: A.map(a => a[0]) }, { id: 'c', r: 'temperatura', a: -20, b: 90, v: 25, u: ' °C' }], s => {
    const [, m, d] = A[s.q], l = s.c >= m, f = lim((s.c - m) / 40, 0, 1); let g = R(4, 4, 250, 136, l ? '#FFF3C4' : '#FFFBEF', { r: 10, s: NV }); for (let i = 0; i < 14; i++) { const x = 20 + i * 14.6, w = l ? (acaso(i) - .5) * 30 * (.4 + f) : 0, y = 22 + (l ? acaso(i + 30) * 18 : 0); const z = d == 0 ? 'l3 9 l-3 9 l3 9 l-3 9 l3 9 l-3 9 l3 9 l-3 9 l3 9 l-3 9' : d == 1 ? 'l3 9 l-3 9 l3 9 l-3 9 l3 8 l9 7 l1 9 l5 8 l1 9 l5 8' : 'l3 9 l-3 9 l3 9 l7 6 l8 5 l-1 9 l-7 7 l0 9 l-3 9 l3 9'; g += `<g transform="rotate(${w.toFixed(0)} ${x} 70)">` + Pa(`M${x} ${y} ${z}`, 'none', LJ, 2.6) + C(x, y, 4, VM, NV, .8) + '</g>'; }
    g += T(306, 52, l ? 'líquida' : 'sólida', { fs: 17, c: l ? AZ : NV }) + T(306, 78, 'derrete a', { fs: 11, c: CZ }) + T(306, 98, (m < 0 ? '−' + -m : m) + ' °C', { fs: 15 }); return { f: [360, 146, g], n: l ? 'As cadeias escorregam umas pelas outras.' : d ? 'Frio bastante para endurecer, mesmo com dobras.' : 'Retas, elas se <b>empilham</b> bem e se seguram com força: é preciso muito calor.' };
  });
};
BW.lampada = function (el) {
  const osso = (x, y, v) => { const c = `rgb(${70 + v * 1.6},${80 + v * 1.6},${100 + v * 1.45})`, k = (100 - v) * .16; return R(x - 42, y - 58, 84, 116, '#1C2540', { r: 8 }) + `<path d="M${x - 12} ${y - 46} Q${x - 12 - k} ${y} ${x - 12} ${y + 46} M${x + 12} ${y - 46} Q${x + 12 + k} ${y} ${x + 12} ${y + 46}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/>`; };
  cena(el, [{ id: 'z', r: 'sessões por semana', a: 0, b: 3, v: 3 }, { id: 'w', r: 'semanas', a: 0, b: 12, v: 0 }], s => {
    const F = z => 20 + 78 * (1 - Math.exp(-s.w * (.02 + z * .085))), a = F(s.z), b = F(0); const g = osso(96, 66, a) + osso(264, 66, b) + T(96, 142, 'com a lâmpada', { fs: 12 }) + T(264, 142, 'sem a lâmpada', { fs: 12 }) + T(96, 159, Math.round(a) + '%', { fs: 14, c: LJ }) + T(264, 159, Math.round(b) + '%', { fs: 14, c: CZ });
    return { f: [360, 166, g], n: !s.w ? 'Radiografias no primeiro dia: pernas arqueadas, osso apagado. Avance as semanas.' : !s.z ? 'Zero sessões: os dois grupos são iguais, e nada se descobre.' : 'Osso mais claro na chapa é osso com mais <b>cálcio</b>. A luz fez a pele começar a vitamina D. (Valores ilustrativos.)' };
  });
};
BW.bases = function (el) {
  const O = [['ser humano', 30.9, 29.4, 19.9, 19.8], ['galinha', 28.8, 29.2, 20.5, 21.5], ['trigo', 27.3, 27.1, 22.7, 22.8], ['levedura', 31.3, 32.9, 18.7, 17.1], ['E. coli', 24.7, 23.6, 26, 25.7], ['tuberculose', 15.1, 14.6, 34.9, 35.4]];
  cena(el, [{ id: 'o', r: 'DNA de…', op: O.map(o => o[0]) }, { id: 'v', r: 'Ver', op: ['as quatro barras', 'os pares somados'] }], s => {
    const o = O[s.o], c = ['#6FA35B', '#D98BA8', '#E9C46A', '#8CB8E8']; let g = Ln(20, 128, 340, 128); if (s.v) g += [[1, 2], [3, 4]].forEach(() => 0) || ''; [0, 1, 2, 3].forEach(i => { if (s.v) return; const h = o[i + 1] * 2.8; g += R(44 + i * 74, 128 - h, 50, h, c[i], { s: NV }) + T(69 + i * 74, 122 - h, dec(o[i + 1]) + '%', { fs: 12.5 }) + T(69 + i * 74, 146, 'ATGC'[i], { fs: 16 }); });
    if (s.v) [0, 2].forEach((k, j) => { const x = 80 + j * 130, a = o[k + 1] * 1.4, b = o[k + 2] * 1.4; g += R(x, 128 - a, 64, a, c[k], { s: NV }) + R(x, 128 - a - b, 64, b, c[k + 1], { s: NV }) + T(x + 32, 120 - a - b, dec(o[k + 1] + o[k + 2]) + '%', { fs: 13 }) + T(x + 32, 146, j ? 'G + C' : 'A + T', { fs: 14 }); });
    return { f: [360, 154, g.replace('undefined', '')], n: s.v ? 'A soma A + T <b>muda</b> de um ser para outro. O DNA não é monótono.' : 'A quase empata com T; G, com C. As diferenças pequenas são da medida, feita à mão, por volta de 1950.' };
  });
};
BW.fita = function (el) {
  const c = { A: '#6FA35B', T: '#D98BA8', G: '#E9C46A', C: '#8CB8E8' }, P = { A: 'T', T: 'A', G: 'C', C: 'G' }, novo = s => { s.F = Array.from({ length: 10 }, () => pick(['A', 'T', 'G', 'C'])); s.R = []; s.m = ''; s.er = 0; }, poe = l => s => { if (s.R.length > 9) return; const a = s.F[s.R.length]; if (P[a] == l) { s.R.push(l); s.m = ''; } else { s.er++; s.m = `<b>${a}</b> não combina com ${l}.`; } };
  cena(el, ['A', 'T', 'G', 'C'].map(l => ({ id: 'l' + l, bt: l, on: poe(l) })).concat([{ id: 'n', bt: 'Outra fita', c: 'alt', on: novo }]), s => {
    if (!s.F) novo(s); let g = '', h = 0; s.F.forEach((l, i) => { const x = 26 + i * 34, r = s.R[i]; g += R(x - 15, 10, 30, 9, '#C9D3E6', { s: NV, r: 2 }) + R(x - 11, 19, 22, 34, c[l], { s: NV }) + T(x, 42, l, { fs: 15 }) + R(x - 11, 62, 22, 34, r ? c[r] : '#fff', { s: i == s.R.length ? LJ : NV, w: i == s.R.length ? 2.6 : 1 }) + (r ? T(x, 85, r, { fs: 15 }) : '') + R(x - 15, 96, 30, 9, '#C9D3E6', { s: NV, r: 2 }); if (r) { const k = l == 'A' || l == 'T' ? 2 : 3; h += k; for (let j = 0; j < k; j++) g += Ln(x - 5 * (k - 1) / 1 + j * 10 * (k == 2 ? .5 : 1) + (k == 2 ? 2.5 : 0), 55, x - 5 * (k - 1) + j * 10 * (k == 2 ? .5 : 1) + (k == 2 ? 2.5 : 0), 60, NV, 1.6); } });
    g += T(180, 130, `ligações de hidrogênio: ${h} · erros: ${s.er}`, { fs: 12.5, c: CZ }); return { f: [360, 138, g], n: s.R.length > 9 ? '<b>Completa!</b> Quem tem uma fita sabe escrever a outra. É assim que o DNA se copia.' : s.m || 'Qual letra combina com a que está em cima do quadro laranja?' };
  });
};
BW.lactose = function (el) {
  cena(el, [{ id: 'e', r: 'enzima', a: 0, b: 4, v: 1, fmt: v => v ? v + (v > 1 ? ' gotas' : ' gota') : 'nenhuma' }, { id: 'h', r: 'horas na geladeira', a: 0, b: 24, v: 0 }], s => {
    const l = 100 * Math.exp(-s.e * s.h * .06), n = 30, q = Math.round(n * l / 100); let g = Pa('M30 22 L38 144 H196 L204 22', '#fff', NV, 2.2) + R(35, 40, 164, 102, '#FBF7EC'); for (let i = 0; i < n; i++) { const x = 52 + (i % 6) * 26, y = 54 + Math.floor(i / 6) * 19; g += i < q ? hx(x - 4.5, y, 5, '#E9C46A') + hx(x + 4.5, y, 5, '#C9B6E8') : hx(x - 8, y - 2, 5, '#E9C46A') + hx(x + 8, y + 3, 5, '#C9B6E8'); }
    g += T(280, 44, 'lactose', { fs: 12, c: CZ }) + T(280, 70, Math.round(l) + '%', { fs: 24, c: l < 5 ? VD : LJ }) + T(280, 102, 'doçura', { fs: 12, c: CZ }) + R(232, 110, 96, 14, '#EEF1F8', { r: 5 }) + R(232, 110, 34 + 50 * (1 - l / 100), 14, '#D98BA8', { r: 5, s: NV });
    return { f: [360, 152, g], n: !s.e ? 'Sem enzima, pode esperar à vontade: a lactose fica.' : l < 5 ? 'Quase sem lactose, e um pouco <b>mais doce</b>: glicose e galactose adoçam mais.' : 'A lactase corta cada lactose em duas. (Ritmo ilustrativo.)' };
  });
};
BW.rotulo = function (el) {
  cena(el, [{ id: 'c', r: 'carboidrato', a: 0, b: 60, v: 25, u: ' g' }, { id: 'p', r: 'proteína', a: 0, b: 40, v: 5, u: ' g' }, { id: 'g', r: 'gordura', a: 0, b: 40, v: 10, u: ' g' }], s => {
    const m = s.c + s.p + s.g || 1, k = [4 * s.c, 4 * s.p, 9 * s.g], t = k[0] + k[1] + k[2], c = ['#E9C46A', '#8CB8E8', '#D98BA8'], B = (y, v, tt, r) => { let x = 70, g = T(62, y + 19, r, { fs: 12, a: 'end' }); v.forEach((q, i) => { const w = 270 * q / (tt || 1); g += R(x, y, w, 28, c[i], { s: NV }) + (w > 34 ? T(x + w / 2, y + 19, Math.round(100 * q / (tt || 1)) + '%', { fs: 12 }) : ''); x += w; }); return g; };
    const g = B(8, [s.c, s.p, s.g], m, 'massa') + B(50, k, t, 'energia') + ['carboidrato', 'proteína', 'gordura'].map((n, i) => R(70 + i * 96, 90, 11, 11, c[i], { s: NV }) + T(86 + i * 96, 100, n, { fs: 11, a: 'start', c: CZ })).join('') + T(180, 132, fmt(t) + ' kcal', { fs: 21, c: LJ }); return { f: [360, 142, g], n: s.g ? `A gordura é <b>${Math.round(100 * s.g / m)}%</b> da massa e <b>${Math.round(100 * k[2] / (t || 1))}%</b> da energia.` : 'Sem gordura, massa e energia andam juntas.' };
  });
};
