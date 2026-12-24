// DidatiClick · História H14: simulações próprias (mapat, casulos, pedagio, datar, numeros, mapasul, muralha)
HW.mapat = function (el, p) {
  const nm = y => y < 0 ? -y + ' a.C.' : y + ' d.C.';
  cena(el, [{ id: 'y', r: 'Ano', a: p.ini, b: p.fim, v: p.v, st: p.st }], s => {
    const on = p.pts.filter(c => c[3] <= s.y), u = on.length ? on.reduce((a, b) => b[3] >= a[3] ? b : a) : null;
    return { f: [p.svg[0], p.svg[1], p.svg[2] + on.map(c => C(c[1], c[2], c == u ? 9 : 6.5, c == u ? LR : VM, '#fff', 1.6)).join('') + (u ? T(Math.min(p.svg[0] - 60, Math.max(60, u[1])), u[2] - 13, u[0], { fs: 13 }) : '') + R(p.svg[0] - 96, 6, 90, 24, '#fff', { r: 6 }) + T(p.svg[0] - 51, 23, nm(s.y), { fs: 14 })], n: !u ? p.vazio : `Última marca: <b>${u[0]}</b>, por volta de ${nm(u[3])} Já são <b>${on.length}</b> ${p.u}. ` + (on.length == p.pts.length ? p.cheio : '') };
  });
};
HW.casulos = function (el) {
  cena(el, [{ id: 'd', r: 'Dias desde o ovo', a: 0, b: 45, v: 12 }, { id: 'f', r: 'Folha fresca', op: ['todo dia', 'dia sim, dia não'], v: 0 }], s => {
    const F = s.d < 10 ? 0 : s.d < 38 ? 1 : 2, viva = s.f ? .35 : .95, tam = F == 1 ? (s.d - 9) / 28 : 0; let g = R(0, 0, 360, 150, '#EEF3E2');
    for (let i = 0; i < 20; i++) { const x = 34 + i % 7 * 48 + (i > 13 ? 12 : 0), y = 34 + Math.floor(i / 7) * 42, ok = i / 20 < viva || F == 0; g += F == 0 ? C(x, y, 4, '#3A2E28') : !ok ? T(x, y + 5, '×', { fs: 16, c: '#9AA4B2' }) : F == 1 ? `<path d="M${x - 5 - tam * 14} ${y} q${4 + tam * 8} -${5 + tam * 6} ${8 + tam * 16} 0" fill="none" stroke="#fff" stroke-width="${4 + tam * 7}" stroke-linecap="round"/><path d="M${x - 5 - tam * 14} ${y} q${4 + tam * 8} -${5 + tam * 6} ${8 + tam * 16} 0" fill="none" stroke="${NV}" stroke-width="1.2"/>` : `<ellipse cx="${x}" cy="${y}" rx="15" ry="9" fill="#FBF3D6" stroke="${NV}" stroke-width="1.3"/>`; }
    return { f: [360, 150, g], n: `<b>Dia ${s.d}</b>. ` + (F == 0 ? 'Ovos no calor. Cada um menor que uma cabeça de alfinete.' : F == 1 ? (s.f ? 'Sem folha todo dia, muitas morrem.' : 'Comem dia e noite. Faz barulho de chuva!') : `Casulos! De cada 20 ovos, uns <b>${Math.round(20 * viva)}</b>. Cada casulo tem um fio de centenas de metros.`) + ' <span class="muted">Tempos aproximados.</span>' };
  });
};
HW.pedagio = function (el) {
  cena(el, [{ id: 'n', r: 'Mercadores no caminho', a: 1, b: 7, v: 4 }, { id: 'l', r: 'Lucro de cada um', a: 10, b: 100, v: 50, st: 10, u: '%' }, { id: 'i', r: 'Imposto por parada', a: 0, b: 40, v: 10, st: 5, u: '' }], s => {
    let p = 100; const V = [p]; for (let k = 0; k < s.n; k++) { p = Math.round(p * (1 + s.l / 100) + s.i); V.push(p); } const mx = Math.max(...V), w = 320 / V.length;
    return { f: [360, 170, R(0, 0, 360, 170, '#F4F1E8') + V.map((v, i) => { const h = Math.max(4, v / mx * 104); return R(22 + i * w, 142 - h, w - 8, h, i == V.length - 1 ? LR : NV, { r: 3 }) + T(18 + i * w + w / 2, 136 - h, fmt(v), { fs: 11 }) + (i == 0 || i == V.length - 1 ? T(18 + i * w + w / 2, 158, i ? 'chegada' : 'China', { fs: 11 }) : ''); }).join('')], n: `Saiu por 100 e chegou por <b>${fmt(p)}</b> moedas. ` + (s.n == 1 ? 'Um só mercador faria a viagem toda: anos de estrada!' : `Cada um dos ${s.n} mercadores fez só um trecho.`) + ' <span class="muted">Valores inventados.</span>' };
  });
};
HW.datar = function (el) {
  cena(el, [{ id: 'g', r: 'Pele guardada', a: 0, b: 60, v: 0, u: ' anos' }], s => {
    const X = a => 20 + (a - 540) / 190 * 320, a = 568 + s.g, b = 645 + s.g, ov = Math.max(0, Math.min(b, 632) - Math.max(a, 610)); let g = R(0, 0, 360, 170, '#FBFAF6');
    [550, 600, 650, 700].forEach(t => { g += Ln(X(t), 18, X(t), 146, '#D8DEEA', 1) + T(X(t), 162, t, { fs: 11 }); });
    g += R(X(568), 24, X(645) - X(568), 24, '#D9BC88', { s: NV, r: 4 }) + T(X(606), 40, 'pele', { fs: 12 }) + R(X(a), 60, X(b) - X(a), 24, LR, { r: 4 }) + T((X(a) + X(b)) / 2, 76, 'escrita possível', { fs: 12, c: '#fff' }) + R(X(570), 98, X(632) - X(570), 14, '#1F7A5C', { r: 3 }) + T(X(632) + 6, 109, 'vida de Maomé', { fs: 11, a: 'start' }) + R(X(610), 120, X(632) - X(610), 14, '#7A4BB5', { r: 3 }) + T(X(632) + 6, 131, 'pregação', { fs: 11, a: 'start' });
    return { f: [360, 170, g], n: `Se a pele esperou <b>${s.g}</b> anos, a escrita cai entre <b>${a}</b> e <b>${b}</b>. ` + (ov > 0 ? (s.g ? 'Ainda pode ter sido escrita durante a pregação, ou depois.' : 'Pode ser do tempo da pregação. Ou de um pouco depois.') : 'Aí já seria depois da morte do profeta.') + ' A medida só dá a idade da pele.' };
  });
};
HW.numeros = function (el) {
  const rom = n => { let r = ''; [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].forEach(([v, t]) => { while (n >= v) { r += t; n -= v; } }); return r; };
  cena(el, [{ id: 'n', r: 'Número', a: 1, b: 399, v: 388 }, { id: 'k', r: 'Multiplicar por 10?', op: ['não', 'sim'], v: 0 }], s => {
    const n = s.k ? s.n * 10 : s.n, a = rom(n), b = '' + n;
    return { f: [360, 130, R(0, 0, 360, 130, '#F4F1E8') + R(12, 12, 336, 46, '#fff', { s: '#C9BFA8', r: 8 }) + T(180, 43, a, { fs: a.length > 13 ? 19 : 25 }) + R(12, 70, 336, 48, '#fff', { s: LR, r: 8 }) + T(180, 104, b, { fs: 30, c: LR })], n: `Em Roma: <b>${a.length}</b> sinais. Com algarismos indianos: <b>${b.length}</b>. ` + (s.k ? 'Para multiplicar por 10, basta pôr um <b>zero</b>. Em romanos, trocam-se todas as letras!' : 'O lugar de cada algarismo diz quanto ele vale.') };
  });
};
HW.mapasul = function (el, p) {
  const [W, H, m] = p.svg, A = [['Europa', .3, .26], ['África', .27, .72], ['Ásia', .74, .3]];
  cena(el, [{ id: 'g', r: 'Girar', a: 0, b: 180, v: 0, st: 5, u: '°' }], s => {
    const a = s.g * Math.PI / 180, S = W * 1.02, k = .62, P = (x, y) => { const dx = (x - .5) * W * k, dy = (y - .5) * H * k; return [S / 2 + dx * Math.cos(a) - dy * Math.sin(a), 130 + dx * Math.sin(a) + dy * Math.cos(a)]; }, N = P(.5, -.06), Z = P(.5, 1.06);
    return { f: [S, 262, R(0, 0, S, 262, '#E8EDF4') + `<g transform="translate(${S / 2},130) rotate(${s.g}) scale(${k}) translate(${-W / 2},${-H / 2})">${m}</g>` + A.map(q => { const [x, y] = P(q[1], q[2]); return T(x, y + 4, q[0], { fs: 14 }); }).join('') + T(N[0], N[1] + 5, 'N', { fs: 16, c: NV }) + T(Z[0], Z[1] + 5, 'S', { fs: 16, c: VM })], n: s.g < 30 ? 'O jeito a que nos acostumamos: norte em cima.' : s.g < 150 ? 'Alguns mapas cristãos medievais punham o <b>leste</b> em cima. Daí a palavra “orientar”.' : 'O jeito de al-Idrisi: <b>sul em cima</b>. A África ganha destaque. O mundo é o mesmo; a escolha, outra.' };
  });
};
HW.muralha = function (el) {
  cena(el, [{ id: 'd', r: 'Dia do cerco', a: 1, b: 53, v: 1 }, { id: 'n', r: 'Tiros por dia', a: 1, b: 15, v: 7 }, { id: 'c', r: 'Gente no conserto', a: 0, b: 10, v: 5 }], s => {
    const m = Math.max(0, Math.min(100, 100 + s.d * (s.c * .62 - s.n * .72))), q = Math.round((100 - m) / 100 * 40); let g = R(0, 0, 360, 170, '#DCEBF7') + R(0, 140, 360, 30, '#C9B27A');
    for (let i = 0; i < 48; i++) { const x = 60 + i % 12 * 20, y = 44 + Math.floor(i / 12) * 24, c = i % 12, lin = Math.floor(i / 12), falta = Math.max(0, Math.min(4, Math.round(q / 40 * 7 - Math.abs(c - 5.5) * .55 - (c * 5 % 3) * .3))); if (lin >= falta) g += R(x, y, 19, 23, '#C9BFA8', { s: '#8C8577' }); else if (s.c > 3 && i > 35) g += R(x + 2, y + 6, 15, 17, '#8A6414', { s: NV, r: 3 }); }
    return { f: [360, 170, g + Array.from({ length: s.c }, (_, i) => C(44 + i * 30, 154, 6, '#1F7A5C', '#fff', 1.4)).join('')], n: `Dia <b>${s.d}</b>: muralha em <b>${Math.round(m)}%</b>. ` + (m > 75 ? 'Aguenta. Mil anos de boa engenharia.' : m > 35 ? 'Buracos de dia, terra e barris de noite.' : m > 0 ? 'Quase no chão. Falta gente para tapar tudo.' : 'Caiu.') + ' <span class="muted">Modelo inventado para comparar. O canhão maior dava uns 7 tiros por dia.</span>' };
  });
};
